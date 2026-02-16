import { Calendar } from "@/components/ui/calendar"
import { useEffect, useState } from "react"
import type { DateRange } from "react-day-picker"
import { useBookingStore } from "@/store/bookingStore"

const defaultSelectd : DateRange={
    from: undefined,
    to: undefined
}
const BookkingCalendar = () => {
  const [range, setRange] = useState<DateRange | undefined>(defaultSelectd )
  const  setCalenda = useBookingStore((state)=>state.setCalenda)
  
   useEffect(()=>{
      setCalenda(range)
   },[range])
  return (
    <div>
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          // disabled ={range}
          className="rounde-md border"
        />
    </div>
  )
}

export default BookkingCalendar