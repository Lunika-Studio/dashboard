import {createContext,useCallback,useContext,useEffect,useState,type ReactNode} from 'react'
import {toast} from 'sonner'
import {useAppContext} from '@/app-context'
import {getCheckoutSettings,updateCheckoutSettings} from '@/services/order'
import type {CheckoutSettings} from '@/types/order'
import {errorMessage} from '@/utils/error'
const useSettings=()=>{
  const {session,user}=useAppContext()
  const token=session?.access_token
  const [settings,setSettings]=useState<CheckoutSettings|null>(null)
  const [loading,setLoading]=useState(true)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const load=useCallback(async(signal?:AbortSignal)=>{
    if(!token)return
    setLoading(true);setError('')
    try{const {data}=await getCheckoutSettings(token,signal);if(!signal?.aborted)setSettings(data)}
    catch(error){if(!signal?.aborted)setError(errorMessage(error))}
    finally{if(!signal?.aborted)setLoading(false)}
  },[token])
  useEffect(()=>{const controller=new AbortController();void load(controller.signal);return()=>controller.abort()},[load])
  // Hanya owner yang boleh mengubah; mengembalikan true bila tersimpan supaya form tahu kapan menutup status ubah.
  const change=async(patch:Partial<CheckoutSettings>,message:string)=>{
    if(!token||user?.role!=='owner'||busy)return false
    setBusy(true)
    try{const {data}=await updateCheckoutSettings(token,patch);setSettings(data);toast.success(message);return true}
    catch(error){toast.error(errorMessage(error));return false}
    finally{setBusy(false)}
  }
  return {settings,loading,busy,error,isOwner:user?.role==='owner',change,retry:()=>void load()}
}
const PageContext=createContext<ReturnType<typeof useSettings>|null>(null)
const PageContextProvider=({children}:{children:ReactNode})=><PageContext.Provider value={useSettings()}>{children}</PageContext.Provider>
export const usePageContext=()=>{const value=useContext(PageContext);if(!value)throw new Error('Settings provider required');return value}
export default PageContextProvider
