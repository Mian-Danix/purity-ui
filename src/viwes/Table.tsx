import React from "react";
import { AiOutlineSlack, AiTwotoneAppstore } from "react-icons/ai";
import { FaAtlassian, FaSpotify } from "react-icons/fa6";
import { IoEllipsisVerticalOutline } from "react-icons/io5";
import { MdVerified } from "react-icons/md";
import { SiAdobexd } from "react-icons/si";
import ProgressBar from "../component/shared/ProgressBar";

interface ProjectRowProps {
  icon: React.ReactNode;
  title: string;
  budget: string;
  status: string;
  completion: number;
  button: React.ReactNode;
}
interface ProjectRowProps2 {
  src: string;
  name: string;
  gmail: string;
  role: string;
  dept: string;
  status: React.ReactNode;
  employed: string;
  button: React.ReactNode;
}

const ProjectRow: React.FC<ProjectRowProps> = ({
  icon,
  title,
  budget,
  status,
  completion,
  button,
}) => {
  return (
    <div className="grid grid-cols-6 md:py-[1vw] py-3 md:text-[1vw] text-[10px]  text-black items-center">
      <div className="flex items-center md:text-[1.5vw] text-xl  md:gap-[.75vw] gap-2 col-span-2">
        {icon}
        <span className="truncate  md:text-[1vw] text-[10px]">{title}</span>
      </div>
      <h2 className="text-center">{budget}</h2>
      <h2 className="text-center">{status}</h2>
      <div className="text-center w-[50%] mx-auto">
        {completion}%
        <ProgressBar width={completion} />
      </div>
      <div className="md:flex justify-center hidden sm:flex">{button}</div>
    </div>
  );
};

const Table = () => {
  const projectData: ProjectRowProps[] = [
    {
      icon: <SiAdobexd className="text-[#FF61F6]" />,
      title: "Chakra Soft UI Version",
      budget: "$14,000",
      status: "Working",
      completion: 60,
      button: (
        <IoEllipsisVerticalOutline className="text-xl sm:text-2xl text-black cursor-pointer" />
      ),
    },
    {
      icon: <FaAtlassian className="text-[#2684FF]" />,
      title: "Add Progress Track",
      budget: "$3,000",
      status: "Canceled",
      completion: 10,
      button: (
        <IoEllipsisVerticalOutline className="text-xl sm:text-2xl text-black cursor-pointer" />
      ),
    },
    {
      icon: <AiOutlineSlack className="text-[#E01E5A]" />,
      title: "Fix Platform Errors",
      budget: "Not set",
      status: "Done",
      completion: 100,
      button: (
        <IoEllipsisVerticalOutline className="text-xl sm:text-2xl text-black cursor-pointer" />
      ),
    },
    {
      icon: <FaSpotify className="text-green-700" />,
      title: "Launch our Mobile App",
      budget: "$32,000",
      status: "Done",
      completion: 100,
      button: (
        <IoEllipsisVerticalOutline className="text-xl sm:text-2xl text-black cursor-pointer" />
      ),
    },
    {
      icon: <AiTwotoneAppstore className="text-[#2684FF]" />,
      title: "Add the New Pricing Page",
      budget: "$400",
      status: "Working",
      completion: 25,
      button: (
        <IoEllipsisVerticalOutline className="text-xl sm:text-2xl text-black cursor-pointer" />
      ),
    },
  ];

  const projectData2: ProjectRowProps2[] = [
    {
      src: "Credits to Unsplash.com.png",
      name: "Esthera Jackson",
      gmail: "esthera@simmmple.com",
      role: "Manager",
      dept: "Organization",
      status: (
        <button
          type="button"
          className="md:px-[.75vw] px-2  md:py-[.4vw] py-1 rounded bg-green-600"
        >
          Online
        </button>
      ),
      employed: "14/06/21",
      button: <button type="button">Edit</button>,
    },
    {
      src: "Credits to Unsplash.com (1).png",
      gmail: "alexa@simmmple.com",
      name: "Alexa Liras",
      role: "Programmer",
      dept: "Developer",
      status: (
        <button
          type="button"
          className="md:px-[.75vw] px-2  md:py-[.4vw] py-1 rounded outline-1"
        >
          Offline
        </button>
      ),
      employed: "14/06/21",
      button: <button type="button">Edit</button>,
    },
    {
      src: "Credits to Unsplash.com (2).png",
      gmail: "laurent@simmmple.com",
      name: "Laurent Michael",
      dept: "Projects",
      role: "Executive",
      status: (
        <button
          type="button"
          className="md:px-[.75vw] px-2  md:py-[.4vw] py-1 rounded bg-green-600"
        >
          Online
        </button>
      ),
      employed: "14/06/21",
      button: <button type="button">Edit</button>,
    },
    {
      src: "Credits to Unsplash.com (3).png",
      gmail: "freduardo@simmmple.com",
      name: "Freduardo Hill",
      dept: "Organization",
      role: "Manager",
      status: (
        <button
          type="button"
          className="md:px-[.75vw] px-2  md:py-[.4vw] py-1 rounded bg-green-600"
        >
          Online
        </button>
      ),
      employed: "14/06/21",
      button: <button type="button">Edit</button>,
    },
    {
      src: "Credits to Unsplash.com (4).png",
      gmail: "mark@simmmple.com",
      name: "Mark Wilson",
      dept: "UI/UX Design",
      role: "Designer",
      status: (
        <button
          type="button"
          className="md:px-[.75vw] px-2  md:py-[.4vw] py-1 rounded outline-1"
        >
          Offline
        </button>
      ),
      employed: "14/06/21",
      button: <button type="button"> Edit</button>,
    },
  ];

  return (
    <section>
      <div className="md:mt-[1.25vw] mb-4 md:col-span-6 bg-white md:p-[1.25vw] p-4 sm:p-6 rounded-2xl shadow-md">
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center  md:gap-[.75vw] gap-2">
          <div>
            <h2 className="text-black text-xs  md:text-[1.4vw] font-semibold">
              Authors Table
            </h2>
          </div>
        </header>

        <div className="md:mt-[1.25vw] mt-4 w-full">
          {/* Adjusted grid for spacing */}
          <div className="grid grid-cols-3 md:grid-cols-6 md:text-[1vw] text-sm text-black font-semibold uppercase tracking-wide">
            <h2 className="text-left">AUTHOR</h2>
            <h2 className="text-center">Function</h2>
            {/* Status hidden on mobile */}
            <h2 className="hidden md:block text-center">Status</h2>
            <h2 className="text-right">Employed</h2>
          </div>
          <hr className="border-gray-600 md:my-[1vw] my-3" />

          {projectData2.map((proj, i) => (
            <React.Fragment key={i}>
              <div className="grid grid-cols-3 md:grid-cols-6 md:py-[1vw] py-3 md:text-[1vw] text-[10px] text-black items-center">
                <div className="flex items-center md:gap-[.75vw] gap-2 md:text-[1vw] text-sm">
                  <img
                    src={proj.src}
                    alt=""
                    className="md:h-[3vw] h-10 md:w-[3vw] w-10 rounded-md object-cover"
                  />
                  <div>
                    <h2 className="truncate">{proj.name}</h2>
                    <h2 className="truncate md:block hidden ">{proj.gmail}</h2>
                  </div>
                </div>
                <div className="flex flex-col text-center md:text-[1vw] text-sm">
                  <h2>{proj.role}</h2>
                  <h2 className="md:text-[1.1vw] text-sm text-black">
                    {proj.dept}
                  </h2>
                </div>
                {/* Status hidden on mobile */}
                <h2 className="hidden md:block text-center">{proj.status}</h2>
                <h2 className="text-right">{proj.employed}</h2>
                {/* Edit button hidden on mobile */}
                <div className="justify-center hidden md:flex">
                  {proj.button}
                </div>
              </div>

              {i !== projectData.length - 1 && (
                <hr className="border-gray-600 md:my-[1vw] my-3" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Second Table */}
      <div className="md:col-span-6 bg-white md:p-[1.25vw] p-4 sm:p-6 rounded-2xl shadow-md">
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center  md:gap-[.75vw] gap-2">
          <div>
            <h2 className="text-black text-sm mb-1 md:mt-[.4vw] md:text-[1.4vw] font-semibold">
              Projects
            </h2>
            <div className="flex items-center  md:gap-[.75vw] gap-2 text-black  md:text-[1vw] text-xs sm:text-sm">
              <MdVerified className="text-green-600" />
              <p>30 done this month</p>
            </div>
          </div>
        </header>

        <div className="md:mt-[1.25vw] mt-4 w-full">
          <div className="grid grid-cols-6 md:text-[1vw] text-xs text-black font-semibold uppercase tracking-wide">
            <h2 className="col-span-2 text-left">Companies</h2>
            <h2 className="text-center">Budget</h2>
            <h2 className="text-center">Status</h2>
            <h2 className="text-center">Completion</h2>
            <h2 className="text-center"></h2>
          </div>
          <hr className="border-gray-600 md:my-[1vw] my-3" />

          {projectData.map((proj, i) => (
            <React.Fragment key={i}>
              <ProjectRow {...proj} />
              {i !== projectData.length - 1 && (
                <hr className="border-gray-600 md:my-[1vw] my-3" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Table;
