"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import {
  FaStar,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaUsers,
  FaBook,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import { schools as staticSchools } from "../../data/schools";

type School = {
  id: string;
  name: string;
  address: string;
  image?: string;
  curriculum: string;
  rating: number;
  description?: string;
  students?: number;
  phone?: string;
  email?: string;
  website?: string;
  social?: { facebook?: string; instagram?: string; twitter?: string };
  location?: { lat: number; lng: number };
};

export default function SchoolDetails() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [school, setSchool] = useState<School | null>(null);

  // 🔹 تحميل المدرسة من localStorage أو staticSchools
  useEffect(() => {
    const localSchools: School[] = JSON.parse(
      localStorage.getItem("schools") || "[]"
    );
    const found =
      localSchools.find(s => s.id === id) ||
      staticSchools.find(s => s.id === id);

    if (!found) {
      router.push("/404");
    } else {
      setSchool(found);
    }
  }, [id, router]);

  if (!school) return <div>Loading...</div>;

  const getSafeImage = (image?: string) => {
    if (!image || image.trim() === "") return null;
    try {
      new URL(image);
      return image;
    } catch {
      return null;
    }
  };

  return (
    <main className="bg-slate-50">
      {/* ================= HERO ================= */}
      <section className="relative h-[65vh]">
        {getSafeImage(school.image) ? (
          <>
            <Image
              src={school.image!}
              alt={school.name}
              fill
              priority
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end" />
          </>
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-300 text-gray-700 text-2xl font-bold">
            {school.name}
          </div>
        )}

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-12 text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              {school.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  className={
                    i < Math.round(school.rating)
                      ? "text-yellow-400"
                      : "text-gray-400"
                  }
                />
              ))}
              <span className="text-sm font-medium">
                {school.rating.toFixed(1)} / 5
              </span>
            </div>

            <p className="flex items-center gap-2 text-gray-200">
              <FaMapMarkerAlt /> {school.address}
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-10">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-10">
          {/* About */}
          <div className="bg-white rounded-2xl p-8 shadow">
            <h2 className="text-2xl font-bold mb-4">About the School</h2>
            <p className="text-gray-700 leading-relaxed">
              {school.description || "-"}
            </p>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-2 gap-6">
            <InfoCard
              icon={<FaBook />}
              label="Curriculum"
              value={school.curriculum || "-"}
            />
            <InfoCard
              icon={<FaUsers />}
              label="Students"
              value={`${school.students || 0}+`}
            />
          </div>

          {/* Map */}
          {school.location && (
            <div className="bg-white rounded-2xl p-6 shadow">
              <h2 className="text-xl font-semibold mb-4">School Location</h2>
              <iframe
                className="w-full h-80 rounded-xl border"
                loading="lazy"
                src={`https://www.google.com/maps?q=${school.location.lat},${school.location.lng}&z=15&output=embed`}
              />
            </div>
          )}
        </div>

        {/* RIGHT */}
        <aside className="bg-white shadow-xl rounded-2xl p-8 space-y-6 h-fit sticky top-28">
          <h3 className="text-xl font-bold">Contact Information</h3>

          <ContactItem icon={<FaPhone />} text={school.phone || "-"} />
          <ContactItem icon={<FaEnvelope />} text={school.email || "-"} />
          {school.website && <ContactItem icon={<FaGlobe />} text={school.website} link />}

          {/* Social Media */}
          <div>
            <h4 className="text-sm font-semibold text-gray-500 mb-3">
              Follow the School
            </h4>
            <div className="flex gap-4">
              {school.social?.facebook && (
                <SocialIcon href={school.social.facebook} icon={<FaFacebook />} />
              )}
              {school.social?.instagram && (
                <SocialIcon href={school.social.instagram} icon={<FaInstagram />} />
              )}
              {school.social?.twitter && (
                <SocialIcon href={school.social.twitter} icon={<FaTwitter />} />
              )}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

/* ================= COMPONENTS ================= */
function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow">
      <div className="text-blue-600 text-xl">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}

function ContactItem({
  icon,
  text,
  link,
}: {
  icon: React.ReactNode;
  text: string;
  link?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 text-gray-700">
      <span className="text-blue-600">{icon}</span>
      {link ? (
        <a href={text} target="_blank" className="hover:underline">
          {text}
        </a>
      ) : (
        <span>{text}</span>
      )}
    </div>
  );
}

function SocialIcon({
  href,
  icon,
}: {
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      className="w-10 h-10 flex items-center justify-center rounded-full border text-blue-600 hover:bg-blue-600 hover:text-white transition"
    >
      {icon}
    </a>
  );
}
