"use client";

import { useState } from "react";
import { registerUser } from "@/actions/auth-actions";


export default function RegisterPage() {

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);


  async function handleSubmit(formData: FormData) {

    setIsLoading(true);
    setMessage("");

    const result = await registerUser(formData);


    if (result.error) {
      setMessage(result.error);
      setIsLoading(false);
      return;
    }


    if (result.success) {
      setMessage("Account created successfully!");
      setIsLoading(false);
    }

  }


  return (

    <main className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">


        <h1 className="text-3xl font-bold mb-2">
          Create your account
        </h1>


        <p className="text-gray-600 mb-6">
          Set up your fitness centre or school management account.
        </p>


        {message && (

          <div className="mb-5 p-3 rounded border bg-gray-100 text-sm">

            {message}

          </div>

        )}



        <form
          action={handleSubmit}
          className="space-y-4"
        >


          <div>

            <label className="block text-sm mb-1">
              Your Name
            </label>

            <input
              name="name"
              type="text"
              placeholder="Ali Haider"
              required
              className="w-full border rounded-lg p-3"
            />

          </div>



          <div>

            <label className="block text-sm mb-1">
              Organisation Name
            </label>

            <input
              name="organisation"
              type="text"
              placeholder="Ali Fitness Academy"
              required
              className="w-full border rounded-lg p-3"
            />

          </div>



          <div>

            <label className="block text-sm mb-1">
              Email Address
            </label>

            <input
              name="email"
              type="email"
              placeholder="ali@example.com"
              required
              className="w-full border rounded-lg p-3"
            />

          </div>



          <div>

            <label className="block text-sm mb-1">
              Password
            </label>

            <input
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              required
              className="w-full border rounded-lg p-3"
            />


            <p className="text-xs text-gray-500 mt-1">
              Password must contain at least 8 characters.
            </p>

          </div>



          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white rounded-lg p-3 hover:opacity-90 disabled:opacity-50"
          >

            {isLoading ? "Creating account..." : "Create Account"}

          </button>


        </form>


      </div>


    </main>

  );

}