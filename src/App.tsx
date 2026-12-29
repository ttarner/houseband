/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState, type ReactNode} from 'react';
import {BedDouble, Footprints, Grid2x2, Moon, PawPrint, Shirt, Sun, TriangleAlert, Wind} from 'lucide-react';
import {LOADS, type Choice, type Item} from './data.ts';

const STORAGE_KEY = 'laundry_load';

const ICONS = {
  bed: BedDouble,
  shirt: Shirt,
  moon: Moon,
  wind: Wind,
  rug: Grid2x2,
  shoes: Footprints,
  paw: PawPrint,
};

function readSavedLoad() {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // Browser storage is unavailable.
  }
}

export default function App() {
  const [loadId, setLoadId] = useState(readSavedLoad);
  const load = LOADS.find((l) => l.id === loadId) ?? LOADS[0];

  const chooseLoad = (id: string) => {
    setLoadId(id);
    try {
      sessionStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Without browser storage, only restoring after a reload is lost.
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Cosa devi lavare?</h1>
        <ThemeToggle />
      </header>

      <nav className="loads" aria-label="Tipo di lavaggio">
        {LOADS.map((l) => {
          const Icon = ICONS[l.icon];
          return (
            <button key={l.id} aria-pressed={l.id === load.id} onClick={() => chooseLoad(l.id)}>
              <Icon aria-hidden />
              {l.name}
            </button>
          );
        })}
      </nav>

      <main aria-live="polite">
        <div className="prepare">
          <Section title="Panni">
            <ul className="garments">
              {load.garments.map((garment) => (
                <li key={garment}>{garment}</li>
              ))}
            </ul>
            {load.oneAtATime && <Warning>Non insieme: un tipo alla volta</Warning>}
            {load.colors && <p className="colors">{load.colors}</p>}
          </Section>

          <Section title="Nel cestello">
            {load.drumItems.length ? <Items items={load.drumItems} /> : <p>Nient’altro, solo i panni</p>}
          </Section>

          <Section title="Prodotti">
            <Items items={load.products} />
            {load.noSoftener && <Warning>Niente ammorbidente</Warning>}
          </Section>
        </div>

        <dl className="machine">
          <div>
            <dt>Programma</dt>
            <dd>
              <strong>{load.program}</strong>
              {load.durations && <small>{load.durations.join(' / ')} min</small>}
            </dd>
          </div>
          <Setting title="Temperatura" choices={load.temperatures} unit="°" />
          <Setting title="Giri" choices={load.spinSpeeds} />
          <div>
            <dt>Opzioni</dt>
            <dd>{load.extras?.join(', ') ?? 'Nessuna'}</dd>
          </div>
        </dl>
      </main>
    </div>
  );
}

function Section({title, children}: {title: string; children: ReactNode}) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Items({items}: {items: Item[]}) {
  return (
    <ul className="items">
      {items.map((item) => (
        <li key={item.name}>
          <strong>{item.name}</strong>
          {item.note && <small>{item.note}</small>}
          {item.warning && <Warning>{item.warning}</Warning>}
        </li>
      ))}
    </ul>
  );
}

function Warning({children}: {children: ReactNode}) {
  return (
    <p className="warning">
      <TriangleAlert aria-hidden />
      <span>{children}</span>
    </p>
  );
}

function Setting({title, choices, unit = ''}: {title: string; choices: Choice[]; unit?: string}) {
  return (
    <div>
      <dt>{title}</dt>
      {choices.map((choice) => (
        <dd key={choice.value}>
          <strong>
            {choice.value}
            {unit}
          </strong>
          {choice.note && <small>{choice.note}</small>}
        </dd>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const toggle = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem('lavatrice_theme', theme);
    } catch {
      // The choice still applies until the page is closed.
    }
  };
  return (
    <button className="theme" onClick={toggle} aria-label={dark ? 'Passa al tema chiaro' : 'Passa al tema scuro'}>
      {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
    </button>
  );
}
