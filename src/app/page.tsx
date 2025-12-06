"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {session ? (
          <>
            <h1 className={styles.title}>Welcome, {session.user?.name}!</h1>
            <p className={styles.subtitle}>You are logged in successfully.</p>
            <div className={styles.userInfo}>
              <p>
                <strong>Email:</strong> {session.user?.email}
              </p>
            </div>
            <button onClick={() => signOut()} className={styles.logoutButton}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <h1 className={styles.title}>Job Portal</h1>
            <p className={styles.subtitle}>
              Welcome to the Job Portal. Please sign in or create an account to
              continue.
            </p>
            <div className={styles.buttons}>
              <Link href="/login" className={styles.loginBtn}>
                Login
              </Link>
              <Link href="/signup" className={styles.signupBtn}>
                Sign Up
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
