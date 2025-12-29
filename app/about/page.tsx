import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-100 to-green-100 min-h-screen flex items-center justify-center">
        <div className="text-center px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-blue-700 via-green-500 to-green-700 bg-clip-text text-transparent drop-shadow-lg">
              EduSelect UAE
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-700">
            EduSelect UAE is dedicated to helping parents find the best schools for their children across the UAE. 
            Explore school curriculums, read genuine parent reviews, and make informed educational choices for your child's future.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6 space-y-10">
          <div>
            <h2 className="text-3xl font-bold text-green-700 mb-4">Our Mission</h2>
            <p className="text-gray-700">
              Our mission is to provide a reliable platform where parents can easily compare schools, curricula, and reviews to ensure the best education for their children.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-green-700 mb-4">Our Vision</h2>
            <p className="text-gray-700">
              To become the UAE’s leading school comparison platform, trusted by parents nationwide for its accuracy, transparency, and ease of use.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-green-700 mb-4">Why Choose Us</h2>
            <p className="text-gray-700">
              EduSelect UAE simplifies the school selection process by providing all the essential information in one place, from curriculum types to parent reviews, saving time and effort for busy families.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
