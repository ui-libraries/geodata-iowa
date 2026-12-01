import type { ReactNode } from 'react';
import { Link } from 'react-router';
import {
  Accessibility,
  Building2,
  Clock,
  Gift,
  CircleHelp,
  Link as LinkIcon,
  Mail,
  Map as MapIcon,
  MapPin,
  Phone,
  Smile,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useI18n } from '../../hooks/useI18n';
import type {
  ThemeConfig,
  ThemeFooterContactItem,
  ThemeFooterIcon,
  ThemeFooterSocialNetwork,
  ThemeLink,
} from '../../config/institution';
import { isAbsoluteUrl, resolveThemeAssetUrl } from '../../utils/themeUrls';

const CONTACT_ICONS: Record<ThemeFooterIcon, LucideIcon> = {
  building: Building2,
  map: MapIcon,
  'map-pin': MapPin,
  phone: Phone,
  mail: Mail,
  users: Users,
  smile: Smile,
  gift: Gift,
  clock: Clock,
  help: CircleHelp,
  accessibility: Accessibility,
  link: LinkIcon,
};

/*
 * Simple, original glyphs for social networks. They are drawn from basic
 * shapes so the footer does not depend on brand-icon packages.
 */
function SocialGlyph({ network }: { network: ThemeFooterSocialNetwork }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
    focusable: false,
  } as const;

  switch (network) {
    case 'instagram':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.2}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle
            cx="17.4"
            cy="6.6"
            r="1.2"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4A21 21 0 0 0 14.4 4.3c-2.4 0-4 1.4-4 4.1v2.1H7.8v3h2.6V21h3.1z" />
        </svg>
      );
    case 'x':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.4}>
          <path d="M4.5 4.5l15 15M19.5 4.5l-15 15" strokeLinecap="round" />
        </svg>
      );
    case 'tumblr':
      return (
        <svg {...common} fill="currentColor">
          <path d="M10 3h3v4h4v3h-4v5.2c0 1.2.6 1.8 1.7 1.8H17v3h-2.8c-2.8 0-4.2-1.5-4.2-4.4V10H7.5V7.4C9 6.9 9.8 5.6 10 3z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common} fill="currentColor">
          <path d="M3.4 7.2C3.6 5.9 4.6 5 5.9 4.9 7.8 4.7 9.9 4.6 12 4.6s4.2.1 6.1.3c1.3.1 2.3 1 2.5 2.3.2 1.6.3 3.2.3 4.8s-.1 3.2-.3 4.8c-.2 1.3-1.2 2.2-2.5 2.3-1.9.2-4 .3-6.1.3s-4.2-.1-6.1-.3c-1.3-.1-2.3-1-2.5-2.3-.2-1.6-.3-3.2-.3-4.8s.1-3.2.3-4.8zM10 15.2l5.2-3.2L10 8.8v6.4z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.2}>
          <circle cx="12" cy="12" r="9" />
          <path
            d="M10.6 8.2h2.2a2.6 2.6 0 0 1 0 5.2h-2.2M10.6 8.2L9 20"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'flickr':
      return (
        <svg {...common} fill="currentColor">
          <circle cx="7" cy="12" r="3.8" />
          <circle cx="17" cy="12" r="3.8" />
        </svg>
      );
    case 'rss':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.4}>
          <circle
            cx="5.5"
            cy="18.5"
            r="1.6"
            fill="currentColor"
            stroke="none"
          />
          <path
            d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'blog':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2.2}>
          <path
            d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return <LinkIcon size={22} aria-hidden />;
  }
}

function SmartLink({
  href,
  external,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  external?: boolean;
  className: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const isExternal = external ?? isAbsoluteUrl(href);
  if (isExternal || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        {...(isExternal &&
        !href.startsWith('tel:') &&
        !href.startsWith('mailto:')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

function ContactRow({ item }: { item: ThemeFooterContactItem }) {
  const { text } = useI18n();
  const Icon = CONTACT_ICONS[item.icon || 'link'] || LinkIcon;
  const label = text(item.label);
  return (
    <li className="flex items-start gap-3">
      <Icon
        size={18}
        aria-hidden
        className="mt-0.5 shrink-0 opacity-80"
        strokeWidth={2.25}
      />
      {item.href ? (
        <SmartLink
          href={item.href}
          external={item.external}
          className="theme-footer-accent-link"
        >
          {label}
        </SmartLink>
      ) : (
        <span>{label}</span>
      )}
    </li>
  );
}

export interface InstitutionalFooterProps {
  copyright: string;
  originalRecordUrl: string | null;
  originalRecordLabel: string;
  utilityControls: ReactNode;
}

/**
 * Footer layout modeled on university library web footers: wordmark, unit
 * name and icon-led contact rows on the left; social links and a plain link
 * list on the right; copyright and policy links underneath. Everything is
 * read from `footer.*` theme config.
 */
export function InstitutionalFooter({
  copyright,
  originalRecordUrl,
  originalRecordLabel,
  utilityControls,
}: InstitutionalFooterProps) {
  const { theme } = useTheme();
  const { t, text } = useI18n();
  const footer: NonNullable<ThemeConfig['footer']> = theme.footer ?? {};
  const logoUrl = resolveThemeAssetUrl(
    footer.logo_url || theme.institution.logo_url
  );
  const logoHref = footer.logo_href || '/';
  const logoAlt =
    text(footer.logo_alt) ||
    text(theme.institution.logo_alt) ||
    theme.institution.name;
  const title = text(footer.title) || theme.institution.name;
  const contactItems = footer.contact_items || [];
  const socialLinks = footer.social_links || [];
  const linkGroups = footer.link_groups || [];
  const bottomLinks: ThemeLink[] = footer.bottom_links || [];
  const addressLines = footer.address_lines || [];

  return (
    <footer className="theme-footer-institutional print:hidden">
      <div className="mx-auto w-full max-w-[96rem] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,auto)]">
          <div className="min-w-0">
            {logoUrl ? (
              <SmartLink href={logoHref} className="inline-block">
                <img src={logoUrl} alt={logoAlt} className="h-12 w-auto" />
              </SmartLink>
            ) : null}
            <h2
              className="mt-4 text-2xl font-bold"
              style={{ color: 'var(--color-utility-text)' }}
            >
              {title}
            </h2>
            {addressLines.length > 0 ? (
              <div className="mt-3 space-y-1 text-sm">
                {addressLines.map((line, index) => (
                  <p key={`address-${index}`}>{text(line)}</p>
                ))}
              </div>
            ) : null}
            {contactItems.length > 0 ? (
              <ul className="mt-4 space-y-2 text-[0.95rem]">
                {contactItems.map((item, index) => (
                  <ContactRow key={`${item.href || ''}-${index}`} item={item} />
                ))}
              </ul>
            ) : null}
          </div>

          <div className="min-w-0 md:min-w-[18rem]">
            {socialLinks.length > 0 ? (
              <ul
                className="flex flex-wrap gap-2"
                aria-label={t('footer.socialLinks')}
              >
                {socialLinks.map((social) => (
                  <li key={`${social.network}-${social.href}`}>
                    <SmartLink
                      href={social.href}
                      className="theme-footer-social-link"
                      ariaLabel={text(social.label)}
                    >
                      <SocialGlyph network={social.network} />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            ) : null}

            {linkGroups.map((group, groupIndex) => {
              const groupTitle = text(group.title);
              return (
                <nav
                  key={groupTitle || `group-${groupIndex}`}
                  className="mt-6"
                  aria-label={groupTitle || title}
                >
                  {groupTitle ? (
                    <h3
                      className="mb-2 text-base font-bold"
                      style={{ color: 'var(--color-utility-text)' }}
                    >
                      {groupTitle}
                    </h3>
                  ) : null}
                  <ul className="space-y-1.5 text-[0.95rem]">
                    {group.links.map((link) => (
                      <li key={`${link.href}-${text(link.label)}`}>
                        <SmartLink
                          href={link.href}
                          external={link.external}
                          className="theme-footer-plain-link"
                        >
                          {text(link.label)}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </nav>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 text-xs">
            <p>©{copyright}</p>
            {bottomLinks.length > 0 ? (
              <ul className="theme-footer-bottom-links flex flex-wrap items-center gap-y-1">
                {bottomLinks.map((link) => (
                  <li
                    key={`${link.href}-${text(link.label)}`}
                    className="px-2 first:pl-0"
                  >
                    <SmartLink
                      href={link.href}
                      external={link.external}
                      className="theme-footer-accent-link"
                    >
                      {text(link.label)}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {originalRecordUrl || utilityControls ? (
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {originalRecordUrl ? (
                <SmartLink
                  href={originalRecordUrl}
                  external
                  className="theme-footer-accent-link"
                >
                  {originalRecordLabel}
                </SmartLink>
              ) : null}
              {utilityControls}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
