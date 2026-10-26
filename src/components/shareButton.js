"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import checkmark from "@/assets/icons/checkmark.circle.fill.green.svg";
import shareIcon from "@/assets/icons/square.and.arrow.up.blue.svg";
import { shareLink } from "./shareLink";

const copiedDurationMs = 2000;

const ShareButton = ({ path, filled }) => {
  const [copiedAt, setCopiedAt] = useState(null);

  useEffect(() => {
    if (copiedAt === null) return;
    const timer = setTimeout(setCopiedAt, copiedDurationMs, null);
    return () => clearTimeout(timer);
  }, [copiedAt]);

  const share = async () => {
    const outcome = await shareLink({
      title: "On va peindre ensemble ?",
      text: "Tu viens avec moi ?",
      url: `${location.origin}${path ?? location.pathname}`,
    });
    setCopiedAt(outcome === "copied" ? Date.now() : null);
  };

  return (
    <div
      className={
        filled
          ? "grid justify-items-center gap-2"
          : "mt-4 flex flex-wrap items-center gap-x-3 gap-y-2"
      }
    >
      <button
        type="button"
        onClick={share}
        className={
          filled
            ? "inline-flex min-h-[3.125rem] w-full items-center justify-center gap-[0.4em] rounded-xl bg-[#007aff] px-4 text-[1.0625rem]/[1.3] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            : "inline-flex min-h-[2.756em] items-center gap-[0.4em] rounded-full border border-booking pr-[1.159em] pl-[1.35em] text-lg/[1.3] text-booking focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        }
      >
        <Image
          src={shareIcon}
          alt=""
          className={filled ? "h-[1.1em] w-auto brightness-0 invert" : "h-[1.1em] w-auto"}
        />
        Je partage le lien
      </button>
      <span role="status" className="text-sm/[1.45]">
        {copiedAt !== null && (
          <span className="flex items-center gap-1">
            Lien copié
            <Image src={checkmark} alt="" className="h-[1.1em] w-auto" />
          </span>
        )}
      </span>
    </div>
  );
};

export default ShareButton;
