"use client";

import { useState } from "react";

export default function Home() {
  const [isDog, setIsDog] = useState(false);

  const cat = `|\\---/|
| o_o |
\\_^_/
`;

  const dog = `|\\/  \\/|
| o  o |
 \\  __/
  \\___/
`;

  const toggle = () => setIsDog((v) => !v);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black">
      <div
        className="relative grid cursor-pointer select-none"
        style={{ width: "8ch" }}
        onMouseEnter={() => setIsDog(true)}
        onMouseLeave={() => setIsDog(false)}
        onClick={toggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") toggle();
        }}
        aria-label="Chat qui devient chien en fondu enchaîné"
      >
        {/* Chat — fond, se fond dans le chien */}
        <pre
          aria-hidden={isDog}
          className={`whitespace-pre font-mono text-left text-2xl leading-snug text-white transition-opacity duration-500 ease-in-out ${
            isDog ? "opacity-0" : "opacity-100"
          }`}
          style={{ gridArea: "1 / 1" }}
        >
          {cat}
        </pre>

        {/* Chien — fondu enchaîné par-dessus le chat */}
        <pre
          aria-hidden={!isDog}
          className={`whitespace-pre font-mono text-left text-2xl leading-snug text-amber-200 transition-opacity duration-500 ease-in-out ${
            isDog ? "opacity-100" : "opacity-0"
          }`}
          style={{ gridArea: "1 / 1" }}
        >
          {dog}
        </pre>
      </div>

      {/* étiquette d'état — en flux, plus de superposition avec la phrase du dessous */}
      <span className="pointer-events-none font-mono text-xs tracking-widest text-white/50 uppercase">
        {isDog ? "chien 🐶" : "chat 🐱"}
      </span>

      <p className="font-mono text-sm text-white/40">
        survole-moi / clique-moi — je deviens un chien en fondu enchaîné
      </p>
    </main>
  );
}
