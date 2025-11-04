import React, { useState } from "react";
import Header from "../component/shared/NavBar";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password, remember });
  };

  return (
    <section
      className="flex w-screen absolute bg-white z-60 left-0
    top-0 h-screen"
    >
      <Header />

      {/* Right Side (Form) */}
      <div className="flex items-center justify-center md:w-[60%] w-full  ">
        <div className=" w-[50%] text-[#4fd1c5]">
          <h2 className="text-2xl font-bold">Nice to see you!</h2>
          <p className="md:mt-[.4vw] mt-1  md:text-[1.1vw] text-sm text-gray-400">
            Enter your email and password to sign in
          </p>

          <form
            onSubmit={handleSubmit}
            className="md:mt-[1.75vw] mt-6 space-y-4"
          >
            <div>
              <label
                htmlFor="email"
                className="block  md:text-[1.1vw] text-sm text-black"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="md:mt-[.4vw] mt-1 w-full rounded-xl border border-gray-200 bg-transparent md:px-[1.25vw] px-4 md:py-[1vw] py-3  md:text-[1.1vw] text-sm text-black placeholder-gray-500 focus:border-[#4fd1c5] md:shadow shadow-[#c5c4c4c4] focus:outline-none"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block  md:text-[1.1vw] text-sm text-black"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="md:mt-[.4vw] mt-1 w-full rounded-xl border border-gray-200 bg-transparent md:px-[1.25vw] px-4 md:py-[1vw] py-3  md:text-[1.1vw] text-sm text-black placeholder-gray-500 focus:border-[#4fd1c5] md:shadow shadow-[#c5c4c4c4] focus:outline-none"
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
                className="h-4 w-4 rounded border-gray-600 bg-transparent text-[#4fd1c5] focus:ring-0"
              />
              <label htmlFor="remember" className="text-sm text-gray-300">
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#4fd1c5] md:py-[1vw] py-3  md:text-[1.1vw] text-sm font-semibold text-black transition hover:bg-[#5af1e2]"
            >
              SIGN IN
            </button>
          </form>

          {/* Link */}
          <p className="md:mt-[1.25vw] mt-4 text-center  md:text-[1.1vw] text-sm text-gray-400">
            Don’t have an account?{" "}
            <a
              href="/signup"
              className="font-semibold text-black hover:underline"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
      <div className="hidden lg:flex items-center flex-col justify-center bg-[url('chakra.png')] h-[80%] w-[40%] bg-cover bg-center md:p-[1.75vw] p-6 "></div>
    </section>
  );
};

export default Signin;
