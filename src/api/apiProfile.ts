import axios from  'axios'

type Idata ={
    firstName : string;
    lastName : string
}

export const apiProfile = async(data:Idata, token:string | null ,userId:string)=>{
           await new Promise ((resolve)=> setTimeout(resolve,3000) ) 
            try {
            const payload = { ...data, token ,userId};
            const res =  await  axios.post(`http://localhost:5000/api/profile/`, payload,{
                headers : {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(payload)
            console.log(res.data)
            alert('Profile created successfully')

            }catch (error){
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error)
                }
            }
}
