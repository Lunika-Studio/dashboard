export type OrderStatus = 'awaiting_payment'|'payment_verification'|'in_production'|'shipped'|'completed'|'expired'|'cancelled'
export interface OrderSummary { number:string;customerName:string;status:OrderStatus;total:number;createdAt:string }
export interface OrderList {orders:OrderSummary[];hasMore:boolean;page:number}
export type OrderCustomization =
  | {kind:'clicker';text:string}
  | {kind:'name';text:string;fontKey:string}
  | {kind:'character';text:string;characterKey:string;characterLabel:string;colors:{house:string;keycap:string;letter:string}}
export interface OrderOption {label:string;value:string;color?:string}
export interface OrderItem {id:string;name:string;summary:string;unitPrice:number;quantity:number;options:OrderOption[];customization:OrderCustomization|null;image:string|null}
export interface OrderDetail extends OrderSummary {
  expiresAt:string;serverTime:string;whatsapp:string;email:string|null;shippingAddress:string;courier:string;service:string;trackingNumber:string|null;
  subtotal:number;shippingCost:number;uniqueCode:number;hasPaymentProof:boolean;paymentSubmittedAt:string|null;paidAt:string|null;
  location:{lat:number;lng:number}|null;
  items:OrderItem[];
  history:{status:OrderStatus;createdAt:string;note:string}[]
}
export interface PaymentProof {url:string;uploadedAt:string}
export interface OrderTransition {status:'in_production'|'shipped'|'completed'|'cancelled';trackingNumber?:string;note?:string}
export interface CheckoutSettings{enabled:boolean;maintenance:boolean;paymentWindowMinutes:number;uniqueCodeMax:99|999}
