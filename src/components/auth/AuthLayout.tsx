import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left - White Form Area */}
      <div className="flex items-center justify-center px-6">{children}</div>

      {/* Right - Blue Welcome Panel */}
      <div className="hidden md:flex items-center justify-center bg-[#2D5C8C] rounded-lg">
        <div className="text-white text-center space-y-3">
          <h2 className="text-4xl font-semibold leading-[40px] text-center">
            Welcome Back!
          </h2>

          <p className="bg-[#FFFFF] opacity-80">
            Please sign in to your account
          </p>

          <Link href="/sign-in">
            <Image
              src="/wellcome.png" // public/images/welcome.png
              alt="Welcome Illustration"
              width={350}
              height={300}
              className="mx-auto"
              priority
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
