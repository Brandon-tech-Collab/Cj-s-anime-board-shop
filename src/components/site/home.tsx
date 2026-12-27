import { useState, type FormEvent, useEffect } from "react";
import { Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";
import {
  COMPLETE_PRICE,
  DECK_PRICE,
  DEFAULT_BUILD,
  SIZES,
  buildSummary,
  configuredPrice,
  decks,
  findDeck,
  findPart,
  parts,
  partsOf,
  type Build,
  type BuildOptions,
  type Deck,
  type Mount,
  type Part,
  type Swatch,
  type Wing,
} from "@/lib/catalog";
import { useBag, type Line } from "@/components/site/bag";

type Overlay =
  | null
  | { type: "menu" }
  | { type: "bag" }
  | { type: "deck"; id: string }
  | { type: "part"; id: string };

const PHRASES = [
  "Season Zero",
  "7-ply maple",
  "Original art",
  "Numbered to 48",
  "Water-based ink",
  "Foil tail stamp",
  "Black trucks",
  "No restock",
];

const SPECS = [
  { k: "7-ply", v: "Canadian maple. Medium concave. Popsicle shape." },
  { k: "14.25\"", v: "Wheelbase. Cut in 8.0, 8.25, and 8.5." },
  { k: "Matte ink", v: "Water-based pigment. No glossy wrap." },
  { k: "Foil serial", v: "Stamped on the tail. Edition of 48, then retired." },
];

const NAV = [
  { href: "#drop", label: "Drop" },
  { href: "#parts", label: "Parts" },
  { href: "#brief", label: "Brief" },
  { href: "#built", label: "Built" },
  { href: "#shops", label: "Shops" },
];

function money(value: number) {
  return `$${value}`;
}

function swatchClass(swatch: Swatch) {
  if (swatch === "accent") return "bg-accent";
  if (swatch === "paper") return "bg-fg";
  if (swatch === "chrome") return "bg-muted";
  return "border border-border bg-bg";
}

export function HomePage() {
  const bag = useBag();
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [size, setSize] = useState<string>("8.25");
  const [build, setBuild] = useState<Build>("deck");
  const [options, setOptions] = useState<BuildOptions>(DEFAULT_BUILD);
  const [mount, setMount] = useState<Mount>("outside");
  const [wing, setWing] = useState<Wing>("full");

  useEffect(() => {
    document.body.style.overflow = overlay ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlay]);

  useEffect(() => {
    if (!overlay) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOverlay(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlay]);

  function openDeck(id: string) {
    const deck = findDeck(id);
    if (!deck) return;
    setSize(deck.width);
    setBuild("deck");
    setOptions(DEFAULT_BUILD);
    setMount(deck.shipMount ?? "outside");
    setWing(deck.shipWing ?? "full");
    setOverlay({ type: "deck", id });
  }

  const active = overlay?.type === "deck" ? findDeck(overlay.id) : undefined;
  const activePart = overlay?.type === "part" ? findPart(overlay.id) : undefined;
  const live = configuredPrice(build, options, mount, wing);

  return (
    <div className="min-h-screen overflow-x-hidden bg-bg text-fg">
      <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:px-8">
          <a href="#top" className="flex items-center gap-2">
            <img src="/favicon.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-sm tracking-wide">ANIME</span>
          </a>
          <nav className="ml-auto hidden items-center gap-6 md:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-muted hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <button
              type="button"
              className="relative inline-flex h-11 w-11 items-center justify-center border border-border transition-transform duration-150 ease-out active:scale-[0.96]"
              aria-label={bag.count > 0 ? `Hold, ${bag.count} items` : "Hold"}
              onClick={() => setOverlay({ type: "bag" })}
            >
              <ShoppingBag size={18} />
              {bag.count > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center bg-accent px-1 text-xs font-medium text-bg tabular-nums">
                  {bag.count}
                </span>
              )}
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-border md:hidden"
              aria-label="Open menu"
              onClick={() => setOverlay({ type: "menu" })}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-5 pt-12 pb-10 md:px-8 md:pt-20">
          <p className="rise font-display text-xs tracking-widest text-accent uppercase">
            Drop 01 · Season Zero
          </p>
          <h1 className="rise rise-2 mt-4 font-display text-5xl leading-[0.9] tracking-tight sm:text-7xl">
            Not a
            <br />
            collab.
            <br />
            A series.
          </h1>
          <p className="rise rise-3 mt-6 max-w-xl text-lg text-muted">
            Original characters, printed on numbered maple. Six episodes.
            Forty-eight decks each. When a file sells through, it does not come back.
          </p>
          <div className="rise rise-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#drop"
              className="inline-flex h-12 items-center justify-center bg-accent px-6 font-medium text-bg transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              Shop the drop
            </a>
            <a
              href="#brief"
              className="inline-flex h-12 items-center justify-center border border-border px-6 transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              Read the brief
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">
            Reservations are a preview on this device. No payment is taken.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-12 md:px-8">
          <figure>
            <img
              src="/decks/hero.jpg"
              alt="A skateboard with an original fox-mask graphic leaning on wet concrete at night"
              width={1792}
              height={1008}
              className="hero-frame w-full object-cover object-left"
            />
            <figcaption className="mt-3 flex justify-between text-sm text-muted">
              <span>Lot 4 · night test</span>
              <span>Season Zero</span>
            </figcaption>
          </figure>
        </section>

        <div className="overflow-hidden border-y border-border py-3">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <p key={copy} className="flex gap-8 pr-8">
                {PHRASES.map((phrase) => (
                  <span
                    key={`${copy}-${phrase}`}
                    className="font-display text-xs tracking-widest text-muted uppercase"
                  >
                    {phrase}
                  </span>
                ))}
              </p>
            ))}
          </div>
          <p className="marquee-static flex-wrap justify-center gap-x-6 gap-y-2 px-5">
            {PHRASES.map((phrase) => (
              <span key={phrase} className="font-display text-xs tracking-widest text-muted uppercase">
                {phrase}
              </span>
            ))}
          </p>
        </div>

        <section id="drop" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-xs tracking-widest text-accent uppercase">01 / The drop</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Six episodes. One cut.</h2>
            </div>
            <p className="hidden text-sm text-muted sm:block">Deck {money(DECK_PRICE)} · Complete {money(COMPLETE_PRICE)}</p>
          </div>
          <p className="mt-3 text-sm text-muted sm:hidden">Swipe the episodes.</p>
          <div className="rail -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {decks.map((deck) => {
              const left = bag.leftOf(deck.id);
              return (
                <article key={deck.id} className="w-72 shrink-0 snap-start sm:w-auto sm:shrink">
                  <button
                    type="button"
                    onClick={() => openDeck(deck.id)}
                    className="deck-frame group block w-full overflow-hidden bg-surface text-left"
                  >
                    <DeckVisual deck={deck} />
                  </button>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl tracking-tight">{deck.name}</h3>
                    <p className="text-sm text-muted tabular-nums">{money(DECK_PRICE)}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {deck.code} · {deck.episode}
                  </p>
                  {(deck.shipMount || deck.shipWing) && (
                    <p className="mt-1 text-sm text-muted">
                      {deck.shipMount === "single" ? "Single set" : "Outside mount"}
                      {deck.shipWing === "missing" ? " · Missing wing" : ""}
                    </p>
                  )}
                  <p className="mt-2 text-sm tabular-nums">
                    {left === 0 ? "Episode closed" : `${left} of ${deck.edition} left`}
                  </p>
                  <button
                    type="button"
                    onClick={() => openDeck(deck.id)}
                    className="mt-4 inline-flex h-11 w-full items-center justify-center border border-border text-sm transition-transform duration-150 ease-out active:scale-[0.96]"
                  >
                    {left === 0 ? "View episode" : "Reserve"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <Parts onOpen={(id) => setOverlay({ type: "part", id })} />

        <section id="brief" className="scroll-mt-20 bg-fg text-bg">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
            <div>
              <p className="font-display text-xs tracking-widest text-accent uppercase">03 / The brief</p>
              <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-5xl">
                We don't borrow worlds. We draw the next episode and cut it into wood.
              </h2>
              <div className="mt-6 space-y-4 text-bg/75">
                <p>
                  Anime Skateboards is a street label. Anime here is a way of drawing — cel, ink, a title card — not a license to someone else's cast.
                </p>
                <p>
                  Every deck is one episode of Season Zero. The graphic is original. The run is forty-eight. A foil serial sits on the tail. When the number is gone, the file is retired.
                </p>
                <p>
                  Deck only, or a complete built from the loose parts: trucks, wheels, grip, bearings. Same art either way. Wheels hang outside the trucks, or the board ships with a single set. A few files leave one wing open — JP's cut from the back room, not a short sheet.
                </p>
              </div>
            </div>
            <img
              src="/decks/hardware.jpg"
              alt="Close-up of a vermillion truck baseplate, maple plies, and a cream wheel"
              width={1728}
              height={1152}
              className="hardware-frame h-full w-full object-cover"
            />
          </div>
        </section>

        <section id="built" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
            <p className="font-display text-xs tracking-widest text-accent uppercase">04 / Built</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Maple, ink, a number.</h2>
          </div>
          <div className="mx-auto mt-8 grid max-w-6xl gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {SPECS.map((spec) => (
              <div key={spec.k} className="bg-bg px-5 py-8 md:px-8">
                <p className="font-display text-2xl tracking-tight">{spec.k}</p>
                <p className="mt-2 text-sm text-muted">{spec.v}</p>
              </div>
            ))}
          </div>
        </section>

        <Shops />

        <footer className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
            <div>
              <p className="font-display text-2xl tracking-tight">Anime Skateboards</p>
              <p className="mt-2 text-sm text-muted">animeskateboards.com · Season Zero</p>
              <p className="mt-6 max-w-sm text-sm text-muted">
                Original art only. No licensed characters. Drop 01 does not restock.
              </p>
            </div>
            <ListForm />
          </div>
        </footer>
      </main>

      {overlay?.type === "menu" && (
        <div className="fixed inset-0 z-50 flex flex-col bg-bg px-5 pt-5">
          <button
            type="button"
            className="ml-auto inline-flex h-11 w-11 items-center justify-center border border-border"
            aria-label="Close menu"
            onClick={() => setOverlay(null)}
          >
            <X size={18} />
          </button>
          <nav className="mt-12 flex flex-col gap-2">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOverlay(null)}
                className="font-display text-4xl tracking-tight"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {overlay?.type === "bag" && <BagDrawer onClose={() => setOverlay(null)} />}

      {active && overlay?.type === "deck" && (
        <DeckSheet
          key={active.id}
          id={active.id}
          size={size}
          build={build}
          options={options}
          mount={mount}
          wing={wing}
          price={live}
          onSize={setSize}
          onBuild={setBuild}
          onOptions={setOptions}
          onMount={setMount}
          onWing={setWing}
          onClose={() => setOverlay(null)}
          onHold={() => {
            if (bag.leftOf(active.id) <= 0) return;
            bag.addDeck(active.id, size, build, options, mount, wing);
            setOverlay({ type: "bag" });
          }}
        />
      )}

      {activePart && overlay?.type === "part" && (
        <PartSheet
          part={activePart}
          onClose={() => setOverlay(null)}
          onHold={() => {
            if (bag.leftOf(activePart.id) <= 0) return;
            bag.addPart(activePart.id);
            setOverlay({ type: "bag" });
          }}
        />
      )}
    </div>
  );
}

function DeckSheet({
  id,
  size,
  build,
  options,
  mount,
  wing,
  price,
  onSize,
  onBuild,
  onOptions,
  onMount,
  onWing,
  onClose,
  onHold,
}: {
  id: string;
  size: string;
  build: Build;
  options: BuildOptions;
  mount: Mount;
  wing: Wing;
  price: number;
  onSize: (size: string) => void;
  onBuild: (build: Build) => void;
  onOptions: (options: BuildOptions) => void;
  onMount: (mount: Mount) => void;
  onWing: (wing: Wing) => void;
  onClose: () => void;
  onHold: () => void;
}) {
  const bag = useBag();
  const deck = findDeck(id);
  const [fileOpen, setFileOpen] = useState(false);
  if (!deck) return null;
  const left = bag.leftOf(deck.id);

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" className="absolute inset-0 bg-bg/80" aria-label="Close episode" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="deck-title"
        className="sheet absolute inset-x-0 bottom-0 z-10 overflow-y-auto bg-surface md:inset-x-auto md:top-1/2 md:bottom-auto md:left-1/2 md:w-full md:max-w-5xl md:-translate-x-1/2 md:-translate-y-1/2"
      >
        <div className="grid md:grid-cols-2">
          <div className="bg-bg">
            <DeckVisual deck={deck} framed />
          </div>
          <div className="flex flex-col gap-5 p-5 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xs tracking-widest text-accent uppercase">
                  {deck.code} · {deck.episode}
                </p>
                <h2 id="deck-title" className="mt-2 font-display text-4xl tracking-tight">
                  {deck.name}
                </h2>
              </div>
              <button
                type="button"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border"
                aria-label="Close"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-muted">{deck.story}</p>
            <p className="text-sm text-accent">{deck.process}</p>
            <div>
              <button
                type="button"
                className="text-sm underline underline-offset-4"
                aria-expanded={fileOpen}
                onClick={() => setFileOpen((open) => !open)}
              >
                {fileOpen ? "Close the file" : "Open the file"}
              </button>
              {fileOpen && <p className="mt-3 text-sm text-muted">{deck.file}</p>}
            </div>
            <p className="text-sm tabular-nums">
              {left === 0 ? "This episode is closed." : `${left} of ${deck.edition} still open.`}
            </p>
            <div>
              <p className="text-sm text-muted">Width</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {SIZES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={size === option}
                    onClick={() => onSize(option)}
                    className={
                      size === option
                        ? "h-11 border border-accent bg-accent text-sm text-bg"
                        : "h-11 border border-border text-sm"
                    }
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-muted">Build</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={build === "deck"}
                  onClick={() => onBuild("deck")}
                  className={
                    build === "deck"
                      ? "h-11 border border-accent bg-accent text-sm text-bg"
                      : "h-11 border border-border text-sm"
                  }
                >
                  Deck · {money(DECK_PRICE)}
                </button>
                <button
                  type="button"
                  aria-pressed={build === "complete"}
                  onClick={() => onBuild("complete")}
                  className={
                    build === "complete"
                      ? "h-11 border border-accent bg-accent text-sm text-bg"
                      : "h-11 border border-border text-sm"
                  }
                >
                  Complete
                </button>
              </div>
            </div>
            {build === "complete" && (
              <div className="flex flex-col gap-4">
                <OptionRow
                  label="Trucks"
                  items={partsOf("trucks")}
                  value={options.trucks}
                  onChange={(trucks) => onOptions({ ...options, trucks })}
                />
                <OptionRow
                  label="Wheels"
                  items={partsOf("wheels")}
                  value={options.wheels}
                  onChange={(wheels) => onOptions({ ...options, wheels })}
                />
                <OptionRow
                  label="Grip"
                  items={partsOf("grip")}
                  value={options.grip}
                  onChange={(grip) => onOptions({ ...options, grip })}
                />
                <p className="text-sm text-muted">Bearings and hardware stay in the complete.</p>
              </div>
            )}
            <div>
              <p className="text-sm text-muted">Wheel setup</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={mount === "outside"}
                  onClick={() => onMount("outside")}
                  className={
                    mount === "outside"
                      ? "h-11 border border-accent bg-accent text-sm text-bg"
                      : "h-11 border border-border text-sm"
                  }
                >
                  Outside
                </button>
                <button
                  type="button"
                  aria-pressed={mount === "single"}
                  onClick={() => onMount("single")}
                  className={
                    mount === "single"
                      ? "h-11 border border-accent bg-accent text-sm text-bg"
                      : "h-11 border border-border text-sm"
                  }
                >
                  Single set
                </button>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted">Wing</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={wing === "full"}
                  onClick={() => onWing("full")}
                  className={
                    wing === "full"
                      ? "h-11 border border-accent bg-accent text-sm text-bg"
                      : "h-11 border border-border text-sm"
                  }
                >
                  Full
                </button>
                <button
                  type="button"
                  aria-pressed={wing === "missing"}
                  onClick={() => onWing("missing")}
                  className={
                    wing === "missing"
                      ? "h-11 border border-accent bg-accent text-sm text-bg"
                      : "h-11 border border-border text-sm"
                  }
                >
                  Missing wing
                </button>
              </div>
              {wing === "missing" && !deck.process.includes("JP's cut") && (
                <p className="mt-2 text-sm text-accent">Wing left open — JP's cut from the back room.</p>
              )}
            </div>
            <p className="text-sm">
              <span className="text-muted">Your build · </span>
              {buildSummary(size, build, options, mount, wing)}
            </p>
            <button
              type="button"
              disabled={left === 0}
              onClick={onHold}
              className="h-12 bg-accent font-medium text-bg transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-40"
            >
              {left === 0 ? "Episode closed" : `Hold · ${money(price)}`}
            </button>
            <p className="text-sm text-muted">Preview hold. Nothing is charged.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BagDrawer({ onClose }: { onClose: () => void }) {
  const bag = useBag();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Name needs at least 2 characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("That email format won't work. Nothing is sent either way.");
      return;
    }
    const ok = bag.reserve(name, email);
    if (!ok) {
      setError("Hold something first.");
      return;
    }
    setError("");
    setName("");
    setEmail("");
  }

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" className="absolute inset-0 bg-bg/80" aria-label="Close hold" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        className="bag-panel absolute inset-y-0 right-0 z-10 flex w-full flex-col bg-surface sm:max-w-md sm:border-l sm:border-border"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="bag-title" className="font-display text-xl tracking-tight">
            Hold
          </h2>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-border"
            aria-label="Close"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {bag.reservation && (
            <div className="mb-6 border border-accent p-4" role="status">
              <p className="font-display text-xs tracking-widest text-accent uppercase">Preview locked</p>
              <p className="mt-2 font-display text-2xl tracking-tight">{bag.reservation.code}</p>
              <p className="mt-2 text-sm text-muted">
                {bag.reservation.name} · {money(bag.reservation.total)}. Saved on this device. Nothing was charged.
              </p>
              <button
                type="button"
                onClick={bag.dismissReservation}
                className="mt-4 h-11 border border-border px-4 text-sm"
              >
                Hold another
              </button>
            </div>
          )}
          {bag.lines.length === 0 && !bag.reservation && (
            <p className="text-muted">Nothing held. Decks and parts both land here.</p>
          )}
          <ul>
            {bag.lines.map((line) => {
              const label = lineLabel(line);
              if (!label) return null;
              return (
                <li key={line.key} className="flex gap-3 border-b border-border py-4">
                  <LineMark line={line} />
                  <div className="min-w-0 flex-1">
                    <p className="font-display tracking-tight">{label.name}</p>
                    <p className="text-sm text-muted">{label.detail}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center border border-border"
                        aria-label={`Remove one ${label.name}`}
                        onClick={() => bag.changeQty(line.key, -1)}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-6 text-center tabular-nums">{line.qty}</span>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center border border-border"
                        aria-label={`Add one ${label.name}`}
                        onClick={() => bag.changeQty(line.key, 1)}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="tabular-nums">{money(bag.unit(line) * line.qty)}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <form onSubmit={onSubmit} className="border-t border-border px-5 py-4">
          <div className="mb-3 flex items-baseline justify-between">
            <p className="text-sm text-muted">Subtotal</p>
            <p className="font-display text-xl tabular-nums">{money(bag.subtotal)}</p>
          </div>
          <label className="block text-sm text-muted" htmlFor="hold-name">
            Name
          </label>
          <input
            id="hold-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            className="mt-1 h-11 w-full border border-border bg-bg px-3 text-fg"
          />
          <label className="mt-3 block text-sm text-muted" htmlFor="hold-email">
            Email
          </label>
          <input
            id="hold-email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            inputMode="email"
            className="mt-1 h-11 w-full border border-border bg-bg px-3 text-fg"
          />
          {error && (
            <p className="mt-3 text-sm text-accent" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={bag.lines.length === 0}
            className="mt-4 h-12 w-full bg-accent font-medium text-bg transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-40"
          >
            Lock this preview
          </button>
          <p className="mt-3 text-sm text-muted">No card. No shipment. A code stays on this device.</p>
        </form>
      </div>
    </div>
  );
}

function lineLabel(line: Line) {
  if (line.kind === "part") {
    const part = findPart(line.ref);
    if (!part) return null;
    return { name: part.name, detail: part.detail };
  }
  const deck = findDeck(line.ref);
  if (!deck) return null;
  const detail =
    line.build === "complete"
      ? buildSummary(line.size, line.build, {
          trucks: line.trucks,
          wheels: line.wheels,
          grip: line.grip,
        }, line.mount, line.wing)
      : buildSummary(line.size, "deck", DEFAULT_BUILD, line.mount, line.wing);
  return { name: deck.name, detail };
}

function LineMark({ line }: { line: Line }) {
  if (line.kind === "part") {
    const part = findPart(line.ref);
    if (!part) return null;
    return (
      <div className="flex h-24 w-16 items-center justify-center bg-bg">
        <span className={`h-8 w-8 ${swatchClass(part.swatch)}`} />
      </div>
    );
  }
  const deck = findDeck(line.ref);
  if (!deck) return null;
  return (
    <div className="h-24 w-16 overflow-hidden bg-bg">
      <DeckVisual deck={deck} />
    </div>
  );
}

function DeckVisual({ deck, framed = false }: { deck: Deck; framed?: boolean }) {
  if (deck.image) {
    return (
      <img
        src={deck.image}
        alt={deck.alt}
        width={1152}
        height={1728}
        className={
          framed
            ? "sheet-photo mx-auto w-full object-contain"
            : "h-full w-full object-contain transition-opacity duration-200 group-hover:opacity-90"
        }
      />
    );
  }
  if (deck.id === "ura") {
    return (
      <svg
        viewBox="0 0 200 300"
        role="img"
        aria-label={deck.alt}
        className={framed ? "sheet-photo mx-auto w-full bg-bg text-fg" : "h-full w-full bg-bg text-fg"}
      >
        <text x="16" y="64" fill="currentColor" fontSize="52" opacity="0.16" fontFamily="Unbounded, sans-serif">
          06
        </text>
        <path
          d="M64 48 H146 V108 L124 128 V248 L146 268 V286 H64 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M146 108 L124 128" fill="none" className="stroke-accent" strokeWidth="2" />
        <path d="M124 248 L146 268" fill="none" className="stroke-accent" strokeWidth="2" />
        <circle cx="94" cy="188" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="16" y="276" fill="currentColor" fontSize="16" letterSpacing="3" fontFamily="Unbounded, sans-serif">
          URA
        </text>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 200 300"
      role="img"
      aria-label={deck.alt}
      className={framed ? "sheet-photo mx-auto w-full bg-bg text-fg" : "h-full w-full bg-bg text-fg"}
    >
      <text x="16" y="64" fill="currentColor" fontSize="52" opacity="0.16" fontFamily="Unbounded, sans-serif">
        05
      </text>
      <path d="M78 90 L92 210" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M92 150 L128 168" fill="none" className="stroke-accent" strokeWidth="2" />
      <path d="M70 214 Q100 228 118 200" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <text x="16" y="276" fill="currentColor" fontSize="16" letterSpacing="3" fontFamily="Unbounded, sans-serif">
        YUREI
      </text>
    </svg>
  );
}

function OptionRow({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: Part[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {items.map((part) => (
          <button
            key={part.id}
            type="button"
            aria-pressed={value === part.id}
            onClick={() => onChange(part.id)}
            className={
              value === part.id
                ? "flex h-11 items-center gap-2 border border-accent bg-accent px-2 text-left text-sm text-bg"
                : "flex h-11 items-center gap-2 border border-border px-2 text-left text-sm"
            }
          >
            <span className={`h-3 w-3 shrink-0 ${value === part.id ? "bg-bg" : swatchClass(part.swatch)}`} />
            <span className="truncate">{part.short}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Parts({ onOpen }: { onOpen: (id: string) => void }) {
  const bag = useBag();
  return (
    <section id="parts" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <p className="font-display text-xs tracking-widest text-accent uppercase">02 / Parts</p>
      <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">The rest of the complete.</h2>
      <p className="mt-3 max-w-xl text-muted">
        Sold loose. Same trucks, wheels, grip, and the bearing kit that build a complete.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {parts.map((part) => {
          const left = bag.leftOf(part.id);
          return (
            <article key={part.id} className="flex flex-col border border-border">
              <button type="button" onClick={() => onOpen(part.id)} className="flex h-28 items-end bg-bg p-4 text-left">
                <span className={`h-10 w-10 ${swatchClass(part.swatch)}`} />
                <span className="ml-auto font-display text-xs tracking-widest text-muted uppercase">
                  {part.kind}
                </span>
              </button>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg tracking-tight">{part.name}</h3>
                  <p className="text-sm text-muted tabular-nums">{money(part.price)}</p>
                </div>
                <p className="mt-2 text-sm text-muted">{part.detail}</p>
                <p className="mt-3 text-sm tabular-nums">{left === 0 ? "Gone" : `${left} left`}</p>
                <button
                  type="button"
                  onClick={() => onOpen(part.id)}
                  className="mt-4 inline-flex h-11 items-center justify-center border border-border text-sm transition-transform duration-150 ease-out active:scale-[0.96]"
                >
                  {left === 0 ? "View part" : "Add"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function PartSheet({
  part,
  onClose,
  onHold,
}: {
  part: Part;
  onClose: () => void;
  onHold: () => void;
}) {
  const bag = useBag();
  const left = bag.leftOf(part.id);
  return (
    <div className="fixed inset-0 z-50">
      <button type="button" className="absolute inset-0 bg-bg/80" aria-label="Close part" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="part-title"
        className="sheet absolute inset-x-0 bottom-0 z-10 overflow-y-auto bg-surface md:inset-x-auto md:top-1/2 md:bottom-auto md:left-1/2 md:w-full md:max-w-lg md:-translate-x-1/2 md:-translate-y-1/2"
      >
        <div className="flex flex-col gap-5 p-5 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-xs tracking-widest text-accent uppercase">{part.kind}</p>
              <h2 id="part-title" className="mt-2 font-display text-3xl tracking-tight">
                {part.name}
              </h2>
            </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border"
              aria-label="Close"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex h-28 items-center bg-bg px-6">
            <span className={`h-12 w-12 ${swatchClass(part.swatch)}`} />
          </div>
          <p className="text-muted">{part.detail}</p>
          <p className="text-sm tabular-nums">{left === 0 ? "This part is gone." : `${left} left in this preview.`}</p>
          <button
            type="button"
            disabled={left === 0}
            onClick={onHold}
            className="h-12 bg-accent font-medium text-bg transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-40"
          >
            {left === 0 ? "Gone" : `Hold · ${money(part.price)}`}
          </button>
          <p className="text-sm text-muted">Preview hold. Nothing is charged.</p>
        </div>
      </div>
    </div>
  );
}

function Shops() {
  const [shop, setShop] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (shop.trim().length < 2) {
      setError("Shop name needs at least 2 characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("That email format won't work. Nothing is sent either way.");
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <section id="shops" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="font-display text-xs tracking-widest text-accent uppercase">05 / Shops</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Six decks. Three weeks.</h2>
          <p className="mt-4 max-w-md text-muted">
            Skate shops and pop-ups. Minimum is six decks from the open episodes. Lead time on the next cut is three weeks. This form is a preview intake — it stays on this device.
          </p>
        </div>
        {sent ? (
          <div className="border border-border p-6" role="status">
            <p className="font-display text-2xl tracking-tight">Request kept here.</p>
            <p className="mt-3 text-muted">
              {shop.trim()} · {city.trim() || "City not set"}. Nothing was sent and nothing was ordered.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-3">
            <label className="text-sm text-muted" htmlFor="shop-name">
              Shop
            </label>
            <input
              id="shop-name"
              value={shop}
              onChange={(event) => setShop(event.target.value)}
              className="h-11 border border-border bg-surface px-3"
            />
            <label className="text-sm text-muted" htmlFor="shop-city">
              City
            </label>
            <input
              id="shop-city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="h-11 border border-border bg-surface px-3"
            />
            <label className="text-sm text-muted" htmlFor="shop-email">
              Email
            </label>
            <input
              id="shop-email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              inputMode="email"
              className="h-11 border border-border bg-surface px-3"
            />
            <label className="text-sm text-muted" htmlFor="shop-note">
              Note
            </label>
            <textarea
              id="shop-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              className="border border-border bg-surface px-3 py-3"
            />
            {error && (
              <p className="text-sm text-accent" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="h-12 bg-accent font-medium text-bg transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              File a shop request
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function ListForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("That email format won't work. Nothing is sent.");
      return;
    }
    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status">
        <p className="font-display text-xl tracking-tight">You're on the preview list.</p>
        <p className="mt-2 text-sm text-muted">Kept on this device only. No mail goes out.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <p className="font-display text-xl tracking-tight">Next episode, first.</p>
      <p className="mt-2 text-sm text-muted">A drop list for whoever is building the brand. Preview only.</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="list-email">
          Email
        </label>
        <input
          id="list-email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          inputMode="email"
          placeholder="Email"
          className="h-12 flex-1 border border-border bg-surface px-3 placeholder:text-muted"
        />
        <button
          type="submit"
          className="h-12 bg-accent px-6 font-medium text-bg transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          Join
        </button>
      </div>
      {error && (
        <p className="mt-3 text-sm text-accent" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
