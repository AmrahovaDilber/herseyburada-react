import { Link, Navigate } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import { useState } from "react";
import { doCreateUserWithEmailAndPassword } from "../../firebase/auth";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { db } from "../../firebase/firebase";

const SignupForm = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const { userLoggedIn,darkMode } = useContextApp();
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const {
    register: registerUser,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: registerErrors },
    watch: watchRegister,
  } = useForm();

  const email = watchRegister("email");
  const password = watchRegister("password");
  const name = watchRegister("name");
  const surname = watchRegister("surname");
  const number = watchRegister("number");

  async function onSubmit(data) {
    console.log(data);
    setIsRegistering(true);
    try {
      const userCredential = await doCreateUserWithEmailAndPassword(
        email,
        password
      );
      const user = userCredential.user;

      await db.collection("users").doc(user.uid).set({
        name: name,
        surname: surname,
        email: email,
        number: number,
        uid: user.uid,
      });

      console.log("User registered and data saved");
      setIsRegistering(false);
    } catch (error) {
      console.error("Error registering user:", error.message);
      setIsRegistering(false);
    }
  }

  const inputClass = `w-full rounded-xl border px-4 py-3.5 text-base outline-none transition-all duration-200 placeholder:text-stone-400 focus:border-[#ff9130] focus:ring-4 focus:ring-[#ff9130]/20 ${
    darkMode
      ? "border-[#3a3a3a] bg-[#242424] text-white"
      : "border-stone-200 bg-stone-50 text-stone-800 focus:bg-white"
  }`;

  return (
    <>
      {userLoggedIn && <Navigate to={"/"} replace={true} />}
      <main   className={`flex min-h-screen items-center justify-center px-4 py-8 ${
          darkMode ? "bg-[#121212] text-white" : "bg-[#fafaf9] text-stone-700"
        }`}>
        <div   className={`mx-auto grid w-full max-w-[1000px] overflow-hidden rounded-xl shadow-sm ring-1 md:grid-cols-2 ${
            darkMode ? "bg-[#1a1a1a] ring-white/10" : "bg-white ring-black/5"
          }`}>
          <div className="relative hidden flex-col justify-between overflow-hidden bg-[#FF7518] p-10 text-stone-950 md:flex">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-black/10 blur-2xl" />
            <div className="relative">
              <h2 className="text-3xl font-semibold leading-tight tracking-tight">
                Bizə qoşulun!
              </h2>
              <p className="mt-3 text-white/90">
                Hesab yaradın, sevimli məhsullarınızı saxlayın və sifarişlərinizi asanlıqla izləyin.
              </p>
            </div>
            <img
              src="/login-register.svg"
              alt=""
              className="relative mx-auto mt-8 w-full max-w-[320px] drop-shadow-2xl"
            />
          </div>

          <div className="w-full p-6 sm:p-10">
            <Link to="/">
              <img
                src={darkMode ? "/download.svg" : "/herseyburada.svg"}
                alt="Hərşeyburada Logo"
                className="mx-auto mb-6 h-9 w-auto md:mx-0"
              />
            </Link>
            <h1
              className={`mb-1 text-center text-3xl font-semibold tracking-tight md:text-left ${darkMode ? "text-white" : "text-stone-900"}`}
            >
              Hesab yaradın
            </h1>
            <h3 className="mb-8 text-center text-sm text-stone-500 md:text-left">
              Məlumatlarınızı aşağıda qeyd edin
            </h3>
            <form
              onSubmit={handleRegisterSubmit(onSubmit)}
              className="flex flex-col space-y-4"
              method="post"
            >
            
              <div>
                <input
                  type="text"
                  {...registerUser("name", { required: "Ad tələb olunur" })}
                  className={inputClass}
                  placeholder="Ad"
                />
                <p className="mt-1 text-sm text-red-500">
                  {registerErrors.name?.message}
                </p>
              </div>

            
              <div>
                <input
                  type="text"
                  {...registerUser("surname", {
                    required: "Soyad tələb olunur",
                  })}
                className={inputClass}
                  placeholder="Soyad"
                />
                <p className="mt-1 text-sm text-red-500">
                  {registerErrors.surname?.message}
                </p>
              </div>

            
              <div>
                <input
                  type="email"
                  {...registerUser("email", {
                    required: "Email tələb olunur",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Yanlış email formatı",
                    },
                  })}
                className={inputClass}
                  placeholder="Email"
                />
                <p className="mt-1 text-sm text-red-500">
                  {registerErrors.email?.message}
                </p>
              </div>

       
              <div>
                <input
                  type="text"
                  {...registerUser("number", {
                    required: "Telefon nömrəsi tələb olunur",
                    minLength: {
                      value: 10,
                      message:
                        "Telefon nömrəsi ən azı 10 rəqəmdən ibarət olmalıdır",
                    },
                  })}
                className={inputClass}
                  placeholder="Telefon nömrəsi"
                />
                <p className="mt-1 text-sm text-red-500">
                  {registerErrors.number?.message}
                </p>
              </div>

             
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  {...registerUser("password", {
                    required: "Parol tələb olunur",
                    minLength: {
                      value: 6,
                      message: "Parol ən azı 6 simvoldan ibarət olmalıdır",
                    },
                  })}
                className={inputClass}
                  placeholder="Parol"
                />
                {showPassword ? (
                  <FaRegEye
                    className="absolute right-4 top-[15px] cursor-pointer text-gray-500 transition-colors hover:text-[#ff9130]"
                    size={24}
                    onClick={() => setShowPassword(!showPassword)}
                  />
                ) : (
                  <FaRegEyeSlash
                    className="absolute right-4 top-[15px] cursor-pointer text-gray-500 transition-colors hover:text-[#ff9130]"
                    size={24}
                    onClick={() => setShowPassword(!showPassword)}
                  />
                )}
                <p className="mt-1 text-sm text-red-500">
                  {registerErrors.password?.message}
                </p>
              </div>

 
              <div className="relative">
  <input
    type={showRePassword ? "text" : "password"}
    {...registerUser("rePassword", {
      required: "Zəhmət olmasa parolunuzu təsdiqləyin",
      validate: (value) =>
        value === watchRegister("password") ||
        "Parollar uyğun gəlmir",
    })}
    className={inputClass}
    placeholder="Şifrəni yenidən daxil edin"
  />
  {showRePassword ? (
    <FaRegEye
      className="absolute right-4 top-[15px] cursor-pointer text-gray-500 transition-colors hover:text-[#ff9130]"
      size={24}
      onClick={() => setShowRePassword(!showRePassword)}
    />
  ) : (
    <FaRegEyeSlash
      className="absolute right-4 top-[15px] cursor-pointer text-gray-500 transition-colors hover:text-[#ff9130]"
      size={24}
      onClick={() => setShowRePassword(!showRePassword)}
    />
  )}
  <p className="mt-1 text-sm text-red-500">
    {registerErrors.rePassword?.message}
  </p>
</div>


              <button
                className="btn-brand mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isRegistering}
              >
                {isRegistering ? "Yüklənir..." : "Hesab yarat"}
              </button>

 
              <p className={`pt-2 text-center text-sm ${darkMode ? "text-gray-400" : "text-stone-600"}`}>
                Artıq hesabın var?
                <Link
                  to="/login"
                  className="ml-2 font-semibold text-[#ff9130] transition-colors hover:text-[#e8670f] hover:underline"
                >
                  Daxil ol
              </Link>
              </p>
            </form>
          </div>
        </div>
      </main>
    </>
  );
};

export default SignupForm;
