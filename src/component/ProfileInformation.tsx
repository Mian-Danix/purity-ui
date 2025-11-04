const ProfileInformation = () => {
  return (
    <section className="md:col-span-1 col-span-4 shadow-2xl h-full w-full bg-cover rounded-2xl bg-white p-4">
      <header>
        <h2 className="  md:text-[1vw] text-xs text-black  font-semibold ">
          Profile Information
        </h2>
        <h3 className=" md:text-[1vw] text-[12px]  md:my-[2vw] my-2 text-gray-400">
          Hi, I’m Mark Johnson, Decisions: If you can’t decide, the answer is
          no. If two equally difficult paths, choose the one more painful in the
          short term (pain avoidance is creating an illusion of equality).
        </h3>
        <div className="md:h-[.1vw] h-[1px] w-[90%] bg-gradient-to-r from-transparent via-gray-700 to-transparent md:my-[1.5vw] my-2 "></div>

        <h3 className=" lg:text-[1vw] text-[12px]  md:mt-[1.75vw] mt-2 md:mb-[.4vw] mb-1 text-black">
          Full Name: <span className="text-gray-400">Mark Jhonson</span>
        </h3>
        <h3 className=" lg:text-[1vw] text-[12px]  md:my-[.75vw] my-1 text-black">
          Mobile: <span className="text-gray-400">(44) 123 1234 123</span>
        </h3>
        <h3 className=" lg:text-[1vw] text-[12px]  md:my-[.75vw] my-1 text-black">
          Email:{" "}
          <span className="text-gray-400">mark.zuckerberg@example.com</span>
        </h3>
        <h3 className=" lg:text-[1vw] text-[12px]  md:my-[.75vw] my-1 text-black">
          Location:<span className="text-gray-400">California, USA</span>
        </h3>
      </header>
    </section>
  );
};

export default ProfileInformation;
