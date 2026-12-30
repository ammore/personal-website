export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-[#E2DCD0] bg-[#F7F4EE]">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm text-[#6E736B]">
        <span>© {new Date().getFullYear()} Amanda Moreland</span>
        <span>South Lake Tahoe, CA</span>
      </div>
    </footer>
  );
}
