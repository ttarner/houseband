/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef, useState, type ReactNode} from 'react';
import {
  BedDouble,
  Check,
  ChevronLeft,
  Footprints,
  Grid2x2,
  Moon,
  PawPrint,
  Shirt,
  Sun,
  TriangleAlert,
  Wind,
} from 'lucide-react';
import {LOADS, EXTRA_OPTIONS, type Load, type Choice, type Item} from './data.ts';

const STEPS = ['Cosa', 'Panni', 'Cestello', 'Prodotti', 'Programma', 'Gradi e giri'];
const SUMMARY = STEPS.length;
const GROUPS = ['Vestiti e biancheria', 'Casa e scarpe'] as const;
const STORAGE_KEY = 'laundry_wash';

const ICONS = {
  bed: BedDouble,
  shirt: Shirt,
  moon: Moon,
  wind: Wind,
  rug: Grid2x2,
  shoes: Footprints,
  paw: PawPrint,
};

type Wash = {
  loadId: string | null;
  garments: string[];
  done: string[];
  duration: number | null;
  temperature: number | null;
  spinSpeed: number | null;
  extras: string[];
};

const EMPTY_WASH: Wash = {
  loadId: null,
  garments: [],
  done: [],
  duration: null,
  temperature: null,
  spinSpeed: null,
  extras: [],
};

function readSaved(): {step: number; wash: Wash} {
  try {
    const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '');
    if (LOADS.some((c) => c.id === data.wash.loadId)) {
      return {step: data.step, wash: {...EMPTY_WASH, ...data.wash}};
    }
  } catch {
    // No wash in progress, or browser storage is unavailable.
  }
  return {step: 0, wash: EMPTY_WASH};
}

const toggle = (list: string[], item: string) =>
  list.includes(item) ? list.filter((v) => v !== item) : [...list, item];

/** What goes in the drum for the chosen garments (or for all of them, if none is chosen). */
function drumItemsFor(load: Load, garments: string[]): Item[] {
  const fromGarments = load.garments.flatMap((garment) => {
    if (!garment.requires) return [];
    if (garments.length === 0) return [{...garment.requires, note: `Se serve. ${garment.requires.note}`}];
    return garments.includes(garment.name) ? [garment.requires] : [];
  });
  return [...load.drumItems, ...fromGarments];
}

export default function App() {
  const [initial] = useState(readSaved);
  const [step, setStep] = useState(initial.step);
  const [wash, setWash] = useState(initial.wash);
  const title = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const load = LOADS.find((c) => c.id === wash.loadId);
  const update = (patch: Partial<Wash>) => setWash((current) => ({...current, ...patch}));

  // The phone's back button returns to the previous screen.
  useEffect(() => {
    history.replaceState({step: initial.step}, '');
    const onPopState = (e: PopStateEvent) => setStep(e.state?.step ?? 0);
    addEventListener('popstate', onPopState);
    return () => removeEventListener('popstate', onPopState);
  }, [initial]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({step, wash}));
    } catch {
      // Without browser storage, only restoring after a reload is lost.
    }
  }, [step, wash]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    scrollTo(0, 0);
    title.current?.focus({preventScroll: true});
  }, [step]);

  const goTo = (n: number) => {
    history.pushState({step: n}, '');
    setStep(n);
  };

  const chooseLoad = (c: Load) => {
    if (c.id !== wash.loadId) {
      setWash({...EMPTY_WASH, loadId: c.id, garments: c.garments.length === 1 ? [c.garments[0].name] : []});
    }
    goTo(1);
  };

  const restart = () => {
    setWash(EMPTY_WASH);
    goTo(0);
  };

  // Without a chosen load, only the first screen makes sense.
  const screen = load ? step : 0;

  const heading = (question: string, help?: string) => (
    <div className="question">
      <h1 ref={title} tabIndex={-1}>
        {question}
      </h1>
      {help && <p>{help}</p>}
    </div>
  );

  let content: ReactNode;

  if (!load || screen === 0) {
    content = (
      <>
        {heading('Cosa devi lavare?')}
        {GROUPS.map((group) => (
          <section key={group} className="group">
            <h2>{group}</h2>
            <ul className="list">
              {LOADS.filter((c) => c.group === group).map((c) => {
                const Icon = ICONS[c.icon];
                return (
                  <li key={c.id}>
                    <button
                      className="row"
                      aria-current={c.id === wash.loadId || undefined}
                      onClick={() => chooseLoad(c)}
                    >
                      <Icon className="icon" aria-hidden />
                      <span className="text">
                        <strong>{c.name}</strong>
                        <small>{c.examples}</small>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </>
    );
  } else {
    const drumItems = drumItemsFor(load, wash.garments);
    const temperature = wash.temperature ?? load.temperatures[0].value;
    const garmentSpin = load.garments.find((garment) => garment.spinSpeed && wash.garments.includes(garment.name))?.spinSpeed;
    const spinSpeed = wash.spinSpeed ?? garmentSpin ?? load.spinSpeeds[0].value;
    const check = (id: string) => update({done: toggle(wash.done, id)});
    const duration = load.durations
      ? `${wash.duration ?? load.durations.join(' / ')} min`
      : undefined;
    const softenerWarning = load.noSoftener && (
      <Warning>Niente ammorbidente per questo lavaggio</Warning>
    );

    const screens: ReactNode[] = [
      null,
      <>
        {heading(
          'Quali panni metti?',
          load.garments.length === 1
            ? undefined
            : load.oneAtATime
              ? 'Scegline uno: non vanno lavati insieme.'
              : 'Questi possono stare insieme. Tocca quelli che hai.',
        )}
        {load.colors && (
          <p className="rule">
            <strong>Colori</strong>
            {load.colors}
          </p>
        )}
        <div className="garments" role="group" aria-label="Panni">
          {load.garments.map((garment) => {
            const selected = wash.garments.includes(garment.name);
            return (
              <button
                key={garment.name}
                className="garment"
                aria-pressed={selected}
                onClick={() =>
                  update({
                    garments: load.oneAtATime
                      ? selected
                        ? []
                        : [garment.name]
                      : toggle(wash.garments, garment.name),
                    spinSpeed: null, // the recommended spin depends on the garments
                  })
                }
              >
                <Checkmark active={selected} />
                {garment.name}
              </button>
            );
          })}
        </div>
      </>,
      <>
        {heading(
          'Cosa aggiungi nel cestello?',
          drumItems.length ? 'Spunta quello che hai già messo.' : undefined,
        )}
        {drumItems.length ? (
          <Checklist items={drumItems} prefix="drumItems" done={wash.done} onToggle={check} />
        ) : (
          <p className="empty">Niente: con questi panni non servono foglietti né borsine.</p>
        )}
      </>,
      <>
        {heading('Quali prodotti usi?', 'Spunta quello che hai già messo.')}
        <Checklist items={load.products} prefix="products" done={wash.done} onToggle={check} />
        {softenerWarning}
      </>,
      <>
        {heading('Scegli il programma')}
        <Display program={load.program} duration={duration} />
        {load.durations && (
          <ChoiceGroup
            title="Durata"
            choices={load.durations.map((value) => ({value}))}
            unit=" min"
            value={wash.duration}
            onChoose={(v) => update({duration: v})}
          />
        )}
      </>,
      <>
        {heading('Imposta gradi e giri')}
        <Display program={load.program} duration={duration} temperature={temperature} spinSpeed={spinSpeed} />
        <ChoiceGroup
          title="Temperatura"
          choices={load.temperatures}
          unit="°"
          value={temperature}
          onChoose={(v) => update({temperature: v})}
        />
        <ChoiceGroup
          title="Centrifuga"
          choices={load.spinSpeeds}
          unit=" giri"
          value={spinSpeed}
          onChoose={(v) => update({spinSpeed: v})}
        />
        <section className="group">
          <h2>Opzioni, solo se ti servono</h2>
          <div className="garments">
            {EXTRA_OPTIONS.map((o) => {
              const selected = wash.extras.includes(o);
              return (
                <button
                  key={o}
                  className="garment"
                  aria-pressed={selected}
                  onClick={() => update({extras: toggle(wash.extras, o)})}
                >
                  <Checkmark active={selected} />
                  {o}
                </button>
              );
            })}
          </div>
        </section>
      </>,
      <>
        {heading('Controlla e avvia', load.name)}
        <Display program={load.program} duration={duration} temperature={temperature} spinSpeed={spinSpeed} />
        {wash.extras.length > 0 && (
          <Section title="Opzioni" onEdit={() => goTo(5)}>
            <p>{wash.extras.join(', ')}</p>
          </Section>
        )}
        <Section title="Panni" onEdit={() => goTo(1)}>
          <p>{(wash.garments.length ? wash.garments : load.garments.map((garment) => garment.name)).join(load.oneAtATime ? ' oppure ' : ', ')}</p>
          {load.colors && <p className="muted">{load.colors}</p>}
        </Section>
        {drumItems.length > 0 && (
          <Section title="Nel cestello">
            <Checklist items={drumItems} prefix="drumItems" done={wash.done} onToggle={check} />
          </Section>
        )}
        <Section title="Prodotti">
          <Checklist items={load.products} prefix="products" done={wash.done} onToggle={check} />
          {softenerWarning}
        </Section>
      </>,
    ];
    content = screens[screen];
  }

  return (
    <div className="app">
      <header>
        <div className="brand">
          <span>Istruzioni lavatrice</span>
          <ThemeToggle />
        </div>
        <nav aria-label="Passi">
          <ol className="steps">
            {STEPS.map((name, i) => (
              <li key={name}>
                <button
                  disabled={!load && i > 0}
                  aria-current={i === screen ? 'step' : undefined}
                  data-done={i < screen || undefined}
                  onClick={() => i !== screen && goTo(i)}
                >
                  {name}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <main key={screen}>{content}</main>

      {load && screen > 0 && (
        <footer>
          <button className="back" onClick={() => goTo(screen - 1)}>
            <ChevronLeft aria-hidden />
            Indietro
          </button>
          {screen === SUMMARY ? (
            <button className="next" onClick={restart}>
              Nuovo lavaggio
            </button>
          ) : (
            <button className="next" onClick={() => goTo(screen + 1)}>
              {screen === SUMMARY - 1 ? 'Vedi riepilogo' : `Avanti: ${STEPS[screen + 1].toLowerCase()}`}
            </button>
          )}
        </footer>
      )}
    </div>
  );
}

function Checkmark({active}: {active: boolean}) {
  return (
    <span className="check" data-active={active || undefined} aria-hidden>
      {active && <Check strokeWidth={3.5} />}
    </span>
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

function Checklist(props: {
  items: Item[];
  prefix: string;
  done: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <ul className="list">
      {props.items.map((v) => {
        const id = `${props.prefix}:${v.name}`;
        const checked = props.done.includes(id);
        return (
          <li key={id}>
            <button className="row" role="checkbox" aria-checked={checked} onClick={() => props.onToggle(id)}>
              <Checkmark active={checked} />
              <span className="text">
                <strong>{v.name}</strong>
                {v.note && <small>{v.note}</small>}
              </span>
            </button>
            {v.warning && <Warning>{v.warning}</Warning>}
          </li>
        );
      })}
    </ul>
  );
}

function ChoiceGroup(props: {
  title: string;
  choices: Choice[];
  unit: string;
  value: number | null;
  onChoose: (v: number) => void;
}) {
  return (
    <fieldset className="choice">
      <legend>{props.title}</legend>
      <div>
        {props.choices.map((o) => (
          <label key={o.value}>
            <input
              type="radio"
              name={props.title}
              checked={props.value === o.value}
              onChange={() => props.onChoose(o.value)}
            />
            <strong>
              {o.value}
              {props.unit}
            </strong>
            {o.note && <small>{o.note}</small>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** The washing machine display: shows only what has been decided so far. */
function Display(props: {program: string; duration?: string; temperature?: number; spinSpeed?: number}) {
  return (
    <dl className="display">
      <div className="program">
        <dt>Programma</dt>
        <dd>
          {props.program}
          {props.duration && <span>{props.duration}</span>}
        </dd>
      </div>
      {props.temperature !== undefined && (
        <div>
          <dt>Temperatura</dt>
          <dd>{props.temperature}°</dd>
        </div>
      )}
      {props.spinSpeed !== undefined && (
        <div>
          <dt>Giri</dt>
          <dd>{props.spinSpeed}</dd>
        </div>
      )}
    </dl>
  );
}

function Section(props: {title: string; onEdit?: () => void; children: ReactNode}) {
  return (
    <section className="group">
      <div className="section-title">
        <h2>{props.title}</h2>
        {props.onEdit && (
          <button onClick={props.onEdit} aria-label={`Modifica ${props.title.toLowerCase()}`}>
            Modifica
          </button>
        )}
      </div>
      {props.children}
    </section>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const update = () => {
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
    <button className="theme" onClick={update} aria-label={dark ? 'Passa al tema chiaro' : 'Passa al tema scuro'}>
      {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
    </button>
  );
}
