export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  stock: number;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type OrderStatus = 'processing' | 'shipped' | 'delivered';

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  placedAt: string;
  status: OrderStatus;
};

export type User = {
  id: string;
  name: string;
  email: string;
};
