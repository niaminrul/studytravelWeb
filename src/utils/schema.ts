import {z} from 'zod/v4'

export const campingSchema = z.object({
  title: z.string().min(2, "Title must be more than 2 charactor"),
  price: z.coerce.number<number>().min(0, "Price must be a positive number"),
  description: z.string().max(1000, "Description must be less than 1000 character"),
  categegories : z.string(),
  lat : z.coerce.number<number>(),
  lng : z.coerce.number<number>(),
  secure_url:z.any(),
  public_id: z.any()

});

export const profileSchema = z.object({
  firstName:z.string()
  .min(2, "First name must be more than 2 charactor")
  .max(30,"First name be less than 30 charactor"),
  lastName:z.string()
  .min(2, "Last name be more than 2 charactor")
  .max(30,"Last name be less than 30 charactor")
});

export const bookingSchema = z.object({
   checkIn : z.date(),
   checkOut : z.date(),
   campingId  : z.number() 

})
