"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Page({ params }) {
  const { id } = React.use(params);
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setForm({ name: data.name, email: data.email });
      });
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();

    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("User updated");
    setUser(form);
    setIsEditing(false);
  }

  async function handleDelete() {
    const confirmed = confirm("Are you sure?");
    if (!confirmed) return;
    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    });
    router.push("/users");
  }

  if (!user) return <p>Loading...</p>;

  return (
    <div className="p-4 mt-4 max-w-md mx-auto border rounded">
      {!isEditing ? (
        <>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>

          <div className="flex gap-3 mt-2">
            <button onClick={() => setIsEditing(true)}
              className="text-blue-500">Update
            </button>

            <button
              onClick={handleDelete}
              className="text-red-500">Delete
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={handleUpdate} className="flex flex-col gap-2">
          <input
            className="border px-3 py-2"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            className="border px-3 py-2"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <div className="flex gap-3">
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
              Update
            </button>

            <button type="button" onClick={() => setIsEditing(false)} className="text-gray-500">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
