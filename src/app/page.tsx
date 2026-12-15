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
        {/* Chat — disparaît d'abord (300ms), le chien apparaît après : jamais superposé */}
        <pre
          aria-hidden={isDog}
          className={`whitespace-pre font-mono text-left text-2xl leading-snug text-white transition-opacity duration-300 ease-in-out ${
            isDog ? "opacity-0" : "opacity-100 delay-[300ms]"
          }`}
          style={{ gridArea: "1 / 1" }}
        >
          {cat}
        </pre>

        {/* Chien — apparaît après le chat (délai chaîné 300ms), jamais superposé */}
        <pre
          aria-hidden={!isDog}
          className={`whitespace-pre font-mono text-left text-2xl leading-snug text-amber-200 transition-opacity duration-300 ease-in-out ${
            isDog ? "opacity-100 delay-[300ms]" : "opacity-0"
          }`}
          style={{ gridArea: "1 / 1" }}
        >
          {dog}
        </pre>

        {/* étiquette d'état */}
        <span className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs tracking-widest text-white/50 uppercase">
          {isDog ? "chien 🐶" : "chat 🐱"}
        </span>
      </div>

      <p className="font-mono text-sm text-white/40">
        survole-moi / clique-moi — je deviens un chien en fondu enchaîné
      </p>
    </main>
  );
}
