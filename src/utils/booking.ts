

export  const calNights =(checkIn:Date,checkOut:Date)=>{
      const milliDay = checkIn.getTime() - checkOut.getTime() 
      const diffDay = Math.abs(milliDay / (1000*60*60*24))
      return diffDay
 }
export const calTolal =(checkIn:Date,checkOut:Date,price:number)=>{
    if(!checkIn || !checkOut) return
    const totalNights = calNights(checkIn,checkOut)
    const total = totalNights * price
    return {total,totalNights}
 }
 