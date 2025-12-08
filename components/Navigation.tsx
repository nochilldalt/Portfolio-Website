export default function Navigation() {
  return (
    <nav className="fixed top-0 w-full bg-gray-950/60 backdrop-blur-xl border-b border-gray-800/50 z-50 shadow-lg shadow-black/20">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">DF</h1>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
