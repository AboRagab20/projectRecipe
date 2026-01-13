import React from "react";
import logo from "../../assets/logo-BfNap0Pe.png";

export default function Footer() {
  return (
    <footer  className="bg-white rounded-lg shadow-sm  z-[55] relative">
      <div className=" mx-auto p-4 md:py-8">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <img src={logo} className="h-8" alt="Recipe Logo" />
            <span className="text-2xl font-semibold text-gray-800">
              Recipe
            </span>
          </div>

          <span className="text-blue-700 font-bold text-2xl">
            Route
          </span>

        </div>

        <hr className="my-6 border-gray-200 lg:my-8" />

        <p className="text-sm text-gray-500 text-center">
          © 2025{" "}
          <a
            href="https://www.facebook.com/EINagy"
            target="_blank"
            rel="noreferrer"
            className="hover:underline font-medium"
          >
            Nagy Osama™
          </a>
          . All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}
