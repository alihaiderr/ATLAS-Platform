import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";


export default async function DashboardPage() {


  const session = await auth();


  if (!session) {

    redirect("/login");

  }



  return (

    <main className="min-h-screen p-10 bg-gray-50">


      <div className="bg-white rounded-xl shadow p-8">


        <h1 className="text-3xl font-bold">

          Welcome {session.user?.name}

        </h1>


        <p className="mt-4 text-gray-600">

          Organisation Dashboard

        </p>


        <div className="mt-8 grid grid-cols-2 gap-4">


          <div className="border rounded-lg p-5">

            Facilities

          </div>


          <div className="border rounded-lg p-5">

            Classes

          </div>


          <div className="border rounded-lg p-5">

            Staff

          </div>


          <div className="border rounded-lg p-5">

            Bookings

          </div>


        </div>


      </div>


    </main>

  );

}