import { Fragment, type ReactNode } from "react";
import type { Content } from "./content";

/** Reads a text from the "teks" tab; falls back to the given wording. */
export function texts(c: Content) {
  return (key: string, fallback = "") => c.teks[key] ?? fallback;
}

/** "*kata*" -> <em>kata</em>, line breaks -> <br/>. Everything stays plain text. */
export function rich(value: string): ReactNode {
  return value.split(/\r?\n/).map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line.split(/\*([^*]+)\*/g).map((part, j) => (j % 2 ? <em key={j}>{part}</em> : part))}
    </Fragment>
  ));
}
