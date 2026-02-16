import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'
import FormInput from '@/form/FormInput';
import FormButtom from '@/form/FormButtom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z} from 'zod/v4'
import { profileSchema} from '@/utils/schema'
import { useAuth } from '@clerk/clerk-react';
import { apiProfile } from '@/api/apiProfile';

const Profile = () => {
  
type IValueSchema = z.infer<typeof profileSchema>;
 

   const { register, handleSubmit, formState } = useForm<IValueSchema>({ 
       resolver : zodResolver(profileSchema ),
   })

    const { getToken,userId,isLoaded}  = useAuth() 
    

   const { errors, isSubmitting } = formState
 
   const onSubmit: SubmitHandler<IValueSchema> = async (data) => {
           const token = await getToken()
           if (!token){
              console.error('Token is missing')
              alert('Please login to create a profile')
              return
           }
           if (!userId) {
             console.error('User ID is missing');
             return;
           }
           await apiProfile(data, token, userId)
            
       }
       if (!isLoaded) {
       return <div>Loading...</div>;
  }

 
       

  return (
    <section>
       <h1 className='capitalize text-2xl font-semibold mb-4'>Create  profile</h1>
        <div className='border p-8 round-md'>
           <form onSubmit={handleSubmit(onSubmit)}>
              <div className='grid md:grid-cols-2 gap-4 mt-4'>
                <FormInput 
                   register={register}
                   name='firstName'
                   type='text'
                   placeholder='Enter your first name'
                   errors={errors}
                />

                <FormInput 
                   register={register}
                   name='lastName'
                   type='text'
                   placeholder='Enter your last name'
                   errors={errors}
                />

              </div>
              <div className='mt-4'>
                   <FormButtom   isSubmitting={isSubmitting} text='Create Profile' type='submit' />
              </div>
             
          </form>   
        </div>
       
    </section>
  )
}

export default Profile
