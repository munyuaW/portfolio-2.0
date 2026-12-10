import { socials } from "../data/socials";

function SocialLinks() {
  const socialIcons = socials.map(({ name, url, icon, ariaLabel }) => {
    const Icon = icon;

    return (
      <a
        key={name}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={name}
        className="grid size-10 place-items-center rounded-lg border border-border bg-surface text-muted transition-all duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        <Icon size={18} aria-hidden="true" />
      </a>
    );
  });
  return <div className="flex items-center gap-3">{socialIcons}</div>;
}

export default SocialLinks;
