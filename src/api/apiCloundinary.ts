import axios from  'axios'


export const createImage = async(  token:string | null,image:any)=>{ 
            try {
            
            const res =  await  axios.post(`http://localhost:5000/api/createimage/`, {image},{
                headers : {
                    Authorization: `Bearer ${token}`
                }
            });
            
            console.log(res.data)
            alert(' created successfully')
            return res.data
            
            }catch (error){
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error)
                }
            }
}
