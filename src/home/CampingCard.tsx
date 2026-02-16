type Landmark = {
      id: string;
      title: string;
      description: string;
      lat: number;
      lng: number;
      price: number;
      categegories: string;  
      createdAt: string;    
      updatedAt: string;     
      profileId: string;
      secure_url:any;
      public_id:any;
}
import { motion } from "motion/react"
import { Link } from "react-router";

const CampingCard = ({ camping }: { camping: Landmark }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale:0.1,
        rotate:10
        
      }}
      animate={{
         opacity:1,
         scale:1,
         rotate:0
         
      }}
      transition={{
        duration:0.3
      }}

    >
    <Link to={`camping/${camping.id}`}>
      <article className="hover:scale-105 hover:duration-300 shadow-md p-2 rounded-md">
        <div className="h-[300px] rounded-md mb-2 ">
            <img src={camping.secure_url} 
             className="w-full h-full object-cover rounded-md "
             />
        </div>
        <div>
            <h3 className="text-xl font-semibold">{camping.title}</h3>
        </div>
        <p className="text-gray-500">{camping.description}</p>
        <div className="flex justify-between">
            <p className="font-semibold"> ราคา:{camping.price}</p>
            <p>{camping.lat.toFixed(4)},{camping.lng.toFixed(4)}</p>
        </div>
      </article>
    </Link>
    </motion.div>
  )
}

export default CampingCard