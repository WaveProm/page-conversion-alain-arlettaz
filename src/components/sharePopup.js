"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import ShareButton from "./shareButton";

const SharePopup = () => {
  const dialog = useRef(null);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.focus();
  }, []);

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-labelledby="share-popup-title"
      className="m-auto w-[calc(100%-2rem)] max-w-[24rem] overflow-hidden rounded-2xl border-0 bg-white p-0 text-ink outline-none backdrop:bg-black/70"
    >
      <Image
        src="/friends-laughing-at-the-studio.png"
        width={2048}
        height={1360}
        sizes="24rem"
        priority
        alt="Deux amies qui rient en peignant à l'atelier"
        className="aspect-[3/2] w-full bg-[#e5e3dc] object-cover"
      />
      <div className="p-5 sm:p-6">
        <h2 id="share-popup-title" className="text-table-heading font-medium">
          Vous avez pensé à venir avec quelqu'un&nbsp;?
        </h2>
        <p className="mt-2">
          Si un nom vous vient en tête, partagez-lui le lien&nbsp;!
        </p>
        <div className="mt-6 grid grid-cols-[1fr_2fr] items-start gap-3">
          <button
            type="button"
            onClick={() => dialog.current.close()}
            className="inline-flex min-h-[3.125rem] items-center justify-center rounded-xl bg-[#f2f2eb] px-4 text-[1.0625rem]/[1.3] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Non
          </button>
          <ShareButton path="/" filled />
        </div>
      </div>
    </dialog>
  );
};

export default SharePopup;
