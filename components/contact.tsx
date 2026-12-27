"use client";

import React, { useRef, useTransition } from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";


export default function Contact() {
  const { ref } = useSectionInView("Contact");
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const { error } = await sendEmail(formData);

      if (error) {
        // Keep the typed text so the sender can try again.
        toast.error(error);
        return;
      }

      formRef.current?.reset();
      toast.success("Email sent successfully!");
    });
  };


  return (
    <motion.section
      id="contact"
      ref={ref}
      className="mb-20 sm:mb-20 w-[min(100%,38rem)] text-center scroll-mt-28"
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      transition={{
        duration: 1,
      }}
      viewport={{
        once: true,
      }}
    >
      <SectionHeading>Contact me</SectionHeading>

      <p className="text-[color:var(--muted)] -mt-6">
        Please contact me directly at {""}
        <a
          className="underline decoration-[color:var(--accent)]/60 underline-offset-4"
          href="mailto:nilufahmed@gmail.com"
        >
          nilufahmed@gmail.com
        </a>{" "}
        or through this form.
      </p>

      <form
        ref={formRef}
        className="mt-10 flex flex-col"
        onSubmit={handleSubmit}
      >
        <input
          className="field-input h-14 px-4 transition-all focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
          name="senderEmail"
          type="email"
          required
          maxLength={500}
          placeholder="Your email"
          aria-label="Your email"
          autoComplete="email"
          inputMode="email"
        />
        <textarea
          className="field-input h-52 my-3 p-4 transition-all focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
          name="message"
          placeholder="Your message"
          required
          maxLength={5000}
          aria-label="Your message"
        />
        <SubmitBtn pending={pending} />
      </form>
    </motion.section>
  );
}
