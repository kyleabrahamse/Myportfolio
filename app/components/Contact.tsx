"use client";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faSquareGithub } from "@fortawesome/free-brands-svg-icons";
import { useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import Link from "next/link";

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptcha>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    message: "",
  });

  // Form submit handler
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!captchaToken) {
      setStatus({
        type: "error",
        message: "Please complete the captcha before submitting.",
      });
      return;
    }

    setIsLoading(true);

    const object = {
      ...formData,
      access_key: "b9d189c7-d15a-4cc9-8baf-bb2ea3a62424",
      "h-captcha-response": captchaToken,
    };
    const json = JSON.stringify(object);

    setStatus(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      const result = await response.json();
      if (result.success) {
        setFormData({
          name: "",
          lastName: "",
          email: "",
          message: "",
        });
        setStatus({
          type: "success",
          message: "Thanks for your message! I'll get back to you soon.",
        });
      } else {
        console.error("Web3Forms error:", result);
        setStatus({
          type: "error",
          message:
            result.message || "Something went wrong. Please try again later.",
        });
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      });
    } finally {
      // hCaptcha tokens are single-use, so reset for the next submission
      captchaRef.current?.resetCaptcha();
      setCaptchaToken(null);
      setIsLoading(false);
    }
  }

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <div className="contact text-white" id="contact">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 w-10/12 lg:w-9/12 mx-auto py-20">
        <div className="lg:w-1/2">
          <p className="highlight font-extrabold text-[22px] pb-5">
            CONTACT ME
          </p>
          <h1 className="text-5xl lg:text-[76px] leading-none font-semibold pb-10">
            {" "}
            Feel free to drop me a message{" "}
          </h1>
          <p className="text-[22px] font-semibold pb-4">
            <span className="highlight">Mobile</span> +44 7776 112 153
          </p>
          <p className="text-[22px] font-semibold pb-4">
            <span className="highlight">Email</span> kyleabrahamse@outlook.com
          </p>
          <div className="flex pb-24">
            <p className="mr-4 highlight text-[22px] font-semibold my-auto">
              Follow my work
            </p>
            <div className="flex gap-3 my-auto">
              <div className="icons">
                <Link
                  href="https://www.linkedin.com/in/kyle-abrahamse/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
              </div>
              <div className="icons">
                <Link href="https://github.com/kyleabrahamse" target="_blank">
                  <FontAwesomeIcon icon={faSquareGithub} />
                </Link>
              </div>
            </div>
          </div>
          <div className="flex">
            <Image
              src="/images/ppimage2.jpeg"
              alt="Kyle Abrahamse"
              width={500}
              height={500}
              className="border-none rounded-full w-16 mr-3"
            />
            <div className="pb-0 my-auto">
              <h1 className="text-4xl leading-none tracking-tight font-semibold">
                KyleCodes
              </h1>
              <p className="text-sm tracking-normal font-bold">
                FRONT-END DEVELOPER
              </p>
            </div>
          </div>
        </div>
        <div className="mt-auto lg:w-1/2">
          <h2 className="text-[40px] pb-10 font-semibold">
            Fill out the form below
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-2 ">
              <input
                className="inputs text-white text-[25px] font-semibold p-3 rounded-full lg:w-1/2"
                type="text"
                name="name"
                required
                placeholder="First Name"
                value={formData.name}
                onChange={handleInputChange}
              />
              <input
                className="inputs text-white text-[25px] font-semibold p-3 rounded-full lg:w-1/2"
                type="text"
                name="lastName"
                required
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
              />
            </div>
            <input
              className="inputs text-white text-[25px] font-semibold p-3 rounded-full"
              type="email"
              name="email"
              required
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
            />
            <textarea
              placeholder="Your Message"
              className="inputs text-white text-[25px] font-semibold p-3 rounded-full"
              name="message"
              required
              rows={1}
              value={formData.message}
              onChange={handleInputChange}
            />
            <HCaptcha
              ref={captchaRef}
              // Web3Forms' shared sitekey for free plans
              sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
              reCaptchaCompat={false}
              theme="dark"
              onVerify={(token) => setCaptchaToken(token)}
              onExpire={() => setCaptchaToken(null)}
            />
            <button
              type="submit"
              className={`button mt-4 font-bold text-lg w-28 py-2 rounded-full ${
                isLoading ? "bg-green-600 cursor-not-allowed" : ""
              }`}
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "SUBMIT"}
            </button>
            {status && (
              <p
                role="status"
                className={`text-lg font-semibold ${
                  status.type === "success" ? "highlight" : "text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
