import { Module } from '@nestjs/common';
import { BikesController } from './shop/bikes.controller.ts';
import { BranchesController } from './shop/branches.controller.ts';
import { CustomersController } from './shop/customers.controller.ts';
import { OrdersController } from './shop/orders.controller.ts';
import { ReviewsController } from './shop/reviews.controller.ts';
import { ShopStore } from './shop/shop-store.ts';

/** The web shop: its controllers and its store. */
@Module({
  controllers: [
    BikesController,
    BranchesController,
    CustomersController,
    OrdersController,
    ReviewsController,
  ],
  providers: [ShopStore],
})
export class AppModule {}
