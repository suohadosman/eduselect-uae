"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar, FaArrowRight } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { schools as staticSchools } from "../data/schools";

type School = {
  id: string | number;
  name: string;
  address: string;
  image?: string;
  curriculum: string;
  rating: number;
};

export default function SchoolsSection() {
  const [search, setSearch] = useState("");
  const [curriculum, setCurriculum] = useState("");
  const [city, setCity] = useState("");
  const [schools, setSchools] = useState<School[]>([]);
  const { isLoggedIn } = useAuth();

  // 🔹 تحميل المدارس من static + localStorage
  useEffect(() => {
    const localSchools: School[] = JSON.parse(
      localStorage.getItem("schools") || "[]"
    );
    setSchools([...staticSchools, ...localSchools]);
  }, []);

  const cities = Array.from(new Set(schools.map(s => s.address)));
  const curriculums = Array.from(new Set(schools.map(s => s.curriculum)));

  const filtered = schools.filter(
    s =>
      s.name.toLowerCase().includes(search.toLowerCase()) &&
      (curriculum ? s.curriculum === curriculum : true) &&
      (city ? s.address === city : true)
  );

  // 🔹 دالة آمنة للصورة
  const getSafeImage = (image?: string) => {
    if (!image || image.trim() === "") return null;
    try {
      new URL(image); // إذا رابط صحيح
      return image;
    } catch {
      return null;
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-[#f8fafc] via-white to-[#eef2ff]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-5xl font-extrabold tracking-tight mb-12 text-center">
          <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
            Discover Exceptional Schools
          </span>
        </h2>

        {/* Add button */}
        {isLoggedIn && (
          <div className="flex justify-end mb-8">
            <Link
              href="/schools/add"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold shadow-lg hover:opacity-90 transition"
            >
              + Add New School
            </Link>
          </div>
        )}

        {/* Filters */}
        <div className="mb-16 p-6 rounded-3xl bg-white/70 backdrop-blur-xl shadow-xl border border-white/60 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by school name"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 px-6 py-4 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <select
            value={curriculum}
            onChange={e => setCurriculum(e.target.value)}
            className="px-6 py-4 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition"
          >
            <option value="">Curriculum</option>
            {curriculums.map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <select
            value={city}
            onChange={e => setCity(e.target.value)}
            className="px-6 py-4 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
          >
            <option value="">City</option>
            {cities.map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {filtered.map(school => (
            <div
              key={school.id}
              className="group relative rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Image / Alt */}
              <div className="relative h-64 overflow-hidden rounded-t-3xl bg-gray-200 flex items-center justify-center">
                {getSafeImage(school.image) ? (
                  <>
                    <Image
                      src={getSafeImage(school.image)!}
                      alt={school.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent" />
                  </>
                ) : (
                  <span className="text-gray-500 text-center px-4 text-lg font-semibold">
                    {school.name}
                  </span>
                )}
              </div>

              {/* Card body */}
              <div className="relative -mt-16 mx-6 mb-6 p-6 bg-white rounded-3xl shadow-xl flex flex-col min-h-[240px]">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {school.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{school.address}</p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      className={`text-sm ${
                        i < Math.round(school.rating)
                          ? "text-yellow-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-xs text-gray-500">
                    {school.rating.toFixed(1)}
                  </span>
                </div>

                <div className="mt-auto">
                  <Link
                    href={`/schools/${school.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 group-hover:text-emerald-500 transition"
                  >
                    Explore details
                    <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-16">
            No schools match your search.
          </p>
        )}
      </div>
    </section>
  );
}
