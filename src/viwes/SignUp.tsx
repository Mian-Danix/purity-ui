import React, { useState } from "react";
import Header from "../component/shared/NavBar";
import { FaFacebookF, FaApple, FaGoogle } from "react-icons/fa";

const Signup: React.FC = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ fullName, email, password, remember });
  };

  return (
    <section
      className="flex flex-col items-center  w-screen absolute bg-white z-60 left-0
    top-0 h-screen"
    >
      <Header />
      <div className="hidden lg:flex items-center flex-col justify-center bg-[url('signup.png')] h-[60vh] w-full bg-cover "></div>
      {/* Left Side (Form) */}
      <div className="flex items-center justify-center w-[30vw] mt-[8vw] absolute bg-white rounded-2xl md:py-[1.25vw] py-4">
        <div className="w-[80%] text-black ">
          <h2 className="text-2xl font-bold text-center">Register with</h2>

          {/* Social Buttons */}
          <div className="flex justify-center md:gap-[1vw] gap-3 sm:gap-4 md:mt-[1.25vw] mt-4">
            <button className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg border border-gray-300 hover:bg-gray-200 transition text-black">
              <FaFacebookF />
            </button>
            <button className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg border border-gray-300 hover:bg-gray-200 transition text-black">
              <FaApple />
            </button>
            <button className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg border border-gray-300 hover:bg-gray-200 transition text-black">
              <FaGoogle />
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center md:my-[1.25vw] my-4">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="mx-2 sm:mx-4 md:text-[1vw] text-xs sm:text-sm text-gray-400">
              or
            </span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-2">
            <div>
              <label
                htmlFor="fullname"
                className="block md:text-[1.1vw] text-sm text-black"
              >
                Name
              </label>
              <input
                type="text"
                id="fullname"
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="md:mt-[.4vw] mt-1 w-full rounded-xl border border-gray-200 bg-transparent md:px-[1.25vw] px-4 md:py-[1vw] py-3 md:text-[1.1vw] text-sm text-black placeholder-gray-500 focus:border-[#4fd1c5] md:shadow shadow-[#c5c4c4c4] focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block md:text-[1.1vw] text-sm text-black"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="md:mt-[.4vw] mt-1 w-full rounded-xl border border-gray-200 bg-transparent md:px-[1.25vw] px-4 md:py-[1vw] py-3 md:text-[1.1vw] text-sm text-black placeholder-gray-500 focus:border-[#4fd1c5] md:shadow shadow-[#c5c4c4c4] focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block md:text-[1.1vw] text-sm text-black"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="md:mt-[.4vw] mt-1 w-full rounded-xl border border-gray-200 bg-transparent md:px-[1.25vw] px-4 md:py-[1vw] py-3 md:text-[1.1vw] text-sm text-black placeholder-gray-500 focus:border-[#4fd1c5] md:shadow shadow-[#c5c4c4c4] focus:outline-none"
                required
              />
            </div>

            {/* Remember me */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className="h-4 w-4 rounded border-gray-400 bg-transparent text-[#4fd1c5] focus:ring-0"
              />
              <label htmlFor="remember" className="text-sm text-gray-500">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#4fd1c5] md:py-[1vw] py-3 md:text-[1.1vw] text-sm font-semibold text-white transition hover:bg-[#5af1e2]"
            >
              SIGN UP
            </button>
          </form>

          {/* Link */}
          <p className="md:mt-[1.25vw] mt-4 text-center md:text-[1.1vw] text-sm text-gray-400">
            Already have an account?{" "}
            <a
              href="/signin"
              className="font-semibold text-black hover:underline"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Signup;
