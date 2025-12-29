"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("auth_user") || "null");
  const [schools, setSchools] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const all = JSON.parse(localStorage.getItem("schools") || "[]");
    setSchools(all.filter((s: any) => s.addedBy === user.id));
  }, []);

  if (!user) return <p className="p-6">Please login</p>;

  const remove = (id: string) => {
    const all = JSON.parse(localStorage.getItem("schools") || "[]");
    const updated = all.filter((s: any) => s.id !== id);

    localStorage.setItem("schools", JSON.stringify(updated));
    setSchools(updated.filter((s: any) => s.addedBy === user.id));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-10 text-center">My Schools</h1>

      {schools.length === 0 && (
        <p className="text-center text-gray-500">
          No schools added yet
        </p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {schools.map((s) => (
          <div
            key={s.id}
            className="bg-white rounded-2xl shadow-lg p-5 flex flex-col"
          >
            <div className="h-40 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
              {s.image ? (
                <img
                  src={s.image}
                  className="h-full w-full object-cover rounded-xl"
                />
              ) : (
                <span className="text-gray-500 font-semibold">
                  {s.name}
                </span>
              )}
            </div>

            <h2 className="font-bold text-lg">{s.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{s.address}</p>

            <button
              onClick={() => remove(s.id)}
              className="mt-auto bg-red-600 text-white py-2 rounded-xl hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
