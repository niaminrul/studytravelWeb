import axios from  'axios'

type Idata ={
    checkIn : Date;
    checkOut : Date;
    campingId : number;
 }

export const apiCreateBooking = async(data:Idata, token:string | null ,userId:string)=>{
           await new Promise ((resolve)=> setTimeout(resolve,3000) ) 
            try {
            const payload = { ...data, token ,userId};
            const res =  await  axios.post(`http://localhost:5000/api/booking/`, payload,{
                headers : {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(payload)
            console.log(res.data)
            return  res.data
          

            }catch (error){
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error)
                }
            }
}



export const apiCheckOut= async( bookingId:number, token:string | null )=>{
           await new Promise ((resolve)=> setTimeout(resolve,3000) ) 
            try {
            
            const res =  await  axios.post(`http://localhost:5000/api/checkout/`, {bookingId},{
                headers : {
                    Authorization: `Bearer ${token}`
                }
            });
          
            console.log(res.data)
            return  res.data
          

            }catch (error){
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error)
                }
            }
}
type IapiCheckOutStatus ={
     session_id : string;
 }

export const apiCheckOutStatus= async( session_id :IapiCheckOutStatus, token:string | null
    
 )=>{
           await new Promise ((resolve)=> setTimeout(resolve,3000) ) 
            try {
            const res =  await  axios.get(`http://localhost:5000/api/checkout-status/${session_id}`,
                {
                    
                    headers : {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            console.log(res.data)
            return  res.data
          

            }catch (error){
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error)
                }
            }
}