
import Camping from "@/admin/Camping"
import DashBord from "@/admin/DashBord"
import Manage from "@/admin/Manage"
import Layout from "@/layouts/Layout"
import LayoutAdmin from "@/layouts/LayoutAdmin"
import AboutPage from "@/page/AboutPage"
import Profile from "@/page/admin/Profile"
import Home from "@/page/Home"
import PageNotFound from "@/page/PageNotFound"
import { BrowserRouter,Routes,Route} from "react-router"
import ProtectRouter from "./ProtectRouter"
import CampingDetail from "@/home/CampingDetail"
import CheckOut from "@/page/user/CheckOut"


const Approuter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/*Public*/}
         <Route path="/" element={<Layout/>} >
            <Route index element={<Home/>}/>
            <Route path="about" element={<AboutPage/>}/>
         </Route>

        {/* Private  Admin*/}
         <Route path="admin" element={<ProtectRouter el={<LayoutAdmin/>}  />} >
             <Route index element={<DashBord/>}/>
             <Route path="manage" element={<Manage/>}/>
             <Route path="camping" element={<Camping/>}/>

         </Route> 
         {/* Private  User*/}
           <Route element={<Layout/>}>
             <Route path="profile"  element={<Profile/>} />
             <Route path="camping/:id"  element={<CampingDetail/>} />
             <Route path="booking/:id" element ={<CheckOut/>}/>
           </Route>

         

         {/* Error */}
          <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default Approuter
