import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  customItem?: {
    label: string;
    labelEn?: string;
  };
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ customItem }) => {
  const { language } = useApp();
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Map route names to Russian and English translations
  const routeNameMap: Record<string, { ru: string; en: string }> = {
    videos: { ru: 'Видеоистории', en: 'Video Stories' },
    programs: { ru: 'Программы', en: 'Programs' },
    universities: { ru: 'Университеты', en: 'Universities' },
    packages: { ru: 'Пакеты услуг', en: 'Service Packages' },
    about: { ru: 'О компании', en: 'About Us' },
    team: { ru: 'Наша команда', en: 'Our Team' },
    articles: { ru: 'Статьи и гайды', en: 'Articles & Guides' },
    faq: { ru: 'Вопросы и ответы', en: 'FAQ' },
    contacts: { ru: 'Контакты', en: 'Contacts' },
    privacy: { ru: 'Политика конфиденциальности', en: 'Privacy Policy' },
    offer: { ru: 'Публичная оферта', en: 'Public Offer' },
    admin: { ru: 'Панель администратора', en: 'Admin Portal' },
  };

  return (
    <nav aria-label="Breadcrumb" className="py-4 border-b border-slate-100 bg-white/80 backdrop-blur-sm sticky top-[72px] z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link
          to="/"
          className="flex items-center gap-1 text-slate-400 hover:text-blue-600 transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span className="sr-only">Home</span>
        </Link>

        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          
          // Check if this is the last item and we have a customItem specified (e.g. article or university title)
          const isCustomLast = last && customItem;
          const mapped = routeNameMap[value];
          
          const label = isCustomLast
            ? (language === 'RU' ? customItem.label : (customItem.labelEn || customItem.label))
            : mapped
              ? (language === 'RU' ? mapped.ru : mapped.en)
              : value;

          return (
            <React.Fragment key={to}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              {last ? (
                <span className="text-slate-800 font-semibold truncate max-w-[240px]" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link
                  to={to}
                  className="hover:text-blue-600 transition-colors capitalize"
                >
                  {label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
