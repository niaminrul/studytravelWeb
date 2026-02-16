
type Descriptionprops = {
      description:string;
      
}
const Description = ({description }:Descriptionprops) => {
  return (
    <article className="mt-4">
        <p className="text-gray-700 font-light leading-loose">{description}</p>
    </article>
  )
}

export default Description