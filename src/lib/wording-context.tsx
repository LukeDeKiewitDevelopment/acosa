import {
  createContext,
  useContext,
  type ComponentType,
  type ReactNode,
} from "react";
import { WORDING_DEFAULTS, type Wording } from "./wording-defaults";

/* Website wording for React components. Pages pass the groups a component
   needs as a `wording` prop; anything not passed falls back to the original
   wording, so a component always has text to show. */
const WordingContext = createContext<Wording>(WORDING_DEFAULTS);

export function useWording(): Wording {
  return useContext(WordingContext);
}

export function WordingProvider({
  wording,
  children,
}: {
  wording?: Partial<Wording>;
  children: ReactNode;
}) {
  const parent = useContext(WordingContext);
  if (!wording) return <>{children}</>;
  return (
    <WordingContext.Provider value={{ ...parent, ...wording }}>
      {children}
    </WordingContext.Provider>
  );
}

/** Lets a component used directly in an .astro page take a `wording` prop. */
export function withWording<P extends object>(Component: ComponentType<P>) {
  function WithWording({
    wording,
    ...props
  }: P & { wording?: Partial<Wording> }) {
    return (
      <WordingProvider wording={wording}>
        <Component {...(props as P)} />
      </WordingProvider>
    );
  }
  WithWording.displayName = `WithWording(${Component.displayName ?? Component.name})`;
  return WithWording;
}
