import { ChartSplineIcon, DollarSignIcon, TextSearchIcon} from 'lucide-react'
import { Sidebar as UISidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, 
SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar'
import Logo from '@/components/logo'
import Link from 'next/link'

const Sidebar = () => {

  return (
    <UISidebar className=''>
      <SidebarContent className='p-4'>
        {/* logo */}
        <SidebarGroup className='px-3.5'>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem> 
                <Link href="/">
                  <Logo/> 
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* pages */}
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* expenses & income */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/">
                    <ChartSplineIcon /> <span>Expenses & Income</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {/* fraud detection */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/frauddetection">
                    <TextSearchIcon /> <span>Fraud Detection</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* transactions */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/categorization">
                    <DollarSignIcon /> <span>Categorization</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>


    </UISidebar>
  )
}

export default Sidebar