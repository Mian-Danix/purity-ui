import { FaBell, FaUser } from "react-icons/fa";
import { IoSearchOutline, IoSettingsSharp } from "react-icons/io5";
import { useLocation } from "react-router-dom";

const Nav = () => {
  const location = useLocation();

  // Map each route path to its title
  const pageTitles: Record<string, string> = {
    "/": "Dashboard",
    "/tables": "Tables",
    "/billing": "Billing",
    "/setting": "Setting",
    "/profile": "Profile",
    "/signin": "Sign In",
    "/signup": "Sign Up",
  };

  // Get current path, fallback to "Dashboard"
  const currentPage = pageTitles[location.pathname] || "Dashboard";

  return (
    <section className="md:flex hidden justify-between items-center w-full">
      {/* Left side - page heading */}
      <div>
        <p className="font-semibold md:text-[1vw] text-base">
          <span className="text-[#4FD1C5] font-thin">Pages </span> /{" "}
          {currentPage}
        </p>
        <h2 className="font-bold md:text-[1.25vw] text-lg">{currentPage}</h2>
      </div>

      {/* Right side - search, icons */}
      <aside className="flex items-center gap-[1vw]">
        <div className="flex items-center md:gap-[.75vw] border md:px-[.75vw] px-2 md:py-[.4vw] py-1 rounded-md">
          <IoSearchOutline className="text-[1vw]" />
          <input
            type="text"
            placeholder="Type here..."
            className="border-none outline-none md:text-[1vw] text-base"
          />
        </div>

        <div className="flex items-center gap-[1vw] text-gray-500">
          <div className="flex items-center gap-[.4vw]">
            <FaUser className="text-[1.25vw]" />
            <h2 className="text-[1.25vw]">Sign In</h2>
          </div>
          <IoSettingsSharp className="text-[1.25vw]" />
          <FaBell className="text-[1.25vw]" />
        </div>
      </aside>
    </section>
  );
};

export default Nav;
