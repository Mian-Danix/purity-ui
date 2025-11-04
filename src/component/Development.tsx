import { FaArrowRight } from "react-icons/fa";

const Development = () => {
  return (
    <section className=" grid grid-cols-5 md:gap-[.75vw] gap-2 md:my-[1.25vw] my-4">
      <aside className="md:col-span-3 col-span-5 md:p-[.75vw] p-2 rounded-lg shadow-md bg-white flex justify-between gap-6">
        <div className="flex flex-col justify-between">
          <div className="">
            <p className="text-gray-400 md:text-[.75vw] text-base">
              Built by developers
            </p>
            <h2 className="md:text-[1vw] text-base md:py-[.4vw] py-1 font-bold">
              Purity UI Dashboard
            </h2>
            <p className="md:text-[.75vw] text-[12px] text-gray-400">
              From colors, cards, typography to complex elements,
              <br /> you will find the full documentation.
            </p>
          </div>
          <div className="flex items-center md:gap-[1vw] gap-3 ">
            <p className="md:text-[1vw] text-base">Read more </p>
            <FaArrowRight className="md:text-[.75vw] text-base" />
          </div>
        </div>
        <img src="/Image.png" alt="" className="md:w-[20vw] w-[40vw] h-full" />
      </aside>
      <aside className="bg-[url(/people.png)] rounded-lg shadow-md w-full bg-cover md:col-span-2 col-span-5 md:h-full h-[200px] md:p-[1.25vw] p-4 ">
        <div className="flex flex-col justify-between h-full ">
          <div>
            <h2 className="md:text-[1vw] text-base md:py-[.4vw] py-1 font-bold  text-white">
              Work with the Rockets
            </h2>
            <p className="md:text-[.75vw] text-[12px] text-white">
              Wealth creation is an evolutionarily recent positive-sum game.{" "}
              <br /> It is all about who take the opportunity first.
            </p>
          </div>
          <div className="flex items-center md:gap-[1vw] gap-3 ">
            <p className="md:text-[1vw] text-base text-white">Read more </p>
            <FaArrowRight className="md:text-[.75vw] text-base text-white" />
          </div>
        </div>
      </aside>
    </section>
  );
};

export default Development;
