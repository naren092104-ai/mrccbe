import { getPageSeo, getRouteUrl, type RoutePath } from '../lib/seo';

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
      ? [{ label: 'Research', href: '/research' as RoutePath }]
      : []),
    { label: page.title.split('|')[0].trim(), href: page.path as RoutePath },
  ];

  return (
    <nav aria-label="Breadcrumb" className="bg-[#F8F7F2] border-b border-[#E8E5DD]">
      <ol className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 text-xs text-[#77746D]">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-[#252525]">
                {item.label}
              </span>
            ) : (
              <a
                href={getRouteUrl(item.href)}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(item.href);
                  }
                }}
                className="hover:text-[#A88954] transition-colors"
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
