"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { apiRequest } from "@/lib/api";
import { IoIosArrowBack } from "react-icons/io";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await apiRequest("/auth/request-password-reset", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      router.push("/auth/verify-otp"); // redirect to OTP page
    } catch (err: any) {
      setError(err.message || "Failed to send reset email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute flex flex-col items-center justify-center min-h-screen px-16 ml-2 mb-16">
      {/* Logo */}
      <img
        src="/Trascend.png"
        alt="Transcend Logo"
        className="related mb-120 mr-90 w-[182px] h-[91px] rotate-0 opacity-100"
      />

      {/* Back Button */}
      <button
        type="button"
        onClick={() => router.back()}
        className="absolute mb-70 ml-10 left-6 flex items-center space-x-0 text-[#2D5C8C] font-bold"
      >
        <IoIosArrowBack size={24} />
        <span>Back</span>
      </button>

      {/* Form */}
      <form
        onSubmit={submit}
        className="space-y-6 "
        style={{
          position: "absolute",
          top: "240px",
          left: "70px",
          width: "470px",
          height: "263px",
          transform: "rotate(0deg)",
          opacity: 1,
        }}
      >
        <div className="gap-2">
          <h1 className="text-2xl font-bold text-[#0E4978]">
            Forgot your Password?
          </h1>
          <p className="text-[#666666]">
            Enter your email below to receive OTP for reset password
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Label className="font-bold">Email*</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="hello@gmail.com"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <Button
          type="submit"
          disabled={loading}
          className="w-[470px] h-[56px] rounded-[10px] px-[152px] py-[17px] gap-[10px] opacity-100 bg-[#2D5C8C] text-white flex items-center justify-center"
        >
          {loading ? "Sending..." : "Send OTP"}
        </Button>
      </form>
    </div>
  );
}
