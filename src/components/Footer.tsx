export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#111111]">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm text-[#a3a3a3]">
        <span>© {new Date().getFullYear()} Amanda Moreland</span>
        <span>South Lake Tahoe, CA</span>
      </div>
    </footer>
  );
}
