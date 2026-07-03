import React from 'react';
import { useApp } from '../context/AppContext';
import { mockPackages, mockFAQ } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Send, ShieldCheck, Clock } from 'lucide-react';

export const PackagesPage: React.FC = () => {
  const { language, addRequest } = useApp();
  const navigate = useNavigate();

  const handleApply = (packageName: string) => {
    addRequest({
      name: `Заявка на пакет: ${packageName}`,
      phone: 'Заявка с сайта',
      city: 'Алматы',
      communicationMethod: 'WhatsApp'
    });
  };

  const handleConsult = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;

    if (!name || !phone) return;

    addRequest({
      name,
      phone,
      city: 'Алматы',
      communicationMethod: 'WhatsApp'
    });
    e.currentTarget.reset();
  };

  return (
    <div id="packages-page-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'Стоимость услуг и пакеты' : 'Pricing & Service Packages'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Прозрачные тарифы без скрытых переплат. Выберите оптимальный уровень профессиональной поддержки — от точечной подготовки к визовому собеседованию до полного кураторского сопровождения.'
              : 'Our clear, upfront consultation packages tailored for community college transfers, degree selections, or visa bootcamps.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {mockPackages.map((pack) => (
            <div
              key={pack.id}
              className={`bg-white rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                pack.recommended 
                  ? 'border-blue-600 ring-4 ring-blue-50 shadow-lg relative md:-translate-y-3' 
                  : 'border-slate-100 shadow-sm hover:shadow-md'
              }`}
            >
              {pack.recommended && (
                <span className="absolute -top-3 left-6 bg-red-600 text-white text-[9px] uppercase font-extrabold tracking-widest px-3 py-1 rounded-full">
                  {language === 'RU' ? 'Популярный выбор' : 'Recommended'}
                </span>
              )}

              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A] mb-1">
                  {language === 'RU' ? pack.name : (pack.nameEn || pack.name)}
                </h3>
                <p className="text-xs text-slate-400 mb-4 h-12 line-clamp-3">
                  {language === 'RU' ? pack.description : (pack.descriptionEn || pack.description)}
                </p>

                <div className="mb-6 pt-4 border-t border-slate-50">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                    {language === 'RU' ? 'СТОИМОСТЬ ПАКЕТА:' : 'PACKAGE COST:'}
                  </span>
                  <span className="text-2.5xl font-extrabold text-[#0B1F3A]">
                    {language === 'RU' ? pack.price : (pack.priceEn || pack.price)}
                  </span>
                </div>

                <ul className="space-y-3 text-xs text-slate-600 mb-8 border-t border-slate-50 pt-6">
                  {(language === 'RU' ? pack.services : (pack.servicesEn || pack.services)).map((srv, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleApply(pack.name)}
                className={`w-full py-3 font-bold text-xs rounded-xl text-center transition-all cursor-pointer ${
                  pack.recommended
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-[#0B1F3A] border border-slate-200'
                }`}
              >
                {language === 'RU' ? 'Оформить заявку' : 'Enroll Package'}
              </button>
            </div>
          ))}
        </div>

        {/* What is included in ALL packages */}
        <section className="mt-20 bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
          <h2 className="text-lg font-extrabold text-[#0B1F3A] mb-6 border-b border-slate-50 pb-3">
            {language === 'RU' ? 'Что входит в КАЖДЫЙ пакет услуг?' : 'What is Included in Every Service package?'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Оценка визовых рисков и шансов', desc: 'Наши кураторы детально изучают вашу ситуацию (связи с родиной, историю поездок) для предотвращения отказов.' },
              { title: 'Доступ в Личный кабинет студента', desc: 'Удобная платформа со всеми дедлайнами, статусом готовности документов и контактами вашего эксперта.' },
              { title: 'Информационная поддержка 24/7', desc: 'Мы на связи с вами и вашими родителями на протяжении всего процесса подготовки до вылета.' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#0B1F3A]">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Refund & Guarantee disclaimer */}
        <section className="mt-12 bg-red-50/50 border border-red-100 rounded-2xl p-6 flex flex-col md:flex-row items-start gap-4">
          <Clock className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-xs text-red-800 uppercase tracking-wider">
              {language === 'RU' ? 'ПОЛНАЯ ПРОЗРАЧНОСТЬ И ОТВЕТСТВЕННОСТЬ' : 'CONTRACTUAL SUCCESS GUARANTEES'}
            </h4>
            <p className="text-xs text-red-700 leading-relaxed">
              {language === 'RU'
                ? 'Мы гарантируем соблюдение всех сроков и высочайшее качество сборки документов. Пожалуйста, обратите внимание: консульский сбор посольства США ($185) и сбор SEVIS ($350) оплачиваются студентом самостоятельно и не входят в стоимость наших пакетов.'
                : 'Please note: Embassy visa application fees ($185) and SEVIS fees ($350) are paid directly to the US government and are not included in consulting packages.'}
            </p>
          </div>
        </section>

        {/* Quick Consultation CTA */}
        <section className="mt-20">
          <div className="bg-[#0B1F3A] rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7">
                <span className="text-xs uppercase font-extrabold tracking-widest text-red-500">
                  {language === 'RU' ? 'Индивидуальный подбор' : 'Expert Counsel'}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
                  {language === 'RU' ? 'Нужна помощь в выборе тарифа?' : 'Unsure which package fits your targets?'}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {language === 'RU'
                    ? 'Заполните быструю форму — мы свяжемся с вами в течение 15 минут для бесплатного разбора вашего кейса.'
                    : 'Get a zero-cost consultation regarding your profile options.'}
                </p>
              </div>

              <form onSubmit={handleConsult} className="lg:col-span-5 bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3 text-slate-800">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={language === 'RU' ? 'Ваше имя' : 'Your name'}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+7 (707) 123-4567"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                >
                  {language === 'RU' ? 'Подобрать тариф' : 'Contact Consultant'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
