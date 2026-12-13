import { Heart, TreePine, Gift } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#04130f] border-t border-white/10 px-6 py-12">

      <div className="max-w-6xl mx-auto text-center">

        <TreePine
          size={40}
          className="mx-auto text-yellow-400 mb-4"
        />

        <h2 className="text-2xl font-bold mb-3">
          Christmas Magic
        </h2>

        <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
          24 days of surprises, smiles and unforgettable
          Christmas memories.
        </p>

        <div className="flex justify-center items-center gap-5 my-8 text-gray-400">

          <a href="#home" className="hover:text-yellow-400">
            Home
          </a>

          <a href="#calendar" className="hover:text-yellow-400">
            Calendar
          </a>

          <a href="#wonderland" className="hover:text-yellow-400">
            Wonderland
          </a>

        </div>

        <div className="border-t border-white/10 pt-7">

          <p className="text-gray-500 text-sm flex justify-center items-center gap-2 flex-wrap">
            Made with <Heart size={15} className="text-red-400" /> and
            <Gift size={15} className="text-yellow-400" />
            Christmas magic.
          </p>

          <p className="text-gray-600 text-xs mt-3">
            © 2026 Christmas Magic. Happy Holidays!
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;