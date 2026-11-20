import { useTranslation } from 'react-i18next';
import { ExternalLink, Globe, MessageSquare, ShieldCheck } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { METHODS } from '../lib/fermentation';
import { pageHref, storeLanguage } from '../navigation';
import type { Route } from '../routes';

const REPO_URL = 'https://github.com/moma03/pizza-calc';
/** Write-up of the model, with the recipes and papers it is calibrated against. */
const DOCS_URL = `${REPO_URL}/blob/main/docs/README.md`;
const AUTHOR_URL = 'https://moritz-manegold.de';
/**
 * GitHub's template chooser: a short feedback form for issues, plus a pointer
 * to Discussions for questions and ideas (.github/ISSUE_TEMPLATE/).
 */
const FEEDBACK_URL = `${REPO_URL}/issues/new/choose`;

const linkClass =
  'inline-flex items-center gap-1 rounded underline decoration-dotted underline-offset-2 transition-colors hover:text-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:hover:text-orange-400';

/** lucide dropped its brand icons in v1, so the GitHub mark is inlined. */
function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

interface PageLinksProps {
  route: Route;
  /** The recipe's settings after the `#`, empty for the page's defaults. */
  hash: string;
}

/**
 * Plain links to every other page of the site. The method picker and the
 * language switcher change pages from script, which crawlers do not follow,
 * so without these each page would only be reachable through the sitemap and
 * Google would treat it as an orphan.
 */
function PageLinks({ route, hash }: PageLinksProps) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('footer.pages')}
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm"
    >
      <ul className="contents">
        {METHODS.map((method) => {
          const label = t(`pages.${method}.heading`);
          return (
            <li key={method}>
              {method === route.method ? (
                <span aria-current="page" className="font-semibold text-gray-700 dark:text-gray-200">
                  {label}
                </span>
              ) : (
                <a href={pageHref({ ...route, method })} className={linkClass}>
                  {label}
                </a>
              )}
            </li>
          );
        })}
        {SUPPORTED_LANGUAGES.filter(({ code }) => code !== route.lang).map(({ code, name }) => (
          <li key={code}>
            {/* Same method, so the recipe's settings carry over, as with the switcher. */}
            <a
              href={`${pageHref({ ...route, lang: code })}${hash ? `#${hash}` : ''}`}
              hrefLang={code}
              lang={code}
              onClick={() => storeLanguage(code)}
              className={linkClass}
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {t(`pages.${route.method}.heading`, { lng: code })} ({name})
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ route, hash }: PageLinksProps) {
  const { t } = useTranslation();

  return (
    <footer className="mt-12 border-t border-orange-100 dark:border-gray-700 print:hidden">
      <div className="container mx-auto max-w-7xl space-y-3 px-4 py-8 text-center text-xs text-gray-500 dark:text-gray-400">
        <PageLinks route={route} hash={hash} />
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <span>© {new Date().getFullYear()} Moritz Manegold</span>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">
            ·
          </span>
          <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            moritz-manegold.de
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">
            ·
          </span>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GitHubMark />
            {t('footer.source')}
          </a>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">
            ·
          </span>
          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {t('footer.sources')}
          </a>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">
            ·
          </span>
          <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t('footer.feedback')}
          </a>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">
            ·
          </span>
          <a
            href={`${REPO_URL}/blob/main/LICENSE`}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {t('footer.license')}
          </a>
        </p>

        <p className="mx-auto flex max-w-3xl items-start justify-center gap-2 leading-relaxed">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span>{t('footer.privacy')}</span>
        </p>
      </div>
    </footer>
  );
}
