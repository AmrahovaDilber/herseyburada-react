import { useForm } from 'react-hook-form';
import { useRef } from 'react';
import emailjs from '@emailjs/browser';

const inputClass =
  "w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-stone-800 placeholder-stone-400 outline-none transition-all duration-200 focus:border-[#ff9130] focus:bg-white focus:ring-4 focus:ring-[#ff9130]/20 dark:border-stone-700 dark:bg-[#2a2a2a] dark:text-white dark:placeholder-stone-500 dark:focus:bg-[#333]";

const ContactForm = () => {
  const formRef = useRef(); 
  const { register, handleSubmit, formState } = useForm();
  const { errors } = formState;

  function onSubmit(data) {
    console.log(data);
    emailjs
      .sendForm('service_x165pd3', 'template_ogqf8df', formRef.current, 'tLHxzJLhqO4YWH7bh')
      .then(
        () => {
          alert('Mesajınız uğurla email hesabımıza göndərildi. Sizinlə əlaqə saxlayacağıq!');
        },
        (error) => {
          alert('Mesajı göndərmək alınmadı! ' + error.text);
        }
      );
  }

  return (
    <form 
      ref={formRef} 
      onSubmit={handleSubmit(onSubmit)} 
      className="py-8 px-6 sm:py-10 sm:px-8 lg:py-12 lg:px-12 space-y-6 rounded-xl bg-white dark:bg-[#202020] shadow-card ring-1 ring-black/5 dark:ring-white/10"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <input
            type="text"
            placeholder="Ad"
            {...register('name', {
              required: "Zəhmət olmasa sahəni doldurun",
              minLength: {
                value: 3,
                message: "Ad ən azı 3 simvol uzunluğunda olmalıdır"
              }
            })}
            className={`${inputClass} h-12`}
          />
          <p className="mt-1 text-sm text-red-500">{errors.name?.message}</p>
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            {...register('email', {
              required: "Zəhmət olmasa sahəni doldurun",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Etibarlı email ünvanı daxil edin"
              }
            })}
            className={`${inputClass} h-12`}
          />
          <p className="mt-1 text-sm text-red-500">{errors.email?.message}</p>
        </div>

        <div>
          <input
            type="number"
            placeholder="Telefon nömrəsi"
            {...register('phone', {
              required: "Zəhmət olmasa sahəni doldurun",
              pattern: {
                value: /^[0-9]{10,15}$/,
                message: "Zəhmət olmasa düzgün telefon formatı daxil edin"
              }
            })}
            className={`${inputClass} h-12`}
          />
          <p className="mt-1 text-sm text-red-500">{errors.phone?.message}</p>
        </div>
      </div>

      <div>
        <textarea
          {...register("message", {
            required: "Zəhmət olmasa sahəni doldurun"
          })}
          placeholder="Mesajınız"
          className={`${inputClass} h-52 py-3 resize-none`}
        ></textarea>
        <p className="mt-1 text-sm text-red-500">{errors.message?.message}</p>
      </div>

      <div className="flex justify-center sm:justify-end">
        <button 
          type="submit" 
          className="btn-brand w-full sm:w-auto"
        >
          Mesajı Göndər
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
