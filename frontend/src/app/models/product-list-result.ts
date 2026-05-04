import { ProductModel } from './product-model';

export interface ProductListResult {
  products: ProductModel[],
  total: number
}
