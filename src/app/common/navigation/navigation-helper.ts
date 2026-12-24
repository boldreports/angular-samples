
export class NavigationHelper {
  static getHref(platformSlug: string): string {
    const isLocal = !window.location.hostname.includes('boldreports.com');
    return isLocal
        ? (platformSlug === '' ? '/' : `/${platformSlug}.html`)
        : (platformSlug === '' ? '/home/' : `/home/${platformSlug}.html`);
  }

  // Returns the same report page in another framework when hosted under the framework prefixes;
  // falls back to the framework landing page (getHref) otherwise.
  static getFrameworkHref(
    platformSlug: string,
    loc: { hostname: string; pathname: string; search?: string; hash?: string } = window.location
  ): string {
    const prefixes: { [slug: string]: string } = {
      '': 'aspnet-core/', blazor: 'blazor/', angular: 'angular/#/', react: 'react/#/', javascript: 'javascript/#/'
    };
    const hosted = loc.hostname.includes('boldreports.com') ||
      /^\/(aspnet-core|blazor|angular|react|javascript)(\/|$)/i.test(loc.pathname);
    const source = (loc.hash || '').replace(/^#\/?/, '') + ' ' + loc.pathname + (loc.search || '');
    const match = /(report-viewer|report-designer|report-writer)(\/[^?#\s]*)?(\?[^#\s]*)?/.exec(source);
    if (!hosted || !match || !Object.prototype.hasOwnProperty.call(prefixes, platformSlug)) {
      return NavigationHelper.getHref(platformSlug);
    }
    const path = (match[1] + (match[2] || '')).replace(/\/+$/, '') + '/';
    const query = match[3] || '';
    if (path.startsWith('report-writer') && ['angular', 'react', 'javascript'].includes(platformSlug)) {
      return NavigationHelper.getHref(platformSlug);
    }
    // JavaScript serves its report designer as a separate page, not a #/ route.
    if (platformSlug === 'javascript' && path.startsWith('report-designer')) {
      return '/javascript/' + path + query;
    }
    return '/' + prefixes[platformSlug] + path + query;
  }
}
