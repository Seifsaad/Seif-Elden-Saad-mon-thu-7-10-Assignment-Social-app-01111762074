import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  DropdownItem,
  DropdownTrigger,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { authContext } from "../../context/AuthContext";
import { useQueryClient } from '@tanstack/react-query';
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};
  
export default function MyNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {userToken , clearUserToken}=useContext(authContext)
  const isAuthenticated = !!userToken
  const menuItems = isAuthenticated ?[
    "Home",
    "Profile",
  ]:["Register","Login"];
  const navigate =useNavigate()

  const queryClient= useQueryClient()
  function handleRefresh() {
    queryClient.invalidateQueries()
  }

  function handleLogout() {
    localStorage.removeItem("tkn");
    clearUserToken()
    navigate("/login")
  }
  function getMyProfile() {
  return axios.get(`https://route-posts.routemisr.com/users/profile-data`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("tkn")}` },
  });
}
  const { data: profileData } = useQuery({
  queryKey: ["myProfile"],   
  queryFn: getMyProfile,
  enabled: isAuthenticated, 
  select: (res) => res.data.data.user,
});


  return (
    <Navbar onMenuOpenChange={setIsMenuOpen} className="bg-linear-to-b from-cyan-200 to-cyan-500 " >
      <NavbarBrand>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <Link className="flex items-center gap-2" to="/home" onClick={handleRefresh} >
        <AcmeLogo />
        <p className="font-bold text-inherit">Social-App</p>
        </Link>
      </NavbarBrand>


      <NavbarContent as="div" justify="end">
              <NavbarContent className="hidden sm:flex gap-4" justify="center">
                {isAuthenticated &&         <NavbarItem>
          <NavLink onClick={handleRefresh} to="/home">
            Home
          </NavLink>
        </NavbarItem>
}
        {!isAuthenticated &&<>
                <NavbarItem>
          <NavLink aria-current="page"  to="/register">
            Register
          </NavLink>
        </NavbarItem>
        <NavbarItem>
          <NavLink  to="/login">
            Login
          </NavLink>
        </NavbarItem>

        </> }
      </NavbarContent>

          {isAuthenticated && <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="primary"
              name={profileData?.name}
              size="sm"
              src={profileData?.photo}
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="settings">
              <Link className="block" to={"/profile"}>Profile</Link>
            </DropdownItem>
            <DropdownItem onClick={handleLogout} key="logout" color="danger">
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>}
        
      </NavbarContent>
      <NavbarMenu>
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              className="w-full"
              to={item}
              size="lg"
            >
              {item}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}
