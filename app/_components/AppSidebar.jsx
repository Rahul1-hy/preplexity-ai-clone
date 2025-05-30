import React from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from 'next/image'
import { Compass, GalleryHorizontalEnd, LogIn, Search } from 'lucide-react'
const MenuOption=[
    {
        title: 'Home',
        icon: Search,
        href: '/'
    },
     {
        title: 'Discover',
        icon: Compass,
        href: '/'
    },
     {
        title: 'Libarary',
        icon: GalleryHorizontalEnd,
        href: '/'
    },
     {
        title: 'SingIn',
        icon: LogIn,
        href: '/'
    }
    
]
function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className='bg-accent flex items-center my-5'>
        <Image src={'/logo.png'} alt='logo' width={150} height={140} />
        </SidebarHeader>
      <SidebarContent className='bg-accent'>
        <SidebarGroup />
        <SidebarMenu>
            {MenuOption.map((menu, index) =>(
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <a href={menu.href}>
                            <menu.icon/>
                            <span>{menu.title}</span>
                        </a>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}

export default AppSidebar