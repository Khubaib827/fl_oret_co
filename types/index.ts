export * from "./product";

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Order {
  id: number;
  items: number;
  total: number;
  status: string;
  createdAt: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}