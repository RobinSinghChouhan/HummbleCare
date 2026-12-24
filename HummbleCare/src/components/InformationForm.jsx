import { Send } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import RoundedIconBtn from "./RoundedIconBtn";

function InformationForm() {
  const [selected, setSelected] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [info, setInfo] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleForm = async (event) => {
    event.preventDefault();

    if (!fullName.trim() || !email.trim() || !mobile.trim() || !info.trim() || !selected) {
      setStatus("Please complete all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    const mobileDigits = mobile.replace(/\D/g, "");
    if (mobileDigits.length < 8 || mobileDigits.length > 15) {
      setStatus("Please enter a valid phone number.");
      return;
    }

    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("Email service is not configured.");
      return;
    }

    setIsSending(true);
    setStatus("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: fullName,
          user_email: email,
          mobile,
          message: info,
          urgency: selected,
        },
        publicKey,
      );
      setStatus("Information request sent successfully.");
    } catch (error) {
      console.error("EmailJS failed:", error);
      if (error?.text?.includes("Gmail_API") || error?.status === 412) {
        setStatus("Email provider connection failed. Please reconnect the Gmail service in EmailJS.");
      } else {
        setStatus("Unable to send the request. Please try again.");
      }
    } finally {
      setIsSending(false);
    }
  };

  const fieldClassName =
    "mt-1.5 block min-h-11 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-base text-gray-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20";
  const labelClassName = "block text-sm font-medium text-gray-800 sm:text-base";

  return (
    <div className="w-full rounded-2xl border border-green-200 bg-white p-5 shadow-md sm:w-7/12 sm:p-8">
      <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
        Care Information Request
      </h3>
      <form className="mt-5 space-y-4 sm:mt-6 sm:space-y-5" onSubmit={handleForm}>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          <div>
            <label className={labelClassName} htmlFor="full-name">
              Full name *
            </label>
            <input
              autoComplete="name"
              className={fieldClassName}
              id="full-name"
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter your full name"
              required
              type="text"
              value={fullName}
            />
          </div>
          <div>
            <label className={labelClassName} htmlFor="phone-number">
              Phone number *
            </label>
            <input
              autoComplete="tel"
              className={fieldClassName}
              id="phone-number"
              inputMode="tel"
              onChange={(event) => setMobile(event.target.value)}
              placeholder="e.g. 04xx xxx xxx"
              required
              type="tel"
              value={mobile}
            />
          </div>
        </div>

        <div>
          <label className={labelClassName} htmlFor="email-address">
            Email address *
          </label>
          <input
            autoComplete="email"
            className={fieldClassName}
            id="email-address"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
            type="email"
            value={email}
          />
        </div>

        <div>
          <label className={labelClassName} htmlFor="urgency">
            When do you need support? *
          </label>
          <select
            className={fieldClassName}
            id="urgency"
            onChange={(event) => setSelected(event.target.value)}
            required
            value={selected}
          >
            <option disabled value="">
              Select a timeframe
            </option>
            <option>Immediate (within 24 hours)</option>
            <option>Within a week</option>
            <option>Within a month</option>
            <option>Future planning</option>
          </select>
        </div>

        <div>
          <label className={labelClassName} htmlFor="message">
            How can we help? *
          </label>
          <textarea
            className={`${fieldClassName} min-h-28 resize-y`}
            id="message"
            onChange={(event) => setInfo(event.target.value)}
            placeholder="Tell us briefly about the support you are looking for."
            required
            rows={4}
            value={info}
          />
        </div>

        <div className="pt-1">
          <RoundedIconBtn
            disabled={isSending}
            Icon={Send}
            label={isSending ? "Sending..." : "Send information request"}
            type="submit"
          />
        </div>
        {status && (
          <p aria-live="polite" className="text-sm text-gray-700" role="status">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}

export default InformationForm;
