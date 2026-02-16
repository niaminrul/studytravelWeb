import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"


type Breadcrunsprops = {
      name:string
}

const Breadcruns = ({ name }: Breadcrunsprops) => {
  return (
    <Breadcrumb>
      <BreadcrumbList>

         <BreadcrumbItem>
           <BreadcrumbLink href="/">Home</BreadcrumbLink>
         </BreadcrumbItem>

         <BreadcrumbSeparator />


       <BreadcrumbItem>
         <BreadcrumbPage>{name}</BreadcrumbPage>
       </BreadcrumbItem>

      </BreadcrumbList>

  </Breadcrumb>
  )
}

export default Breadcruns