import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_BUILD,
  configuredPrice,
  findDeck,
  findPart,
  type Build,
  type BuildOptions,
  type Mount,
  type Wing,
} from "@/lib/catalog";

export type Line = {
  key: string;
  kind: "deck" | "part";
  ref: string;
  size: string;
  build: Build;
  trucks: string;
  wheels: string;
  grip: string;
  mount: Mount;
  wing: Wing;
  qty: number;
};

export type Reservation = {
  code: string;
  name: string;
  email: string;
  total: number;
};

type Persisted = {
  lines: Line[];
  claimed: Record<string, number>;
  reservation: Reservation | null;
};

type State = Persisted & { hydrated: boolean };

type Bag = {
  lines: Line[];
  reservation: Reservation | null;
  count: number;
  subtotal: number;
  addDeck: (
    deckId: string,
    size: string,
    build: Build,
    options: BuildOptions,
    mount: Mount,
    wing: Wing,
  ) => void;
  addPart: (partId: string) => void;
  changeQty: (key: string, delta: number) => void;
  reserve: (name: string, email: string) => boolean;
  dismissReservation: () => void;
  leftOf: (id: string) => number;
  unit: (line: Line) => number;
};

const KEY = "as-season-zero";
const Ctx = createContext<Bag | null>(null);

function empty(): State {
  return { lines: [], claimed: {}, reservation: null, hydrated: false };
}

function deckKey(
  deckId: string,
  size: string,
  build: Build,
  options: BuildOptions,
  mount: Mount,
  wing: Wing,
) {
  const setup = `${mount}|${wing}`;
  if (build === "deck") return `${deckId}|${size}|deck|${setup}`;
  return `${deckId}|${size}|complete|${options.trucks}|${options.wheels}|${options.grip}|${setup}`;
}

function asMount(value: unknown): Mount {
  return value === "single" ? "single" : "outside";
}

function asWing(value: unknown): Wing {
  return value === "missing" ? "missing" : "full";
}

function normalize(value: unknown): Line | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const qty = typeof raw.qty === "number" ? Math.floor(raw.qty) : 0;
  if (qty < 1) return null;

  if (raw.kind === "part" && typeof raw.ref === "string" && findPart(raw.ref)) {
    return {
      key: `part|${raw.ref}`,
      kind: "part",
      ref: raw.ref,
      size: "",
      build: "deck",
      trucks: "",
      wheels: "",
      grip: "",
      mount: "outside",
      wing: "full",
      qty,
    };
  }

  const deckId =
    raw.kind === "deck" && typeof raw.ref === "string"
      ? raw.ref
      : typeof raw.deckId === "string"
        ? raw.deckId
        : "";
  if (!findDeck(deckId) || typeof raw.size !== "string") return null;
  const build: Build = raw.build === "complete" ? "complete" : "deck";
  const trucks =
    build === "complete" && typeof raw.trucks === "string" && findPart(raw.trucks)
      ? raw.trucks
      : DEFAULT_BUILD.trucks;
  const wheels =
    build === "complete" && typeof raw.wheels === "string" && findPart(raw.wheels)
      ? raw.wheels
      : DEFAULT_BUILD.wheels;
  const grip =
    build === "complete" && typeof raw.grip === "string" && findPart(raw.grip)
      ? raw.grip
      : DEFAULT_BUILD.grip;
  const options = { trucks, wheels, grip };
  const mount = asMount(raw.mount);
  const wing = asWing(raw.wing);
  return {
    key: deckKey(deckId, raw.size, build, options, mount, wing),
    kind: "deck",
    ref: deckId,
    size: raw.size,
    build,
    trucks: build === "complete" ? trucks : "",
    wheels: build === "complete" ? wheels : "",
    grip: build === "complete" ? grip : "",
    mount,
    wing,
    qty,
  };
}

function readPersisted(raw: string | null): Persisted | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<Persisted>;
    const lines = Array.isArray(parsed.lines)
      ? parsed.lines.map(normalize).filter((line): line is Line => line !== null)
      : [];
    const claimed =
      parsed.claimed && typeof parsed.claimed === "object" ? parsed.claimed : {};
    const reservation =
      parsed.reservation &&
      typeof parsed.reservation === "object" &&
      typeof parsed.reservation.code === "string"
        ? parsed.reservation
        : null;
    return { lines, claimed, reservation };
  } catch {
    return null;
  }
}

export function unitPrice(line: Line) {
  if (line.kind === "part") return findPart(line.ref)?.price ?? 0;
  if (line.build === "complete") {
    return configuredPrice(
      "complete",
      { trucks: line.trucks, wheels: line.wheels, grip: line.grip },
      line.mount,
      line.wing,
    );
  }
  return configuredPrice("deck", DEFAULT_BUILD, line.mount, line.wing);
}

function stockFor(id: string) {
  return findDeck(id)?.stock ?? findPart(id)?.stock ?? 0;
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(empty);

  useEffect(() => {
    const saved = readPersisted(localStorage.getItem(KEY));
    setState((current) => ({
      ...current,
      ...(saved ?? {}),
      hydrated: true,
    }));
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    const payload: Persisted = {
      lines: state.lines,
      claimed: state.claimed,
      reservation: state.reservation,
    };
    localStorage.setItem(KEY, JSON.stringify(payload));
  }, [state]);

  const count = state.lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = state.lines.reduce((sum, line) => sum + line.qty * unitPrice(line), 0);

  function held(snapshot: Persisted, id: string) {
    const inBag = snapshot.lines
      .filter((line) => line.ref === id)
      .reduce((sum, line) => sum + line.qty, 0);
    return (snapshot.claimed[id] ?? 0) + inBag;
  }

  function leftOf(id: string) {
    return Math.max(0, stockFor(id) - held(state, id));
  }

  function addDeck(
    deckId: string,
    size: string,
    build: Build,
    options: BuildOptions,
    mount: Mount,
    wing: Wing,
  ) {
    setState((current) => {
      if (!findDeck(deckId) || held(current, deckId) >= stockFor(deckId)) return current;
      const chosen = build === "complete" ? options : DEFAULT_BUILD;
      const key = deckKey(deckId, size, build, chosen, mount, wing);
      const existing = current.lines.find((line) => line.key === key);
      const next: Line = {
        key,
        kind: "deck",
        ref: deckId,
        size,
        build,
        trucks: build === "complete" ? chosen.trucks : "",
        wheels: build === "complete" ? chosen.wheels : "",
        grip: build === "complete" ? chosen.grip : "",
        mount,
        wing,
        qty: 1,
      };
      const lines = existing
        ? current.lines.map((line) =>
            line.key === key ? { ...line, qty: line.qty + 1 } : line,
          )
        : [...current.lines, next];
      return { ...current, lines };
    });
  }

  function addPart(partId: string) {
    setState((current) => {
      if (!findPart(partId) || held(current, partId) >= stockFor(partId)) return current;
      const key = `part|${partId}`;
      const existing = current.lines.find((line) => line.key === key);
      const lines = existing
        ? current.lines.map((line) =>
            line.key === key ? { ...line, qty: line.qty + 1 } : line,
          )
        : [
            ...current.lines,
            {
              key,
              kind: "part" as const,
              ref: partId,
              size: "",
              build: "deck" as const,
              trucks: "",
              wheels: "",
              grip: "",
              mount: "outside" as const,
              wing: "full" as const,
              qty: 1,
            },
          ];
      return { ...current, lines };
    });
  }

  function changeQty(key: string, delta: number) {
    setState((current) => {
      const line = current.lines.find((item) => item.key === key);
      if (!line) return current;
      const others = current.lines
        .filter((item) => item.ref === line.ref && item.key !== key)
        .reduce((sum, item) => sum + item.qty, 0);
      const max = stockFor(line.ref) - (current.claimed[line.ref] ?? 0) - others;
      const next = Math.min(Math.max(0, line.qty + delta), Math.max(0, max));
      const lines =
        next === 0
          ? current.lines.filter((item) => item.key !== key)
          : current.lines.map((item) => (item.key === key ? { ...item, qty: next } : item));
      return { ...current, lines };
    });
  }

  function reserve(name: string, email: string) {
    const code = `AS-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    let ok = false;
    setState((current) => {
      if (current.lines.length === 0) return current;
      ok = true;
      const total = current.lines.reduce((sum, line) => sum + line.qty * unitPrice(line), 0);
      const claimed = { ...current.claimed };
      for (const line of current.lines) {
        claimed[line.ref] = (claimed[line.ref] ?? 0) + line.qty;
      }
      return {
        ...current,
        lines: [],
        claimed,
        reservation: { code, name: name.trim(), email: email.trim(), total },
      };
    });
    return ok;
  }

  function dismissReservation() {
    setState((current) => ({ ...current, reservation: null }));
  }

  return (
    <Ctx.Provider
      value={{
        lines: state.lines,
        reservation: state.reservation,
        count,
        subtotal,
        addDeck,
        addPart,
        changeQty,
        reserve,
        dismissReservation,
        leftOf,
        unit: unitPrice,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useBag() {
  const value = useContext(Ctx);
  if (!value) throw new Error("Bag is only available inside the site");
  return value;
}
