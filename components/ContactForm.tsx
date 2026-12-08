import React, { useState, useRef } from "react";
import { AiOutlineMail, AiFillGithub, AiFillLinkedin, AiOutlineCheck, AiOutlineCopy } from "react-icons/ai";
import emailjs from "@emailjs/browser";

emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "");

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submittedAt, setSubmittedAt] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("vinka.aeris@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    setSubmittedAt(new Date().toLocaleString());

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        formRef.current!,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
      );

      setSuccess(true);
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setError("Failed to send message. Please try again.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-10 md:py-12">
      <h2 className="font-semibold text-3xl md:text-4xl text-black dark:text-white mb-3">
        Contact
      </h2>
      <p className="text-dark-grey dark:text-gray-400 mb-8 max-w-xl">
        Feel free to reach out if you have a project in mind or want to connect.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Links */}
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-surface dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.08]">
            <a
              href="mailto:vinka.aeris@gmail.com"
              className="flex items-center gap-3 min-w-0"
            >
              <AiOutlineMail className="text-xl text-apple-blue-600 dark:text-apple-blue-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-dark-grey dark:text-gray-400">Email</p>
                <p className="text-sm font-medium text-black dark:text-white truncate">
                  vinka.aeris@gmail.com
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email"
              className="px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-white/10 text-apple-blue-600 dark:text-apple-blue-400 border border-gray-200 dark:border-white/10 inline-flex items-center gap-1 shrink-0"
            >
              {copied ? (
                <>
                  <AiOutlineCheck />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <AiOutlineCopy />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <a
            href="https://github.com/vinkakniv"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl bg-surface dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.08] hover:border-apple-blue-600/30 dark:hover:border-apple-blue-400/30 transition-colors"
          >
            <AiFillGithub className="text-xl text-apple-blue-600 dark:text-apple-blue-400 shrink-0" />
            <div>
              <p className="text-xs text-dark-grey dark:text-gray-400">GitHub</p>
              <p className="text-sm font-medium text-black dark:text-white">vinkakniv</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/vinka-alrezky-a-6b6a19245/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl bg-surface dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.08] hover:border-apple-blue-600/30 dark:hover:border-apple-blue-400/30 transition-colors"
          >
            <AiFillLinkedin className="text-xl text-apple-blue-600 dark:text-apple-blue-400 shrink-0" />
            <div>
              <p className="text-xs text-dark-grey dark:text-gray-400">LinkedIn</p>
              <p className="text-sm font-medium text-black dark:text-white">Vinka Alrezky As</p>
            </div>
          </a>
        </div>

        {/* Form */}
        <div className="md:col-span-7 p-6 md:p-8 rounded-2xl bg-surface dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.08]">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <input type="hidden" name="time" value={submittedAt} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-medium text-dark-grey dark:text-gray-400 mb-1.5"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-white/15 text-sm text-black dark:text-white focus:outline-none focus:border-apple-blue-600 dark:focus:border-apple-blue-400 transition-colors"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-dark-grey dark:text-gray-400 mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-white/15 text-sm text-black dark:text-white focus:outline-none focus:border-apple-blue-600 dark:focus:border-apple-blue-400 transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-medium text-dark-grey dark:text-gray-400 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-white/15 text-sm text-black dark:text-white focus:outline-none focus:border-apple-blue-600 dark:focus:border-apple-blue-400 transition-colors resize-none"
                required
              ></textarea>
            </div>

            {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
            {success && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400">
                Message sent successfully!
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-2.5 rounded-full text-sm font-medium bg-apple-blue-600 hover:bg-apple-blue-700 text-white transition-colors ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
