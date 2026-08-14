export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-12 py-8">
      <h1 className="text-3xl font-bold text-white">
        TND<span className="text-purple-500">.</span>
      </h1>

      <ul className="flex gap-10 text-white text-sm tracking-wide">
        <li className="cursor-pointer hover:text-purple-400 transition">Home</li>
        <li className="cursor-pointer hover:text-purple-400 transition">About</li>
        <li className="cursor-pointer hover:text-purple-400 transition">Skills</li>
        <li className="cursor-pointer hover:text-purple-400 transition">Projects</li>
        <li className="cursor-pointer hover:text-purple-400 transition">Photography</li>
        <li className="cursor-pointer hover:text-purple-400 transition">Contact</li>
      </ul>
    </nav>
  );
}