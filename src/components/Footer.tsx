"use client";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/40 font-mono">
            Designed & Built by Hiba KM
          </p>
          <p className="text-xs text-muted/30 font-mono">
            &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
