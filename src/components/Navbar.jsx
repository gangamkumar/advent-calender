import { TreePine, Music2 } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 py-5 border-b border-white/10">

      <div className="flex items-center gap-2">
        <TreePine className="text-yellow-400" size={28} />

        <h1 className="text-xl font-bold tracking-wide">
          Christmas Magic
        </h1>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
        <a href="#home" className="hover:text-yellow-400">
          Home
        </a>

        <a href="#calendar" className="hover:text-yellow-400">
          Advent Calendar
        </a>

        <a href="#wonderland" className="hover:text-yellow-400">
          Wonderland
        </a>
      </div>

      <button className="p-3 rounded-full bg-white/10 hover:bg-white/20">
        <Music2 size={20} />
      </button>

    </nav>
  );
}

export default Navbar;