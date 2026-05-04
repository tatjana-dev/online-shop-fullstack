export interface ProductModel {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  brand: string;
  images: string[],
  thumbnail: string;
  reviews: string[];
  availabilityStatus: string;
  stock: number;
  shippingInformation: string;
  warrantyInformation: string;
  returnPolicy: string;
}
