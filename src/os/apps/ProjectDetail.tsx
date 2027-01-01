import type { ProjectImage } from "@/content/types";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/locale";
import { s } from "@/i18n/strings";
import { caseStudyFor, imageSrc, localHref, projectBySlug } from "@/lib/site";

function Shot({ img, src, alt }: { img: ProjectImage; src: string; alt: string }) {
  if (img.frame === "browser")
    return (
      <figure className="shot shot-browser">
        <div className="shot-bar">
          <i />
          <i />
          <i />
        </div>
        <img src={src} alt={alt} loading="lazy" />
      </figure>
    );
  return (
    <figure className={`shot shot-${img.frame}`}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

export default function ProjectDetail({ param }: { param?: string }) {
  const { t, locale } = useT();
  const p = param ? projectBySlug(param) : undefined;
  if (!p) return <div className="doc">404</div>;
  const cs = caseStudyFor(p.slug);
  const links = [...(p.live ? [{ label: ui.clients.visit, href: p.live }] : []), ...(p.links ?? [])];
  const measured = p.metrics.filter((m) => m.note);

  return (
    <article className="doc">
      <p className="eyebrow">
        {p.period}
        {p.role && <> · {t(p.role)}</>}
      </p>
      <h1>{t(p.name)}</h1>
      <p className="lead">{t(p.tagline)}</p>

      {(links.length > 0 || p.privateSource) && (
        <div className="btn-row">
          {links.map((l) => (
            <a key={l.href} className="btn" href={localHref(l, locale)} target="_blank" rel="noreferrer">
              {t(l.label)} ↗
            </a>
          ))}
          {p.privateSource && <span className="muted private-source">{t(ui.work.privateSource)}</span>}
        </div>
      )}
      {p.notice && <p className="notice">{t(p.notice)}</p>}

      {p.video && (
        <div className="film bevel-in" style={{ aspectRatio: p.video.ratio }}>
          <video src={p.video.src} poster={p.video.poster} aria-label={t(p.video.alt)} controls muted loop playsInline preload="none" />
        </div>
      )}

      {p.metrics.length > 0 && (
        <fieldset className="group">
          <legend>{t(s.highlights)}</legend>
          <div className="metrics">
            {p.metrics.map((m, i) => (
              <div className="metric bevel-in" key={i}>
                <strong>{m.value}</strong>
                <span>{t(m.label)}</span>
              </div>
            ))}
          </div>
          {measured.length > 0 && (
            <details className="measured">
              <summary>{t(ui.work.measured)}</summary>
              <ul className="bullets">
                {measured.map((m, i) => (
                  <li key={i}>
                    <strong dir="ltr">{m.value}</strong> {t(m.note!)}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </fieldset>
      )}

      {p.images && p.images.length > 0 && (
        <fieldset className="group">
          <legend>{t(ui.work.gallery)}</legend>
          <div className="shots">
            {p.images.map((img) => (
              <Shot key={img.src} img={img} src={imageSrc(img, locale)} alt={t(img.alt)} />
            ))}
          </div>
        </fieldset>
      )}

      {cs && (
        <fieldset className="group">
          <legend>{t(ui.work.problem)}</legend>
          <p>{t(cs.problem)}</p>
        </fieldset>
      )}

      {p.bullets.length > 0 && (
        <fieldset className="group">
          <legend>{t(s.whatIDid)}</legend>
          <ul className="bullets">
            {p.bullets.map((b, i) => (
              <li key={i}>{t(b.text)}</li>
            ))}
          </ul>
        </fieldset>
      )}

      {cs && (
        <>
          <fieldset className="group">
            <legend>{t(ui.work.architecture)}</legend>
            <ol className="flow">
              {cs.flow.map((f, i) => (
                <li key={i}>
                  <strong>{t(f.label)}</strong>
                  <span>{t(f.detail)}</span>
                </li>
              ))}
            </ol>
          </fieldset>
          <fieldset className="group">
            <legend>{t(ui.work.decisions)}</legend>
            {cs.decisions.map((d, i) => (
              <div key={i} className="decision">
                <h3>{t(d.title)}</h3>
                <p>{t(d.body)}</p>
              </div>
            ))}
          </fieldset>
        </>
      )}

      <fieldset className="group">
        <legend>{t(ui.work.stack)}</legend>
        <ul className="chips" role="list">
          {p.stack.map((x) => (
            <li key={x} className="chip" dir="ltr">
              {x}
            </li>
          ))}
        </ul>
      </fieldset>
    </article>
  );
}
