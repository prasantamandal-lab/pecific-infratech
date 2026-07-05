import { useState } from "react";
import logo from "../../assets/images/logo.png";

function NavbarMobile() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}

      <nav className="fixed top-0 left-0 w-full z-50 bg-[#031B4E]/95 backdrop-blur-md border-b border-white/10">

        <div className="h-[74px] px-5 flex items-center justify-between">

          {/* Logo */}

          <div className="flex items-center gap-3">

            <img
              src={logo}
              alt="Pecific Infratech"
              className="w-12 h-12 object-contain"
            />

            <div>

              <h2 className="text-white text-[18px] font-bold leading-none">
                Pecific
              </h2>

              <p className="text-[#FF6B00] text-[11px] font-bold tracking-[2px] mt-1">
                INFRATECH
              </p>

            </div>

          </div>

          {/* Menu Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-12 h-12 rounded-xl border border-white/20 flex flex-col justify-center items-center gap-[5px]"
          >
            <span className="w-6 h-[2px] bg-white rounded"></span>
            <span className="w-6 h-[2px] bg-white rounded"></span>
            <span className="w-6 h-[2px] bg-white rounded"></span>
          </button>

        </div>

      </nav>

      {/* Mobile Drawer */}

      <div
        className={`fixed top-0 right-0 w-[82%] h-screen bg-[#031B4E] z-[60] transform transition-all duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* Header */}

        <div className="flex items-center justify-between px-6 h-[75px] border-b border-white/10">

          <div className="flex items-center gap-3">

            <img
              src={logo}
              alt="logo"
              className="w-11 h-11"
            />

            <div>

              <h2 className="text-white font-bold">
                Pecific
              </h2>

              <p className="text-[#FF6B00] text-xs font-bold">
                INFRATECH
              </p>

            </div>

          </div>

          <button
            onClick={() => setMenuOpen(false)}
            className="text-white text-3xl"
          >
            ✕
          </button>

        </div>

        {/* Navigation */}

        <div className="flex flex-col mt-8">

          {[
            "Home",
            "About",
            "Services",
            "Projects",
            "Find Experts",
            "How It Works",
            "Resources",
            "Contact",
          ].map((item) => (
            <a
              key={item}
              href="#"
              onClick={() => setMenuOpen(false)}
              className="text-white text-lg font-medium px-8 py-5 border-b border-white/5 hover:bg-[#FF6B00] transition"
            >
              {item}
            </a>
          ))}

        </div>

        {/* Bottom */}

        <div className="absolute bottom-8 left-6 right-6">

          <button className="w-full bg-[#FF6B00] text-white py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition">
            Start Your Project
          </button>

          <div className="mt-6 text-center">

            <p className="text-gray-400 text-sm">
              Need Help?
            </p>

            <h3 className="text-white font-bold text-lg mt-1">
              +91 91234 56789
            </h3>

          </div>

        </div>

      </div>

      {/* Overlay */}

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        ></div>
      )}
    </>
  );
}

export default NavbarMobile;