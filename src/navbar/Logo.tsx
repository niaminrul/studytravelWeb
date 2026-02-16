import { Button } from "@/components/ui/button"
import { Link } from "react-router"


const Logo = () => {
  return (
    <div>
       <Button asChild >
         <Link to={"/"}> Logo </Link> 
        </Button>
    </div>
  )
}

export default Logo
