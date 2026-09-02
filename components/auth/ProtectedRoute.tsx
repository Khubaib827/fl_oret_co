"use client";

import {
  ReactNode,
  useEffect,
} from "react";

import { useRouter } from "next/navigation";

import { useAuthContext } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const router = useRouter();

  const {
    user,
    loading,
  } = useAuthContext();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [
    loading,
    user,
    router,
  ]);

  /*
   * Wait until AuthContext has finished
   * checking localStorage.
   */
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f5f2] px-6">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />

          <p className="mt-4 text-gray-600">
            Checking your account...
          </p>
        </div>
      </main>
    );
  }

  /*
   * User is not authenticated.
   * Redirect is handled by useEffect.
   */
  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f5f2] px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Redirecting...
          </h1>

          <p className="mt-2 text-gray-600">
            Please log in to continue.
          </p>
        </div>
      </main>
    );
  }

  /*
   * User is authenticated.
   */
  return <>{children}</>;
}