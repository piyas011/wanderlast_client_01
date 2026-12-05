export type Destination = {
  _id: string;
  name: string;
  country: string;
  location: string;
  imageUrl: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  duration: string;
  overview: string;
  highlights: string[];
  price: number;
  priceUnit: string;
  availableDate: string;
  includedFacilities: string[];
};
