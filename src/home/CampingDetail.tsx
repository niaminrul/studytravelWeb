import Breadcruns from "@/form/Breadcruns"
import Description from "@/form/Description"
import ImageContainer from "@/form/ImageContainer"
import MainMap from "@/map/MainMap"
import { useCampingStore } from "@/store/campingStore"
import { useEffect } from "react"
import { useParams } from "react-router"
import { useForm } from 'react-hook-form'
import { campingSchema } from '@/utils/schema'
import { z } from 'zod/v4'
import { zodResolver } from '@hookform/resolvers/zod';
import BookingContainer from "@/booking/BookingContainer"


const CampingDetail = () => {
    type IValueSchema = z.infer<typeof campingSchema>;

    const { register, setValue } = useForm<IValueSchema>({
        resolver: zodResolver(campingSchema),
    })
    
    const { id } = useParams<{ id: string }>()
    const capingDetail = useCampingStore((state) => state.capingDetail)
    const fetchCampingDetail = useCampingStore((state) => state.fetchCampingDetail)
  
    console.log(capingDetail)

    useEffect(() => {
        if (id) {
            fetchCampingDetail(id)
           
        }
    }, [id, fetchCampingDetail])
    
    // เพิ่มการตรวจสอบก่อน render
    if (!capingDetail) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                    <p className="text-lg">กำลังโหลดข้อมูล...</p>
                </div>
            </div>
        )
         
    }

    return (
        <>
            <Breadcruns name={capingDetail.title} />

            <header className="flex items-center justify-between mt-4 mb-4">
                <h1 className="flex text-4xl font-bold">{capingDetail.title}</h1>
                <div className="flex gap-2">
                    <p>Share</p>
                    <p>Favorite</p>
                </div>
            </header>

            <ImageContainer
                name={capingDetail.title}
                imageUrl={capingDetail.secure_url}
            />

            <section className="lg:grid lg:grid-cols-12 gap-x-12 mt-12 ">
                <div className="lg:col-span-20 w-full">
                    <Description description={capingDetail.description} />
                    <MainMap
                    register={register}
                    setValue={setValue}
                    location={[capingDetail.lat, capingDetail.lng]}
                />
                </div>

                
                <div className="lg:col-span-8 flex flex-col items-center">
                  <BookingContainer
                     campingId= {capingDetail.id}
                     price={capingDetail.price}
                     booking={[]}
                  />
                </div>
            </section>

        </>
    )
}

export default CampingDetail