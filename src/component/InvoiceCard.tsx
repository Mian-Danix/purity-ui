import React from "react";

import { MdModeEdit } from "react-icons/md";
import { RiMastercardFill } from "react-icons/ri";
import { SiVisa } from "react-icons/si";

const PaymentMethod: React.FC = () => {
  return (
    <div className="bg-white md:p-[1.25vw] p-4 md:mt-[.4vw] mt-1 rounded-lg shadow-lg text-black">
      <div className="flex justify-between items-center md:mb-[1.25vw] mb-4">
        <h2 className="md:text-[1.4vw] text-lg font-semibold">
          Payment Method
        </h2>
        <button className="bg-white  text-black md:text-[1.2vw] text-base font-semibold md:py-[.75vw] py-2 md:px-[1.25vw] px-4 rounded">
          ADD A NEW CARD
        </button>
      </div>
      <div className="flex md:flex-row flex-col items-center  md:gap-[2.5vw] gap-8">
        <div className="flex w-full items-center justify-between shadow-md bg-white md:p-[1vw] p-3 rounded-lg">
          <div className="flex items-center ">
            <RiMastercardFill className="text-orange-500  md:text-[1.8vw] text-4xl md:mr-[.75vw] mr-2" />
            <span className="md:text-[1.1vw] text-sm">
              {" "}
              7812 2139 0823 XXXX
            </span>
          </div>
          <MdModeEdit className="md:mt-[.4vw] mt-1 md:text-[1.1vw] text-sm" />
        </div>
        <div className="flex w-full items-center justify-between shadow-md bg-white  md:p-[.4vw] p-1 rounded-lg">
          <div className="flex items-center ">
            <SiVisa className="md:text-[2vw] text-4xl  md:mr-[1.25vw] mr-4 text-blue-600 " />{" "}
            <span className="md:text-[1.1vw] text-sm ">
              {" "}
              7812 2139 0823 XXXX
            </span>
          </div>
          <MdModeEdit className="md:mt-[.4vw] mt-1 md:text-[1.1vw] text-sm" />
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;
