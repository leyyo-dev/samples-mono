import { Inject, Input, NotFoundError, Output } from '@leyyo/core';
import { Get, Patch, Post } from '@leyyo/common-http';
import { Public } from '@leyyo/security';
import { Controller } from '@leyyo/server';
import type { CustomerRecord } from '../internal.types.ts';
import { CustomerDto, CustomerIdDto, CustomerPatchDto, NewCustomerDto } from './customer.dto.ts';
import { ShopStore } from './shop-store.ts';

/** The customers of the web shop. */
@Controller({ path: '/customers' })
@Public()
export class CustomersController {
  @Inject(ShopStore) private accessor _store!: ShopStore;

  /** One customer, returned as the store keeps it; `@Output` decides what leaves. */
  @Get('/:id')
  @Input(CustomerIdDto)
  @Output(CustomerDto)
  one(input: CustomerIdDto): CustomerRecord {
    return this._customerOf(input.id);
  }

  /** Changes the fields that were sent. */
  @Patch('/:id')
  @Input(CustomerPatchDto)
  @Output(CustomerDto)
  change(input: CustomerPatchDto): CustomerRecord {
    const customer = this._customerOf(input.id);
    if (input.nickname !== undefined) {
      customer.nickname = input.nickname;
    }
    return customer;
  }

  /** Signs a customer up; the body is spread over the defaults, as a quick handler does. */
  @Post()
  @Input(NewCustomerDto)
  @Output(CustomerDto)
  create(input: NewCustomerDto): CustomerRecord {
    const { password, ...fields } = input;
    return this._store.addCustomer({
      nickname: undefined,
      isAdmin: false,
      passwordHash: this._store.hashOf(password),
      ...fields,
    });
  }

  private _customerOf(id: string): CustomerRecord {
    const customer = this._store.findCustomer(id);
    if (customer === undefined) {
      throw new NotFoundError({ entity: 'customer', id });
    }
    return customer;
  }
}
