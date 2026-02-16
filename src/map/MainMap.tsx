import { MapContainer, Marker, TileLayer,Popup,useMapEvents } from 'react-leaflet'
import "leaflet/dist/leaflet.css";
import { useState } from 'react';
import { LatLng } from 'leaflet';
import type { UseFormRegister,UseFormSetValue} from 'react-hook-form'

interface ILocationprop {
  position: LatLng | null;
  setPosition: (latlng: LatLng) => void;
  setValue: (name: 'lat' | 'lng', value: number) => void;
}

const LocationMarker =({position,setPosition,setValue}:ILocationprop)=>{
      
       const map = useMapEvents({
      click(e) {
           setPosition(e.latlng)
           map.flyTo(e.latlng, map.getZoom())
           map.locate()
           setValue('lat', e.latlng.lat)
           setValue('lng', e.latlng.lng)
            },
    // locationfound(e) {
    //    setPosition(e.latlng)
    //   map.flyTo(e.latlng, map.getZoom())
    // },
  })
    return position === null ? null : (
    <Marker position={position}>
      <Popup>You are here</Popup>
    </Marker>
  )
  }
interface IValue {
  title: string;
  price: number;
  description: string;
  categegories:string;
  lat : number;
  lng : number;
  secure_url:any;
  public_id:any;
  
  
}

interface IMainmapProp {
     register: UseFormRegister<IValue> ;
     location? : [number,number] ;
     setValue: UseFormSetValue<IValue>;
}
 

const MainMap = ({register,location, setValue}:IMainmapProp) => {

   const DEFAULT_LOCATION: [number, number] = [13, 100]
   const locationData =  location  || DEFAULT_LOCATION
    const [position, setPosition] = useState<LatLng | null>(null)
  return (
    <div>
      <input {...register('lat')}  value={position ? position.lat : ""  }/>
      <input {...register('lng')}  value={position ? position.lng : "" } />
      <h1 className='font-semibold mt-4'> Where  are you? </h1>
      <MapContainer 
        center={locationData }
        zoom={7} 
        scrollWheelZoom={true}
        className='h-[50vh] w-auto rounded-md z-0'  
        >
        {location && <Marker position={location} />}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
         />
      
       <LocationMarker position={position}  setPosition={setPosition} setValue={setValue} />
      </MapContainer>

      
    </div>
  )
}


export default MainMap
