import DropdownListMane from "./DropdownListMane"
import Logo from "./Logo"
import SearchBar from "./SearchBar"


const Navbar = () => {
  return (
    <nav>
        <div className="flex flex-col justify-between items-center
         sm:flex-row py-4 gap-4">
           <Logo/>
           <SearchBar/>
           <DropdownListMane/>
        </div>
       
    </nav>
  )
}

export default Navbar
