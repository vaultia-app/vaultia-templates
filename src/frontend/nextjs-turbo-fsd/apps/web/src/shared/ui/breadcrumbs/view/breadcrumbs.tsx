import { Fragment } from 'react';
import { Link } from '@packages/i18n/navigation';

import type { BreadcrumbItem } from '../store/breadcrumb-item';

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  /** Accessible name of the trail, e.g. "Breadcrumb". */
  label: string;
}

/** Presentational trail: links for the steps, plain text for the current page. */
export function Breadcrumbs({ items, label }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label={label}>
      <ol className='flex items-center gap-1.5 text-sm text-muted-foreground'>
        {items.map((item, index) => (
          <Fragment key={`${index}-${item.label}`}>
            {index > 0 && (
              <li role='presentation' aria-hidden='true'>
                /
              </li>
            )}
            <li>
              {item.href ? (
                <Link href={item.href} className='hover:text-foreground'>
                  {item.label}
                </Link>
              ) : (
                <span aria-current='page' className='font-medium text-foreground'>
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
