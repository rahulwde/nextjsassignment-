"use client";

import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";

export default function GoogleLoginButton(providerName) {
  const handleGoogle = async ()=>{
    console.log("google")
    const result = await signIn(providerName, {redirect: false})
  }
  return (
    <div className="flex items-center justify-center mt-6">
      <button
      onClick={()=>handleGoogle("google")}
        className="flex items-center justify-center gap-3 w-full max-w-md py-3 border border-gray-300 rounded-xl shadow-sm bg-white hover:shadow-md transition"
      >
        <FcGoogle size={24} />
        <span className="text-gray-700 font-medium">Continue with Google</span>
      </button>
    </div>
  );
}
