import type {ReactNode} from 'react';

/** Hand-drawn color illustrations, one per load. Colors must read on white, blue and dark tiles. */

const TEE =
  'M17 7 6.5 12.2a3 3 0 0 0-1.5 3.6l2 5.8a1.8 1.8 0 0 0 2.4 1.1L13 21.3V39a2.5 2.5 0 0 0 2.5 2.5h17A2.5 2.5 0 0 0 35 39V21.3l3.6 1.4a1.8 1.8 0 0 0 2.4-1.1l2-5.8a3 3 0 0 0-1.5-3.6L31 7c-1.4 2.6-4 4-7 4s-5.6-1.4-7-4Z';
const TEE_SHADE = 'M35 21.3V39a2.5 2.5 0 0 1-2.5 2.5H27c3-6 4-13 4-20.5Z';
const SPARKLE = 'M0-5C.6-1.5 1.5-.6 5 0 1.5.6.6 1.5 0 5-.6 1.5-1.5.6-5 0-1.5-.6-.6-1.5 0-5Z';

/** Folded linens, stacked. */
function Linens() {
  const layers = [
    {y: 29, base: '#f29c8f', fold: '#d97768'},
    {y: 19, base: '#ffd772', fold: '#e5b03f'},
    {y: 9, base: '#ffffff', fold: '#c9d8e4'},
  ];
  return (
    <>
      {layers.map(({y, base, fold}) => (
        <g key={y}>
          <rect x="5" y={y} width="38" height="10.5" rx="5" fill={base} stroke={fold} strokeWidth="1.2" />
          <path d={`M42 ${y + 5.2}H14`} stroke={fold} strokeWidth="1.6" strokeLinecap="round" />
          <path d={`M10 ${y + 2.8}h9`} stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
        </g>
      ))}
    </>
  );
}

/** Bright striped tee. */
function MixedClothes() {
  return (
    <>
      <path d={TEE} fill="#f0705a" />
      <path d="M13 21.3h22v4.7H13Z" fill="#ffd05e" />
      <path d="M13 29.5h22v4.7H13Z" fill="#3fb0a0" />
      <path d={TEE_SHADE} fill="#7a2414" opacity=".18" />
      <path d="M17 7c1.4 2.6 4 4 7 4s5.6-1.4 7-4" fill="none" stroke="#b8432f" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

/** Navy tee with a pale edge, so it stands out on dark tiles. */
function DarkClothes() {
  return (
    <>
      <path d={TEE} fill="#2c3850" />
      <path d={TEE_SHADE} fill="#0d1420" opacity=".45" />
      <path d={TEE} stroke="#8b9bb8" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M17 7c1.4 2.6 4 4 7 4s5.6-1.4 7-4" fill="none" stroke="#8b9bb8" strokeWidth="2" strokeLinecap="round" />
      <rect x="26" y="19" width="6" height="6.5" rx="1" fill="#c9394a" />
    </>
  );
}

/** Jeans with fresh sparkles. */
function RefreshClothes() {
  return (
    <>
      <path d="M12 6h22l3 34.2a1.8 1.8 0 0 1-1.8 1.9h-7.4a1.8 1.8 0 0 1-1.8-1.6L23 20l-3 20.5a1.8 1.8 0 0 1-1.8 1.6h-7.4A1.8 1.8 0 0 1 9 40.2Z" fill="#3f74ad" />
      <path d="M34 6l3 34.2a1.8 1.8 0 0 1-1.8 1.9H31L29 12Z" fill="#234a77" opacity=".45" />
      <path d="M12 6h22l.45 5h-22.9Z" fill="#2b5688" />
      <path d="M23 11v9M12 17c4 0 6-2 6.5-6M34 17c-4 0-6-2-6.5-6" fill="none" stroke="#f4b860" strokeWidth="1.3" strokeDasharray="2 1.3" />
      <circle cx="23" cy="8.5" r="1.4" fill="#f4b860" />
      <path d="M9.2 38h10M27 38h9.6" stroke="#a9cbec" strokeWidth="1.6" />
      <path d={SPARKLE} transform="translate(40.5 13) scale(1.15)" fill="#ffd05e" />
      <path d={SPARKLE} transform="translate(6.5 25) scale(.8)" fill="#ffd05e" />
    </>
  );
}

/** Patterned rug with fringes. */
function Rugs() {
  return (
    <>
      <path d="M8 13H3.5M8 17.4H3.5M8 21.8H3.5M8 26.2H3.5M8 30.6H3.5M8 35H3.5M40 13h4.5M40 17.4h4.5M40 21.8h4.5M40 26.2h4.5M40 30.6h4.5M40 35h4.5" stroke="#e8c98a" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="7" y="10" width="34" height="28" rx="2" fill="#c9463d" />
      <rect x="10.5" y="13.5" width="27" height="21" rx="1" fill="none" stroke="#ffd67d" strokeWidth="1.6" />
      <path d="m24 15.5 9 8.5-9 8.5L15 24Z" fill="#2f8f88" />
      <path d="m24 19.5 4.8 4.5-4.8 4.5-4.8-4.5Z" fill="#ffe7b0" />
      <path d="M7 34h34v2a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" fill="#6d1914" opacity=".3" />
    </>
  );
}

/** Sneaker, side view. */
function Shoes() {
  return (
    <>
      <path d="M5 14.5c0-1.5 1.6-2.2 2.7-1.3 3 2.4 7.3 2.3 9.8-.9.7-.9 2-1 2.8-.2l9.2 9.4c1.5 1.5 3.5 2.3 5.6 2.7 5 .9 8.4 3.3 8.9 8.8H5Z" fill="#2fa79b" />
      <path d="M5 14.5c0-1.5 1.6-2.2 2.7-1.3 1.5 1.2 3.3 1.8 5 1.7L13 33H5Z" fill="#1d7c74" />
      <path d="M35.1 24.2c5 .9 8.4 3.3 8.9 8.8H31c0-4 1.2-7.2 4.1-8.8Z" fill="#fff4dd" />
      <path d="M15 28c5 .5 9-1 12-5" fill="none" stroke="#ffd05e" strokeWidth="2.8" strokeLinecap="round" />
      <path d="m19 16.5 3.8-2.7M22.3 20l3.9-2.8M25.7 23.4l3.9-2.7" stroke="#f0705a" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 32h40.3a1 1 0 0 1 1 1.1c-.3 3-1.7 4.9-4.3 4.9H7.5A3.5 3.5 0 0 1 4 34.5Z" fill="#fff" stroke="#c3ced8" strokeWidth="1" />
      <path d="M5 35.5h38.8" stroke="#f0705a" strokeWidth="1.6" />
    </>
  );
}

/** Dog resting in its bed. */
function DogBed() {
  return (
    <>
      <ellipse cx="24" cy="30" rx="20" ry="10" fill="#a94f63" />
      <path d="M14 16c-4.5-1-7 2.5-7 7 0 3.5 1.5 6 3.5 6 3 0 4.5-3.5 5-7Z" fill="#7a4a2b" />
      <path d="M34 16c4.5-1 7 2.5 7 7 0 3.5-1.5 6-3.5 6-3 0-4.5-3.5-5-7Z" fill="#7a4a2b" />
      <path d="M24 9c-7 0-11.5 5-11.5 12.5C12.5 29 17 34 24 34s11.5-5 11.5-12.5C35.5 14 31 9 24 9Z" fill="#d99a5b" />
      <path d="M24 9c-1.6 0-2.6 3-2.6 7s-4.4 6-4.4 10.5S20 34 24 34s7-3 7-7.5-4.4-6.5-4.4-10.5S25.6 9 24 9Z" fill="#fff1dc" />
      <circle cx="18" cy="20" r="1.9" fill="#2b2320" />
      <circle cx="30" cy="20" r="1.9" fill="#2b2320" />
      <path d="M21 24.5c0-1.2 1.3-1.9 3-1.9s3 .7 3 1.9-1.7 2.6-3 2.6-3-1.4-3-2.6Z" fill="#2b2320" />
      <path d="M4 29c0 8.5 8 12 20 12s20-3.5 20-12c-3 4-10 5.5-20 5.5S7 33 4 29Z" fill="#e0788d" />
      <path d="M8 36c4 3 10 3.7 16 3.7S36 39 40 36" fill="none" stroke="#f6b3c0" strokeWidth="1.5" strokeLinecap="round" />
    </>
  );
}

const DRAWINGS = {
  linens: Linens,
  mixed: MixedClothes,
  darks: DarkClothes,
  refresh: RefreshClothes,
  rugs: Rugs,
  shoes: Shoes,
  dogBed: DogBed,
} satisfies Record<string, () => ReactNode>;

export type LoadIconName = keyof typeof DRAWINGS;

export function LoadIcon({name}: {name: LoadIconName}) {
  const Drawing = DRAWINGS[name];
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden>
      <Drawing />
    </svg>
  );
}
