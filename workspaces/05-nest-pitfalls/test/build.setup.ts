// Builds both applications once, before any test file of the sample starts them.
import { ShopApp } from './apps.ts';

export default async function setup(): Promise<void> {
  await ShopApp.build();
}
