import React from "react";
import { NavLink } from "react-router-dom";
import { AiFillHome } from "react-icons/ai";
import { BiSolidCreditCard } from "react-icons/bi";
import { GiSpanner } from "react-icons/gi";
import { IoStatsChart } from "react-icons/io5";
import { BsQuestionLg } from "react-icons/bs";

interface MenuItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  setSidebarOpen: (open: boolean) => void;
}

const menuItems: MenuItem[] = [
  { name: "Dashboard", path: "/", icon: <AiFillHome /> },
  { name: "Tables", path: "/tables", icon: <IoStatsChart /> },
  { name: "Billing", path: "/billing", icon: <BiSolidCreditCard /> },
  { name: "Setting", path: "/setting", icon: <GiSpanner /> },
];

const accountPages: MenuItem[] = [
  { name: "Profile", path: "/profile", icon: <AiFillHome /> },
  { name: "Sign In", path: "/signin", icon: <IoStatsChart /> },
  { name: "Sign Up", path: "/signup", icon: <BiSolidCreditCard /> },
];

const Sidebar: React.FC<SidebarProps> = ({ setSidebarOpen }) => {
  const handleLinkClick = () => {
    setSidebarOpen(false);
  };

  return (
    <section className="w-auto h-full relative ">
      <div className="flex items-center w-full justify-center md:gap-[1.25vw] gap-4">
        <img
          src="/logo-creative-tim-black.png"
          alt="logo"
          className="md:w-[1.5vw] w-6"
        />
        <h2 className="text-black font-bold md:text-[1.5vw] text-2xl">
          PURITY UI
        </h2>
      </div>

      <div className="w-full md:h-[.15vw] h-[1px] bg-[linear-gradient(90deg,rgba(224,225,226,0)_0%,#E0E1E2_49.52%,rgba(224,225,226,0.15625)_99.04%)] md:my-[1.25vw] my-4"></div>

      <nav className="flex flex-col">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            end={item.path === "/"}
            onClick={handleLinkClick}
            className={({ isActive }) =>
              `flex items-center md:gap-[1vw] gap-3 md:px-[1vw] px-4 md:py-[.75vw] py-2 rounded-md transition-colors 
              ${isActive ? "bg-white shadow-md" : "hover:bg-gray-100"}`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`md:text-[1.2vw] text-lg md:p-[.45vw] p-1 rounded-md ${
                    isActive
                      ? "bg-[#4FD1C5] text-white"
                      : "bg-white text-[#4FD1C5]"
                  }`}
                >
                  {item.icon}
                </span>
                <h3 className="md:text-[1.25vw] text-xl text-black">
                  {item.name}
                </h3>
              </>
            )}
          </NavLink>
        ))}

        <h3 className="text-black md:text-[1.2vw] text-base md:py-[.4vw] py-2 font-bold">
          ACCOUNT PAGES
        </h3>

        {accountPages.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            end={item.path === "/"}
            onClick={handleLinkClick}
            className={({ isActive }) =>
              `flex items-center md:gap-[1vw] gap-3 md:px-[1vw] px-4 md:py-[.75vw] py-2 rounded-md transition-colors 
              ${isActive ? "bg-white shadow-md" : "hover:bg-gray-100"}`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`md:text-[1.2vw] text-lg md:p-[.45vw] p-1 rounded-md ${
                    isActive
                      ? "bg-[#4FD1C5] text-white"
                      : "bg-white text-[#4FD1C5]"
                  }`}
                >
                  {item.icon}
                </span>
                <h3 className="md:text-[1.25vw] text-xl text-black">
                  {item.name}
                </h3>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="bg-[url('Background.png')] md:mt-[1.25vw] bg-no-repeat bg-cover bottom-0 absolute aspect-square md:w-full w-[70%] md:left-0 left-[15%] rounded-xl md:p-[1.25vw] p-4">
        <div className="bg-white md:h-[3vw] h-10 aspect-square md:p-[.75vw] p-2 rounded-md">
          <BsQuestionLg className="bg-[#4FD1C5] md:text-[1.5vw] text-2xl text-white rounded-full" />
        </div>
        <h3 className="text-white md:text-[1.4vw] text-xl font-bold md:mt-[.75vw] mt-8">
          Need help?
        </h3>
        <p className="text-gray-200 md:text-[1vw] text-base">
          Please check our docs
        </p>
        <div className="bg-white md:text-[1vw] text-base md:mt-[.75vw] mt-6 text-center md:px-[1vw] px-3 md:py-[.5vw] py-2 rounded-xl">
          DOCUMENTATION
        </div>
      </div>
    </section>
  );
};

export default Sidebar;
