import type { SocialLink } from '../data/site';

const SocialLinks = ({
  links,
  size,
  className = '',
  linkClassName,
}: {
  links: SocialLink[];
  size: number;
  className?: string;
  linkClassName: string;
}) => (
  <div className={className}>
    {links.map(({ label, href, icon: Icon }) => {
      const external = !href.startsWith('mailto:');
      return (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={linkClassName}
        >
          <Icon size={size} aria-hidden="true" />
        </a>
      );
    })}
  </div>
);

export default SocialLinks;
