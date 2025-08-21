import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from '@emailjs/browser';
import { InstagramIcon,LinkedinIcon,GithubIcon,MailIcon } from 'lucide-react';
export const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        emailjs.sendForm(
            import.meta.env.VITE_serviceID,
            import.meta.env.VITE_TemplateID,
            e.target,
            import.meta.env.VITE_PUBLIC_KEY
        ).then(() => {
            alert("Message Sent");
            setFormData({ name: "", email: "", message: "" });
        }).catch(() => alert("Oops! Something went wrong. Please try again"));
    };

    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-4">
            <RevealOnScroll>
                <div className="w-full max-w-lg mx-auto mb-40">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent text-center mt-5">
                        Get in Touch
                    </h2>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                required
                                placeholder="Name.."
                                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                required
                                placeholder="example@gmail.com"
                                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                value={formData.message}
                                required
                                placeholder="This box craves your wisdom."
                                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent text-center mt-5">
                Wanna know me better?
                    </h2>
                <div className="grid grid-cols-1 md:grid-cols-4  gap-6  ">

                            

                <div className="max-w-sm mx-auto">
                    <div className="w-full p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-xl font-bold">
                            <InstagramIcon className="w-5 h-5 text-pink-500" />
                            Instagram
                        </div>
                                <ul className="text-gray-300">
                                    <li>
                                    <a
          href="https://www.instagram.com/harshitkhandwalia/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          @harshitkhandwalia
        </a>
                                    </li>
                                </ul>
                        </div>
                </div>



                <div className="max-w-sm mx-auto">
  <div className="w-full p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all flex flex-col gap-4">
    <div className="flex items-center gap-2 text-xl font-bold">
      <LinkedinIcon className="w-5 h-5 text-blue-500" />
      LinkedIn
    </div>
    <ul className="text-gray-300">
      <li>
      <a
          href="https://www.linkedin.com/in/harshit-khandwalia-54b882216/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          in/harshitkhandwalia
        </a>
      </li>
    </ul>
  </div>
</div>





<div className="max-w-sm mx-auto">
  <div className="w-full p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all flex flex-col gap-4">
    <div className="flex items-center gap-2 text-xl font-bold">
      <GithubIcon className="w-5 h-5 text-gray-300" />
      GitHub
    </div>
    <ul className="text-gray-300">
      <li>
        <a
          href="https://github.com/harshitkhandwalia"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          harshitkhandwalia
        </a>
      </li>
    </ul>
  </div>
</div>



<div className="max-w-sm mx-auto">
  <div className="w-full p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all flex flex-col gap-4">
    <div className="flex items-center gap-2 text-xl font-bold">
      <MailIcon className="w-5 h-5 text-red-400" />
      Gmail
    </div>
    <ul className="text-gray-300">
      <li>
        <a
          href="mailto:harshit8377@gmail.com"
          className="text-blue-400 hover:underline"
        >
          harshit8377@gmail.com
        </a>
      </li>
    </ul>
  </div>
</div>


                </div>
            </RevealOnScroll>
        </section>
    );
};