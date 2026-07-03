import React from 'react';
import { useApp } from '../context/AppContext';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const PrivacyPage: React.FC = () => {
  const { language } = useApp();

  return (
    <div id="privacy-page-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      <section className="bg-[#0B1F3A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold">
            {language === 'RU' ? 'Политика конфиденциальности' : 'Privacy Policy'}
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            {language === 'RU' ? 'Редакция от 1 июля 2026 года' : 'Last update: July 1, 2026'}
          </p>
        </div>
      </section>

      <Breadcrumbs />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 bg-white border border-slate-100 p-8 rounded-2xl shadow-sm text-xs sm:text-sm text-slate-600 space-y-6 leading-relaxed">
        <h2 className="text-base font-extrabold text-[#0B1F3A] border-b border-slate-100 pb-2">
          {language === 'RU' ? '1. Общие положения' : '1. Overview'}
        </h2>
        <p>
          {language === 'RU'
            ? 'Настоящая Политика конфиденциальности описывает правила сбора, хранения и обработки персональных данных, предоставленных пользователями при использовании веб-сайта English Global.'
            : 'This Privacy Policy regulates the details collected from students during application audits.'}
        </p>

        <h2 className="text-base font-extrabold text-[#0B1F3A] border-b border-slate-100 pb-2">
          {language === 'RU' ? '2. Собираемые данные' : '2. Collected data'}
        </h2>
        <p>
          {language === 'RU'
            ? 'Мы собираем только ту информацию, которая необходима для оказания консультационных услуг: имя абитуриента, номер телефона (WhatsApp), предпочитаемый город обучения, уровень английского языка (IELTS) и академические оценки (GPA).'
            : 'We only save target contact information (Name, WhatsApp number) and academic metrics (IELTS targets, current GPA).'}
        </p>

        <h2 className="text-base font-extrabold text-[#0B1F3A] border-b border-slate-100 pb-2">
          {language === 'RU' ? '3. Использование информации' : '3. Processing details'}
        </h2>
        <p>
          {language === 'RU'
            ? 'Все персональные данные используются исключительно для связи с абитуриентом, подбора подходящих университетов и организации визового трека. Мы гарантируем, что собранные сведения никогда не передаются сторонним организациям без вашего явного письменного согласия.'
            : 'No details are ever distributed or forwarded to third-party brokers without formal consent.'}
        </p>
      </main>
    </div>
  );
};
