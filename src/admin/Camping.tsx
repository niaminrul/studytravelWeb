import FormInput from '@/form/FormInput';
import FormTextArae from '@/form/FormTextArae';
import { useForm } from 'react-hook-form'
import type {SubmitHandler} from 'react-hook-form'
import {z} from 'zod/v4'
import { zodResolver } from '@hookform/resolvers/zod';
import FormButtom from '@/form/FormButtom';
import FormCategories from '@/form/FormCategories';
import MainMap from '@/map/MainMap';
import { campingSchema} from '@/utils/schema'
import { useAuth } from '@clerk/clerk-react';
import { apiCamping } from '@/api/apiCamping';
import FormUpload from '@/form/FormUpload';
import { createAlert } from '@/utils/createAlert';


const Camping = () => { 

   type IValueSchema = z.infer<typeof campingSchema>;

    const {register,handleSubmit,formState ,setValue} = useForm< IValueSchema  >({
      resolver : zodResolver(campingSchema ),

    })
     const { getToken,userId,isLoaded }  = useAuth() 
    const {errors,isSubmitting} = formState 

    const onSubmit: SubmitHandler<IValueSchema > = async (data) => {
        await new Promise ((resolve)=> setTimeout(resolve,3000) ) 
         const token = await getToken()
         if (!token)
          {
            console.error('Token is missing')
            alert('Please login to create a camping')
            return
          }
          if (!userId) {
              console.error('User ID is missing');
              return;
            }
             console.log(data)
             console.log(isSubmitting)

             try{
                await apiCamping(data, token, userId)
                createAlert('success', 'Success', 'Camping created successfully', 3000) 
             }catch(error){
               createAlert('error','Error','Failed to create camping',3000)
             }
                  
        
    }
     if (!isLoaded) {
       return <div>Loading...</div>;
  }
    
     

 
  return (
    <section>
      <h1 className="capitalize text-2xl font-semibold">
        create camping
      </h1>
      <div className=" border p-8 rounded-md ">
         <form onSubmit={handleSubmit(onSubmit)} className='grid grid-cols-1 md:grid-cols-1  gap-4 ' >
             <div className=  'grid grid-cols-1 md:grid-cols-2  gap-4' >
                <FormInput register={register} name='title' type='text' placeholder='Input Your Title'  errors={errors} />
                <FormInput register={register} name='price' type='number' placeholder='Input Your Price'errors={errors}/>
                <FormTextArae register={register} name='description' type='text' placeholder='Input Your Description'errors={errors} />
                <div>
                   <FormCategories register={register} name='categegories' setValue={setValue} />
                   <FormUpload setValue={setValue}/>
                </div>
                
             </div>
                 <MainMap register={register}  setValue={setValue} location={[14,104]} />
             <FormButtom isSubmitting={isSubmitting} text='submit' type='submit'/>
           
         </form>
      </div>
      
    </section>
  )
}

export default Camping
