"use client";

import { useState, useMemo, useCallback } from "react";

const THEMES = ["dark", "light", "gradient"] as const;

const EXAMPLES = [
  {
    title: "My Awesome Project",
    description: "A blazing fast tool for developers",
    theme: "dark" as const,
    accent: "6366f1",
    icon: "🚀",
  },
  {
    title: "Weekly Newsletter",
    description: "The latest in web development — Issue #42",
    theme: "gradient" as const,
    accent: "f97316",
    icon: "📬",
  },
  {
    title: "How to Build APIs",
    description: "A practical guide to REST and GraphQL",
    theme: "light" as const,
    accent: "10b981",
    icon: "📖",
  },
  {
    title: "Product Launch",
    description: "Introducing v2.0 with brand new features",
    theme: "dark" as const,
    accent: "ec4899",
    icon: "🎉",
  },
];

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Home() {
  const [title, setTitle] = useState("My Awesome Project");
  const [description, setDescription] = useState(
    "A blazing fast tool for developers",
  );
  const [theme, setTheme] = useState<(typeof THEMES)[number]>("dark");
  const [accent, setAccent] = useState("6366f1");
  const [icon, setIcon] = useState("🚀");
  const [copied, setCopied] = useState(false);

  const imageUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (title) params.set("title", title);
    if (description) params.set("description", description);
    if (theme !== "dark") params.set("theme", theme);
    if (accent && accent !== "6366f1") params.set("accent", accent);
    if (icon) params.set("icon", icon);
    return `/api/og?${params.toString()}`;
  }, [title, description, theme, accent, icon]);

  const fullUrl = useMemo(() => {
    if (typeof window === "undefined") return imageUrl;
    return `${window.location.origin}${imageUrl}`;
  }, [imageUrl]);

  const copyUrl = useCallback(() => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [fullUrl]);

  const loadExample = useCallback(
    (ex: (typeof EXAMPLES)[number]) => {
      setTitle(ex.title);
      setDescription(ex.description);
      setTheme(ex.theme);
      setAccent(ex.accent);
      setIcon(ex.icon);
    },
    [],
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-lg">
              🖼
            </div>
            <h1 className="text-lg font-semibold tracking-tight">
              og-image-api
            </h1>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 transition-colors hover:text-zinc-200"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        {/* Hero */}
        <section className="mb-20 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Dynamic OG Images
            <br />
            <span className="text-indigo-400">via URL</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-zinc-400">
            Generate social preview images on the fly. Pass query params, get a
            1200x630 PNG back. Deploy your own instance to Vercel in one click.
          </p>
        </section>

        {/* Live preview */}
        <section className="mb-20">
          <h3 className="mb-8 text-center text-sm font-medium tracking-widest text-zinc-500 uppercase">
            Live Preview
          </h3>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Controls */}
            <div className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-300">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 outline-none transition-colors focus:border-indigo-500 placeholder:text-zinc-600"
                  placeholder="Enter title..."
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-300">
                  Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 outline-none transition-colors focus:border-indigo-500 placeholder:text-zinc-600"
                  placeholder="Enter description..."
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-zinc-300">
                    Theme
                  </label>
                  <select
                    value={theme}
                    onChange={(e) =>
                      setTheme(e.target.value as (typeof THEMES)[number])
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 outline-none transition-colors focus:border-indigo-500"
                  >
                    {THEMES.map((t) => (
                      <option key={t} value={t}>
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-zinc-300">
                    Accent
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5">
                    <span className="text-sm text-zinc-500">#</span>
                    <input
                      type="text"
                      value={accent}
                      onChange={(e) =>
                        setAccent(e.target.value.replace(/[^0-9a-fA-F]/g, ""))
                      }
                      maxLength={6}
                      className="w-full bg-transparent text-sm text-zinc-100 outline-none"
                      placeholder="6366f1"
                    />
                    <div
                      className="h-4 w-4 shrink-0 rounded-full border border-zinc-600"
                      style={{ backgroundColor: `#${accent}` }}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-zinc-300">
                    Icon
                  </label>
                  <input
                    type="text"
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 outline-none transition-colors focus:border-indigo-500"
                    placeholder="emoji"
                  />
                </div>
              </div>

              {/* URL output */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-300">
                  Image URL
                </label>
                <div className="flex items-stretch gap-2">
                  <code className="flex-1 overflow-x-auto rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs text-zinc-400 whitespace-nowrap">
                    {imageUrl}
                  </code>
                  <button
                    onClick={copyUrl}
                    className="flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
                  >
                    {copied ? (
                      <>
                        <CheckIcon /> Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Preview image */}
            <div className="flex items-start justify-center">
              <div className="w-full overflow-hidden rounded-xl border border-zinc-800 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt="OG image preview"
                  className="aspect-[1200/630] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Examples */}
        <section className="mb-20">
          <h3 className="mb-8 text-center text-sm font-medium tracking-widest text-zinc-500 uppercase">
            Examples
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {EXAMPLES.map((ex, i) => {
              const params = new URLSearchParams();
              params.set("title", ex.title);
              params.set("description", ex.description);
              params.set("theme", ex.theme);
              params.set("accent", ex.accent);
              params.set("icon", ex.icon);
              const src = `/api/og?${params.toString()}`;

              return (
                <button
                  key={i}
                  onClick={() => loadExample(ex)}
                  className="group overflow-hidden rounded-xl border border-zinc-800 text-left transition-colors hover:border-zinc-600"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={ex.title}
                    className="aspect-[1200/630] w-full object-cover transition-opacity group-hover:opacity-90"
                  />
                  <div className="border-t border-zinc-800 px-4 py-3">
                    <p className="text-sm text-zinc-400">
                      {ex.icon} {ex.title}{" "}
                      <span className="text-zinc-600">/ {ex.theme}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* API Reference */}
        <section className="mb-20">
          <h3 className="mb-8 text-center text-sm font-medium tracking-widest text-zinc-500 uppercase">
            API Reference
          </h3>
          <div className="overflow-hidden rounded-xl border border-zinc-800">
            <div className="border-b border-zinc-800 bg-zinc-900/50 px-6 py-4">
              <code className="text-sm text-indigo-400">
                GET /api/og
              </code>
            </div>
            <div className="divide-y divide-zinc-800">
              {[
                {
                  param: "title",
                  type: "string",
                  default: '"Open Graph Image"',
                  desc: "Main heading text",
                },
                {
                  param: "description",
                  type: "string",
                  default: '""',
                  desc: "Subtitle text below the title",
                },
                {
                  param: "theme",
                  type: "dark | light | gradient",
                  default: '"dark"',
                  desc: "Color theme for the image",
                },
                {
                  param: "accent",
                  type: "hex (no #)",
                  default: '"6366f1"',
                  desc: "Accent color for the left bar",
                },
                {
                  param: "icon",
                  type: "emoji",
                  default: '""',
                  desc: "Emoji displayed in the top-right corner",
                },
              ].map((row) => (
                <div
                  key={row.param}
                  className="grid grid-cols-4 gap-4 px-6 py-3.5 text-sm"
                >
                  <code className="font-medium text-zinc-200">
                    {row.param}
                  </code>
                  <span className="text-zinc-500">{row.type}</span>
                  <span className="font-mono text-xs text-zinc-600">
                    {row.default}
                  </span>
                  <span className="text-zinc-400">{row.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-800 pt-8 text-center text-sm text-zinc-600">
          <p>
            Built with{" "}
            <a
              href="https://nextjs.org"
              className="text-zinc-400 hover:text-zinc-200"
            >
              Next.js
            </a>{" "}
            +{" "}
            <a
              href="https://vercel.com/docs/functions/og-image-generation"
              className="text-zinc-400 hover:text-zinc-200"
            >
              next/og
            </a>
            . Deploy your own on{" "}
            <a
              href="https://vercel.com"
              className="text-zinc-400 hover:text-zinc-200"
            >
              Vercel
            </a>
            .
          </p>
        </footer>
      </main>
    </div>
  );
}
