import React from 'react';
import { useApp } from '../context/AppContext';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const OfferPage: React.FC = () => {
  const { language } = useApp();

  return (
    <div id="offer-page-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      <section className="bg-[#0B1F3A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold">
            {language === 'RU' ? 'Публичный договор-оферта' : 'Terms of Service'}
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            {language === 'RU' ? 'Действует с 1 июля 2026 года' : 'Active: July 1, 2026'}
          </p>
        </div>
      </section>

      <Breadcrumbs />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 bg-white border border-slate-100 p-8 rounded-2xl shadow-sm text-xs sm:text-sm text-slate-600 space-y-6 leading-relaxed">
        <h2 className="text-base font-extrabold text-[#0B1F3A] border-b border-slate-100 pb-2">
          {language === 'RU' ? '1. Предмет договора' : '1. Subject'}
        </h2>
        <p>
          {language === 'RU'
            ? 'Данный документ представляет собой официальное предложение образовательной консалтинговой компании English Global оказать услуги по подбору учебных заведений в США, подготовке досье документов и обучению прохождения визового интервью.'
            : 'English Global contracts with target students to build clean academic dossiers.'}
        </p>

        <h2 className="text-base font-extrabold text-[#0B1F3A] border-b border-slate-100 pb-2">
          {language === 'RU' ? '2. Порядок расчетов' : '2. Payment rules'}
        </h2>
        <p>
          {language === 'RU'
            ? 'Оплата услуг производится согласно выбранным пакетам в тенге. Оплата консульских сборов (Visa Fee, SEVIS) оплачивается клиентом самостоятельно напрямую государственным органам США.'
            : 'All fees are calculated transparently and contractually.'}
        </p>
      </main>
    </div>
  );
};
