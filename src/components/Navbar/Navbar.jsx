import NavbarDesktop from "./NavbarDesktop";
import NavbarMobile from "./NavbarMobile";

function Navbar() {
  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden lg:block">
        <NavbarDesktop />
      </div>

      {/* Mobile Navbar */}
      <div className="block lg:hidden">
        <NavbarMobile />
      </div>
    </>
  );
}

export default Navbar;