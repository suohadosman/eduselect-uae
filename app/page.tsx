import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-100 to-green-100 min-h-screen flex items-center justify-center">
        <div className="text-center px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Find the{" "}
            <span className="bg-gradient-to-r from-blue-700 via-green-500 to-green-700 bg-clip-text text-transparent drop-shadow-lg">
              Best School
            </span>
            <br />
            for Your Child in the UAE
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-700">
            Compare schools, explore curriculums, read real parent reviews,
            and make the right educational choice.
          </p>
        </div>
      </section>
    </>
  );
}
