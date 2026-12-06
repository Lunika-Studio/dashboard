import {createContext,useCallback,useContext,useEffect,useState,type ReactNode} from 'react'
import {useSearchParams} from 'react-router'
import {useAppContext} from '@/app-context'
import {getOrders} from '@/services/order'
import type {OrderList} from '@/types/order'
import {errorMessage} from '@/utils/error'
const PageContext=createContext<ReturnType<typeof useOrders>|null>(null)
const useOrders=()=>{
  const {session}=useAppContext()
  const [params,setParams]=useSearchParams()
  const rawPage=Number(params.get('page')||1)
  const page=Number.isInteger(rawPage)&&rawPage>0?rawPage:1
  const status=params.get('status')||''
  const [data,setData]=useState<OrderList|null>(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const token=session?.access_token
  const load=useCallback(async(signal?:AbortSignal)=>{
    if(!token)return
    setLoading(true);setError('')
    try{const result=await getOrders(token,page,status,signal);if(!signal?.aborted)setData(result.data)}
    catch(error){if(!signal?.aborted)setError(errorMessage(error))}
    finally{if(!signal?.aborted)setLoading(false)}
  },[token,page,status])
  useEffect(()=>{const controller=new AbortController();void load(controller.signal);return()=>controller.abort()},[load])
  return {data,loading,error,page,status,retry:()=>void load(),changeStatus:(value:string)=>setParams(value?{status:value}:{}),changePage:(value:number)=>setParams({...(status?{status}:{}),page:String(value)})}
}
const PageContextProvider=({children}:{children:ReactNode})=><PageContext.Provider value={useOrders()}>{children}</PageContext.Provider>
export const usePageContext=()=>{const value=useContext(PageContext);if(!value)throw new Error('Orders provider required');return value}
export default PageContextProvider
