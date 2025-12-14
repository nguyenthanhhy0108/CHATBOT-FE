import { readFileSync } from 'fs';
import { getRequestConfig } from 'next-intl/server';
import { join } from 'path';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Ensure that the incoming locale is valid
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  // Read messages from public/locale folder
  const messagesPath = join(process.cwd(), 'public', 'locale', `${locale}.json`);
  const messages = JSON.parse(readFileSync(messagesPath, 'utf-8'));

  return {
    locale,
    messages
  };
});

