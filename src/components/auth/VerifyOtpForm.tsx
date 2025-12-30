"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { IoIosArrowBack } from "react-icons/io";
// Import your new custom hook
import { useOtpTimer } from "@/lib/hooks/useOtpTimer";

export default function VerifyOtpForm() {
  const router = useRouter();
  const otpLength = 5; // 5 digits OTP
  const [otp, setOtp] = useState<string[]>(new Array(otpLength).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Use the custom hook for timer state and reset function
  const { timer, resetTimer } = useOtpTimer(20); // Initial time 20 seconds
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // The useEffect for the timer is now handled by useOtpTimer hook, so remove it from here.
  /* REMOVE THIS SECTION:
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev === 1 ? (clearInterval(interval), 0) : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  */

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return; // only numbers
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // focus next input
    if (value && index < otpLength - 1) inputRefs.current[index + 1]?.focus();
    if (error) setError(""); // clear error
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length < otpLength) {
      setError("Please enter full OTP");
      return;
    }

    setLoading(true);
    setError("");

    // Simulated API call
    await new Promise((res) => setTimeout(res, 1000));
    if (fullOtp === "12345") {
      // change to your real verification logic
      router.push("/auth/reset-password");
    } else {
      setError("Incorrect OTP");
    }
    setLoading(false);
  };

  const handleResend = () => {
    setOtp(new Array(otpLength).fill(""));
    inputRefs.current[0]?.focus();
    resetTimer(); // Use the resetTimer function from the hook
    setError("");
    console.log("OTP resent!");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start px-4 sm:justify-center">
      {/* Logo */}
      <img
        src="/Trascend.png"
        alt="Transcend Logo"
        className="absolute top-10 left-20 w-[182px] h-[91px] sm:top-10 sm:left-4 sm:w-[140px] sm:h-[70px]"
      />

      {/* Back Button */}
      <button
        type="button"
        onClick={() => router.back()}
        className="absolute top-10 left-20 flex items-center space-x-2 text-[#2D5C8C] font-medium sm:top-10 sm:left-4"
      >
        <IoIosArrowBack size={24} />
        <span className="text-sm sm:text-xs">Back</span>
      </button>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="absolute top-60 left-20 w-[470px] space-y-6 sm:relative sm:top-0 sm:left-0 sm:mt-36 sm:w-full sm:max-w-md"
      >
        <div className="text-center gap-2">
          <h1 className="text-2xl font-bold text-[#0E4978]">
            Forgot your password?
          </h1>
          <p className="text-[#666666] mt-2">
            An OTP has been sent to your email. Check inbox or spam folder.
          </p>
        </div>

        {/* OTP Inputs using Shadcn Input */}
        <div className="flex justify-center gap-2 mt-4">
          {otp.map((digit, index) => (
            <Input
              key={index}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onFocus={(e) => e.target.select()}
              ref={(el) => {
                inputRefs.current[index] = el;
              }} // Ensure this uses the block body for ref
              className={`w-14 h-14 text-center text-xl font-bold border rounded-md focus:outline-none focus:ring-2 ${
                error
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-[#2D5C8C]"
              }`}
            />
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-sm text-center mt-2">{error}</p>
        )}

        {/* Resend */}
        <div className="text-center text-sm text-[#666666] mt-4">
          <button
            type="button"
            onClick={handleResend}
            disabled={timer > 0}
            className={`font-medium ${
              timer > 0 ? "text-gray-400" : "text-[#2D5C8C] hover:underline"
            }`}
          >
            Send code again
          </button>
          {timer > 0 && (
            <span className="ml-2">00:{timer < 10 ? `0${timer}` : timer}</span>
          )}
        </div>

        {/* Verify Button */}
        <Button
          type="submit"
          disabled={loading || otp.some((d) => d === "")}
          className="w-full h-14 rounded-[10px] bg-[#2D5C8C] text-white flex items-center justify-center"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </Button>
      </form>
    </div>
  );
}
