import type { UseFormRegister} from 'react-hook-form'

type FormInputsProps = {  
    name: string;
    type: string;
    placeholder?: string;
    register: UseFormRegister<any>; 
    errors: any;
     
}


const FormInputBooking = () => {
  return (
    <div>FormInputBooking</div>
  )
}

export default FormInputBooking