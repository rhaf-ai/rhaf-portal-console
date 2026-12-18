import * as fs from 'node:fs';
import * as path from 'node:path';
import type { ConsolePluginBuildMetadata } from '@openshift-console/dynamic-plugin-sdk-webpack';

const ROOT = path.resolve(__dirname, '..');
const { name: packageName, consolePlugin: consolePluginMetadata } = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'),
) as { name: string; consolePlugin: ConsolePluginBuildMetadata };
const extensions = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'console-extensions.json'), 'utf8'),
) as {
  type: string;
  properties: { path?: string | string[]; href?: string; perspective?: string; section?: string };
}[];
const localeFile = path.join(ROOT, `locales/en/plugin__${consolePluginMetadata.name}.json`);

const collectCodeRefs = (value: unknown): string[] => {
  if (!value || typeof value !== 'object') {
    return [];
  }
  if ('$codeRef' in value && typeof value.$codeRef === 'string') {
    return [value.$codeRef];
  }
  return Object.values(value).flatMap((entry) => collectCodeRefs(entry));
};

describe('plugin metadata', () => {
  it('has a matching i18n locale file, package name, and consolePlugin name', () => {
    expect(fs.existsSync(localeFile)).toBe(true);
    expect(packageName).toBe(consolePluginMetadata.name);
  });

  it('exposes a module for every extension code reference', () => {
    const referencedModules = collectCodeRefs(extensions).map((codeRef) => codeRef.split('.')[0]);
    const exposedModules = Object.keys(consolePluginMetadata.exposedModules ?? {});
    expect(referencedModules.length).toBeGreaterThan(0);
    expect(exposedModules).toStrictEqual(expect.arrayContaining(referencedModules));
  });

  it('links all four portal pages from the admin sidebar', () => {
    const routes = extensions
      .filter(({ type }) => type === 'console.page/route')
      .flatMap(({ properties }) => properties.path ?? []);
    const navigationItems = extensions
      .filter(({ type }) => type === 'console.navigation/href')
      .map(({ properties: { href, perspective, section } }) => ({ href, perspective, section }));
    const portalPaths = [
      '/rhaf-portal/overview',
      '/rhaf-portal/products',
      '/rhaf-portal/clients',
      '/rhaf-portal/activity',
    ];

    expect(navigationItems).toStrictEqual(
      portalPaths.map((href) => ({ href, perspective: 'admin', section: 'rhaf-portal' })),
    );
    expect(routes).toStrictEqual(expect.arrayContaining(['/rhaf-portal', ...portalPaths]));
  });
});
