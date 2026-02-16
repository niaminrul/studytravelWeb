
import { create ,type StateCreator  } from 'zustand'

type Booking = {
      campingId: number;
      price: number;
      booking : any[];
      range: any;
      setCalenda:(range:any)=> Promise<void>;
      setCampingId:(campingId:number)=> Promise<void>;
      setPrice:(price: number )=> Promise<void>;
}
const bookingStore: StateCreator<Booking>=(set)=>({
      campingId: 0 ,
      price : 0,
      booking:[],
      range: undefined,
      setCalenda : async (range)=>{
            set({range:range})
      },
      setCampingId: async (campingId)=> {
            set({campingId:campingId})
      },
       setPrice: async (price)=> {
            set({price:price})
      },
})
export const useBookingStore= create<Booking>(bookingStore)