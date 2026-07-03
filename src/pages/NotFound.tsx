import React from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  const { language } = useApp();

  return (
    <div id="not-found-page-wrapper" className="min-h-[70vh] bg-[#F8FAFC] flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md bg-white border border-slate-100 rounded-2xl p-8 md:p-10 shadow-sm space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto border border-red-100">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-[#0B1F3A] tracking-tight">404</h1>
          <h2 className="text-base font-extrabold text-[#0B1F3A]">
            {language === 'RU' ? 'Страница не найдена' : 'Page Not Found'}
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            {language === 'RU'
              ? 'К сожалению, запрашиваемая вами страница не существует или была перемещена по новому адресу.'
              : 'The resource you requested is missing or has been relocated.'}
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B1F3A] hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'RU' ? 'Вернуться на главную' : 'Back to Home'}</span>
        </Link>
      </div>
    </div>
  );
};
