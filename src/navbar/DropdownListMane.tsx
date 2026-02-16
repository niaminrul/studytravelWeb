import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AlignLeft } from 'lucide-react'
import UserIcon from "./UserIcon"
import { Button } from "@/components/ui/button"
import {links,adminLinks} from "@/utils/link"
import { Link } from "react-router"
import { SignedIn,
         SignedOut,
         SignInButton, 
         SignUpButton,
        } 
        from '@clerk/clerk-react';
import SingnOutLink from "./SingnOutLink"

const DropdownListMane = () => {
  return (
     <DropdownMenu   >
        <DropdownMenuTrigger asChild >
            <Button variant={'outline'}>
              <AlignLeft/>
              <UserIcon/>
            </Button>
        </DropdownMenuTrigger>
         <DropdownMenuContent className =" z-500" >
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {/* {
                links.map((item,index)=> {
                    return(
                        <DropdownMenuItem key={index}>
                          <Link to={item.href}>{item.label}</Link>  
                        </DropdownMenuItem>
                    )
                })
            } */}
            <DropdownMenuSeparator/>
            <SignedOut>
            <DropdownMenuItem className="flex flex-col py-4 gap-4">
                 {/* ยังไม่ได้ล็อกอิน */}
                 {
                links.map((item,index)=> {
                    return(
                        <DropdownMenuItem key={index}>
                          <Link to={item.href}>{item.label}</Link>  
                        </DropdownMenuItem>
                    )
                  })
                }
                        <SignInButton mode='modal'>
                          <button> Login </button>
                       </SignInButton>
                      
             </DropdownMenuItem>
             <DropdownMenuItem >
                     <SignUpButton mode='modal'> 
                          <button>Register </button>
                     </SignUpButton>
             </DropdownMenuItem>
            </SignedOut>

            <DropdownMenuItem className="flex flex-col py-4 gap-4">
                   {/* ล็อกอินแล้ว */}
                   <SignedIn>
                    {/* <UserButton/>
                    <SignOutButton /> */}
                    {
                adminLinks.map((item,index)=> {
                    return(
                        <DropdownMenuItem key={index}>
                          <Link to={item.href}>{item.label}</Link>  
                        </DropdownMenuItem>
                    )
                })
            }
                    <SingnOutLink/>
                  </SignedIn>
            </DropdownMenuItem>
      
      
      
        </DropdownMenuContent>
     </DropdownMenu>
  )
}

export default DropdownListMane
