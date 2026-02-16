import { useAuth } from "@clerk/clerk-react"
import { Link } from "react-router"
import type { ReactNode } from "react"


const ProtectRouter = ({el}: {el: ReactNode}) => {
  const {isLoaded,isSignedIn} = useAuth()
  
  if(!isLoaded){
     return <h1>Loading...</h1>
  }
  if(!isSignedIn){
      return (
          <div className="flex w-screen h-screen item-center justify-center">
              <p>Access Denied!!!  Go to login <Link to="/">Home</Link> </p>
          </div>
      )
  }
  return el
}

export default ProtectRouter