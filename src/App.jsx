import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"
import { NavbarToggle, DropdownDivider, DropdownItem, Avatar, DropdownHeader, Navbar, Dropdown, NavbarBrand, Sidebar, SidebarItem, SidebarItemGroup, SidebarItems, SidebarLogo } from "flowbite-react"
import { DarkThemeToggle } from "flowbite-react";
import { HiChartPie, HiShoppingBag} from "react-icons/hi"
import Dashboard from "./pages/Dashboard"
import Productos from "./pages/Productos"
import Perfil from "./pages/Perfil";
import { sidebarTheme } from "./themes/sidebarTheme"

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen dark:bg-gray-900">
        
        <Sidebar className="p-1" theme={sidebarTheme} aria-label="Sidebar">
          <SidebarLogo href="#">
            Mi Tienda
          </SidebarLogo>
          <SidebarItems>
            <SidebarItemGroup>
              <SidebarItem as={NavLink} to="/dashboard" icon={HiChartPie}>
                Dashboard
              </SidebarItem>
              <SidebarItem as={NavLink} to="/productos" icon={HiShoppingBag}>
                Productos
              </SidebarItem>
            </SidebarItemGroup>
          </SidebarItems>
          <DarkThemeToggle />
        </Sidebar>
        
        <main className="flex-1 bg-gray-50 dark:bg-gray-900">
          <Navbar>
            <NavbarBrand></NavbarBrand>
            <div className="flex md:order-2">
              <Dropdown
                arrowIcon={false}
                inline
                label={
                  <Avatar alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" rounded />
                }
              >
                <DropdownHeader>
                  <span className="block text-sm">Usuario estático</span>
                  <span className="block truncate text-sm font-medium">Proximamente</span>
                </DropdownHeader>
                <DropdownItem as={NavLink} to="/dashboard">Dashboard</DropdownItem>
                <DropdownItem as={NavLink} to="/Perfil">Perfil</DropdownItem>
                <DropdownDivider />
                <DropdownItem>Cerrar sesión</DropdownItem>
              </Dropdown>
              <NavbarToggle />
            </div>
          </Navbar>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/perfil" element={<Perfil />}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}