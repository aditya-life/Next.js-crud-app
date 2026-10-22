"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Page({ params }) {
  const { id } = React.use(params);
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setUser(data);
          setForm({ name: data.name || "", email: data.email || "" });
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    setIsSaving(true);
    try {
      await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setUser((prev) => ({ ...prev, ...form }));
      setIsEditing(false);
      alert("User updated successfully!");
    } catch {
      alert("Failed to update user.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    const confirmed = confirm(`Are you sure you want to delete ${user?.name}?`);
    if (!confirmed) return;

    try {
      await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "DELETE",
      });
      alert("User deleted successfully!");
      router.push("/users");
    } catch {
      alert("Failed to delete user.");
    }
  }

  if (loading) {
    return (
      <div className="py-12 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-2"></div>
        <p className="text-gray-500">Loading user details...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="py-12 text-center">
        <p className="text-red-500 font-medium mb-4">Error: {error || "User not found"}</p>
        <Link href="/users" className="text-blue-500 hover:underline">
          &larr; Back to Users List
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-8">
      <Link
        href="/users"
        className="inline-block text-sm text-gray-500 hover:text-gray-700 mb-4"
      >
        &larr; Back to All Users
      </Link>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
        {!isEditing ? (
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 text-white text-xl font-bold flex items-center justify-center">
                {user.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-sm text-gray-500">User ID #{id}</p>
              </div>
            </div>

            <div className="space-y-2 py-3 border-y border-gray-100 text-sm">
              <p>
                <span className="text-gray-400 font-medium">Email:</span>{" "}
                <span className="text-gray-800 font-medium">{user.email}</span>
              </p>
              {user.phone && (
                <p>
                  <span className="text-gray-400 font-medium">Phone:</span>{" "}
                  <span className="text-gray-800">{user.phone}</span>
                </p>
              )}
              {user.website && (
                <p>
                  <span className="text-gray-400 font-medium">Website:</span>{" "}
                  <span className="text-blue-600">{user.website}</span>
                </p>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition"
              >
                Edit Profile
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2 px-4 rounded-lg transition"
              >
                Delete User
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleUpdate} className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Edit User Details
            </h3>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                Full Name
              </label>
              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
