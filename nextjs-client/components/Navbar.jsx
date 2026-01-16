"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/lib/store/slices/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();

  // Get auth state from Redux
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  // logout handler
  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    router.push("/login");
  };

  return (
    <div>
      <nav>
        <div className="flex justify-center gap-4 bg-blue-500 text-white p-4 font-bold">
          <Link href="/">Home</Link>
          {isAuthenticated ? (
            <>
              <Link href="/profile">Profile</Link>
              <button
                onClick={handleLogout}
                className="hover:bg-blue-600 px-3 py-1 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
