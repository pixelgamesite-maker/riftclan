import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t-2 border-abyss bg-abyss/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <Logo size={48} />
          <p className="lore mt-5 text-lg text-muted">
            Every trade on Ink leaves a mark. We just draw it.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-[0.95rem] md:items-end">
          <div className="flex gap-6">
            <a href="https://x.com/riftclans" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-brass">
              X
            </a>
            <a href="https://github.com/pixelgamesite-maker/riftclan" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-brass">
              GitHub
            </a>
            <a href="https://inkonchain.com" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-brass">
              Ink
            </a>
          </div>
          <p className="text-sm text-muted">Built on Ink. Wallet data comes from public chain records.</p>
        </div>
      </div>
    </footer>
  );
}
