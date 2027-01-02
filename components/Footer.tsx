import { io } from "next/cache";
import { Suspense } from "react";

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="border-t border-secondary-accent px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-secondary-text md:flex-row">
        <p>
          ©{" "}
          <Suspense fallback={null}>
            <CurrentYear />
          </Suspense>{" "}
          Lacerna. All rights reserved.
        </p>

        <a
          href="#home"
          className="transition-colors hover:text-primary-accent"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
