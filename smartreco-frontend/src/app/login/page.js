// 'use client';

// import { useState } from "react";
// import Link from "next/link";

// export default function LoginPage() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {
//     console.log("Login:", username, password);
//     // TODO: backend auth API call
//   };

//   return (
//     <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1B1A55] to-[#535C91] px-4">
//       <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 w-full max-w-md shadow-xl">
        
//         <h1 className="text-3xl font-bold text-white text-center mb-6">
//           Welcome Back 👋
//         </h1>

//         <div className="space-y-4">
//           <input
//             type="text"
//             placeholder="Username"
//             className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/20"
//             onChange={(e) => setUsername(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/20"
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button
//             onClick={handleLogin}
//             className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl transition-all shadow-md"
//           >
//             Login
//           </button>
//         </div>

//         <p className="text-gray-300 text-center mt-6">
//           New here?{" "}
//           <Link href="/register" className="text-pink-400 hover:underline">
//             Create Account
//           </Link>
//         </p>
//       </div>
//     </section>
//   );
// }

const handleLogin = async () => {
  const res = await fetch("http://localhost:8000/login/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
    }),
  });

  const data = await res.json();

  if (res.ok) {
    // Save JWT into cookies
    document.cookie = `access=${data.access}; path=/`;
    document.cookie = `refresh=${data.refresh}; path=/`;

    window.location.href = "/";
  } else {
    alert("Invalid Credentials");
  }
};
