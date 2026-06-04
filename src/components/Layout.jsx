import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/research', label: 'Исследования' },
  { to: '/faq', label: 'FAQ' }
];

// Линии и подписи молекулы тестостерона.
// Рисуются дважды: бледной «тенью» со смещением и основным контуром.
function FormulaShape() {
  return (
    <>
      <path d="M120 214 182 176 242 212 242 286 182 322 120 286Z" />
      <path d="M242 212 304 176 364 212 364 286 304 322 242 286Z" />
      <path d="M364 212 426 176 486 212 486 286 426 322 364 286Z" />
      <path d="M486 212 548 184 602 228 578 292 514 292 486 286Z" />
      <line x1="182" y1="322" x2="182" y2="378" />
      <line x1="192" y1="320" x2="192" y2="374" />
      <line x1="304" y1="176" x2="304" y2="112" />
      <line x1="578" y1="292" x2="640" y2="334" />
      <line x1="548" y1="184" x2="598" y2="134" />
      <line x1="120" y1="214" x2="78" y2="180" />
      <line x1="132" y1="205" x2="184" y2="176" />
      <text x="56" y="176">CH3</text>
      <text x="286" y="96">CH3</text>
      <text x="654" y="348">OH</text>
      <text x="610" y="128">O</text>
      <text x="168" y="412">O</text>
    </>
  );
}

function TestosteroneFormula() {
  return (
    <div className="ambient-formula">
      <svg
        aria-hidden="true"
        className="ambient-formula__svg"
        viewBox="0 0 760 480"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="ambient-formula__ghost" transform="translate(14 16)">
          <FormulaShape />
        </g>

        <g className="ambient-formula__shape">
          <FormulaShape />
        </g>

        <g className="ambient-formula__meta">
          <text x="468" y="88">TESTOSTERONE</text>
          <text x="468" y="118">C19H28O2</text>
        </g>
      </svg>
    </div>
  );
}

// Контур бинокля — тоже рисуется дважды: «тень» и основной контур.
function BinocularShape() {
  return (
    <>
      <circle cx="164" cy="204" r="70" />
      <circle cx="356" cy="204" r="70" />
      <path d="M164 134 196 96H252L272 126 248 152H196Z" />
      <path d="M356 134 324 96H268L248 126 272 152H324Z" />
      <path d="M134 154 108 86H76L92 162Z" />
      <path d="M386 154 412 86H444L428 162Z" />
      <path d="M126 252H202L214 292H116Z" />
      <path d="M318 252H394L406 292H306Z" />
      <path d="M226 156H294V206H226Z" />
      <circle cx="164" cy="204" r="40" />
      <circle cx="356" cy="204" r="40" />
    </>
  );
}

function BinocularBackground() {
  return (
    <div className="ambient-binocular">
      <svg
        aria-hidden="true"
        className="ambient-binocular__svg"
        viewBox="0 0 520 360"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="ambient-binocular__ghost" transform="translate(10 12)">
          <BinocularShape />
        </g>

        <g className="ambient-binocular__shape">
          <BinocularShape />
        </g>
      </svg>
    </div>
  );
}

function AmbientBackground({ ambientMode }) {
  if (ambientMode === 'none') {
    return null;
  }

  return (
    <div className="ambient-stage" aria-hidden="true">
      {ambientMode === 'formula' ? (
        <>
          <span className="ambient-orb ambient-orb--clay" />
          <span className="ambient-orb ambient-orb--sage" />
          <TestosteroneFormula />
          <span className="ambient-grid" />
        </>
      ) : (
        <BinocularBackground />
      )}
    </div>
  );
}

export default function Layout({ ambientMode, children }) {
  return (
    <div className="site-shell" data-theme="brutal-dossier">
      <AmbientBackground ambientMode={ambientMode} />

      <header className="site-header">
        <div className="site-header__inner">
          <NavLink className="brand" to="/">
            <span className="brand-mark" aria-hidden="true" />
            <span>
              <strong>Vital Context</strong>
              <small>supplements research notes</small>
            </span>
          </NavLink>

          <nav className="site-nav" aria-label="Основная навигация">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'
                }
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="site-footer__grid">
          <div>
            <p className="site-footer__title">Редакционный проект</p>
            <p className="site-footer__copy">
              Небольшой редакционный проект о БАДах, сне, дефицитах и мужском здоровье без
              обещаний и чудо-формул.
            </p>
          </div>

          <div>
            <p className="site-footer__title">Подход</p>
            <p className="site-footer__copy">
              На сайте собраны краткие обзоры исследований и осторожные выводы, а не схемы
              самолечения.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
