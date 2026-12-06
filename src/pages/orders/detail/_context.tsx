import {createContext,useCallback,useContext,useEffect,useRef,useState,type ReactNode} from 'react'
import {useParams} from 'react-router'
import {toast} from 'sonner'
import {useAppContext} from '@/app-context'
import {getOrder,getPaymentProof,transitionOrder} from '@/services/order'
import type {OrderDetail,OrderTransition,PaymentProof} from '@/types/order'
import {errorMessage} from '@/utils/error'
const useOrderDetail=()=>{
  const {number=''}=useParams()
  const {session}=useAppContext()
  const token=session?.access_token
  const [order,setOrder]=useState<OrderDetail|null>(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [action,setAction]=useState<OrderTransition['status']|null>(null)
  const [note,setNote]=useState('')
  const [trackingNumber,setTrackingNumber]=useState('')
  const [busy,setBusy]=useState(false)
  const [proof,setProof]=useState<PaymentProof|null>(null)
  const [proofError,setProofError]=useState('')
  const locked=useRef(false)
  const load=useCallback(async(signal?:AbortSignal)=>{
    if(!token)return
    setLoading(true);setError('')
    try{const {data}=await getOrder(token,number,signal);if(!signal?.aborted)setOrder(data.order)}
    catch(error){if(!signal?.aborted)setError(errorMessage(error))}
    finally{if(!signal?.aborted)setLoading(false)}
  },[token,number])
  useEffect(()=>{const controller=new AbortController();void load(controller.signal);return()=>controller.abort()},[load])
  const hasProof=order?.hasPaymentProof??false
  useEffect(()=>{
    if(!token||!hasProof){setProof(null);setProofError('');return}
    const controller=new AbortController()
    const run=async()=>{
      setProofError('')
      try{const {data}=await getPaymentProof(token,number,controller.signal);if(!controller.signal.aborted)setProof(data)}
      catch(error){if(!controller.signal.aborted)setProofError(errorMessage(error))}
    }
    void run()
    return()=>controller.abort()
  },[token,number,hasProof])
  const chooseAction=(value:OrderTransition['status'])=>{setNote('');setTrackingNumber('');setAction(value)}
  const save=async()=>{
    if(!token||!action||locked.current)return
    if(action==='shipped'&&!trackingNumber.trim()){toast.error('Isi nomor resi.');return}
    if(action==='cancelled'&&!note.trim()){toast.error('Isi alasan pembatalan.');return}
    locked.current=true;setBusy(true)
    try{const {data}=await transitionOrder(token,number,{status:action,note,trackingNumber:trackingNumber||undefined});setOrder(data.order);setAction(null);toast.success('Status pesanan diperbarui.')}
    catch(error){toast.error(errorMessage(error))}
    finally{locked.current=false;setBusy(false)}
  }
  return {order,proof,proofError,loading,error,retry:()=>void load(),action,setAction,chooseAction,note,setNote,trackingNumber,setTrackingNumber,busy,save}
}
const PageContext=createContext<ReturnType<typeof useOrderDetail>|null>(null)
const PageContextProvider=({children}:{children:ReactNode})=><PageContext.Provider value={useOrderDetail()}>{children}</PageContext.Provider>
export const usePageContext=()=>{const value=useContext(PageContext);if(!value)throw new Error('Order detail provider required');return value}
export default PageContextProvider
