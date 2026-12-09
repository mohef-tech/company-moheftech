import Link from "next/link";

export function SiteFooter({ businessName }: { businessName: string }) {
  return (
    <footer className="footer">
      <div className="page-container footer-inner">
        <p>
          © {new Date().getFullYear()} {businessName}. Seluruh hak cipta dilindungi.
        </p>
        <nav aria-label="Footer">
          <ul className="footer-links">
            <li>
              <Link href="/" className="footer-link">
                Profil Bisnis
              </Link>
            </li>
            <li>
              <Link href="/katalog" className="footer-link">
                Katalog Tarif
              </Link>
            </li>
            <li>
              <Link href="/#kontak" className="footer-link">
                Minta Audit IT
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
