import React from "react";
import Hamburger from "./Hamburger";

function Navbar() {
  return (
    <header className="flex w-full justify-between items-center py-4 bg-slate-950 fixed top-0 px-10">
      <a href="#home" className="flex items-center gap-2">
        <span
          className="font-black text-2xl md:text-4xl bg-linear-to-r from-[#a855f7] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent
"
        >
          PK
        </span>
        <span className="font-bold hidden md:block">Prerna Kumbhare</span>
      </a>
      <nav className="font-semibold hidden md:block">
        <ul className="flex gap-8 text-lg text-slate-300">
          <li className="hover:text-violet-400 transition-all">
            <a href="#home">Home</a>
          </li>

          <li className="hover:text-violet-400 transition-all">
            <a href="#about">About</a>
          </li>

          <li className="hover:text-violet-400 transition-all">
            <a href="#projects">Projects</a>
          </li>
        </ul>
      </nav>

      <div className="md:hidden">
        <Hamburger />
      </div>
    </header>
  );
}

export default Navbar;
