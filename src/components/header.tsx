import { Dialog } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { Link } from 'gatsby';
import React, { ReactElement, useState } from 'react';

const navigation = [
  { name: 'Podcasts', href: '/podcasts' },
  { name: 'Articles', href: '/articles' },
  { name: 'Livres', href: '/livres' },
  { name: 'Galerie', href: '/galerie' },
  { name: 'À propos', href: '/about' },
];

const ctaNav = { name: 'Contact', href: 'mailto:bonjour@artaufeminin.fr' };

export function Header(): ReactElement {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* ── DESKTOP ────────────────────────────────────────────── */}
      <div className="hidden h-14 items-center justify-between gap-8 px-8 lg:flex 2xl:px-12">
        <Link
          to="/"
          aria-label="ART AU FÉMININ — Accueil"
          className="whitespace-nowrap font-display text-xl font-light tracking-[0.05em] text-neutral-900 transition-colors hover:text-neutral-500"
        >
          ART AU FÉMININ
        </Link>

        <nav
          aria-label="Navigation principale"
          className="flex items-center gap-6 2xl:gap-9"
        >
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="whitespace-nowrap text-xs font-normal uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-neutral-900"
              activeClassName="text-neutral-900"
              partiallyActive={true}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={ctaNav.href}
            className="whitespace-nowrap border border-neutral-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            {ctaNav.name}
          </a>
        </nav>
      </div>

      {/* ── MOBILE : logo + hamburger ───────────────────────────── */}
      <div className="flex h-14 items-center justify-between px-5 lg:hidden">
        <Link
          to="/"
          aria-label="ART AU FÉMININ — Accueil"
          className="font-display text-lg font-light tracking-[0.05em] text-neutral-900"
        >
          ART AU FÉMININ
        </Link>
        <button
          type="button"
          className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          onClick={() => setMobileMenuOpen(true)}
        >
          <span className="sr-only">Ouvrir le menu</span>
          <Bars3Icon className="size-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bordure bas */}
      <div className="border-b border-neutral-200" />

      {/* ── DRAWER MOBILE ──────────────────────────────────────── */}
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-10 bg-black/10 backdrop-blur-sm" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-20 w-72 overflow-y-auto bg-white px-6 py-6 shadow-xl">
          <div className="flex items-center justify-between mb-10">
            <Link
              to="/"
              aria-label="ART AU FÉMININ — Accueil"
              className="font-display text-lg font-light text-neutral-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              ART AU FÉMININ
            </Link>
            <button
              type="button"
              className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Fermer le menu</span>
              <XMarkIcon className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="px-2 py-3 text-xs font-normal uppercase tracking-[0.2em] text-neutral-500 hover:text-neutral-900 transition-colors"
                activeClassName="text-neutral-900"
                partiallyActive={true}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-8 border-t border-neutral-100 pt-6">
            <a
              href={ctaNav.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block border border-neutral-900 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
            >
              {ctaNav.name}
            </a>
            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-neutral-500">
              Par Aldjia Boughias
            </p>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}
