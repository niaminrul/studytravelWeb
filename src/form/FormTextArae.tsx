
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { UseFormRegister} from 'react-hook-form'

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


interface FormInputsProps {
    register: UseFormRegister<IValue> ;
     name:  keyof IValue ; 
     type: string |'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
     placeholder: string;
     errors:any
}

const FormTextArae = ({register,name, placeholder,errors}:FormInputsProps) => {
  return (
    <div className=   'gap-[10px]  mt-4' >
         <Label >{name}</Label>
         <Textarea className={`${errors[name] && "border-red-500"}  mt-[10px]`} {...register(name)} placeholder={ placeholder} rows={10} />
         {errors[name] && (<p className='text-red-400'>{errors[name].message} </p>) }
    </div>
  )
}

export default FormTextArae
