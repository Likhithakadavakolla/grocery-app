"use client";

import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  function handleLogin() {
    login("likhithakadavakolla@gmail.com");
    router.push("/");
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="border p-6 rounded w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Login</h1>

        <button
          onClick={handleLogin}
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Login
        </button>
      </div>
    </main>
  );
}