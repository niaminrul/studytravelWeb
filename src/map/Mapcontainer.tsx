import { MapContainer,Marker,Popup} from 'react-leaflet'
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from 'react';
import { listCamping } from '@/api/apiCamping';
import Layers from './Layers';


const Mapcontainer = () => {
  
    type Landmark = {
      id: number;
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
 

    const [landmark,setLandmark] = useState<Landmark []>([])

    useEffect(()=>{
         hdlLandmark()
    },[])

    const hdlLandmark = async () => {
        try {
            const res = await listCamping();
             setLandmark(res.result);
             console.log(res)
        } catch (error) {
            console.error(error);
        }

        
    }

  return (
    <div>
        
        <MapContainer
           center={[13,103]}
           zoom={7}
           scrollWheelZoom={true}
           className='h-[50vh] rounded-md'
           >
          {/* <TileLayer
               attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
           />
          */}
           <Layers/>
           {landmark.map((item,index)=>{
            return (
              
                    <Marker key={index} position={[item.lat, item.lng]}>
                       <Popup>
                        {item.title} <br /> {item.description}
                        <br />  {item.secure_url}
                       </Popup>
                   </Marker>
          )
      })}
      
  </MapContainer>

      


    </div>
  )
}

export default Mapcontainer
