"use client";

import { useRouter } from "next/navigation";

export default function Settings() {

  const router = useRouter();


  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");

    router.push("/login");

  };


  return (

    <div className="min-h-screen bg-slate-100 flex">


      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white p-6">


        <h1 className="text-2xl font-bold mb-10">
          4Lines Infotech Portal
        </h1>


        <nav className="space-y-5">


          <button
            onClick={() => router.push("/dashboard")}
            className="w-full text-left hover:bg-slate-700 rounded-lg p-3"
          >
            🏠 Dashboard
          </button>


          <button
            onClick={() => router.push("/employees")}
            className="w-full text-left hover:bg-slate-700 rounded-lg p-3"
          >
            👨‍💼 Employees
          </button>


          <button
            onClick={() => router.push("/salary")}
            className="w-full text-left hover:bg-slate-700 rounded-lg p-3"
          >
            💰 Salary
          </button>


          <button
            onClick={() => router.push("/security")}
            className="w-full text-left hover:bg-slate-700 rounded-lg p-3"
          >
            🔐 Security
          </button>


          <button
            className="w-full text-left bg-blue-600 rounded-lg p-3"
          >
            ⚙ Settings
          </button>


        </nav>




        <button
          onClick={handleLogout}
          className="mt-20 w-full bg-red-500 hover:bg-red-600 rounded-lg p-3 font-semibold"
        >
          Logout
        </button>


      </aside>





      {/* Main Content */}
      <main className="flex-1 p-8">


        <div className="bg-gradient-to-r from-indigo-700 to-purple-700 rounded-2xl p-6 shadow-xl mb-8">


          <h1 className="text-4xl font-bold text-white">
            ⚙ Settings
          </h1>


          <p className="text-purple-200 mt-2">
            Manage your account preferences and configurations
          </p>


        </div>





        <div className="grid md:grid-cols-2 gap-8">



          {/* Profile Settings */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-blue-600">


            <h2 className="text-2xl font-bold text-blue-700 mb-5">
              👤 Employee Profile
            </h2>


            <p>
              Name: <b>John Doe</b>
            </p>


            <p className="mt-3">
              Employee ID: <b>EMP101</b>
            </p>


            <p className="mt-3">
              Role: <b>Software Engineer</b>
            </p>


          </div>





          {/* Preferences */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-green-600">


            <h2 className="text-2xl font-bold text-green-700 mb-5">
              🔔 Preferences
            </h2>


            <p className="text-green-600">
              ✓ Email Notifications Enabled
            </p>


            <p className="mt-3">
              ✓ System Alerts Enabled
            </p>


          </div>





          {/* Security Preferences */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-red-500">


            <h2 className="text-2xl font-bold text-red-600 mb-5">
              🔐 Security Preferences
            </h2>


            <p>
              Password Protection: Enabled
            </p>


            <p className="mt-3">
              Session Management: Active
            </p>


          </div>





          {/* Account Status */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-purple-600">


            <h2 className="text-2xl font-bold text-purple-700 mb-5">
              📌 Account Status
            </h2>


            <p>
              Account: <b className="text-green-600">Active</b>
            </p>


            <p className="mt-3">
              Access Level: <b>Employee</b>
            </p>


          </div>



        </div>


      </main>


    </div>

  );
}