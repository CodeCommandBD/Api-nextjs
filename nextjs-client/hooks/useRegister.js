"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { registerUser } from "@/lib/api";

/**
 * Custom hook for user registration (POST)
 * @returns {Object} Mutation result with mutate, isPending, isError, error
 */
export const useRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      toast.success(data.message || "Registration successful");
      router.push("/login");
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Registration failed. Please try again";
      toast.error(errorMessage);
    },
  });
};
