export interface ShippingAddress {
  fullName: string;

  phone: string;

  email: string;

  address: string;

  city: string;

  province: string;

  postalCode: string;

  country: string;
}

export interface CheckoutState {
  shippingAddress: ShippingAddress | null;

  paymentMethod: string;

  shippingCost: number;

  tax: number;

  subtotal: number;

  total: number;
}