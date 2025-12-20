import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { NavLink } from '../../types';
import { Container } from '../BaseContainer';

interface HeaderProps {
  logo?: string;
  navLinks?: NavLink[];
}

const defaultNavLinks: NavLink[] = [
  { id: '1', label: 'Home', href: '/' },
  { id: '2', label: 'Blog', href: '/blog' },
  { id: '3', label: 'About', href: '/#about' },
];

export function Header({ logo = 'Landing Page.', navLinks = defaultNavLinks }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const isHashLink = (href: string) => href.startsWith('/#');
  const isExternalOrHash = (href: string) => href.startsWith('#') || href.startsWith('http');

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <Container>
        <div className="flex items-center justify-between h-18">
          <Link to="/" className="text-xl font-bold text-gray-900 no-underline">
            {logo}
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              if (isHashLink(link.href)) {
                return (
                  <Link
                    key={link.id}
                    to={link.href}
                    className="text-base font-medium text-gray-600 no-underline transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                );
              } else if (isExternalOrHash(link.href)) {
                return (
                  <a 
                    key={link.id} 
                    href={link.href} 
                    className="text-base font-medium text-gray-600 no-underline transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </a>
                );
              } else {
                return (
                  <Link
                    key={link.id}
                    to={link.href}
                    className="text-base font-medium text-gray-600 no-underline transition-colors hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                );
              }
            })}
          </nav>

          <button
            className="flex md:hidden items-center justify-center p-2 bg-transparent border-none cursor-pointer"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="relative w-6 h-0.5 bg-gray-900 before:absolute before:w-6 before:h-0.5 before:bg-gray-900 before:-top-2 before:left-0 after:absolute after:w-6 after:h-0.5 after:bg-gray-900 after:top-2 after:left-0" />
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="flex flex-col gap-4 py-6 border-t border-gray-200 md:hidden">
            {navLinks.map((link) => {
              if (isHashLink(link.href)) {
                return (
                  <Link
                    key={link.id}
                    to={link.href}
                    className="text-base font-medium text-gray-900 no-underline py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              } else if (isExternalOrHash(link.href)) {
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className="text-base font-medium text-gray-900 no-underline py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                );
              } else {
                return (
                  <Link
                    key={link.id}
                    to={link.href}
                    className="text-base font-medium text-gray-900 no-underline py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              }
            })}
          </nav>
        )}
      </Container>
    </header>
  );
}
