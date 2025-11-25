"use client"
import Link from "next/link"
import { useState } from "react"
import {Home, Inbox, Search, Settings, ChevronDown } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"

export function AppSidebar() {
  const [openCities, setOpenCities] = useState(false)

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>proyecto</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/">
                    <Home className="w-4 h-4" />
                    <span>Inicio</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link  href="/proyecto/Contacto">


                    <Inbox className="w-4 h-4" />
                    <span>Contacto</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* --- Submenú de Ciudades --- */}
              <Collapsible open={openCities} onOpenChange={setOpenCities}>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton>
                    <div className="flex items-center justify-between w-full">
                      <span className="flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        Ciudades
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openCities ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent className="ml-6 mt-1 space-y-1">
                  <Link href="/proyecto/Ciudades/Bogota" className="block text-sm text-muted-foreground hover:text-foreground">
                    Bogotá
                  </Link>
                  <Link href="/proyecto/Ciudades/Medellin" className="block text-sm text-muted-foreground hover:text-foreground">
                    Medellín
                  </Link>
                  <Link href="/proyecto/Ciudades/Cali" className="block text-sm text-muted-foreground hover:text-foreground">
                    Cali
                  </Link>
                  <Link href="/proyecto/Ciudades/Barranquilla" className="block text-sm text-muted-foreground hover:text-foreground">
                    Barranquilla
                  </Link>
                   <Link href="/proyecto/Ciudades/Cartagena" className="block text-sm text-muted-foreground hover:text-foreground">
                    Cartagena
                   </Link>
                    <Link href="/proyecto/Ciudades/Santa_Marta" className="block text-sm text-muted-foreground hover:text-foreground">
                    Santa marta
                    </Link>
                  
                </CollapsibleContent>
              </Collapsible>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
