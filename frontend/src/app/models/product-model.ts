export interface ProductModel {
  id: number;
  title: string;
  description: string;

  categorySlug: string;
  categoryName: string;

  price: number;
  discountPercentage: number;
  rating: number;
  brand: string;
  images: string[],
  thumbnail: string;
  reviewCount: number;
  availabilityStatus: string;
  stock: number;
  shippingInformation: string;
  warrantyInformation: string;
  returnPolicy: string;
}
