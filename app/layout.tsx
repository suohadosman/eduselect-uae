import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <AuthProvider>
          <Navbar />
          <main className="pt-24">{children}</main>
        </AuthProvider>
        <footer className="bg-gray-100 py-10 text-center text-gray-700 mt-16">
          <p>EduSelect UAE &copy; {new Date().getFullYear()}. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
