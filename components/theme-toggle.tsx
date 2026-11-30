"use client";

export function ThemeToggle() {
  function toggle() {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle -mr-2 inline-flex min-h-11 items-center rounded-sm px-2 font-mono text-[0.7rem] tracking-wide text-muted transition-colors duration-200 hover:text-fg"
      aria-label="Toggle color theme"
    >
      <span className="theme-label-to-dark">Dark</span>
      <span className="theme-label-to-light">Light</span>
    </button>
  );
}
