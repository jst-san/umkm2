"use client";

import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="w-screen h-screen overflow-hidden">
      <div className="w-full h-full flex items-center justify-center">
        <form className="w-full max-w-md px-6 py-12 flex flex-col gap-12">
          <h2 className="text-3xl text-center">Login</h2>
          <div className="">
            <label htmlFor="email">Email</label>
            <input
              className="mt-1 bg-slate-100 p-2 w-full"
              id="email"
              type="email"
            />
          </div>
          <div className="">
            <label htmlFor="password">Password</label>
            <div className="mt-1 relative">
              <input
                className="bg-slate-100 p-2 w-full"
                id="password"
                type={showPassword ? "text" : "password"}
              />
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeClosed size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <button className="btn-primary">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
