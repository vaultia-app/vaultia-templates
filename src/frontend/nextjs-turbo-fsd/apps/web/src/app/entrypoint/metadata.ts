import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

/** Root metadata in the request's locale: pages set `title`, the template appends the app name. */
export async function generateRootMetadata(): Promise<Metadata> {
  const t = await getTranslations('common');
  const appName = t('app_name');

  return {
    title: { default: appName, template: `%s · ${appName}` },
    applicationName: appName
  };
}
