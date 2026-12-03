// Locale-aware replacements for next/link and next/navigation. With `localePrefix: 'never'` they behave
// like the Next originals, so app code is the same in every mode.
import { createNavigation } from 'next-intl/navigation';

import { routing } from '../routing';

export const { Link, redirect, permanentRedirect, usePathname, useRouter, getPathname } = createNavigation(routing);
