"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateProfile } from "@/lib/api";

/**
 * Custom hook for updating user profile (PUT) with Optimistic Updates
 * @returns {Object} Mutation result with mutate, isPending, isError, error
 */
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,

    // ✨ Optimistic Update - UI instantly update হবে
    onMutate: async (newProfileData) => {
      // 1. Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["profile"] });

      // 2. Snapshot the previous value
      const previousProfile = queryClient.getQueryData(["profile"]);

      // 3. Optimistically update to the new value
      queryClient.setQueryData(["profile"], (old) => {
        if (!old) return old;

        // Handle both JSON and FormData
        let changes = {};
        if (newProfileData instanceof FormData) {
          // Extract text fields from FormData for optimistic update
          newProfileData.forEach((value, key) => {
            // Skip file objects for optimistic update as we don't have the URL
            if (typeof value === "string") {
              changes[key] = value;
            }
          });
        } else {
          changes = newProfileData;
        }

        return {
          ...old,
          user: {
            ...old.user,
            ...changes,
          },
        };
      });

      // 4. Return context with previous value
      return { previousProfile };
    },

    // ✅ Success - Server confirm করেছে
    onSuccess: (data) => {
      toast.success(data.message || "Profile updated successfully");
    },

    // ❌ Error - Rollback করতে হবে
    onError: (error, newProfileData, context) => {
      // Rollback to previous value
      if (context?.previousProfile) {
        queryClient.setQueryData(["profile"], context.previousProfile);
      }

      const errorMessage =
        error.response?.data?.message || "Failed to update profile";
      toast.error(errorMessage);
    },

    // 🔄 Settled - Success/Error যাই হোক, final sync
    onSettled: () => {
      // Refetch to ensure we have the latest data from server
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};
