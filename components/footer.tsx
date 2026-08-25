export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          © 2026 Huu Luc. All rights reserved.
        </p>

        <div className="flex items-center gap-5 text-sm">
          <a
            href="https://github.com/HuuLuc?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 transition-colors hover:text-black"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/g-huuluc/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 transition-colors hover:text-black"
          >
            LinkedIn
          </a>

          <a
            href="mailto:g.huuluc.bsn@gmail.com"
            className="text-zinc-500 transition-colors hover:text-black"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}