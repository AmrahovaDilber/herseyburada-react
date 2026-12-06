import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import { doSignOut } from "../../firebase/auth";
import { IoIosSearch, IoMdClose } from "react-icons/io";
import NavLinks from "./NavLinks";
import data, { servicesData } from "../../data/categoriesData";
import { FaBars } from "react-icons/fa";
import { RiMenuSearchLine } from "react-icons/ri";
import { IoHomeOutline, IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
export default function Header() {
  const { userLoggedIn, handleInputChange, query, darkMode, toggleDarkMode } =
    useContextApp();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  return (
    <>
      <div className="bg-stone-950 px-4 py-2 text-center text-xs tracking-wide text-white">
        {servicesData[0].description}
      </div>
      <header className="sticky top-0 z-[999] border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-[#121212]">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4 xl:px-0">
          <div className="flex flex-1 items-center">
            <button
              type="button"
              aria-label="Menyunu aç"
              className="inline-flex items-center justify-center rounded-md p-2 text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800 lg:hidden"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            >
              <FaBars className="h-5 w-5" />
            </button>
            <nav className="hidden items-center gap-6 text-sm text-stone-700 dark:text-stone-200 lg:flex">
              <Link to="/products/Qadın" className="hover:text-[#C2530A] dark:hover:text-[#FF7518]">Qadın</Link>
              <Link to="/products/Kişi" className="hover:text-[#C2530A] dark:hover:text-[#FF7518]">Kişi</Link>
              <Link to="/about" className="hover:text-[#C2530A] dark:hover:text-[#FF7518]">Haqqımızda</Link>
            </nav>
          </div>

          <Link to="/" className="shrink-0">
            <img
              className="h-8 w-auto sm:h-9"
              src={darkMode ? "/download.svg" : "/herseyburada.svg"}
              alt="hərşeyburada"
            />
          </Link>

          <div className="flex flex-1 items-center justify-end gap-4">
            <label className="hidden w-44 items-center rounded-full bg-stone-100 transition-shadow focus-within:ring-2 focus-within:ring-[#FF7518]/60 hover:bg-stone-200/70 dark:bg-[#202020] dark:hover:bg-[#262626] lg:flex xl:w-60">
              <span className="sr-only">Axtarış</span>
              <input
                className="grow bg-transparent px-4 py-2 text-sm text-stone-900 outline-none placeholder:text-stone-500 dark:text-stone-200 dark:placeholder:text-stone-400"
                type="text"
                value={query}
                placeholder="Axtar..."
                onChange={handleInputChange}
              />
              <IoIosSearch className="mr-3 shrink-0 text-lg text-stone-500 dark:text-stone-300" />
            </label>
            <div className="hidden lg:flex">
              <NavLinks />
            </div>
          </div>
        </div>

        <nav
          aria-label="Kateqoriyalar"
          className="hidden border-t border-stone-100 dark:border-stone-800 lg:block"
        >
          <ul className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2.5 text-[13px] text-stone-600 dark:text-stone-300 xl:gap-8">
            {data.kateqoriyalar.map((cat) => (
              <li key={cat.kateqoriya_id}>
                <Link
                  to={`/products/${cat.kateqoriya_adı}`}
                  className="whitespace-nowrap hover:text-stone-950 hover:underline underline-offset-4 dark:hover:text-white"
                >
                  {cat.kateqoriya_adı}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="fixed top-0 left-0 w-full p-2 transition transform origin-top lg:hidden bg-white dark:bg-[#202020]">
            <div className="rounded-lg shadow-sm ring-1 ring-black ring-opacity-5 bg-white dark:bg-[#202020] divide-y-2 divide-gray-50 dark:divide-gray-700">
              <div className="pt-5 pb-6 px-5">
                <div className="flex items-center justify-between">
                  <Link to="/">
                    <img
                      className="h-8 w-auto"
                      src="/herseyburada.svg"
                      alt="Logo"
                    />
                  </Link>
                  <div className="-mr-2">
                    <button
                      type="button"
                      className="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="sr-only">Close menu</span>
                      <IoMdClose className="size-[26px] object-cover" />
                    </button>
                  </div>
                </div>
                <div className="mt-6">
                  <div className="flex justify-between items-center h-10 grow rounded-full border">
                    <input
                      className="bg-transparent placeholder-black opacity-50 outline-none text-sm grow px-4"
                      type="text"
                      value={query}
                      placeholder="Nə ilə maraqlanırsınız?"
                      onChange={handleInputChange}
                    />
                    <Link className="size-8 bg-[#ff9130] rounded-full cursor-pointer text-white inline-flex justify-center items-center mr-1">
                      <i className="fa-solid fa-magnifying-glass text-xs" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Dark Mode Toggle Button */}
              <button
                onClick={toggleDarkMode}
                className="flex items-center justify-center px-4 sm:px-0 text-gray-900 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors duration-300"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <IoSunnyOutline className="text-[22px]" />
                ) : (
                  <IoMoonOutline className="text-[22px]" />
                )}
              </button>

              {/* Other Links */}
              <div className="py-6 px-5 space-y-6">
                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                  <Link
                    to="/cartpage"
                    className="text-base font-medium text-gray-900 hover:text-gray-700 dark:text-[#fff]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Səbət
                  </Link>
                  <Link
                    to="/wishlist"
                    className="text-base font-medium text-gray-900 hover:text-gray-700 dark:text-[#fff]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Favoritlər
                  </Link>
                  <Link
                    to="/about"
                    className="text-base font-medium text-gray-900 hover:text-gray-700 dark:text-[#fff]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Haqqımızda
                  </Link>

                  {userLoggedIn ? (
                    <Link
                      to="/contact"
                      className="text-base font-medium text-gray-900 hover:text-gray-700 dark:text-[#fff]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Əlaqə
                    </Link>
                  ) : (
                    <Link
                      to="/login"
                      className="text-base font-medium text-gray-900 hover:text-gray-700 dark:text-[#fff]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Daxil ol
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Responsive Footer with Icons */}

      <footer className="fixed bottom-0 left-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.06)] lg:hidden z-[999]">
        <div className="flex justify-around items-center py-2 border-t-[1px] border-gray-200 dark:border-gray-700">
          <Link
            to="/"
            className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-[#ff9130] transition duration-200"
          >
            <IoHomeOutline className="text-lg" />
            <span className="text-xs">Ana Səhifə</span>
          </Link>
          <Link
            to="/cartpage"
            className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-[#ff9130] transition duration-200"
          >
            <i className="fas fa-shopping-cart text-lg"></i>
            <span className="text-xs">Səbət</span>
          </Link>
          <Link
            to="/products/Qadın"
            className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-[#ff9130] transition duration-200"
          >
            <RiMenuSearchLine className="size-[23px]" />
            <span className="text-xs">Kataloq</span>
          </Link>
          <Link
            to="/wishlist"
            className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-[#ff9130] transition duration-200"
          >
            <i className="fas fa-heart text-lg"></i>
            <span className="text-xs">Favoritlər</span>
          </Link>
          {/* User Icon */}
          {userLoggedIn ? (
            <button
              onClick={() => {
                if (window.confirm("Çıxış etmək istədiyinizə əminsiniz?")) {
                  doSignOut().then(() => {
                    navigate("/login");
                    setMobileMenuOpen(false);
                  });
                }
              }}
              className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-[#ff9130] transition duration-200"
            >
              <i className="fas fa-user text-lg"></i>
              <span className="text-xs">Çıxış et</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="flex flex-col items-center text-gray-700 dark:text-gray-300 hover:text-[#ff9130] transition duration-200"
            >
              <i className="fas fa-sign-in-alt text-lg"></i>
              <span className="text-xs">Daxil ol</span>
            </Link>
          )}
        </div>
      </footer>
    </>
  );
}
