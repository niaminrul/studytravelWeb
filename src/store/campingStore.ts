import { create, type StateCreator } from 'zustand'
import { listCamping, listCampingDetail } from '@/api/apiCamping';

type Landmark = {
      id: string;
      title: string;
      description: string;
      lat: number;
      lng: number;
      price: number;
      categegories: string;  
      createdAt: string;    
      updatedAt: string;     
      profileId: string;
      secure_url:any;
      public_id:any;
}

type CampingState ={
    campingList:Landmark[];
    capingDetail : Landmark;  
    fetchCampinfList:()=> Promise<void>;
    fetchCampingDetail:(id:string)=>Promise<void>;
}

const campingStore: StateCreator<CampingState> = (set) => ({
    campingList:[],
    capingDetail: null as unknown as Landmark,
    fetchCampinfList : async () =>{
        try {
            const res = await listCamping();
            console.log(res)
            set({campingList:res.result})

        } catch (error) {
            console.error(error);
        }
    },
    fetchCampingDetail:async (id:string)=> {
        try {
            const res = await listCampingDetail(id)
            console.log(res)
            set({capingDetail:res.result})

        } catch (error) {
            console.error(error);
        }
    }
})

export const useCampingStore = create<CampingState>(campingStore)
