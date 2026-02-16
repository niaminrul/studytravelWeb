import { Button } from "@/components/ui/button";
import FormButtom from "@/form/FormButtom"
import { useBookingStore } from "@/store/bookingStore"
import { SignInButton, useAuth } from '@clerk/clerk-react';
import { useParams } from "react-router";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4'
import { bookingSchema } from '@/utils/schema'
import { useForm } from 'react-hook-form'
import { useEffect } from "react";
import type { SubmitHandler } from 'react-hook-form'
import { createAlert } from '@/utils/createAlert';
import { apiCreateBooking } from '@/api/apiBooking';
import { useNavigate } from "react-router";

const BookingConfirm = () => {
  const { id } = useParams()
  const range = useBookingStore((state) => state.range)
  const campingId = useBookingStore((state) => state.campingId)
  const checkIn = range?.from
  const checkOut = range?.to

  type IValueSchema = z.infer<typeof bookingSchema>;

  const { handleSubmit, formState, setValue, register } = useForm<IValueSchema>({
    resolver: zodResolver(bookingSchema),
    mode: 'onSubmit',
    defaultValues: {
      checkIn: checkIn || new Date(),
      checkOut: checkOut || new Date(),
      campingId: campingId || 0
    }
  })

  const { isSubmitting, errors } = formState
  const { getToken, userId, isLoaded } = useAuth()
  const navigate = useNavigate()

  // Update form values when range or campingId changes
  useEffect(() => {
    if (campingId) setValue("campingId", campingId)
    if (checkIn) setValue("checkIn", checkIn)
    if (checkOut) setValue("checkOut", checkOut)
  }, [campingId, checkIn, checkOut, setValue])

  const onSubmit: SubmitHandler<IValueSchema> = async (value) => {
    console.log('Form values:', value)
    try {
      const token = await getToken()
      if (!token) {
        console.error('Token is missing')
        createAlert('error', 'Error', 'Please login to create a booking', 3000)
        return
      }

      if (!userId) {
        console.error('User ID is missing');
        return;
      }

      console.log('Submitting booking:', value)
      const res = await apiCreateBooking(value, token, userId)
      console.log(res.result)
      navigate(`/booking/${res.result.id}`)
      createAlert('success', 'Success', 'Booking created successfully', 3000)
    } catch (error) {
      console.error('Booking error:', error)
      createAlert('error', 'Error', 'Failed to create booking', 3000)
    }
  }

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!userId) {
    return (
      <div>
        <SignInButton
         mode="modal"
         forceRedirectUrl={`/camping/${id}`}
         >
          <Button>Sign In</Button>
          
        </SignInButton>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Hidden inputs สำหรับเก็บค่า */}
      <input type="hidden" {...register("campingId")} />
      <input type="hidden" {...register("checkIn")} />
      <input type="hidden" {...register("checkOut")} />

      {/* แสดงข้อมูลเพื่อ debug */}
      {/* <div className="space-y-2">
        <p>Camping ID: {campingId}</p>
        <p>Check In: {checkIn?.toLocaleDateString()}</p>
        <p>Check Out: {checkOut?.toLocaleDateString()}</p>
      </div> */}

      {/* แสดง errors ถ้ามี */}
      {errors.campingId && <p className="text-red-500">{errors.campingId.message}</p>}
      {errors.checkIn && <p className="text-red-500">{errors.checkIn.message}</p>}
      {errors.checkOut && <p className="text-red-500">{errors.checkOut.message}</p>}

      <FormButtom 
        text="Confirm Booking" 
        isSubmitting={isSubmitting}
        type="submit"
      />
    </form>
  )
}

export default BookingConfirm