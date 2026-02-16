
import BookkingCalendar from "./BookkingCalendar"
import BookingForm from "./BookingForm"
import { useBookingStore } from "@/store/bookingStore"


type BookingContainerProps = {
     campingId: number ;
     price : number;
     booking? : any[];
}
const BookingContainer = ({campingId,price, booking}:BookingContainerProps) => {
  console.log({campingId,price, booking})
  const setCampingId = useBookingStore((state)=>state.setCampingId)
  const setPrice = useBookingStore((state)=>state.setPrice)
  setCampingId(campingId)
  setPrice(price)
  return (
    <div className="flex flex-col mb-8">
        <BookkingCalendar/>
        <BookingForm/>
    </div>
  )
}

export default BookingContainer