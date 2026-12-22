import {
  BriefcaseBusiness,
  GitPullRequest,
  GraduationCap,
  Home,
  Layers3,
  Mail,
  UserRound,
} from 'lucide-react';

interface SideRailProps {
  activeSection: string;
  isArabic: boolean;
}

export function SideRail({ activeSection, isArabic }: SideRailProps) {
  const items = [
    { href: '#top', label: isArabic ? 'الرئيسية' : 'Home', Icon: Home },
    { href: '#about', label: isArabic ? 'من أنا' : 'About', Icon: UserRound },
    { href: '#work', label: isArabic ? 'المشاريع' : 'Projects', Icon: BriefcaseBusiness },
    { href: '#open-source', label: 'Open Source', Icon: GitPullRequest },
    { href: '#experience', label: isArabic ? 'الخبرات' : 'Experience', Icon: GraduationCap },
    { href: '#skills', label: isArabic ? 'المهارات' : 'Skills', Icon: Layers3 },
    { href: '#contact', label: isArabic ? 'تواصل' : 'Contact', Icon: Mail },
  ];

  return (
    <aside className="side-rail" aria-label={isArabic ? 'اختصارات التنقل' : 'Quick navigation'}>
      {items.map(({ href, label, Icon }) => (
        <a
          className={activeSection === href.slice(1) ? 'rail-link is-active' : 'rail-link'}
          href={href}
          key={href}
          aria-label={label}
          title={label}
        >
          <Icon size={17} />
        </a>
      ))}
      <span className="rail-divider" />
      <span className="rail-caption">WA / 26</span>
    </aside>
  );
}
