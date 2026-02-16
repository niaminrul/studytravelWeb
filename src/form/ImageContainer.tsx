
type ImageContainerprops = {
      name:string;
      imageUrl:string;
}


const ImageContainer = ({ name, imageUrl}:ImageContainerprops) => {
  return (
    <section className= "h-[300px] md:h-[500px] mt-2">
        
        <img 
         className="w-full h-full object-cover rounded-md"
         src={imageUrl} 
         alt={name}/>
    </section>
  )
}

export default ImageContainer