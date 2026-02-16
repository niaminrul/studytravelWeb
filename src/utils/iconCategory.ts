import {
    Tent,
    House,
    Mountain,
    Store,
    Utensils,
    Hotel,
    Bed,
  } from "lucide-react";
 
  import type { LucideIcon} from 'lucide-react';
  
 export interface Icategories {
     label:string;
     icon: LucideIcon;
  }
  
  export const categories :Icategories[]  = [
    {
      label: "camping",
      icon: Tent,
    },
    {
      label: "house",
      icon: House,
    },
    {
      label: "hotel",
      icon: Hotel,
    },
    {
      label: "hostel",
      icon: Bed,
    },
    {
      label: "moutain",
      icon: Mountain,
    },
    {
      label: "store",
      icon: Store,
    },
    {
      label: "food",
      icon: Utensils,
    },
  ];