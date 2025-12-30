"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { apiRequest } from "@/lib/api";

export default function SignInForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // Password toggle
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); // Enter key submits
    setLoading(true);
    setError("");

    try {
      const res = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      if (res?.token) {
        if (rememberMe) {
          localStorage.setItem("auth_token", res.token);
        }
        router.push("/");
      }
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="relative mx-auto w-full max-w-[380px] h-[368px] flex flex-col gap-6 p-6 bg-white rounded-lg mb-20"
    >
      {/* Logo */}
      <Link href="/sign-in" className="block text-center">
        <Image
          src="/Trascend.png"
          alt="Logo"
          width={182}
          height={66}
          className="mx-auto"
          priority
        />
      </Link>

      {/* Heading */}
      <h1 className="text-3xl font-bold text-[#2D5C8C]">Sign In</h1>

      {/* Email */}
      <div className="space-y-1">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email here"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      {/* Password */}
      <div className="space-y-1 relative">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter password here"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <span
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer mt-2"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
        </span>
      </div>

      {/* Error */}
      {error && <p className="text-sm text-red-500 text-center">{error}</p>}

      {/* Remember Me + Forgot Password */}
      <div className="flex items-center justify-between">
        {/* Forgot Password left */}

        {/* Remember Me right */}
        <div className="flex items-center gap-2">
          <Checkbox
            id="remember"
            checked={rememberMe}
            onCheckedChange={(checked) => setRememberMe(!!checked)}
          />
          <Label htmlFor="remember" className="text-sm cursor-pointer">
            Remember me
          </Label>
          <Link
            href="/auth/forgot-password"
            className="text-sm text-blue-600 underline ml-22"
          >
            Forgot Password?
          </Link>
        </div>
      </div>
      {/* Hidden submit button for Enter key */}
      <button type="submit" className="hidden bg-"></button>
    </form>
  );
}
