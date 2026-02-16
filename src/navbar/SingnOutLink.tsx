import { SignedIn,
         SignOutButton
        } 
        from '@clerk/clerk-react';
import { toast } from "sonner"


const SingnOutLink = () => {
   const handleLogOut =()=>{
         toast("Log Out เรียบร้อย",{
            description: "ขอบคุณที่ใช้บริการ",
        })
   }
  return (
    <div>
      <SignedIn>
        <SignOutButton redirectUrl='/'>
            <button onClick={handleLogOut} > Logout</button>
        </SignOutButton>
      </SignedIn>
    </div>
  )
}

export default SingnOutLink
