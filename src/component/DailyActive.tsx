import { FaFileAlt, FaGlobe, FaShoppingCart } from "react-icons/fa";
import { IoCard } from "react-icons/io5";

const DailyActive = () => {
  const stats = [
    {
      title: "Today’s Money",
      value: "$53,000",
      change: "+55%",
      changeColor: "text-green-600",
      icon: IoCard,
      iconBg: "bg-[#4FD1C5]",
    },
    {
      title: "Today’s Users",
      value: "2,300",
      change: "+5%",
      changeColor: "text-green-600",
      icon: FaGlobe,
      iconBg: "bg-[#4FD1C5]",
    },
    {
      title: "New Clients",
      value: "+3,052",
      change: "-14%",
      changeColor: "text-red-600",
      icon: FaFileAlt,
      iconBg: "bg-[#4FD1C5]",
    },
    {
      title: "Total Sales",
      value: "$173,000",
      change: "+8%",
      changeColor: "text-green-600",
      icon: FaShoppingCart,
      iconBg: "bg-[#4FD1C5]",
    },
  ];

  return (
    <section className="grid grid-cols-4 items-center md:gap-[.75vw] gap-2 rounded-lg shadow-md">
      {stats.map(
        ({ title, value, change, changeColor, icon: Icon, iconBg }, i) => (
          <div
            key={i}
            className="flex justify-between items-center md:col-span-1 col-span-2 bg-white md:px-[.75vw] px-2 md:py-[.4vw] py-1 rounded-md"
          >
            <div>
              <p className="text-gray-400 md:text-[1vw] text-sm">{title}</p>
              <h2 className="md:text-[1.5vw] text-base font-bold">
                {value}{" "}
                <span className={`${changeColor} md:text-[1.2vw] text-sm`}>
                  {change}
                </span>
              </h2>
            </div>
            <Icon
              className={`md:text-[2.5vw] text-4xl rounded text-white ${iconBg} md:p-[.4vw] p-2`}
            />
          </div>
        )
      )}
    </section>
  );
};

export default DailyActive;
