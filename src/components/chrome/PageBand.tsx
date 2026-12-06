import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type PageBandProps = { id: string; title: string; sentence: string; crumbs: Crumb[]; tone?: "ink" | "paper-2" };

/** A page's opening band: where it sits, its name and one sentence. For pages whose content is the point (gallery, contact, the blog, FAQ, privacy). */
export function PageBand({ id, title, sentence, crumbs, tone = "ink" }: PageBandProps) {
  return (
    <section className={`page-band tone-${tone}`} aria-labelledby={id}>
      <div className="container page-band__inner">
        <Breadcrumbs items={crumbs} />
        <h1 id={id} className="t-display-s">
          {title}
        </h1>
        <p className="lead">{sentence}</p>
      </div>
    </section>
  );
}
