"use client";

import {  signIn } from "next-auth/react"
import GoogleLoginButton from "./components/page";


export default function LoginPage() {
  const handleSubmit = async(e) => {
    e.preventDefault();
    const form = e.target
    const email = form.email.value
    const password = form.password.value
    await signIn("credentials",{email,password,callbackUrl:"/",redirect:true})
    console.log({email,password})
   };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-600">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Login to continue shopping</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <button
            type="submit"
            className="w-full py-2 mt-4 bg-purple-500 text-white font-semibold rounded-xl hover:bg-purple-600 transition"
          >
            Login
          </button>
        </form>
        <GoogleLoginButton></GoogleLoginButton>

        {/* Footer */}
        <p className="mt-6 text-center text-gray-500 text-sm">
          Don’t have an account?{" "}
          <a href="/register" className="text-purple-500 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
