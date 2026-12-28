import React from "react";
import { FaPaperPlane } from "react-icons/fa";

export default function SubmitBtn({ pending = false }: { pending?: boolean }) {
  return (
    <button
      type="submit"
      aria-label={pending ? "Sending message" : "Submit message"}
      aria-busy={pending}
      className="group btn-primary flex items-center justify-center gap-2 h-[3rem] w-[8rem] outline-none transition-all focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus:scale-110 hover:scale-110 active:scale-105 disabled:scale-100 disabled:opacity-60"
      disabled={pending}
    >
      {pending ? (
        <div
          aria-hidden="true"
          className="h-5 w-5 animate-spin rounded-full border-b-2 border-[color:var(--text)]"
        ></div>
      ) : (
        <>
          Submit{" "}
          <FaPaperPlane className="text-xs opacity-70 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />{" "}
        </>
      )}
    </button>
  );
}