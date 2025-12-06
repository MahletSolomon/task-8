"use client";

import { useState, useEffect, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "@/styles/auth.module.css";

interface LoginFormData {
    email: string;
    password: string;
}

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>();

    useEffect(() => {
        if (searchParams.get("verified") === "true") {
            setSuccessMessage("Email verified successfully! You can now log in.");
        }
    }, [searchParams]);

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);
        setError("");

        try {
            const result = await signIn("credentials", {
                email: data.email,
                password: data.password,
                redirect: false,
            });

            if (result?.error) {
                setError(result.error);
            } else {
                router.push("/");
                router.refresh();
            }
        } catch {
            setError("An error occurred during login");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <div className={styles.loginLeft}></div>
            <div className={styles.loginRight}>
                <div className={styles.loginCard}>
                    <h1 className={styles.loginTitle}>Welcome Back,</h1>

                    {successMessage && (
                        <div className={`${styles.alert} ${styles.alertSuccess}`}>
                            {successMessage}
                        </div>
                    )}

                    {error && (
                        <div className={`${styles.alert} ${styles.alertError}`}>{error}</div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className={styles.loginForm}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="email" className={styles.label}>
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter email address"
                                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: "Invalid email address",
                                    },
                                })}
                            />
                            {errors.email && (
                                <span className={styles.errorText}>{errors.email.message}</span>
                            )}
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password" className={styles.label}>
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Enter password"
                                className={`${styles.input} ${errors.password ? styles.inputError : ""}`}
                                {...register("password", {
                                    required: "Password is required",
                                })}
                            />
                            {errors.password && (
                                <span className={styles.errorText}>
                                    {errors.password.message}
                                </span>
                            )}
                        </div>

                        <button
                            type="submit"
                            className={styles.loginButton}
                            disabled={isLoading}
                        >
                            {isLoading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <p className={styles.loginFooter}>
                        Don&apos;t have an account? <Link href="/signup">Sign Up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div className={styles.loginContainer}>Loading...</div>}>
            <LoginForm />
        </Suspense>
    );
}
