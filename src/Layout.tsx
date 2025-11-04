import { useState } from "react";
import { Outlet } from "react-router-dom"; // ✅ import Outlet
import Sidebar from "./component/Sidebar";
import Nav from "./component/Nav";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <section className="w-screen h-screen flex relative overflow-hidden bg-[#F8F9FA]">
      <div
        className={`fixed border-r bg-[#F8F9FA] border-gray-200 md:static top-0 left-0 h-full md:w-[15vw] w-[70vw] md:p-[1.25vw] p-4 transition-transform duration-300 z-50 
        ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <Sidebar setSidebarOpen={setSidebarOpen} />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <div className="flex-1 flex flex-col">
        <div className="md:h-[4.5vw] h-16 border-b border-gray-200 flex items-center justify-between md:px-[1.25vw] px-4">
          <Nav />
          <div className="md:hidden flex items-center gap-3">
            <img src="/logo-creative-tim-black.png" alt="" className="h-8" />
            <h2 className="text-3xl font-bold">Purity UI</h2>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden bg-black text-white md:px-[1.25vw] px-4 md:py-[.75vw] py-2 rounded-lg"
          >
            Menu
          </button>
        </div>

        <div className="flex-1 md:p-[1.25vw] p-4 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default Layout;
