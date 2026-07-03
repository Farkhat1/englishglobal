import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Menu, X, Globe, User, PhoneCall, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onOpenConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const { language, setLanguage } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleLanguage = () => {
    setLanguage(language === 'RU' ? 'EN' : 'RU');
  };

  const menuItems = [
    { path: '/', label: 'Главная', labelEn: 'Home' },
    { path: '/videos', label: 'Видеоистории', labelEn: 'Stories' },
    { path: '/programs', label: 'Программы', labelEn: 'Programs' },
    { path: '/universities', label: 'Университеты', labelEn: 'Universities' },
    { path: '/packages', label: 'Пакеты услуг', labelEn: 'Packages' },
    { path: '/about', label: 'О компании', labelEn: 'About' },
    { path: '/articles', label: 'Статьи', labelEn: 'Articles' },
    { path: '/contacts', label: 'Контакты', labelEn: 'Contacts' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1F3A] text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative w-9 h-9 rounded bg-[#D93A45] flex items-center justify-center font-bold text-base tracking-wider text-white shadow-inner group-hover:bg-[#bf333d] transition-colors">
              EG
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-[#0B1F3A]" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight text-white group-hover:text-blue-200 transition-colors">
                ENGLISH GLOBAL
              </span>
              <span className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold leading-none">
                {language === 'RU' ? 'Образование в США' : 'US Education Consulting'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-3 font-medium text-sm">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-1.5 py-1.5 text-slate-300 hover:text-white transition-all ${
                    isActive ? 'text-white border-b-2 border-[#D93A45] pb-0.5 font-bold' : ''
                  }`
                }
              >
                {language === 'RU' ? item.label : item.labelEn}
              </NavLink>
            ))}
          </nav>

          {/* Right Side CTAs */}
          <div className="hidden xl:flex items-center gap-3">
            {/* Language switch capsule */}
            <div className="flex bg-white/10 rounded-full p-0.5 mr-2">
              <button
                onClick={() => language !== 'RU' && setLanguage('RU')}
                className={`px-2.5 py-0.5 text-[10px] rounded-full font-bold transition-all cursor-pointer ${
                  language === 'RU' ? 'bg-white text-[#0B1F3A]' : 'text-white/80 hover:text-white'
                }`}
              >
                RU
              </button>
              <button
                onClick={() => language !== 'EN' && setLanguage('EN')}
                className={`px-2.5 py-0.5 text-[10px] rounded-full font-bold transition-all cursor-pointer ${
                  language === 'EN' ? 'bg-white text-[#0B1F3A]' : 'text-white/80 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Portal link */}
            <a
              href="https://englishglobaltracker.kz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 border border-white/30 rounded-md text-white hover:bg-white/10 transition-all text-xs font-semibold"
            >
              <User className="w-3.5 h-3.5 text-blue-300" />
              <span>{language === 'RU' ? 'Личный кабинет' : 'Student Portal'}</span>
            </a>

            {/* Main CTA */}
            <button
              onClick={onOpenConsultation}
              className="px-4 py-2 bg-[#D93A45] hover:bg-[#bf333d] text-white font-bold text-xs rounded-md shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{language === 'RU' ? 'Получить консультацию' : 'Get Consultation'}</span>
            </button>
          </div>

          {/* Mobile Header Actions */}
          <div className="flex xl:hidden items-center gap-2">
            {/* Language switch capsule on mobile */}
            <div className="flex bg-white/10 rounded-full p-0.5 mr-1">
              <button
                onClick={() => language !== 'RU' && setLanguage('RU')}
                className={`px-2 py-0.5 text-[9px] rounded-full font-bold transition-all ${
                  language === 'RU' ? 'bg-white text-[#0B1F3A]' : 'text-white/80'
                }`}
              >
                RU
              </button>
              <button
                onClick={() => language !== 'EN' && setLanguage('EN')}
                className={`px-2 py-0.5 text-[9px] rounded-full font-bold transition-all ${
                  language === 'EN' ? 'bg-white text-[#0B1F3A]' : 'text-white/80'
                }`}
              >
                EN
              </button>
            </div>

            {/* Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Out or Fullscreen Navigation */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-[#0B1F3A] border-t border-slate-800 shadow-xl overflow-hidden animate-in fade-in slide-in-from-top duration-200">
          <div className="px-4 pt-3 pb-6 space-y-3">
            <nav className="flex flex-col gap-1">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-850 font-medium text-sm flex items-center justify-between"
                >
                  <span>{language === 'RU' ? item.label : item.labelEn}</span>
                </Link>
              ))}
            </nav>

            <div className="border-t border-slate-800 pt-4 space-y-2.5">
              {/* Portal link */}
              <a
                href="https://englishglobaltracker.kz"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-white/20 rounded-md text-white hover:bg-white/10 text-xs font-semibold transition-all"
              >
                <User className="w-3.5 h-3.5 text-blue-300" />
                <span>{language === 'RU' ? 'Личный кабинет (Student Portal)' : 'Student Portal'}</span>
              </a>

              {/* Consultation Button */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-2 bg-[#D93A45] hover:bg-[#bf333d] text-white font-bold text-xs rounded-md flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{language === 'RU' ? 'Получить консультацию' : 'Get Consultation'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
