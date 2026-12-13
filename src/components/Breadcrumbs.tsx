import { getPageSeo, type RoutePath } from '../lib/seo';

interface BreadcrumbsProps {
  pathname: string;
  onNavigate?: (path: RoutePath) => void;
}

export function Breadcrumbs({ pathname, onNavigate }: BreadcrumbsProps) {
  const page = getPageSeo(pathname);
  if (page.path === '/' || page.noIndex) return null;

  const isResearchDetail = page.path.startsWith('/research/');
  const items: { label: string; href: RoutePath }[] = [
    { label: 'Home', href: '/' },
    ...(isResearchDetail
      ? [{ label: 'Research Areas', href: '/research' as RoutePath }]
      : []),
    { label: page.title.split('|')[0].trim(), href: page.path as RoutePath },
  ];

  return (
    <nav aria-label="Breadcrumb" className="bg-[#F4F7FA] border-b border-[#DDE5EE]">
      <ol className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 text-xs text-[#4A5B6E]">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true" className="text-[#94A3B8]">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-[#092D50]">
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(item.href);
                  }
                }}
                className="hover:text-[#1477B8] transition-colors"
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
