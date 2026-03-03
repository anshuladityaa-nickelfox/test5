interface FooterLink {
  href: string;
  label: string;
}

interface SocialLink {
  href: string;
  icon: string;
}

interface FooterProps {
  links: FooterLink[];
  socialLinks: SocialLink[];
  copyrightText: string;
}

export { FooterProps, FooterLink, SocialLink };
