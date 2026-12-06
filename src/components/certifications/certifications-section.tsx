import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { SectionHeader } from "@/components/sections/section-header";
import { certificationsContent } from "@/data/certifications";
import { withBasePath } from "@/lib/base-path";
import type { CertificationItem } from "@/types/site";

export function CertificationsSection() {
  return (
    <section id={certificationsContent.id} className="section section-alt">
      <div className="container">
        <SectionHeader intro={certificationsContent.intro} />
        <div className="card-grid four-columns">
          {certificationsContent.items.map((item) => <CertificationCard key={item.title} item={item} />)}
        </div>
      </div>
    </section>
  );
}

function CertificationCard({ item }: { item: CertificationItem }) {
  const fileHref = withBasePath(item.file);

  return (
    <article className="card certificate-card">
      <div className="certificate-preview">
        <Image src={fileHref.replace(/\.pdf$/, ".webp")} alt={`${item.issuer} certificate preview`} fill
          sizes="(max-width: 559px) calc(100vw - 64px), (max-width: 959px) 42vw, 245px" />
      </div>
      <div className="certificate-body">
        <p className="eyebrow">{item.issuer}</p>
        <h3>{item.title}</h3>
        <p>{item.date}{item.hours && ` · ${item.hours}`}</p>
        {item.instructor && <p>{item.instructor}</p>}
        <div className="certificate-actions">
          <a className="text-link" href={fileHref} target="_blank" rel="noreferrer">
            View Certificate <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="icon-link" href={fileHref} download aria-label={`Download ${item.title} certificate`}>
            <Download size={16} aria-hidden="true" />
          </a>
        </div>
        {item.credentialUrl && (
          <a className="text-link secondary-link" href={item.credentialUrl} target="_blank" rel="noreferrer">
            Verify credential <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
