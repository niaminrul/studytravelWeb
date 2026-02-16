import type { UseFormRegister,UseFormSetValue } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from '@/components/ui/label';
import { categories } from '@/utils/iconCategory';


interface IValue {
  title: string;
  price: number;
  description: string;
  categegories:string;
  lat : number;
  lng : number;
  secure_url:any;
  public_id: any;
  
}
interface ICategoriesprop {
    register: UseFormRegister<IValue>;
    name: keyof IValue;
    setValue: UseFormSetValue<IValue>;
    
}

const FormCategories = ({name, register,setValue}:ICategoriesprop ) => {
  return ( 
    <div className='mb-2'>  
    <input hidden {...register(name)}/>
    <Label className='capitalize'>{name}</Label>
      <Select onValueChange={(value)=>setValue(name,value)} required >
           <SelectTrigger className="w-[180px] mt-[10px] ">
              <SelectValue placeholder="Pleas Select Category" />
           </SelectTrigger>
          <SelectContent>
             {categories.map((item)=>{
                 return (
                   <SelectItem value={item.label} key={item.label}> {<item.icon /> } <span className='capitalize'>{item.label}</span> </SelectItem>
                 )
             }) }
             
         </SelectContent>
  </Select>
    </div>
    
  )
}

export default FormCategories
