
interface ILink {
    href: string;
    label :string; 
}



export const links:ILink[] =[
    {
        href:'/',
        label : 'Home'
    },
    {
        href:'/about',
        label : 'About'
    },
    
    
]

export const adminLinks:ILink[] =[
    {
        href:'/',
        label : 'Home'
    },
    {
        href:'/about',
        label : 'About'
    },
    
    {
        href:'/profile',
        label : 'My Profile'
    },
    {
        href:'/admin/Camping',
        label : 'Camping'
    },
    
]