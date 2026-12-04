import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
    return (
        <>
            <div
                className="
    h-24
    bg-gradient-to-b
    from-transparent
    via-[#0a0a0a]
    to-black
    "
            />

            <footer
                className="
    bg-black
    text-gray-300
    "
            >
                <div className="max-w-7xl mx-auto px-8 py-12">

                    <h3 className="text-sm uppercase tracking-widest mb-6 text-gray-400">
                        HELP
                    </h3>

                    <div className="flex flex-wrap gap-4 text-sm mb-10">

                        <button className="hover:text-white">
                            About Us
                        </button>

                        <button className="hover:text-white">
                            Contact Us
                        </button>

                        <button className="hover:text-white">
                            FAQs
                        </button>

                        <button className="hover:text-white">
                            Terms & Conditions
                        </button>

                        <button className="hover:text-white">
                            Privacy Policy
                        </button>

                    </div>

                    <div className="border-t border-white/10 pt-10">

                        <div className="flex items-center justify-center gap-6 mb-10">

                            <div className="h-[1px] bg-gray-600 flex-1"></div>

                            <h2 className="text-3xl font-bold text-white">
                                Event Booking System
                            </h2>

                            <div className="h-[1px] bg-gray-600 flex-1"></div>

                        </div>

                        <div className="flex justify-center gap-5 mb-8">

                            <a
                                href="https://www.facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center hover:bg-blue-600 transition"
                            >
                                <FaFacebookF size={18} />
                            </a>

                            <a
                                href="https://www.instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center hover:bg-pink-600 transition"
                            >
                                <FaInstagram size={18} />
                            </a>

                            <a
                                href="https://www.youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center hover:bg-red-600 transition"
                            >
                                <FaYoutube size={18} />
                            </a>

                            <a
                                href="https://www.linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center hover:bg-blue-500 transition"
                            >
                                <FaLinkedinIn size={18} />
                            </a>

                        </div>

                        <p className="text-center text-sm text-gray-400">
                            Copyright © 2026 Event Booking System.
                            All Rights Reserved.
                        </p>

                        <p className="text-center text-xs text-gray-500 mt-3">
                            Discover amazing events and unforgettable experiences.
                        </p>

                    </div>

                </div>
            </footer>
  </>
  );
}