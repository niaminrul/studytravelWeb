import { useBookingStore } from "@/store/bookingStore"
import {
  Card,
  CardTitle,
} from "@/components/ui/card"
import { calTolal } from "@/utils/booking"
import BookingConfirm from "./BookingConfirm"



const BookingForm = () => {
   
   const price = useBookingStore((state)=>state.price)
   const range = useBookingStore((state)=>state.range)
   
   
   const checkIn = range?.from
   const checkOut = range?.to
   const result = calTolal(checkIn,checkOut,price)
  
   if(!range || ! checkIn || !checkOut) return null

  return (
    <div>
        <Card className="p-8">
          <CardTitle className="mb-4">สรุป</CardTitle>
          <p className="flex justify-between">
            <span> { ` ราคา ${price}  x ${result?.totalNights} คืน`} </span>
            <span>{result?.total} </span>
          </p>
        </Card>
        <BookingConfirm/>
    </div>
  )
}

export default BookingForm