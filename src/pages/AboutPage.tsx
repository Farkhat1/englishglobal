import React from 'react';
import { useApp } from '../context/AppContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useNavigate, Link } from 'react-router-dom';
import { Award, ShieldCheck, Users, Landmark, Heart, Sparkles, Send } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { language, addRequest } = useApp();
  const navigate = useNavigate();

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
    <div id="about-page-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'О компании English Global' : 'About English Global'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Мы помогаем талантливой молодежи Казахстана получать первоклассное образование в Соединенных Штатах, гарантируя поддержку на каждом этапе.'
              : 'Our mission is to enable access to global premium high-tier universities across U.S. states.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-20">
        
        {/* Core philosophy split */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 block">
              {language === 'RU' ? 'Наша миссия' : 'Our Mission'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
              {language === 'RU' ? 'Качественное образование — залог успешного будущего' : 'Premium US Education paths'}
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              {language === 'RU'
                ? 'English Global был основан в 2016 году с одной целью — убрать барьеры при поступлении в вузы США. Мы верим, что каждый студент из Казахстана достоин учиться в лучших учебных заведениях Нью-Йорка, Бостона, Сиэтла или Лос-Анджелеса.'
                : 'Since 2016, we have established direct relations with colleges and language networks to provide transparent, risk-free application files.'}
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              {language === 'RU'
                ? 'Мы не просто заполняем визовые анкеты. Мы комплексно прорабатываем профиль абитуриента, повышаем навыки прохождения стрессовых интервью и помогаем полностью адаптироваться в новой стране после приземления.'
                : 'Our rigorous bootcamps prepare candidates for interview questions and academic writeups.'}
            </p>
          </div>

          <div className="relative mx-auto max-w-md lg:max-w-none">
            <img
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
              alt="English Global corporate team"
              className="rounded-2xl shadow-xl object-cover aspect-[4/3] border border-slate-100"
            />
          </div>
        </section>

        {/* Brand Core Values */}
        <section className="space-y-12">
          <div className="max-w-3xl text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 block">
              {language === 'RU' ? 'Наши принципы' : 'Corporate Values'}
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B1F3A] mt-1.5">
              {language === 'RU' ? 'Ценности, которые мы разделяем' : 'How We Deliver Admissions Excellence'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Абсолютная честность',
                desc: 'Мы никогда не придумываем ложные справки и не создаем фиктивные профили. Только безупречно собранные чистые документы, которые гарантируют доверие визовых офицеров.',
                icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />
              },
              {
                title: 'Персональное менторство',
                desc: 'У каждого студента есть сертифицированный куратор, ведущий за руку от выбора вуза до заезда в кампус. Никаких шаблонных ответов — только фокус на ваших интересах.',
                icon: <Heart className="w-6 h-6 text-red-600" />
              },
              {
                title: 'Глубокая экспертиза',
                desc: 'Наши специалисты регулярно проходят обучение в США, лично посещают кампусы партнеров и отслеживают актуальные тренды визовых центров РК в реальном времени.',
                icon: <Sparkles className="w-6 h-6 text-amber-600" />
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm text-left">
                <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-sm font-bold text-[#0B1F3A] mb-3">
                  {language === 'RU' ? value.title : value.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {language === 'RU' ? value.desc : value.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* License & Certification Credentials Section */}
        <section className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-base font-bold text-[#0B1F3A]">
              {language === 'RU' ? 'Сертифицированная деятельность' : 'Certified Education consulting'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {language === 'RU'
                ? 'English Global ведет официальную консалтинговую деятельность. Мы зарегистрированы в РК и имеем долгосрочные прямые договора с американскими образовательными ассоциациями, включая ICEF, NAFSA и ведущие языковые сети США.'
                : 'English Global operates in strict adherence to global admissions standards. Our agents are verified NAFSA and ICEF practitioners.'}
            </p>
            <div className="flex flex-wrap gap-4 pt-4 text-xs font-bold text-[#0B1F3A]">
              <span className="flex items-center gap-1.5">• {language === 'RU' ? 'Лицензия №402-А' : 'License No.402-A'}</span>
              <span className="flex items-center gap-1.5">• ICEF Verified Member</span>
              <span className="flex items-center gap-1.5">• NAFSA International Advisor</span>
            </div>
          </div>
          <div className="lg:col-span-4 bg-slate-50 p-6 rounded-xl border border-slate-100 text-center">
            <Award className="w-10 h-10 text-blue-600 mx-auto mb-3 animate-bounce" />
            <span className="text-2xl font-extrabold text-[#0B1F3A] block">95%</span>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide block mt-1">
              {language === 'RU' ? 'Успешных зачислений и виз' : 'Success visa rate'}
            </span>
          </div>
        </section>

        {/* Bottom CTA Block */}
        <section>
          <div className="bg-[#0B1F3A] rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7">
                <span className="text-xs uppercase font-extrabold tracking-widest text-red-500">
                  {language === 'RU' ? 'Начните ваш путь' : 'Get in Touch'}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
                  {language === 'RU' ? 'Сделайте шаг навстречу обучению в США' : 'Let’s match you with top universities'}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {language === 'RU'
                    ? 'Запишитесь на бесплатную вводную сессию с нашим визовым экспертом сегодня.'
                    : 'Claim your zero-cost academic roadmap right now.'}
                </p>
              </div>

              <form onSubmit={handleConsult} className="lg:col-span-5 bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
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
                  {language === 'RU' ? 'Записаться бесплатно' : 'Book Session'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
