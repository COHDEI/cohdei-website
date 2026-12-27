import { Fragment } from "react";
import { Logo } from "@/components/brand/Logo";
import { TextLink } from "@/components/buttons/TextLink";
import type { oneHealthContent } from "@/content/one-health";

type Topics = typeof oneHealthContent.domains;

// The emblem labels activate the same native radios, including without JavaScript.
export function EmblemExplorer({ topics }: { topics: Topics }) {
  return (
    <fieldset className="emblem-explorer" data-emblem>
      <legend className="sr-only">Explore the COHDEI emblem</legend>
      <div className="emblem-map" aria-hidden="true">
        <Logo variant="emblem" className="h-auto w-full" />
        {topics.map(({ id, label }) => (
          <label key={id} htmlFor={`emblem-${id}`} data-part={id}>
            <span className="sr-only">{label}</span>
          </label>
        ))}
      </div>
      <div className="min-w-0">
        <p className="mb-4 text-[var(--color-slate)]">
          Choose a symbol or a topic to explore the connections.
        </p>
        <div className="emblem-choices">
          {topics.map(({ id, label, title, body, href, link }) => (
            <Fragment key={id}>
              <div className="emblem-choice" data-part={id}>
                <input
                  type="radio"
                  id={`emblem-${id}`}
                  name="emblem"
                  value={id}
                  defaultChecked={id === "shared"}
                  aria-label={label}
                  aria-describedby={`explain-${id}`}
                />
                <span aria-hidden="true">{label}</span>
              </div>
              <section data-topic={id} id={`explain-${id}`}>
                <h2 className="display-sub">{title}</h2>
                <p className="body-lg mt-4 max-w-prose text-[var(--color-slate)]">{body}</p>
                <TextLink href={href} className="mt-3">
                  {link}
                </TextLink>
              </section>
            </Fragment>
          ))}
        </div>
      </div>
    </fieldset>
  );
}
