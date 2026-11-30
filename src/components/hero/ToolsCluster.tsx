/**
 * ToolsCluster
 *
 * A quiet piece of personal metadata next to "currently" — the tools
 * used day to day. Deliberately restrained: no cards, no pills, no
 * proficiency bars. Icons sit at reduced visual intensity until hovered, at
 * which point the true brand colour and the tool's name appear.
 *
 * Icons are inline SVG (no external icon library in this project), kept
 * here as a single small lookup so they stay easy to maintain — each one is
 * the brand mark only, at its simplest recognisable form.
 *
 * The individual rotations are tiny (-2deg / +1deg / -1deg) so the row reads
 * as a few small creative objects rather than a corporate skills strip.
 */

interface Tool {
  name: string;
  rotate: string;
  icon: React.ReactNode;
}

const tools: Tool[] = [
  {
    name: "Figma",
    rotate: "-2deg",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M9 2a3.5 3.5 0 0 0 0 7h1.5V2H9Z" fill="#F24E1E" />
        <path d="M13.5 2v7H15a3.5 3.5 0 1 0 0-7h-1.5Z" fill="#FF7262" />
        <path d="M9 9a3.5 3.5 0 0 0 0 7h1.5V9H9Z" fill="#A259FF" />
        <path d="M9 16a3.5 3.5 0 1 0 3.5 3.5V16H9Z" fill="#0ACF83" />
        <path d="M13.5 9v7H15a3.5 3.5 0 1 0 0-7h-1.5Z" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    name: "Photoshop",
    rotate: "1deg",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect x="1.5" y="3.5" width="21" height="17" rx="2" fill="#001E36" />
        <path
          d="M6.2 15.5V8.2h2.9c1.7 0 2.8 1 2.8 2.5s-1.1 2.6-2.9 2.6H7.7v2.2H6.2Zm1.5-3.5h1.2c.9 0 1.4-.5 1.4-1.2s-.5-1.2-1.4-1.2H7.7v2.4Z"
          fill="#31A8FF"
        />
        <path
          d="M15.9 15.7c-1.5 0-2.5-.7-2.6-1.9h1.5c.1.5.5.8 1.1.8.6 0 1-.3 1-.6 0-1.1-3.4-.4-3.4-2.7 0-1.1 1-1.9 2.4-1.9 1.4 0 2.4.7 2.5 1.9h-1.5c-.1-.4-.4-.7-1-.7-.5 0-.9.2-.9.6 0 1.1 3.4.3 3.4 2.7 0 1.2-1 2-2.5 1.8Z"
          fill="#31A8FF"
        />
      </svg>
    ),
  },
  {
    name: "Illustrator",
    rotate: "-1.5deg",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect x="1.5" y="3.5" width="21" height="17" rx="2" fill="#330000" />
        <text
          x="12"
          y="15.6"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="Helvetica, Arial, sans-serif"
          fill="#FF9A00"
        >
          Ai
        </text>
      </svg>
    ),
  },
  {
    name: "Canva",
    rotate: "-1deg",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#00C4CC" />
        <path
          d="M17.4 11.6c-.2 0-.3.1-.4.3-.5.9-1.5 1.9-2.6 1.9-1.3 0-1.9-1.1-1.9-2.5 0-2 1.2-3.6 2.3-3.6.5 0 .8.3.8.8 0 .3-.1.4-.1.6 0 .2.1.3.3.3.4 0 .9-.5.9-1.2 0-.8-.7-1.5-1.9-1.5-2 0-3.9 1.9-3.9 4.5 0 .3 0 .6.1.8-.6 1.1-1.3 1.8-1.8 1.8-.4 0-.6-.3-.6-.9 0-1 .6-2.6.6-3.4 0-.6-.3-1-.9-1-1 0-2.1 1.2-2.7 2.7l.4-1.9c0-.1 0-.2-.1-.2-.3 0-1.1.1-1.4.5-.1.6-.6 2.8-.6 3.7 0 .9.4 1.5 1.2 1.5 1 0 2-1.3 2.5-2.6-.1.5-.1.9-.1 1.2 0 .9.5 1.4 1.3 1.4 1 0 1.9-.9 2.5-1.9.3 1.1 1.1 1.9 2.4 1.9 1.7 0 3-1.4 3.6-2.5.1-.1.1-.3-.1-.3Z"
          fill="#fff"
        />
      </svg>
    ),
  },
];

export function ToolsCluster() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1.5">
        <span className="type-micro text-[var(--color-text-muted)] uppercase tracking-wide">
          tools
        </span>
        <span
          className="inline-block w-1 h-1 rounded-full bg-[var(--color-accent)]"
          aria-hidden="true"
        />
      </div>
      <ul className="flex items-center gap-4">
        {tools.map((tool) => (
          <li key={tool.name}>
            <div
              className="tool-item group/tool flex flex-col items-center gap-1"
              style={{ ["--tool-rotate" as string]: tool.rotate }}
              tabIndex={0}
              role="img"
              aria-label={tool.name}
            >
              <span className="tool-icon flex items-center justify-center">
                {tool.icon}
              </span>
              <span className="tool-label type-micro text-[var(--color-text-secondary)] whitespace-nowrap">
                {tool.name.toLowerCase()}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
