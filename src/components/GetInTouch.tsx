"use client";
import Link from "next/link";

export default function GetInTouch() {
  return (
    <footer id="GetInTouch" className=" bg-gray-900 text-gray-300 py-14 px-6 sm:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {/* Brand Section */}
        <div className="space-y-4">
          <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            VIGNAM
          </h3>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-sm">
            Bringing Ideas to Life with{" "}
            <span className="text-white font-medium">
              interactive 3D simulations
            </span>{" "}
            for education.
          </p>
        </div>

        {/* Contact Section */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-white uppercase tracking-wide">
            Contact Us
          </h4>
          <ul className="space-y-2 text-sm md:text-base">
            <li>
              <a
                href="mailto:vignam.edu@gmail.com"
                className="hover:text-blue-400 transition-colors duration-300"
              >
                vignam.edu@gmail.com
              </a>
            </li>
            <li>
              <a
                href="mailto:vibhanshu@vignam.in"
                className="hover:text-blue-400 transition-colors duration-300"
              >
                vibhanshu@vignam.in
              </a>
            </li>
          </ul>
        </div>

        {/* Policies Section */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-white uppercase tracking-wide">
            Policies
          </h4>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 text-sm md:text-base">
            <Link
              href="/terms"
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/refund"
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Divider + Copyright */}
      <div className="max-w-7xl mx-auto pt-6 mt-12 border-t border-gray-800 text-center text-sm text-gray-500">
        © {new Date().getFullYear()}{" "}
        <span className="font-medium text-gray-300">Vignam</span>. All rights
        reserved.
      </div>
    </footer>
  );
}
