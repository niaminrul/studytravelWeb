import axios from  'axios'


type Idata ={
    title: string;
    price: number;
    description: string;
    categegories : string;
    lat : number;
    lng : number;
    secure_url:any;
    public_id:any;
}

export const apiCamping = async(data:Idata, token:string | null ,userId:string)=>{
           await new Promise ((resolve)=> setTimeout(resolve,3000) ) 
            try {
            const payload = { ...data, token ,userId};
            const res =  await  axios.post(`http://localhost:5000/api/camping/`, payload,{
                headers : {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(payload)
            console.log(res.data)
          

            }catch (error){
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error)
                }
            }
}

export const listCamping = async( )=>{
     try {
            
            const res =  await  axios.get(`http://localhost:5000/api/camping/`);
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
export const listCampingDetail = async(id:string )=>{
     try {
            
            const res =  await  axios.get(`http://localhost:5000/api/camping/${id}`);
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