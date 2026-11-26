import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import type { BikeRecord } from '../internal.types.ts';
import { BikeQuery } from './bike.dto.ts';
import { ShopStore } from './shop-store.ts';

/** The bikes of the web shop. */
@Controller('bikes')
export class BikesController {
  constructor(private readonly _store: ShopStore) {}

  /** The bikes that match the filters of the query. */
  @Get()
  list(@Query() query: BikeQuery): BikeRecord[] {
    return this._store.bikes(query.inStock, query.isElectric);
  }

  // Declared before `featured` (A14): Express takes the first route that matches.
  /** One bike; 404 when there is none. */
  @Get(':id')
  one(@Param('id') id: string): BikeRecord {
    const bike = this._store.findBike(id);
    if (bike === undefined) {
      throw new NotFoundException(`Bike ${id} not found`);
    }
    return bike;
  }

  /** The bikes of the front page. */
  @Get('featured')
  featured(): BikeRecord[] {
    return this._store.featured();
  }
}
