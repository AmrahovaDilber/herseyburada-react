import { useEffect, useRef, useState } from "react";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoCartOutline, IoMoonOutline, IoPersonOutline, IoSunnyOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import { doSignOut } from "../../firebase/auth";

export default function NavLinks() {
  const { userLoggedIn, carts, favorites , toggleDarkMode,darkMode} = useContextApp();
  const [cartLength, setCartLength] = useState(null);
  const [favoritesLength, setFavoritesLength] = useState(null);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  useEffect(() => {
    setCartLength(carts.length);
  }, [carts]);

  useEffect(() => {
    setFavoritesLength(favorites.length);
  }, [favorites]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const handleAccountClick = () => {
    if (userLoggedIn) {
      setDropdownOpen((prev) => !prev);
    } else {
      navigate("/login");
    }
  };
  return (
    <nav className="flex space-x-6">
  <Link
  to="/cartpage" aria-label="Səbət"
  className="group flex items-center gap-1 text-[#1a1a1a] dark:text-white transition-colors duration-300 ease-in-out hover:text-[#ff9130]"
>
  <div className="relative">
    <IoCartOutline className="text-[22px] transition-transform duration-300 transform group-hover:scale-110 group-hover:text-[#ff9130] ease-in-out" />
    {cartLength > 0 && (
      <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF7518] text-stone-950 text-[10px] font-semibold shadow-sm">
        {cartLength}
      </span>
    )}
  </div>
  <span className="transition-colors duration-300 group-hover:text-[#ff9130] hidden xl:inline">Səbət</span>
</Link>

<Link
  to="/wishlist" aria-label="Sevimlilər"
  className="group flex items-center gap-1 text-[#1a1a1a] dark:text-white transition-colors duration-200 ease-in-out hover:text-[#ff9130]"
>
  <div className="relative">
    <IoMdHeartEmpty className="text-[22px] transition-transform duration-100 transform group-hover:scale-110 group-hover:text-[#ff9130] ease-in-out" />
    {favoritesLength > 0 && (
      <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF7518] text-stone-950 text-[10px] font-semibold shadow-sm transform group-hover:scale-105 transition-transform duration-100 ease-in-out">
        {favoritesLength}
      </span>
    )}
  </div>
  <span className="transition-colors duration-100 group-hover:text-[#ff9130] hidden xl:inline">Sevimlilər</span>
</Link>


  
    <button
        onClick={toggleDarkMode}
        className="flex items-center justify-center text-gray-900 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors duration-300"
        aria-label="Toggle dark mode"
      >
        {darkMode ? (
          <IoSunnyOutline className="text-[22px]"/>
        ) : (
          <IoMoonOutline className="text-[22px]" />
        )}
      </button>


      <div className="relative group" ref={dropdownRef}>
        <button
          className="text-gray-500 "
          onClick={handleAccountClick}
        >
          <div className="flex items-center gap-1 w-[35px] h-[35px] rounded-full bg-stone-100 ring-1 ring-stone-200 transition-all duration-300 ease-in-out justify-center text-[#1a1a1a] hover:bg-[#FF7518] hover:text-stone-950 hover:ring-[#FF7518]">
            <IoPersonOutline className="rounded-full  text-[24px]" />
          </div>
        </button>
        {isDropdownOpen && userLoggedIn && (
          <div
            id="dropdown"
            className="absolute right-0 top-full z-50 mt-3 w-[220px] overflow-hidden rounded-xl border border-stone-100 bg-white py-2 shadow-sm ring-1 ring-black/5 dark:border-stone-700 dark:bg-[#202020] dark:ring-white/10"
          >
            <Link
              to={"/contact"}
              className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-orange-50 hover:text-[#ff7518] dark:text-stone-200 dark:hover:bg-[#2a2a2a]"
            >
              <img
                src="/Icon-service.svg"
                alt="Service Icon"
                className="size-[21px] w-[20%] mr-2"
              />
              <span className="text-left w-[80%]">Müştəri xidməti</span>
            </Link>

            <Link
              to={"/login"}
              className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-orange-50 hover:text-[#ff7518] dark:text-stone-200 dark:hover:bg-[#2a2a2a]"
            >
              <img
                src="/Icon-logout.svg"
                alt="Logout Icon"
                className="size-[24px] w-[20%] mr-2"
              />
              <span
                onClick={() => {
                  const res = window.confirm(
                    "Çıxış etmək istədiyinizə əminsiniz?"
                  );
                  if (res) {
                    doSignOut().then(() => {
                      navigate("/login");
                      setDropdownOpen(false);
                    });
                  }
                }}
                className="text-left w-[80%]"
              >
                Çıxış et
              </span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
