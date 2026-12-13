import { Link } from 'gatsby';
import React, { ReactElement, useState } from 'react';

import Layout from '../components/layout';
import SEO from '../components/seo';

type Status = 'idle' | 'loading' | 'success' | 'error';

/** Formulaire MailerLite (form 96016714913810040). Utilisé deux fois sur la page. */
function SignupForm({ id, dark = false }: { id: string; dark?: boolean }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    try {
      const body = new FormData();
      body.append('fields[email]', email);
      body.append('ml-submit', '1');
      body.append('anticsrf', 'true');
      const res = await fetch(
        'https://assets.mailerlite.com/jsonp/334411/forms/96016714913810040/subscribe',
        { method: 'POST', body }
      );
      const json = await res.json();
      setStatus(json.success ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  const muted = dark ? 'text-white/70' : 'text-neutral-500';

  if (status === 'success') {
    return (
      <div
        role="status"
        className={
          dark
            ? 'border border-white/30 px-6 py-6 text-white'
            : 'border border-neutral-200 bg-neutral-50 px-6 py-6 text-neutral-900'
        }
      >
        <p className="font-display text-2xl font-light">Merci, c'est noté !</p>
        <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
          La prochaine lettre arrive au début du mois. Pour ne pas le manquer,
          ajoutez notre adresse à vos contacts et jetez un œil à l'onglet «
          Promotions » ou aux spams.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={id} className="sr-only">
        Votre adresse email
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-0">
        <input
          id={id}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          inputMode="email"
          required
          placeholder="votre@email.fr"
          className={
            dark
              ? 'min-w-0 flex-1 border border-white/40 bg-white/10 px-4 py-3.5 text-base text-white placeholder:text-white/60 focus:border-white focus:outline-none'
              : 'min-w-0 flex-1 border border-neutral-300 bg-white px-4 py-3.5 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none'
          }
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={
            dark
              ? 'whitespace-nowrap border border-white bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-900 transition-colors hover:bg-neutral-200 disabled:opacity-60'
              : 'whitespace-nowrap border border-neutral-900 bg-neutral-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-700 disabled:opacity-60'
          }
        >
          {status === 'loading' ? 'Un instant…' : 'Recevoir les lettres'}
        </button>
      </div>

      {status === 'error' && (
        <p
          role="alert"
          className={`mt-2 text-sm ${dark ? 'text-red-300' : 'text-red-700'}`}
        >
          L'inscription n'a pas fonctionné. Vérifiez l'adresse et réessayez.
        </p>
      )}

      <p className={`mt-3 text-xs leading-relaxed ${muted}`}>
        Gratuit · 1 lettre par mois · désinscription en un clic. Votre adresse
        ne sert qu'aux lettres (
        <Link
          to="/politique-confidentialite"
          className="underline underline-offset-2"
        >
          confidentialité
        </Link>
        ).
      </p>
    </form>
  );
}

const PROGRAMME = [
  {
    label: 'Mes réflexions',
    desc: "Ce que l'art me fait penser ce mois-ci : une œuvre, une question, une idée qui ne me lâche pas.",
  },
  {
    label: 'Les artistes',
    desc: "Celles que je découvre, celles que j'aime, et les artistes de la prochaine exposition, avant tout le monde.",
  },
  {
    label: 'La Galerie en coulisses',
    desc: "La préparation de l'exposition « Sororité » (25 janvier – 25 février 2027), de l'intérieur.",
  },
  {
    label: 'Mes découvertes',
    desc: "Un livre, un film, un épisode du podcast : ce qui m'a marquée et que j'ai envie de partager.",
  },
];

export default function NewsletterPage(): ReactElement {
  return (
    <Layout>
      {/* ── HERO + FORMULAIRE ───────────────────────────────────────── */}
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-2xl px-6 py-16 text-center lg:py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Les lettres d'ART AU FÉMININ · une par mois
          </p>
          <h1 className="font-display text-4xl font-light leading-tight text-neutral-900 md:text-5xl lg:text-6xl">
            Une lettre par mois, <br />
            <span className="italic">pour regarder l'art autrement</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-neutral-600 md:text-lg">
            Chaque mois, je vous écris. Mes idées, les artistes qui
            m'accompagnent, la Galerie et sa prochaine exposition : une lettre à
            lire tranquillement, comme on ouvre un courrier.
          </p>

          <div className="mx-auto mt-10 max-w-lg text-left">
            <SignupForm id="newsletter-email-top" />
          </div>

          <p className="mt-8 text-sm text-neutral-500">
            Par la créatrice du podcast ART AU FÉMININ · plus de 100 épisodes
            depuis 2019
          </p>
        </div>
      </section>

      {/* ── CE QUE VOUS RECEVREZ ────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-16 lg:px-0">
        <h2 className="mb-8 text-center font-display text-3xl font-light text-neutral-900">
          Ce que je vous écris
        </h2>
        <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2">
          {PROGRAMME.map(({ label, desc }) => (
            <div key={label} className="bg-white p-6">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-900">
                {label}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── QUI ÉCRIT ───────────────────────────────────────────────── */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-14">
        <div className="mx-auto max-w-2xl px-6 text-center lg:px-0">
          <p className="font-display text-xl font-light italic leading-relaxed text-neutral-700 md:text-2xl">
            « Le monde regorge de femmes artistes talentueuses. Il est temps de
            les connaître. »
          </p>
          <p className="mt-5 text-sm text-neutral-600">
            <span className="font-semibold uppercase tracking-[0.2em] text-neutral-900">
              Aldjia Boughias
            </span>
            <br />
            créatrice d'ART AU FÉMININ, le podcast et le site consacrés aux
            femmes artistes
          </p>
        </div>
      </section>

      {/* ── RAPPEL FORMULAIRE ───────────────────────────────────────── */}
      <section className="bg-neutral-900 py-16">
        <div className="mx-auto max-w-lg px-6">
          <h2 className="text-center font-display text-3xl font-light leading-tight text-white">
            La prochaine lettre vous attend
          </h2>
          <p className="mb-8 mt-3 text-center text-sm text-white/70">
            Une adresse email, c'est tout ce qu'il faut.
          </p>
          <SignupForm id="newsletter-email-bottom" dark />
        </div>
      </section>

      {/* ── EXPLORER ────────────────────────────────────────────────── */}
      <section className="mx-auto mb-20 mt-12 max-w-3xl px-6 text-center lg:px-0">
        <p className="mb-6 text-sm text-neutral-600">
          En attendant la prochaine lettre :
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { label: 'Podcasts', href: '/podcasts' },
            { label: 'Articles', href: '/articles' },
            { label: 'Livres', href: '/livres' },
          ].map(({ label, href }) => (
            <Link
              key={href}
              to={href}
              className="border border-neutral-200 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export const Head = ({ location }: { location: { pathname: string } }) => (
  <SEO
    title="Les lettres d'ART AU FÉMININ — newsletter sur les femmes artistes"
    description="Une lettre par mois sur l'art et les femmes artistes : réflexions, coulisses de la Galerie, artistes de la prochaine exposition. Gratuit."
    url={`https://artaufeminin.fr${location.pathname}`}
  />
);
