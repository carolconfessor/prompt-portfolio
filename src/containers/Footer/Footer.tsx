import type { FooterLinkGroup } from '../../types';
import { Container } from '../BaseContainer';

interface FooterProps {
  linkGroups?: FooterLinkGroup[];
  copyright?: string;
}

const defaultLinkGroups: FooterLinkGroup[] = [
  {
    id: '1',
    title: 'Subtitle',
    links: [
      { id: '1-1', label: 'Link', href: '#' },
      { id: '1-2', label: 'Link', href: '#' },
      { id: '1-3', label: 'Link', href: '#' },
    ],
  },
  {
    id: '2',
    title: 'Subtitle',
    links: [
      { id: '2-1', label: 'Link', href: '#' },
      { id: '2-2', label: 'Link', href: '#' },
      { id: '2-3', label: 'Link', href: '#' },
    ],
  },
  {
    id: '3',
    title: 'Subtitle',
    links: [
      { id: '3-1', label: 'Link', href: '#' },
      { id: '3-2', label: 'Link', href: '#' },
      { id: '3-3', label: 'Link', href: '#' },
    ],
  },
];

export function Footer({
  linkGroups = defaultLinkGroups,
  copyright = 'All rights reserved.',
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 mb-12">
          {linkGroups.map((group) => (
            <div key={group.id} className="flex flex-col gap-4">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                {group.title}
              </span>
              {group.links.map((link) => (
                <a 
                  key={link.id} 
                  href={link.href} 
                  className="text-sm text-gray-900 no-underline transition-colors hover:text-black"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            {currentYear} {copyright}
          </p>
        </div>
      </Container>
    </footer>
  );
}
