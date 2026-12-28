/**
 * The CORS_ORIGIN setting as the cors package takes it: addresses separated by commas, where `*` stands for
 * one part of a host name. `https://*--tv-shows-explorer.netlify.app` lets in Netlify's previews of pull requests
 * (`https://deploy-preview-33--tv-shows-explorer.netlify.app`). No setting (locally): any origin.
 */
export const parseCorsOrigin = (setting: string | undefined): true | (string | RegExp)[] => {
  if (!setting?.trim()) {
    return true;
  }

  const origins = setting
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => {
      if (!origin.includes('*')) {
        return origin;
      }

      const pattern = origin.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replaceAll('*', '[a-z0-9-]+');

      return new RegExp(`^${pattern}$`);
    });

  return origins;
};
