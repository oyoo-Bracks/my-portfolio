
export default function Footer() {
  return (
    <footer className="border-t border-stone-800 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-stone-500 md:flex-row">
        <p>
         © 2026 Oyoo. All rights reserved.
        </p>

        <a
          href="#home"
          className="transition-colors hover:text-stone-200"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
