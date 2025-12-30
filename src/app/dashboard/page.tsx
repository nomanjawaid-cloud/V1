"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.replace("/auth/sign-in");
      return;
    }

    // You could fetch user profile here
    // For now, just show the dashboard
    setUser({ email: "user@example.com" });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    router.replace("/auth/sign-in");
  };

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              
            </div>
            <div className="text-center py-12">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Welcome to your Dashboard!
              </h2>
              <p className="text-gray-600">
                You have successfully logged in. This is where your main application content would go.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
