import { ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../../config/navigation';

export function Breadcrumbs() {
  const location = useLocation();
  const currentNav =
    NAVIGATION_ITEMS.find((item) => item.path === location.pathname) ??
    (location.pathname.startsWith('/properties')
      ? NAVIGATION_ITEMS.find((item) => item.path === '/properties')
      : location.pathname.startsWith('/owners')
        ? NAVIGATION_ITEMS.find((item) => item.path === '/owners')
        : undefined);

  const isDashboard = location.pathname === '/dashboard';
  const subLabel =
    location.pathname === '/properties/new'
      ? 'Add Property'
      : location.pathname.startsWith('/properties/') && location.pathname.endsWith('/edit')
        ? 'Edit Property'
        : location.pathname.startsWith('/properties/') && location.pathname.endsWith('/images')
          ? 'Property Images'
          : location.pathname.startsWith('/properties/') && location.pathname !== '/properties'
            ? 'Property Details'
            : location.pathname === '/owners/new'
              ? 'Add Owner'
              : location.pathname.startsWith('/owners/') && location.pathname.endsWith('/edit')
                ? 'Edit Owner'
                : location.pathname.startsWith('/owners/') && location.pathname !== '/owners'
                  ? 'Owner Details'
                  : null;

  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#E5E9F0] bg-[#FAFBFC] px-4 py-2 lg:px-6">
      <ol className="flex items-center gap-1.5 text-xs text-[#778394]">
        <li>
          {isDashboard ? (
            <span className="font-medium text-[#17202A]">Dashboard</span>
          ) : (
            <Link
              to="/dashboard"
              className="hover:text-[#245B91] focus-visible:outline-2 focus-visible:outline-[#245B91]"
            >
              Dashboard
            </Link>
          )}
        </li>
        {!isDashboard && currentNav ? (
          <>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#95ABC7]" />
            </li>
            <li className="hidden sm:inline text-[#778394]">{currentNav.group}</li>
            <li aria-hidden="true" className="hidden sm:inline">
              <ChevronRight className="h-3.5 w-3.5 text-[#95ABC7]" />
            </li>
            {subLabel ? (
              <>
                <li>
                  <Link
                    to={currentNav.path}
                    className="hover:text-[#245B91] focus-visible:outline-2 focus-visible:outline-[#245B91]"
                  >
                    {currentNav.label}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-[#95ABC7]" />
                </li>
                <li className="font-medium text-[#17202A]" aria-current="page">
                  {subLabel}
                </li>
              </>
            ) : (
              <li className="font-medium text-[#17202A]" aria-current="page">
                {currentNav.label}
              </li>
            )}
          </>
        ) : null}
      </ol>
    </nav>
  );
}
