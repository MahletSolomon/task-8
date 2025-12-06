"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import styles from "@/styles/auth.module.css";

export default function VerifyEmailPage() {
    const router = useRouter();
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");
    const [timer, setTimer] = useState(30);
    const [canResend, setCanResend] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        const storedEmail = sessionStorage.getItem("verifyEmail");
        if (!storedEmail) {
            router.push("/signup");
            return;
        }
        setEmail(storedEmail);
    }, [router]);

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setCanResend(true);
        }
    }, [timer]);

    const handleOtpChange = (index: number, value: string) => {
        if (value.length > 1) {
            value = value.slice(-1);
        }

        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, 4);
        if (!/^\d+$/.test(pastedData)) return;

        const newOtp = [...otp];
        pastedData.split("").forEach((char, index) => {
            if (index < 4) newOtp[index] = char;
        });
        setOtp(newOtp);

        const focusIndex = Math.min(pastedData.length, 3);
        inputRefs.current[focusIndex]?.focus();
    };

    const handleSubmit = async () => {
        const otpValue = otp.join("");
        if (otpValue.length !== 4) {
            setError("Please enter the complete verification code");
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const response = await fetch(
                "https://akil-backend.onrender.com/verify-email",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email,
                        OTP: otpValue,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Verification failed");
            }

            // Clear stored email and redirect to login
            sessionStorage.removeItem("verifyEmail");
            router.push("/login?verified=true");
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    const handleResend = async () => {
        if (!canResend) return;

        setTimer(30);
        setCanResend(false);
        // Implement resend logic here if API supports it
    };

    const isOtpComplete = otp.every((digit) => digit !== "");

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <div className={styles.verifyContainer}>
            <div className={styles.verifyCard}>
                <h1 className={styles.verifyTitle}>Verify Email</h1>
                <p className={styles.verifyDescription}>
                    We&apos;ve sent a verification code to the email address you provided.
                    To complete the verification process, please enter the code here.
                </p>

                {error && (
                    <div className={`${styles.alert} ${styles.alertError}`}>{error}</div>
                )}

                <div className={styles.otpContainer} onPaste={handlePaste}>
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => {
                                inputRefs.current[index] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleOtpChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className={styles.otpInput}
                        />
                    ))}
                </div>

                <p className={styles.resendText}>
                    You can request to{" "}
                    <span
                        className={styles.resendLink}
                        onClick={handleResend}
                        style={{ cursor: canResend ? "pointer" : "default" }}
                    >
                        Resend code
                    </span>{" "}
                    in <span className={styles.timer}>{formatTime(timer)}</span>
                </p>

                <button
                    onClick={handleSubmit}
                    className={`${styles.verifyButton} ${isOtpComplete ? styles.active : ""}`}
                    disabled={isLoading || !isOtpComplete}
                >
                    {isLoading ? "Verifying..." : "Continue"}
                </button>
            </div>
        </div>
    );
}
