export type PaymentMethod = "credit_card" | "bank_transfer" | "cod";

export interface CheckoutFormState {
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
}

export interface OrderConfirmation {
  orderId: string;
  form: CheckoutFormState;
  totalPrice: number;
  totalItems: number;
}
