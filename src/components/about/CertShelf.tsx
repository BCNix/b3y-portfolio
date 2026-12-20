import { certifications } from "@/data/site";
import { formatMonth } from "@/lib/format";
import Badge3D from "@/components/about/Badge3D";

const small = "font-mono text-[0.62rem] tracking-wider text-muted uppercase";
const value = "text-[0.95rem]";

export default function CertShelf() {
  return (
    <ul className="grid gap-12 sm:grid-cols-2">
      {certifications.map((cert) => (
        <li key={cert.name} className="flex flex-col items-center text-center">
          {cert.status === "earned" ? (
            <Badge3D
              name={cert.name}
              src={cert.badgeImage}
              back={
                <>
                  <span className={small}>Issued</span>
                  <span className={value}>{formatMonth(cert.issued)}</span>
                  {cert.expires && (
                    <>
                      <span className={`${small} mt-1`}>Expires</span>
                      <span className={value}>{formatMonth(cert.expires)}</span>
                    </>
                  )}
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3.5 border-t border-[#d9d2c2] px-1 pt-2.5 font-mono text-[0.68rem] leading-snug tracking-wider text-accent uppercase hover:underline"
                  >
                    Verify on
                    <br />
                    Credly <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </>
              }
            />
          ) : (
            <Badge3D
              name={cert.name}
              label={cert.target}
              back={
                <>
                  <span className={small}>Status</span>
                  <span className={value}>Studying</span>
                  <span className={`${small} mt-1`}>Target</span>
                  <span className={value}>{cert.target}</span>
                </>
              }
            />
          )}

          <p className="mt-3 max-w-64 text-lg leading-snug">{cert.name}</p>
          <p className="mt-1 text-sm text-muted">
            {cert.status === "earned"
              ? cert.issuer
              : `Planned · ${cert.target}`}
          </p>
        </li>
      ))}
    </ul>
  );
}
