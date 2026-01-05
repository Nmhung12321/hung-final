export enum Category {
  PREBUILT = 'Pre-built PC',
  CPU = 'CPU',
  GPU = 'GPU',
  RAM = 'RAM',
  MAINBOARD = 'Motherboard',
  STORAGE = 'Storage',
  PSU = 'PSU',
  CASE = 'Case',
  MONITOR = 'Monitor'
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
  | 'HOME'            // 1
  | 'SHOP'            // 2
  | 'PRODUCT_DETAIL'  // 3
  | 'CART'            // 4
  | 'CHECKOUT'        // 5
  | 'ORDER_SUCCESS'   // 6
  | 'BUILDER'         // 7: Custom PC Builder
  | 'ABOUT'           // 8: Company info
  | 'CONTACT'         // 9: Contact form & details
  | 'FAQ'             // 10: Help center
  | 'BLOG'            // 11: Tech news & guides
  | 'WARRANTY'        // 12: Policy details
  | 'LOCATIONS'       // 13: Store locations
  | 'ACCOUNT'         // 14: User profile/Orders
  | 'REVIEWS';        // 15: Customer feedback