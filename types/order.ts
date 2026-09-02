import { CartItem } from "./product";

import { ShippingAddress } from "./checkout";

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type OrderItem = CartItem;

export interface Order {
  id: string;

  userId: string;

  items: OrderItem[];

  shippingAddress: ShippingAddress;

  paymentMethod: string;

  subtotal: number;

  shippingCost: number;

  tax: number;

  total: number;

  status: OrderStatus;

  createdAt: string;
}