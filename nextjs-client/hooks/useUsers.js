"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAllUsers } from "@/lib/api";

/**
 * Custom hook to fetch all users with pagination
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @returns {Object} Query result with data, isLoading, isError, error
 */
export const useUsers = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["users", page],
    queryFn: () => getAllUsers(page, limit),
    placeholderData: keepPreviousData,
    retry: 1,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
