
import Swal, { type SweetAlertIcon } from 'sweetalert2'

export const createAlert =(icon:SweetAlertIcon,title:string,text:string,timer:number)=>{
    Swal.fire({
              icon,
              title,
              text,
              timer,
              
            })  
}