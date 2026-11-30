const currentYear = new Date().getFullYear();

export const Footer = () => (
  <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/80 bg-[#0a0c10]/95 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-4 py-2 text-[11px] text-slate-500 sm:flex-row sm:px-6">
      <p>© {currentYear} XPBRO. All rights reserved.</p>

      <nav aria-label="Footer links">
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <li>Terms of Service</li>
          <li>Privacy Policy</li>
          <li>Cookie Policy</li>
          <li>Community Rules</li>
          <li>
            <a
              href="mailto:support@xpbro.com"
              className="transition-colors hover:text-slate-200"
            >
              Support
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
);
