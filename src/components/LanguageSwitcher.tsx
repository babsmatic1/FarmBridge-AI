import { Globe, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'pid', label: 'Pidgin' },
  { code: 'ha', label: 'Hausa' },
  { code: 'yo', label: 'Yoruba' },
  { code: 'ig', label: 'Igbo' },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="relative items-center hidden sm:flex">
      <Globe className="w-4 h-4 absolute left-3 pointer-events-none opacity-50 text-[var(--color-text-main)]" />
      <select
        className="pl-9 pr-8 py-2 text-sm font-medium bg-transparent border border-[var(--color-border)] rounded-full appearance-none focus:outline-none focus:border-[var(--color-primary)] hover:bg-[var(--color-surface)] text-[var(--color-text-main)] transition-colors cursor-pointer shadow-sm"
        value={i18n.language.split('-')[0]}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
      >
        {LANGUAGES.map(lang => (
          <option key={lang.code} value={lang.code}>{lang.label}</option>
        ))}
      </select>
      <ChevronDown className="w-3 h-3 absolute right-3 pointer-events-none text-[var(--color-text-main)] opacity-50" />
    </div>
  );
}
