import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "./components/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Web Film",
  description: "Create and share your anime watchlist easily",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen app-bg text-gray-100`}
      >
        <div className="min-h-screen flex flex-col">
          {/* Navbar dan isi utama */}
          <AuthProvider>{children}</AuthProvider>

          {/* Footer elegan */}
          <footer className="mt-auto text-center py-6 text-sm">
            <p className="text-gray-400">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold bg-gradient-to-r from-rose-400 via-rose-500 to-rose-600 bg-clip-text text-transparent hover:from-rose-500 hover:to-pink-500 transition-all duration-500">
                Web Book
              </span>
              . All rights reserved.
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Crafted with ❤️ and a hint of maroon magic.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
