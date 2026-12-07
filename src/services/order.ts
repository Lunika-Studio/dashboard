import {api} from '@/utils/api'
import {API_ENDPOINTS} from '@/constants/url'
import type {ServiceResult} from '@/types/api'
import type {OrderList,OrderDetail,OrderTransition,PaymentProof,CheckoutSettings} from '@/types/order'
const headers=(token:string)=>({Authorization:`Bearer ${token}`})
export const getOrders=async(token:string,page:number,status:string,signal?:AbortSignal):Promise<ServiceResult<OrderList>>=>{
  const {data}=await api.get<OrderList>(API_ENDPOINTS.ORDERS,{headers:headers(token),params:{page,status:status||undefined},signal});return {data,status:true}
}
export const getOrder=async(token:string,number:string,signal?:AbortSignal):Promise<ServiceResult<{order:OrderDetail}>>=>{
  const {data}=await api.get<{order:OrderDetail}>(API_ENDPOINTS.ORDER(number),{headers:headers(token),signal});return {data,status:true}
}
export const transitionOrder=async(token:string,number:string,input:OrderTransition):Promise<ServiceResult<{order:OrderDetail}>>=>{
  const {data}=await api.patch<{order:OrderDetail}>(API_ENDPOINTS.ORDER_STATUS(number),input,{headers:headers(token)});return {data,status:true}
}
export const getPaymentProof=async(token:string,number:string,signal?:AbortSignal):Promise<ServiceResult<PaymentProof>>=>{
  const {data}=await api.get<PaymentProof>(API_ENDPOINTS.ORDER_PAYMENT_PROOF(number),{headers:headers(token),signal});return {data,status:true}
}
/** Tautan halaman pesanan untuk pembeli, dengan token baru khusus tautan ini (token pembeli yang lama tetap berlaku). */
export const createOrderAccessLink=async(token:string,number:string):Promise<ServiceResult<{url:string}>>=>{
  const {data}=await api.post<{url:string}>(API_ENDPOINTS.ORDER_ACCESS_LINK(number),undefined,{headers:headers(token)});return {data,status:true}
}
export const getCheckoutSettings=async(token:string,signal?:AbortSignal):Promise<ServiceResult<CheckoutSettings>>=>{
  const {data}=await api.get<CheckoutSettings>(API_ENDPOINTS.CHECKOUT_SETTINGS,{headers:headers(token),signal});return {data,status:true}
}
export const updateCheckoutSettings=async(token:string,patch:Partial<CheckoutSettings>):Promise<ServiceResult<CheckoutSettings>>=>{
  const {data}=await api.patch<CheckoutSettings>(API_ENDPOINTS.CHECKOUT_SETTINGS,patch,{headers:headers(token)});return {data,status:true}
}
