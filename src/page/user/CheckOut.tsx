import {loadStripe} from '@stripe/stripe-js';
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout
} from '@stripe/react-stripe-js';
import { useParams } from 'react-router';
import { useAuth } from '@clerk/clerk-react';
import { apiCheckOut } from '@/api/apiBooking';

const stripePromise = loadStripe("pk_test_51QvJilFLnr3S9rpYMNg0qMljRXk6mI6VvtVYGEm8uHbYXAtud3pEVF5uKMMvFpUDIFPsMWsIoobwSvi05i2KP5ht00ok3zbH4a")
const CheckOut = () => {
  const {id} = useParams()
  const {getToken} = useAuth()
  
  const fetchClientSecret = async () => {
       if (!id) return;
       const  bookingId = Number(id)
       const token = await getToken()
       const res = await apiCheckOut( bookingId,token)
       return res.clientSeceret
  }
  const options = {fetchClientSecret}; 

  return (
      <div id="checkout">
           <EmbeddedCheckoutProvider
             stripe={stripePromise}
             options={options}
           >
             <EmbeddedCheckout />
           </EmbeddedCheckoutProvider>
         </div>
  )
}

export default CheckOut