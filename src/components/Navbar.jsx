import { useState } from "react";
import { HiMenuAlt3 } from "react-icons/hi";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "Events",
    "Programs",
    "Community",
    "Ranks",
  ];

  return (
    <nav className="border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-yellow-400">
          BOTLEAGUE
        </h1>

        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link}
              href="/"
              className="hover:text-red-500"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex gap-3">
          <button className="border px-4 py-2 rounded">
            Login
          </button>

          <button className="bg-red-500 px-4 py-2 rounded">
            Register
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          <HiMenuAlt3 size={28} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;