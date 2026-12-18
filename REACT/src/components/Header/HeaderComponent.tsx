import { useEffect, useRef } from 'react';
import type { SVGProps } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandComponent } from '../Brand/BrandComponent';
import './style.css';

type HeaderLink = [string, string];

type HeaderContent = {
  links?: HeaderLink[];
  instagramHref?: string;
  actionLabel?: string;
};

export const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    {...props}
  >
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01" />
    </g>
  </svg>
);

export function WhatsappLineIcon({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      {...props}
    >
      <path
        fill="currentColor"
        d="m7.254 18.494l.724.423A7.95 7.95 0 0 0 12.001 20a8 8 0 1 0-8-8a7.95 7.95 0 0 0 1.084 4.024l.422.724l-.653 2.401zM2.005 22l1.352-4.968A9.95 9.95 0 0 1 2.001 12c0-5.523 4.477-10 10-10s10 4.477 10 10s-4.477 10-10 10a9.95 9.95 0 0 1-5.03-1.355zM8.392 7.308q.202-.014.403-.004q.081.006.162.016c.159.018.334.115.393.249q.447 1.015.868 2.04c.062.152.025.347-.093.537c-.06.097-.154.233-.263.372c-.113.145-.356.411-.356.411s-.099.118-.061.265c.014.056.06.137.102.205l.059.095c.256.427.6.86 1.02 1.268c.12.116.237.235.363.346c.468.413.998.75 1.57 1l.005.002c.085.037.128.057.252.11q.093.039.191.066q.036.01.073.011a.35.35 0 0 0 .295-.142c.723-.876.79-.933.795-.933v.002a.48.48 0 0 1 .378-.127q.092.004.177.04c.531.243 1.4.622 1.4.622l.582.261c.098.047.187.158.19.265c.004.067.01.175-.013.373c-.032.259-.11.57-.188.733a1.2 1.2 0 0 1-.21.302a2.4 2.4 0 0 1-.33.288q-.124.092-.125.09a5 5 0 0 1-.383.22a2 2 0 0 1-.833.23c-.185.01-.37.024-.556.014c-.008 0-.568-.087-.568-.087a9.45 9.45 0 0 1-3.84-2.046c-.226-.199-.436-.413-.65-.626c-.888-.885-1.561-1.84-1.97-2.742a3.5 3.5 0 0 1-.33-1.413a2.73 2.73 0 0 1 .565-1.68c.073-.094.142-.192.261-.305c.126-.12.207-.184.294-.228a1 1 0 0 1 .371-.1"
      />
    </svg>
  );
}

type HeaderProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  blueTheme?: boolean;
  content?: HeaderContent;
};

export function HeaderComponent({ open, setOpen, blueTheme = false, content }: HeaderProps) {
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const links = content?.links ?? [
    ['Terceiros', '#propriedades'],
    ['Autorais', '#autorais'],
    ['Lotes', '#lotes'],
  ] as HeaderLink[];

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        navRef.current &&
        !navRef.current.contains(target) &&
        toggleRef.current &&
        !toggleRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [open, setOpen]);

  return (
    <header className="topbar">
      <BrandComponent blueTheme={blueTheme} />
      <div
        className={`locationSwitch ${blueTheme ? '' : 'locationSwitchSerra'}`}
        role="group"
        aria-label="Selecionar versão do site"
      >
        <Link
          to="/ilha"
          className="locationOption"
          aria-current={blueTheme ? 'page' : undefined}
        >
          Ilha
        </Link>
        <Link
          to="/serra"
          className="locationOption"
          aria-current={blueTheme ? undefined : 'page'}
        >
          Serra
        </Link>
      </div>
      <button
        ref={toggleRef}
        className="menuToggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        aria-controls="main-nav"
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        ref={navRef}
        id="main-nav"
        className={open ? 'nav navOpen' : 'nav'}
        aria-hidden={!open}
      >
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href={content?.instagramHref ?? 'https://www.instagram.com/casasecases/'}
          className="navContact navGlass"
          onClick={() => setOpen(false)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon width={14} height={14} aria-hidden="true" /> Instagram
        </a>
        <a
          href="https://api.whatsapp.com/send/?phone=5548999358523&text&type=phone_number&app_absent=0"
          className="pill navGlass"
          onClick={() => setOpen(false)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsappLineIcon size={14} aria-hidden="true" />
          {content?.actionLabel ?? 'Whatsapp'}
        </a>
      </nav>
    </header>
  );
}
