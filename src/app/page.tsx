

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.replace("/auth/sign-in");
      return;
    }
  }, [router]);

  // Show loading while checking authentication
  const token = localStorage.getItem("auth_token");
  if (!token) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Your App
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              You have successfully logged in! This is your home page.
            </p>

            <div className="space-x-4">
              <Button
                onClick={() => {
                  localStorage.removeItem("auth_token");
                  router.replace("/auth/sign-in");
                }}
                variant="outline"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
