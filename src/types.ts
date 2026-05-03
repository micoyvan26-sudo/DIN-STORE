export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  modelUrl: string;
  imageUrl: string;
  variants?: string[];
  inventory: number;
  featured?: boolean;
  createdAt?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedVariant?: string;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered';
  shippingAddress: any;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  image: string;
  author: string;
  createdAt: string;
}

export interface SiteConfig {
  id: string;
  key: string;
  value: string;
  type: 'text' | 'image' | 'color';
}
