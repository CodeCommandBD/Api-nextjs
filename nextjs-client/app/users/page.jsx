"use client";

import React from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { useUsers } from "@/hooks/useUsers";
import { getImageUrl } from "@/lib/utils";

const UserList = () => {
  const [page, setPage] = React.useState(1);
  // Use TanStack Query hook with pagination
  const { data, isLoading, isError, isPlaceholderData } = useUsers(page);

  // Handle errors
  if (isError) {
    toast.error("Failed to fetch users");
  }

  const users = data?.users || [];
  const pagination = data?.pagination || {};

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">All Users</h1>

          <div className="grid gap-4">
            {users.map((user) => (
              <Link
                key={user._id}
                href={`/users/${user._id}`}
                className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={getImageUrl(user.profilePicture)}
                      alt={user.username}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {user.username}
                      </h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                  <svg
                    className="w-6 h-6 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          {users.length === 0 && (
            <p className="text-center text-gray-600">No users found</p>
          )}

          {/* Pagination Controls */}
          {users.length > 0 && (
            <div className="mt-8 flex justify-center items-center gap-4">
              <button
                onClick={() => setPage((old) => Math.max(old - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {page} of {pagination.totalPages || 1}
              </span>
              <button
                onClick={() => {
                  if (!isPlaceholderData && page < pagination.totalPages) {
                    setPage((old) => old + 1);
                  }
                }}
                disabled={isPlaceholderData || page >= pagination.totalPages}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserList;
