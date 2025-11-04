const conversations = [
  {
    id: 1,
    name: "Esthera Jackson",
    message: "Hi! I need more informations...",
    img: "https://i.pravatar.cc/50?img=1",
  },
  {
    id: 2,
    name: "Esthera Jackson",
    message: "Awesome work, can you change...",
    img: "https://i.pravatar.cc/50?img=2",
  },
  {
    id: 3,
    name: "Esthera Jackson",
    message: "Have a great afternoon...",
    img: "https://i.pravatar.cc/50?img=3",
  },
  {
    id: 4,
    name: "Esthera Jackson",
    message: "About files I can...",
    img: "https://i.pravatar.cc/50?img=4",
  },
  {
    id: 5,
    name: "Daniel Thomas",
    message: "About files I can...",
    img: "https://i.pravatar.cc/50?img=4",
  },
];

const Conversations = () => {
  return (
    <section className="w-full md:col-span-1 col-span-3 bg-white md:p-[1.5vw] p-6 rounded-2xl shadow-2xl">
      {/* Heading */}
      <h2 className="md:text-[1.3vw] text-lg font-semibold md:mb-[1.3vw] mb-5">
        Conversations
      </h2>

      {/* List */}
      <div className="flex flex-col md:gap-[1.3vw] gap-5">
        {conversations.map((chat) => (
          <div key={chat.id} className="flex items-center justify-between">
            {/* Left: Avatar + Name + Message */}
            <div className="flex items-center md:text-[1.3vw] gap-3">
              <img
                src={chat.img}
                alt={chat.name}
                className="md:w-[2.5vw] w-10 md:h-[2.5vw] h-10 rounded-full object-cover"
              />
              <div className="flex flex-col leading-tight">
                <p className="font-semibold md:text-[.75vw] text-[15px]">
                  {chat.name}
                </p>
                <p className="text-gray-500 md:text-[.75vw] text-[13px]">
                  {chat.message}
                </p>
              </div>
            </div>

            {/* Right: Reply */}
            <button className="text-[#2cd4c3] font-semibold md:text-[.75vw] text-[12px] uppercase tracking-wide">
              Reply
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Conversations;
