export interface School {
  id: string;
  name: string;
  image: string;
  description: string;
  curriculum: string;
  students: number;
  address: string;
  phone: string;
  email: string;
  website?: string;
  rating: number;
  social: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  location: {
    lat: number;
    lng: number;
  };
}

export const schools: School[] = [
  {
    id: "1",
    name: "Green Valley International School",
    image: "/schools/green-valley.jpg",
    description:
      "A leading international school offering a balanced British curriculum.",
    curriculum: "British Curriculum",
    students: 1200,
    address: "Dubai, United Arab Emirates",
    phone: "+971 55 123 4567",
    email: "info@greenvalley.edu",
    website: "https://greenvalley.edu",
    rating: 4.6,
    social: {
      facebook: "https://facebook.com/greenvalley",
      instagram: "https://instagram.com/greenvalley",
    },
    location: { lat: 25.2048, lng: 55.2708 },
  },
  {
    id: "2",
    name: "Al Noor Private School",
    image: "/schools/noor.jfif",
    description:
      "A nurturing school focused on UAE values and modern education.",
    curriculum: "UAE Ministry Curriculum",
    students: 950,
    address: "Sharjah, United Arab Emirates",
    phone: "+971 56 987 6543",
    email: "contact@alnoor.edu",
    website: "https://alnoor.edu",
    rating: 4.2,
    social: {
      facebook: "https://facebook.com/alnoorschool",
      instagram: "https://instagram.com/alnoorschool",
    },
    location: { lat: 25.3463, lng: 55.4209 },
  },
];
