
export enum Category {
  PREBUILT = 'PC Nguyên Bộ',
  CPU = 'Vi xử lý (CPU)',
  GPU = 'Card đồ họa (GPU)',
  RAM = 'Bộ nhớ (RAM)',
  MAINBOARD = 'Bo mạch chủ (Main)',
  STORAGE = 'Ổ cứng (SSD/HDD)',
  PSU = 'Nguồn (PSU)',
  CASE = 'Vỏ máy (Case)',
  MONITOR = 'Màn hình',
  COOLER = 'Tản nhiệt'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  specs: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export type ViewState = 
  | 'HOME'
  | 'SHOP'
  | 'PRODUCT_DETAIL'
  | 'CART'
  | 'CHECKOUT'
  | 'ORDER_SUCCESS'
  | 'BUILDER'
  | 'ABOUT'
  | 'CONTACT'
  | 'FAQ'
  | 'BLOG'
  | 'WARRANTY'
  | 'LOCATIONS'
  | 'ACCOUNT'
  | 'REVIEWS';
