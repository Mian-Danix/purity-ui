import PaymentMethod from "../component/InvoiceCard";
import BillingInformation from "../component/BillingInformation";
import Transactions from "../component/Transacton";
import InvoicesCard from "../component/Invoice";
import { FaPaypal, FaWallet } from "react-icons/fa";

const Billing = () => {
  return (
    <section className="shadow-lg grid lg:grid-cols-7 md:grid-cols-2 grid-cols-1 w-full  md:gap-[1.75vw] gap-6 md:px-[1.25vw] px-4 md:my-[1.75vw] my-6">
      <div className="grid grid-cols-4 col-span-4 w-full md:gap-[1.75vw] gap-6">
        <div className="lg:col-span-2 col-span-4  bg-[url('/black.png')] aspect-video w-full bg-cover bg-center rounded-2xl shadow-xl md:p-[1.75vw] p-6  flex flex-col justify-between  ">
          <div className="space-y-2 md:space-y-[.75vw] flex justify-between">
            <h2 className="text-white  md:text-[1.3vw] text-base font-bold">
              Purity UI
            </h2>
            <img
              src="Circles.png"
              alt=""
              className=" md:w-[3vw] w-12 md:h-[2vw] h-8 "
            />
          </div>
          <div>
            <h1 className="text-white  md:text-[1.1vw] text-sm font-bold md:mt-[1.75vw] mt-6 md:mb-[.75vw] mb-2">
              7812 2139 0823 XXXX
            </h1>
            <div className="flex items-center  md:gap-[.4vw] gap-12 text-white hover:text-white transition">
              <p className="text-white  md:text-[.75vw] text-sm md:text-base">
                VALID THRU <br />
                <span className="font-bold  md:text-[1vw] text-xs"> 05/24</span>
              </p>

              <p className="md:text-[1vw] text-xs md:ml-[1vw] ml-3 ">
                CVV <br />
                <span className="font-bold ">09X</span>
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white md:col-span-1 col-span-2  p-2 flex items-center justify-center flex-col shadow-lg rounded-2xl">
          <FaWallet className="bg-[#4FD1C5] text-white md:text-[4vw] text-4xl md:p-[1vw] p-2 rounded-md" />
          <h2 className="md:text-[1.3vw] text-xl font-semibold md:mt-[.75vw] mt-2">
            Salary
          </h2>
          <p className="md:text-[1vw] text-base text-gray-300">
            Belong Interactive
          </p>
          <div className="md:h-[.1vw] h-[1px] w-[90%] bg-gradient-to-r from-transparent via-gray-700 to-transparent md:my-[.4vw] my-1" />
          <p className="md:text-[1.25vw] text-base ">+$2000</p>
        </div>
        <div className="bg-white md:col-span-1 col-span-2 shadow-lg  p-2 flex items-center justify-center flex-col rounded-2xl">
          <FaPaypal className="bg-[#4FD1C5] text-white md:text-[4vw] text-4xl md:p-[1vw] p-2 rounded-md" />
          <h2 className="md:text-[1.3vw] text-xl font-semibold md:mt-[.75vw] mt-2">
            Paypal
          </h2>
          <p className="md:text-[1vw] text-base text-gray-300">
            Freelance Payment
          </p>
          <div className="md:h-[.1vw] h-[1px] w-[90%] bg-gradient-to-r from-transparent via-gray-700 to-transparent md:my-[.4vw] my-1" />
          <p className="md:text-[1.25vw] text-base ">+$455.00</p>
        </div>
        <div className="col-span-4 h-auto">
          <PaymentMethod />
        </div>
      </div>

      <InvoicesCard />
      <BillingInformation />
      <Transactions />
    </section>
  );
};

export default Billing;
