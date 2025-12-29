"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSchoolPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    address: "",
    image: "",
    curriculum: "",
    type: "",
    description: "",
    rating: 4.5,
    phone: "",
    email: "",
    website: "",
    social: {
      facebook: "",
      instagram: "",
      twitter: "",
    },
    location: {
      lat: "",
      lng: "",
    },
    students: 0,
  });

  const handleSubmit = () => {
    if (!form.name || !form.address) return;

    const existing = JSON.parse(localStorage.getItem("schools") || "[]");

    const newSchool = {
      ...form,
      id: Date.now().toString(),
      location: {
        lat: parseFloat(form.location.lat) || 0,
        lng: parseFloat(form.location.lng) || 0,
      },
      students: Number(form.students) || 0,
    };

    localStorage.setItem("schools", JSON.stringify([...existing, newSchool]));
    router.push("/schools");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-20 px-4">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-extrabold mb-8 text-slate-800">
          Add New School
        </h1>

        {/* Basic Info */}
        <input placeholder="School Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <input placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <input placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <input placeholder="Curriculum" value={form.curriculum} onChange={e => setForm({ ...form, curriculum: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border">
          <option value="">School Type</option>
          <option value="Private">Private</option>
          <option value="Public">Public</option>
          <option value="International">International</option>
        </select>
        <textarea placeholder="Short Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border h-24 resize-none" />

        {/* Rating */}
        <div className="mb-4">
          <label className="font-semibold text-slate-700">Rating: {form.rating}</label>
          <input type="range" min="1" max="5" step="0.1" value={form.rating} onChange={e => setForm({ ...form, rating: +e.target.value })} className="w-full mt-2" />
        </div>

        {/* Students */}
        <input placeholder="Number of Students" type="number" value={form.students} onChange={e => setForm({ ...form, students: +e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />

        {/* Contact Info */}
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <input placeholder="Website URL" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} className="w-full mb-4 px-5 py-4 rounded-xl border" />

        {/* Social Media */}
        <input placeholder="Facebook URL" value={form.social.facebook} onChange={e => setForm({ ...form, social: { ...form.social, facebook: e.target.value } })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <input placeholder="Instagram URL" value={form.social.instagram} onChange={e => setForm({ ...form, social: { ...form.social, instagram: e.target.value } })} className="w-full mb-4 px-5 py-4 rounded-xl border" />
        <input placeholder="Twitter URL" value={form.social.twitter} onChange={e => setForm({ ...form, social: { ...form.social, twitter: e.target.value } })} className="w-full mb-4 px-5 py-4 rounded-xl border" />

        {/* Location */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <input placeholder="Latitude" type="number" value={form.location.lat} onChange={e => setForm({ ...form, location: { ...form.location, lat: e.target.value } })} className="px-5 py-4 rounded-xl border" />
          <input placeholder="Longitude" type="number" value={form.location.lng} onChange={e => setForm({ ...form, location: { ...form.location, lng: e.target.value } })} className="px-5 py-4 rounded-xl border" />
        </div>

        <button onClick={handleSubmit} className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-lg font-bold hover:opacity-90 transition">
          Save School
        </button>
      </div>
    </div>
  );
}
