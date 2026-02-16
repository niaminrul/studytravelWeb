import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';


import type { UseFormRegister} from 'react-hook-form'



type FormInputsProps = {  
    name: string;
    type: string;
    placeholder?: string;
    register: UseFormRegister<any>; 
    errors: any;
     
}

const FormInput = ({register,name,type,placeholder,errors}:FormInputsProps) => {
   console.log(errors)
  return (
   
              <div className='grid md:grid-cols-2 gap-4 mt-4'>
                 <div>
                    <Label>{name}</Label>
                    <Input type={type}
                     {...register(name)}
                     placeholder= {placeholder}
                     className= {`${errors[name] && "border-red-500"} mt-[10px]   `} 
                      />
                      {errors[name] && (<p className='text-red-400'>{errors[name].message} </p>) }
                 </div>
             </div>
         
  )
}

export default FormInput
