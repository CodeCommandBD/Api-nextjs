"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { loginUser } from "@/lib/api";
import { useDispatch } from "react-redux";
import { login } from "@/lib/store/slices/authSlice";

/**
 * Custom hook for user login (POST)
 * @returns {Object} Mutation result with mutate, isPending, isError, error
 */
export const useLogin = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      // Store token in localStorage and Redux
      if (data.token) {
        dispatch(login(data.token));
        // Set cookie for Middleware access
        document.cookie = `token=${data.token}; path=/; max-age=86400; SameSite=Strict`;
      }
      toast.success(data.message || "Login Successful");
      router.push("/profile");
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Login failed. Please check your credentials";
      toast.error(errorMessage);
    },
  });
};
