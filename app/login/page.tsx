"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function LoginPage() {

  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {

    e.preventDefault();

    setError("");
    setLoading(true);


    const formData = new FormData(e.currentTarget);


    const email = formData.get("email");
    const password = formData.get("password");


    const result = await signIn("credentials", {

      email,
      password,
      redirect: false,

    });


    if (result?.error) {

      setError("Invalid email or password");
      setLoading(false);

      return;

    }


    router.push("/dashboard");

  }



  return (

    <main className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md">


        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>


        {error && (

          <div className="mb-4 p-3 border rounded bg-red-50">

            {error}

          </div>

        )}


        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >


          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full border p-3 rounded"
          />


          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full border p-3 rounded"
          />


          <button
            disabled={loading}
            className="w-full bg-black text-white p-3 rounded"
          >

            {loading ? "Logging in..." : "Login"}

          </button>


        </form>


      </div>


    </main>

  );

}