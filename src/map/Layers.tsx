import { LayersControl , TileLayer} from "react-leaflet"


const Layers = () => {
  
  return (
    <LayersControl>
        <LayersControl.BaseLayer  checked name="OpenStreetMap">
            <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
             />    
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer  checked name="Satellite">
            <TileLayer
            attribution= 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
            url=" https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
             />    
        </LayersControl.BaseLayer>
       
    </LayersControl>
  )
}

export default Layers
