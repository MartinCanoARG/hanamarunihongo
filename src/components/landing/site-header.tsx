"use client";

import { useEffect, useState } from "react";

import { siteContent } from "@/content/site-content";
import { cn } from "@/lib/utils";

const defaultActiveHref = "#inicio";
const academyNameJa = "\u82b1\u4e38\u65e5\u672c\u8a9e";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(defaultActiveHref);
  const mobileTabIndex = menuOpen ? 0 : -1;

  useEffect(() => {
    function syncHash() {
      setActiveHref(window.location.hash || defaultActiveHref);
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);

    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const sectionIds = [defaultActiveHref, ...siteContent.nav.map((item) => item.href)]
      .map((href) => href.replace("#", ""))
      .filter(Boolean);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveHref(`#${visibleEntry.target.id}`);
        }
      },
      {
        rootMargin: "-24% 0px -58% 0px",
        threshold: [0.2, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    function handleScroll() {
      if (window.scrollY < 120) {
        setActiveHref(defaultActiveHref);
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleNavigate(href: string) {
    setActiveHref(href);
    setMenuOpen(false);
  }

  function navLinkClass(href: string, mobile = false) {
    const isActive = activeHref === href;

    return cn(
      "rounded-full transition-colors duration-200",
      mobile
        ? "flex min-h-12 items-center justify-between px-4 py-3 text-sm"
        : "px-3 py-2 text-sm",
      isActive
        ? "bg-white/75 text-[var(--color-ink)] shadow-[0_8px_18px_rgba(17,17,17,0.06)]"
        : "text-[var(--color-muted)] hover:bg-white/50 hover:text-[var(--color-ink)]",
    );
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/8 bg-[rgba(250,247,242,0.88)] shadow-[0_8px_28px_rgba(17,17,17,0.06)] backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="relative flex min-h-[4.5rem] items-center justify-between gap-4">
            <a
              href="#inicio"
              onClick={() => handleNavigate(defaultActiveHref)}
              className="flex min-w-0 flex-col leading-none text-[var(--color-ink)]"
            >
              <span className="font-display text-sm tracking-[0.14em] sm:text-base sm:tracking-[0.16em] lg:text-lg">
                {siteContent.academyName}
              </span>
              <span
                lang="ja"
                className="mt-1 font-display text-[11px] tracking-[0.18em] text-[var(--color-red)]/80 sm:text-xs sm:tracking-[0.22em]"
              >
                {academyNameJa}
              </span>
            </a>

            <nav aria-label="Navegacion principal" className="hidden items-center gap-2 lg:flex">
              <a href="#inicio" onClick={() => handleNavigate(defaultActiveHref)} className={navLinkClass(defaultActiveHref)}>
                Inicio
              </a>
              {siteContent.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavigate(item.href)}
                  className={navLinkClass(item.href)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="#contacto"
                onClick={() => handleNavigate("#contacto")}
                className="hidden min-h-11 items-center rounded-full bg-[var(--color-red)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-red-strong)] sm:inline-flex"
              >
                Consultar
              </a>

              <button
                type="button"
                aria-label={menuOpen ? "Cerrar menu de navegacion" : "Abrir menu de navegacion"}
                aria-controls="mobile-navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((current) => !current)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/65 bg-white/70 text-[var(--color-ink)] shadow-[0_8px_20px_rgba(17,17,17,0.08)] transition hover:bg-white lg:hidden"
              >
                <span className="relative h-4 w-5">
                  <span
                    className={cn(
                      "absolute left-0 top-0 h-[2px] w-5 rounded-full bg-current transition-transform duration-200",
                      menuOpen && "translate-y-[7px] rotate-45",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 top-[7px] h-[2px] w-5 rounded-full bg-current transition-opacity duration-200",
                      menuOpen && "opacity-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 top-[14px] h-[2px] w-5 rounded-full bg-current transition-transform duration-200",
                      menuOpen && "-translate-y-[7px] -rotate-45",
                    )}
                  />
                </span>
              </button>
            </div>

            <div
              id="mobile-navigation"
              aria-hidden={!menuOpen}
              className={cn(
                "pointer-events-none absolute left-0 right-0 top-full mt-2 origin-top rounded-[1.6rem] border border-white/70 bg-[rgba(250,247,242,0.96)] p-3 shadow-[0_20px_45px_rgba(17,17,17,0.12)] backdrop-blur-xl transition-[opacity,transform] duration-200 lg:hidden",
                menuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
              )}
            >
              <nav aria-label="Navegacion principal mobile" className="space-y-1">
                <a
                  href="#inicio"
                  tabIndex={mobileTabIndex}
                  onClick={() => handleNavigate(defaultActiveHref)}
                  className={navLinkClass(defaultActiveHref, true)}
                >
                  Inicio
                </a>
                {siteContent.nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    tabIndex={mobileTabIndex}
                    onClick={() => handleNavigate(item.href)}
                    className={navLinkClass(item.href, true)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contacto"
                  tabIndex={mobileTabIndex}
                  onClick={() => handleNavigate("#contacto")}
                  className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-red)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-red-strong)]"
                >
                  Consultar
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <button
          type="button"
          aria-label="Cerrar menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-[rgba(70,52,47,0.16)] lg:hidden"
        />
      ) : null}
    </>
  );
}
