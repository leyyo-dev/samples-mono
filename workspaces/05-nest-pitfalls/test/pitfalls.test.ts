// NestJS pitfalls, side by side: every scenario sends the same request to the NestJS application
// (the documented default: a global `ValidationPipe({ whitelist: true, transform: true })` and
// nothing more) and to the Leyyo application, both started from their build as `npm start`
// starts them, and asserts what each really answers. Where Nest does not show a reported pitfall
// on its current major, the test records what it does instead.
import { afterAll, beforeAll, describe, test } from 'vitest';
import { strict as assert } from 'node:assert';
import { veloModels, veloPeople } from '@leyyo/test-velo';
import { ShopApp, type ShopReply, type ShopRequest } from './apps.ts';

type Json = Record<string, unknown>;

const SETUP_TIMEOUT_MS = 120_000;
const TEST_TIMEOUT_MS = 30_000;

/** A model of the Velo dictionary, as the shop's bikes use it. */
const modelOf = (id: string): string => {
  const model = veloModels.find((m) => m.id === id);
  assert.ok(model !== undefined, `${id} is a model of the Velo dictionary`);
  return model.id;
};

/** A customer of the Velo dictionary; the shops know it by this id. */
const customerOf = (id: string): string => {
  const person = veloPeople.find((p) => p.id === id);
  assert.ok(person !== undefined && !person.isStaff, `${id} is a customer of Velo`);
  return person.id;
};

const ZOFIA = customerOf('zofia-wojcik');
const JURGEN = customerOf('jurgen-weissenborn');
const RONDINE = 'bike-000001';
const REIGER = 'bike-000003';

let leyyo: ShopApp;
let nest: ShopApp;

/** The same request to both applications. */
const both = async (request: ShopRequest): Promise<{ leyyo: ShopReply; nest: ShopReply }> => {
  const [fromLeyyo, fromNest] = await Promise.all([leyyo.send(request), nest.send(request)]);
  return { leyyo: fromLeyyo, nest: fromNest };
};

const jsonOf = (reply: ShopReply): Json => reply.body as Json;
const listOf = (reply: ShopReply): Json[] => reply.body as Json[];

beforeAll(async () => {
  [leyyo, nest] = await Promise.all([ShopApp.start('leyyo'), ShopApp.start('nest')]);
}, SETUP_TIMEOUT_MS);

afterAll(async () => {
  await Promise.all([leyyo.stop(), nest.stop()]);
});

describe('the same shop on both frameworks', () => {
  test(
    '[samples-t1] a valid request answers the same on both',
    async () => {
      const bike = await both({ method: 'GET', path: `/bikes/${RONDINE}` });
      assert.equal(bike.leyyo.status, 200);
      assert.deepEqual(bike.nest.body, bike.leyyo.body);
      assert.equal(jsonOf(bike.leyyo)['model'], modelOf('corvelli-rondine'));
      const order = await both({
        method: 'POST',
        path: '/orders',
        body: { customerId: ZOFIA, lines: [{ bikeId: RONDINE, quantity: 2 }] },
      });
      assert.equal(order.leyyo.status, 201);
      assert.equal(order.nest.status, 201);
      assert.equal(jsonOf(order.leyyo)['totalCents'], 499_800);
      assert.equal(jsonOf(order.nest)['totalCents'], 499_800);
    },
    TEST_TIMEOUT_MS,
  );
});

describe('input', () => {
  // A6. The Stack Overflow question on validating nested objects with class-validator (~193k views):
  // the lines are typed `OrderLineDto[]` and that class has rules, but without @ValidateNested()
  // and @Type(() => OrderLineDto) nothing checks them, and nothing says so.
  test(
    '[samples-t2] A6 a line of an order with a wrong quantity: Nest places it, Leyyo answers 422 at the line',
    async () => {
      const reply = await both({
        method: 'POST',
        path: '/orders',
        body: { customerId: ZOFIA, lines: [{ bikeId: RONDINE, quantity: 'many' }] },
      });
      // Nest: the order is placed; the total is NaN, which JSON writes as null.
      assert.equal(reply.nest.status, 201);
      assert.deepEqual(jsonOf(reply.nest)['lines'], [{ bikeId: RONDINE, quantity: 'many' }]);
      assert.equal(jsonOf(reply.nest)['totalCents'], null);
      // Leyyo: a DTO inside a DTO is checked with nothing more to write, at its path.
      assert.equal(reply.leyyo.status, 422);
      const items = jsonOf(reply.leyyo)['items'] as Json[];
      assert.deepEqual(
        items.map((i) => (i['params'] as Json)['path']),
        ['$.lines[0].quantity'],
      );
    },
    TEST_TIMEOUT_MS,
  );

  // A7. The Stack Overflow questions on a boolean that is always true (`?active=false`) and the
  // class-transformer issues on `@Type(() => Boolean)`: the usual fix for a query boolean turns
  // the text "false" into `Boolean('false')`, which is true.
  test(
    '[samples-t3] A7 ?inStock=false with @Type(() => Boolean): Nest filters for true, Leyyo for false',
    async () => {
      const reply = await both({ method: 'GET', path: '/bikes?inStock=false' });
      assert.equal(reply.nest.status, 200);
      assert.deepEqual(
        listOf(reply.nest).map((b) => b['inStock']),
        [true, true],
      );
      assert.equal(reply.leyyo.status, 200);
      assert.deepEqual(
        listOf(reply.leyyo).map((b) => b['inStock']),
        [false, false],
      );
    },
    TEST_TIMEOUT_MS,
  );

  // A7, the other half: without a conversion (no @Type, no global enableImplicitConversion, as
  // the default setup leaves it) Nest does not flip the value; it refuses the text "false".
  test(
    '[samples-t4] A7 ?isElectric=false without a conversion: Nest answers 400, Leyyo filters',
    async () => {
      const reply = await both({ method: 'GET', path: '/bikes?isElectric=false' });
      assert.equal(reply.nest.status, 400);
      assert.deepEqual(jsonOf(reply.nest)['message'], ['isElectric must be a boolean value']);
      assert.equal(reply.leyyo.status, 200);
      assert.deepEqual(
        listOf(reply.leyyo).map((b) => b['isElectric']),
        [false, false],
      );
    },
    TEST_TIMEOUT_MS,
  );

  // A8. class-validator issues on @IsOptional letting null through: the field is typed
  // `string | undefined`, @IsOptional() skips every rule for null too, so the handler gets a null
  // the type says cannot be there.
  test(
    '[samples-t5] A8 an optional nickname sent as null: Nest stores null, Leyyo reads no value',
    async () => {
      const reply = await both({
        method: 'PATCH',
        path: `/customers/${ZOFIA}`,
        body: { nickname: null },
      });
      assert.equal(reply.nest.status, 200);
      assert.equal(jsonOf(reply.nest)['nickname'], null);
      // Leyyo: `string | undefined` takes null as "not sent"; a field that may be cleared is
      // declared `string | null`.
      assert.equal(reply.leyyo.status, 200);
      assert.equal(jsonOf(reply.leyyo)['nickname'], 'Zosia');
    },
    TEST_TIMEOUT_MS,
  );

  // A9. The whitelist surprises of ValidationPipe. With `whitelist: true` Nest drops a field the
  // DTO does not know, silently, as Leyyo does by default: the mass assignment of `isAdmin` is
  // stopped on both. Nest shows no pitfall here.
  test(
    '[samples-t6] A9 a sign-up with isAdmin: both drop the field, so both keep isAdmin false',
    async () => {
      const reply = await both({
        method: 'POST',
        path: '/customers',
        body: {
          givenName: 'Ana',
          familyName: 'Souza',
          email: 'ana.souza@mail.example',
          password: 'pw-123456',
          isAdmin: true,
        },
      });
      assert.equal(reply.nest.status, 201);
      assert.equal(jsonOf(reply.nest)['isAdmin'], false);
      assert.equal(reply.leyyo.status, 201);
      assert.equal(jsonOf(reply.leyyo)['isAdmin'], false);
    },
    TEST_TIMEOUT_MS,
  );

  // A9, the reject mode: Nest refuses unknown fields only with `forbidNonWhitelisted`, an option
  // of the pipe (global, or a pipe per route); Leyyo sets it per DTO, `@Dto({ extra: 'reject' })`.
  test(
    '[samples-t7] A9 a review that claims isVerified: Nest drops it silently, Leyyo refuses it per DTO',
    async () => {
      const reply = await both({
        method: 'POST',
        path: '/reviews',
        body: { bikeId: REIGER, rating: 5, text: 'Climbs like a lift', isVerified: true },
      });
      assert.equal(reply.nest.status, 201);
      assert.equal(jsonOf(reply.nest)['isVerified'], false);
      assert.equal(reply.leyyo.status, 422);
      const items = jsonOf(reply.leyyo)['items'] as Json[];
      assert.deepEqual(
        items.map((i) => [(i['params'] as Json)['path'], (i['params'] as Json)['reason']]),
        [['$.isVerified', 'unknown field']],
      );
    },
    TEST_TIMEOUT_MS,
  );

  // C1, an open defect of Leyyo, recorded as it is (todo server-366): a body that is no object
  // (an array, null, a string) is read as `{}`, so a DTO whose fields are all optional accepts
  // it. Nest refuses it: class-validator ("object is expected") and the strict JSON parser of
  // Express. When server-366 is fixed, the Leyyo half of this test flips to a 4xx.
  test(
    '[samples-t8] C1 a body that is no object to an all-optional DTO: Nest answers 400, Leyyo still 200',
    async () => {
      for (const body of [[], null, 'x']) {
        const reply = await both({ method: 'PATCH', path: `/customers/${JURGEN}`, body });
        assert.equal(reply.nest.status, 400, JSON.stringify(body));
        assert.equal(reply.leyyo.status, 200, JSON.stringify(body));
        assert.equal(jsonOf(reply.leyyo)['nickname'], 'Jü', JSON.stringify(body));
      }
    },
    TEST_TIMEOUT_MS,
  );
});

describe('routes', () => {
  // A14. The Stack Overflow questions on `/:id` shadowing `/me`: Express takes the first route
  // that matches, so `GET /bikes/:id` declared before `GET /bikes/featured` takes "featured" as
  // an id. Leyyo lets a fixed segment win in any order.
  test(
    '[samples-t9] A14 /bikes/featured after /bikes/:id: Nest looks for a bike named featured, Leyyo serves the page',
    async () => {
      const reply = await both({ method: 'GET', path: '/bikes/featured' });
      assert.equal(reply.nest.status, 404);
      assert.equal(jsonOf(reply.nest)['message'], 'Bike featured not found');
      assert.equal(reply.leyyo.status, 200);
      assert.deepEqual(
        listOf(reply.leyyo).map((b) => b['id']),
        [REIGER],
      );
    },
    TEST_TIMEOUT_MS,
  );
});

describe('output', () => {
  // A10. The output leaks of Nest: a handler returns the stored record and every field of it
  // leaves, unless the application adds ClassSerializerInterceptor and @Exclude() on the entity
  // (not part of the default setup). Leyyo's @Output is a whitelist.
  test(
    '[samples-t10] A10 a customer returned as stored: Nest sends the password hash, Leyyo only the declared fields',
    async () => {
      const reply = await both({ method: 'GET', path: `/customers/${JURGEN}` });
      assert.equal(reply.nest.status, 200);
      assert.match(String(jsonOf(reply.nest)['passwordHash']), /^sha256:/);
      assert.equal(reply.leyyo.status, 200);
      assert.ok(!('passwordHash' in jsonOf(reply.leyyo)));
      assert.equal(jsonOf(reply.leyyo)['email'], 'jurgen.weissenborn@mail.example');
    },
    TEST_TIMEOUT_MS,
  );

  // A11. "TypeError: Converting circular structure to JSON" (Nest issues and Stack Overflow):
  // an entity with a back reference, as ORM relations make them. Through a declared @Output the
  // Leyyo answer takes only the declared fields, so the back reference never reaches JSON.
  test(
    '[samples-t11] A11 a branch whose bikes point back to it: Nest answers 500, Leyyo answers its DTO',
    async () => {
      const reply = await both({ method: 'GET', path: '/branches/krakow' });
      assert.equal(reply.nest.status, 500);
      const circular = /Converting circular structure to JSON/;
      assert.match(await nest.outputMatching(circular), circular);
      assert.equal(reply.leyyo.status, 200);
      assert.deepEqual(
        (jsonOf(reply.leyyo)['bikes'] as Json[]).map((b) => [b['id'], 'branch' in b]),
        [
          [RONDINE, false],
          [REIGER, false],
        ],
      );
    },
    TEST_TIMEOUT_MS,
  );

  // A11, bug to bug: the same cycle through an answer of any shape (`@Output('unknown')`) fails
  // on Leyyo too. Both answer 500; Leyyo's log names the handler and the developer error
  // `leyyo.core.handler.circular-output` with a fix, Nest's the TypeError of JSON.stringify.
  test(
    '[samples-t12] A11 the same cycle with no answer type: both answer 500, Leyyo names the handler',
    async () => {
      const reply = await both({ method: 'GET', path: '/branches/krakow/raw' });
      assert.equal(reply.nest.status, 500);
      assert.equal(reply.leyyo.status, 500);
      const named = /"target":"BranchesController\.raw".*leyyo\.core\.handler\.circular-output/;
      assert.match(await leyyo.outputMatching(named), named);
    },
    TEST_TIMEOUT_MS,
  );
});

describe('start', () => {
  // A1. The Stack Overflow question "Nest can't resolve dependencies of the X (?)" (~172k views): a provider
  // asked for by an interface, or by a class imported with `import type`, leaves only `Object`
  // or `Function` in the decorator metadata. Nest 12 fails at the start (as Leyyo does) and names
  // the index, not the dependency; its `import type` hint shows on the interface case only.
  // Leyyo's @Inject takes a value, so an interface or a type-only import does not compile; a key
  // nobody provides fails the start with its name and the accessor.
  test(
    '[samples-t13] A1 a mailer asked for by an interface or a type-only import: both fail at the start, Leyyo names the key',
    async () => {
      const [byInterface, byTypeOnly, fromLeyyo] = await Promise.all([
        ShopApp.exit('nest', 'a1-interface.main'),
        ShopApp.exit('nest', 'a1-import-type.main'),
        ShopApp.exit('leyyo', 'a1.main'),
      ]);
      assert.equal(byInterface.code, 1);
      assert.match(
        byInterface.output,
        /can't resolve dependencies of the InterfaceReceiptsController \(\?\)\. Please make sure that the argument at index \[0\]/,
      );
      assert.match(byInterface.output, /using 'import type' instead of 'import'/);
      assert.equal(byTypeOnly.code, 1);
      assert.match(
        byTypeOnly.output,
        /can't resolve dependencies of the TypeOnlyReceiptsController \(\?\)\. Please make sure that the argument Function at index \[0\]/,
      );
      assert.doesNotMatch(byTypeOnly.output, /import type/);
      assert.equal(fromLeyyo.code, 1);
      assert.match(fromLeyyo.output, /leyyo\.core\.di\.no-provider/);
      assert.match(
        fromLeyyo.output,
        /No provider for Token\(velo\.shop\.Mailer\), required by the @Inject accessor ReceiptsController\._mailer/,
      );
    },
    TEST_TIMEOUT_MS,
  );
});
