import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MapPin, Phone, MessageSquare, Instagram, Mail, ShieldAlert, ArrowRight, Settings } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language } = useApp();

  return (
    <footer className="bg-[#0B1F3A] text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand & Desc */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded bg-[#D93A45] flex items-center justify-center font-bold text-md text-white shadow">
                EG
              </div>
              <span className="text-md font-extrabold tracking-tight text-white">
                ENGLISH GLOBAL
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'RU'
                ? 'Профессиональный консалтинг по поступлению в университеты и языковые школы США. Полное сопровождение — от выбора вуза до получения визы F-1.'
                : 'Professional consulting for admission to US universities and language schools. End-to-end guidance from choice to visa.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-slate-800 hover:bg-[#D93A45] hover:text-white transition-all text-slate-400"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/77071234567"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-slate-800 hover:bg-emerald-600 hover:text-white transition-all text-slate-400"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {language === 'RU' ? 'Навигация' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Главная', labelEn: 'Home' },
                { to: '/videos', label: 'Видеоистории студентов', labelEn: 'Student Videos' },
                { to: '/programs', label: 'Образовательные программы', labelEn: 'Programs' },
                { to: '/universities', label: 'Каталог вузов', labelEn: 'US Universities' },
                { to: '/packages', label: 'Пакеты и стоимость', labelEn: 'Service Packages' },
                { to: '/about', label: 'О компании', labelEn: 'Our Company' },
                { to: '/team', label: 'Команда экспертов', labelEn: 'Consulting Team' },
                { to: '/articles', label: 'Полезные статьи', labelEn: 'Articles & Guides' },
                { to: '/faq', label: 'Вопросы и ответы', labelEn: 'FAQ' },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link to={link.to} className="hover:text-white transition-colors flex items-center gap-1.5 group text-slate-400">
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-[#D93A45] transition-colors" />
                    <span>{language === 'RU' ? link.label : link.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services & Portals */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {language === 'RU' ? 'Ресурсы и услуги' : 'Resources & Portals'}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href="https://englishglobaltracker.kz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1.5"
                >
                  <span>{language === 'RU' ? 'Личный кабинет студента' : 'Student Portal'}</span>
                </a>
                <p className="text-xs text-slate-500 mt-1">englishglobaltracker.kz</p>
              </li>
              <li>
                <Link to="/admin" className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5 font-semibold">
                  <Settings className="w-3.5 h-3.5" />
                  <span>{language === 'RU' ? 'Панель администратора' : 'Admin Demo'}</span>
                </Link>
                <p className="text-xs text-slate-500 mt-1">
                  {language === 'RU' ? 'Управление контентом и заявками' : 'Manage mock database content'}
                </p>
              </li>
              <li className="pt-2 border-t border-slate-800/80">
                <span className="text-white text-xs block font-bold mb-1">
                  {language === 'RU' ? 'НАШИ УСЛУГИ:' : 'OUR SERVICES:'}
                </span>
                <span className="text-xs block text-slate-400">
                  • {language === 'RU' ? 'Виза F-1 и подготовка к собеседованию' : 'F-1 Visa Support'}
                </span>
                <span className="text-xs block text-slate-400">
                  • {language === 'RU' ? 'Поступление в университеты и колледжи' : 'College Admissions'}
                </span>
                <span className="text-xs block text-slate-400">
                  • {language === 'RU' ? 'Языковые курсы и летние лагеря' : 'Language & Summer camps'}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Offices Contacts */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {language === 'RU' ? 'Наши офисы' : 'Our Offices'}
            </h4>
            <div className="space-y-4 text-xs text-slate-400">
              <div>
                <span className="font-bold text-white block">
                  {language === 'RU' ? 'Алматы (Головной офис)' : 'Almaty (Main Office)'}
                </span>
                <span className="flex items-start gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D93A45] shrink-0 mt-0.5" />
                  <span>{language === 'RU' ? 'ул. Абая 42, офис 302' : '42 Abay Ave, Office 302'}</span>
                </span>
              </div>
              <div>
                <span className="font-bold text-white block">
                  {language === 'RU' ? 'Астана' : 'Astana'}
                </span>
                <span className="flex items-start gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>{language === 'RU' ? 'ул. Кабанбай батыра 17, офис 405' : '17 Kabanbay Batyr Ave, Office 405'}</span>
                </span>
              </div>
              <div>
                <span className="font-bold text-white block">
                  {language === 'RU' ? 'Актау' : 'Aktau'}
                </span>
                <span className="flex items-start gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>{language === 'RU' ? '12-й микрорайон, БЦ «Каспий», 5 этаж' : '12th Microdistrict, Caspian BC, 5th Floor'}</span>
                </span>
              </div>
              <div className="pt-2 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-300">
                <a href="tel:+77071234567" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  <span>+7 (707) 123-45-67</span>
                </a>
                <a href="mailto:info@englishglobal.kz" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>info@englishglobal.kz</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 English Global. {language === 'RU' ? 'Все права защищены.' : 'All rights reserved.'}</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">
              {language === 'RU' ? 'Политика конфиденциальности' : 'Privacy Policy'}
            </Link>
            <Link to="/offer" className="hover:text-slate-300 transition-colors">
              {language === 'RU' ? 'Публичная оферта' : 'Public Offer Agreement'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
