
import { useEffect} from 'react';
import CampingCard from './CampingCard';
import { useCampingStore } from '@/store/campingStore';



const CampingList = () => {

     const campingList = useCampingStore((state=>state.campingList))
     const fetchCampinfList= useCampingStore((state=>state.fetchCampinfList))

     useEffect(()=>{
        fetchCampinfList()
     },[])

  return (
    <section className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-4  '>
        {campingList.map((item)=>{
            return(
                <CampingCard  key={item.id} camping={item}/>
            )
        })}
    </section>
  )
}

export default CampingList