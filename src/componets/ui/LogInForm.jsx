import { Link, Navigate } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import {
  doSignInWithEmailAndPassword,
  // doSignInWithGoogle,
  doPasswordReset,
} from "../../firebase/auth";
import { useState } from "react";
// import google from "../../../public/google.png";
import { notification } from "../../utils/helper";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

const LoginForm = () => {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const {
    loginUser,
    handleLoginSubmit,
    loginErrors,
    userLoggedIn,
    watchLogin,
    darkMode
  } = useContextApp();
  const email = watchLogin("email");
  const password = watchLogin("password");

  async function onSubmit(data) {
    console.log(data);
    if (!isSigningIn) {
      setIsSigningIn(true);
      try {
        await doSignInWithEmailAndPassword(email, password);
        notification("Uğurla daxil oldunuz!",'succes');
      } catch (error) {
        console.error("Daxilolma xətası:", error);
        notification("Daxil olmaq alınmadı. Lütfən, məlumatları yoxlayın.",'error');
      } finally {
        setIsSigningIn(false);
      }
    }
  }

  // const onGoogleSignIn = async (e) => {
  //   e.preventDefault();
  //   if (!isSigningIn) {
  //     setIsSigningIn(true);
  //     try {
  //       await doSignInWithGoogle();
  //     } catch (err) {
  //       console.error("Google ilə daxil olarkən xəta:", err);
  //       notification("Google ilə daxil olmaq alınmadı. Lütfən, yenidən cəhd edin.");
  //     } finally {
  //       setIsSigningIn(false);
  //     }
  //   }
  // };
  

  const handleForgotPassword = async () => {
    if (forgotPasswordEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(forgotPasswordEmail)) {
        notification("Düzgün formatda e-poçt daxil edin.",'info');
        return;
      }
      try {
        await doPasswordReset(forgotPasswordEmail);
        notification("E-poçtunuza parol sıfırlama e-poçtu göndərildi.",'success');
      } catch (error) {
        if (error.code === "auth/user-not-found") {
          notification("Bu e-poçt ünvanı ilə istifadəçi tapılmadı.",'error');
        } else if (error.code === "auth/invalid-email") {
          notification("Düzgün formatda e-poçt daxil edin.",'error');
        } else {
          notification(`Sıfırlama e-poçtu göndərmək alınmadı. Xəta: ${error.message}`,'error');
        }
      }
    } else {
      notification("Şifrəni sıfırlamaq üçün e-poçtunuzu daxil edin.",'info');
    }
  };
  

  const inputClass = `w-full rounded-xl border px-4 py-3.5 text-base outline-none transition-all duration-200 placeholder:text-stone-400 focus:border-[#ff9130] focus:ring-4 focus:ring-[#ff9130]/20 ${
    darkMode
      ? "border-[#3a3a3a] bg-[#242424] text-white"
      : "border-stone-200 bg-stone-50 text-stone-800 focus:bg-white"
  }`;

  return (
    <>
      {userLoggedIn && <Navigate to={"/"} replace={true} />}
      <main
        className={`flex min-h-screen items-center justify-center px-4 py-8 ${darkMode ? "bg-[#121212] text-white" : "bg-[#fafaf9] text-stone-700"}`}
      >
        <div
          className={`mx-auto grid w-full max-w-[1000px] overflow-hidden rounded-xl shadow-sm ring-1 md:grid-cols-2 ${darkMode ? "bg-[#1a1a1a] ring-white/10" : "bg-white ring-black/5"}`}
        >
          <div className="relative hidden flex-col justify-between overflow-hidden bg-[#FF7518] p-10 text-stone-950 md:flex">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-black/10 blur-2xl" />
            <div className="relative">
              <h2 className="text-3xl font-semibold leading-tight tracking-tight">
                Yenidən xoş gəldiniz!
              </h2>
              <p className="mt-3 text-white/90">
                Hesabınıza daxil olun və ən yaxşı təkliflərdən yararlanın.
              </p>
            </div>
            <img
              src="/login-register.svg"
              alt=""
              className="relative mx-auto mt-8 w-full max-w-[320px] drop-shadow-2xl"
            />
          </div>

          <div className="p-6 sm:p-10">
          <Link to="/">
            <figure className="mx-auto mb-6 w-[160px] md:mx-0">
              <img
                   src={darkMode ? "/download.svg" : "/herseyburada.svg"}

                alt="Hərşeyburada Logo"
                className="object-contain w-full h-full"
              />
            </figure>
          </Link>

          <h2 className={`mb-1 text-center text-3xl font-semibold tracking-tight md:text-left ${darkMode ? "text-white" : "text-stone-900"}`}>
            Daxil ol
          </h2>
          <p className="mb-8 text-center text-sm text-stone-500 md:text-left">
            Davam etmək üçün məlumatlarınızı daxil edin
          </p>
          <form
            onSubmit={handleLoginSubmit(onSubmit)}
            className="space-y-5"
            method="post"
          >
            <div className="input-group mb-5">
              <input
                type="text"
                id="email"
                {...loginUser("email", {
                  required: "Zəhmət olmasa emaili daxil edin",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Yanlış email formatı",
                  },
                })}
                className={inputClass}
                placeholder="Email"
              />
              <p className="text-red-500 text-sm mt-1">
                {loginErrors.email?.message}
              </p>
            </div>

      
            <div className="input-group mb-5 relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                {...loginUser("password", {
                  required: "Zəhmət olmasa parolunuzu daxil edin",
                  minLength: {
                    value: 6,
                    message: "Parol ən azı 6 simvol uzunluğunda olmalıdır",
                  },
                })}
                className={`${inputClass} pr-12`}
                placeholder="Parol"
              />
              <div
                className="absolute right-4 top-[26px] transform -translate-y-1/2 cursor-pointer transition-colors hover:text-[#ff9130]"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <FaRegEye className="text-gray-500" size={24} />
                ) : (
                  <FaRegEyeSlash className="text-gray-500" size={24} />
                )}
              </div>
              <p className="text-red-500 text-sm mt-1">
                {loginErrors.password?.message}
              </p>
            </div>

            <button
              className="btn-brand w-full"
              type="submit"
            >
              Daxil ol
            </button>

     
            {/* <div className="google-signin mb-6">
              <button
                onClick={onGoogleSignIn}
                className={`w-full flex items-center justify-center gap-3 ${darkMode ? "bg-[#202020]" : "bg-white"} border border-gray-300 py-3 px-5 rounded-md transition-all shadow-sm`}
              >
                <img src={google} alt="Google" className="w-5 h-5" />
                <span className={`${darkMode ? "text-white" : "text-gray-600"}`}>
                  Google ilə daxil olun
                </span>
              </button>
            </div> */}

         
            <div className="flex flex-col items-center justify-between gap-2 pt-2 text-sm sm:flex-row">
              <p className={`form-bottom text-center sm:text-left ${darkMode ? "text-gray-400" : "text-stone-600"}`}>
                Hesabın yoxdur?
                <Link
                  to={"/signup"}
                  className="ml-2 font-semibold text-[#ff9130] transition-colors hover:text-[#e8670f] hover:underline"
                >
                  Qeydiyyatdan keç
                </Link>
              </p>
              <p
                onClick={() => setForgotPasswordEmail(email)}
                className="cursor-pointer text-center text-sm font-medium text-[#ff9130] transition-colors hover:text-[#e8670f] sm:text-right"
                onDoubleClick={handleForgotPassword}
              >
                Parolu unutmusan?
              </p>
            </div>
          </form>
          </div>
        </div>
      </main>
    </>
  );
};

export default LoginForm;
