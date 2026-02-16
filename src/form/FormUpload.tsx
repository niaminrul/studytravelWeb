import { Input } from "@/components/ui/input"
import { Label } from "@radix-ui/react-label"
import type React from "react"
import {resizeFile} from  '@/utils/resizer'
import {createImage} from '@/api/apiCloundinary'
import { useAuth } from '@clerk/clerk-react';
import { useState } from "react"
import { RotateCw } from "lucide-react"


interface IValue {
  title: string;
  price: number;
  description: string;
  categegories:string;
  lat : number;
  lng : number;
  secure_url:any,
  public_id:any
  
}
interface IFormUploadProp {
    setValue:(name : keyof IValue, value:any) => void
}

const FormUpload = ({setValue}:IFormUploadProp) => {
  const { getToken }  = useAuth() 
  const [isLoading,setLoading] = useState(false)
  const hdChange = async(e: React.ChangeEvent<HTMLInputElement>) => {
    setLoading(true)
    const file = e.target.files && e.target.files[0];
    
    if(!file) return
    try{
      const image = await resizeFile(file)
      const token = await getToken()
      const res =  await createImage(token,image)
      console.log(res)
      setValue("secure_url", res.secure_url)
      setValue("public_id",res.public_id)
      setLoading(false)
      
    }catch(error){
      console.log(error)
    }
  }
  return (
    <div>
       <Label>Upload Image  </Label>
       <div className ='flex items-center gap-2'>
         <Input
           type="file"
           onChange={hdChange}
         />
         { isLoading && <RotateCw className="animate-spin" />}
       </div>
    </div>
  )
}

export default FormUpload
