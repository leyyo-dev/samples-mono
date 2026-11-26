import { Body, Controller, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import type { CustomerRecord } from '../internal.types.ts';
import { CustomerPatchDto, NewCustomerDto } from './customer.dto.ts';
import { ShopStore } from './shop-store.ts';

/** The customers of the web shop. */
@Controller('customers')
export class CustomersController {
  constructor(private readonly _store: ShopStore) {}

  /** One customer, returned as the store keeps it. */
  @Get(':id')
  one(@Param('id') id: string): CustomerRecord {
    return this._customerOf(id);
  }

  /** Changes the fields that were sent. */
  @Patch(':id')
  change(@Param('id') id: string, @Body() input: CustomerPatchDto): CustomerRecord {
    const customer = this._customerOf(id);
    if (input.nickname !== undefined) {
      customer.nickname = input.nickname;
    }
    return customer;
  }

  /** Signs a customer up; the body is spread over the defaults, as a quick handler does. */
  @Post()
  create(@Body() input: NewCustomerDto): CustomerRecord {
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
      throw new NotFoundException(`Customer ${id} not found`);
    }
    return customer;
  }
}
