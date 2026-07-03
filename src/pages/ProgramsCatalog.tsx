import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockPrograms, mockFAQ } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Check, ArrowRight, Layers, DollarSign, Clock, 
  HelpCircle, ChevronDown, Award, Briefcase, Sparkles 
} from 'lucide-react';

export const ProgramsCatalog: React.FC = () => {
  const { language, addRequest } = useApp();
  const navigate = useNavigate();
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  // FAQ filtered for admissions/programs
  const programFAQ = mockFAQ.filter((f) => f.category === 'Admission' || f.category === 'IELTS и TOEFL' || f.category === 'Документы');

  // Consultation handler
  const handleConsult = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;

    if (!name || !phone) return;

    addRequest({
      name,
      phone,
      city: 'Астана',
      communicationMethod: 'WhatsApp'
    });
    e.currentTarget.reset();
  };

  return (
    <div id="programs-catalog-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Hero Header */}
      <section className="bg-[#0B1F3A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'Образовательные программы' : 'US Academic Programs'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Выберите оптимальный формат обучения в США. Мы подберем языковую школу, колледж или классический университет с учетом вашего бюджета, уровня знаний и долгосрочных планов.'
              : 'End-to-end guidance for English learning schools, guaranteed community college transfers, and direct Bachelor/Master applications.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Programs Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockPrograms.map((program) => (
            <div
              key={program.id}
              id={`prog-card-${program.id}`}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md hover:border-slate-200 transition-all flex flex-col justify-between group"
            >
              {/* Image banner */}
              <div className="relative aspect-video bg-slate-100 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 bg-[#0B1F3A] text-white text-[10px] font-bold px-2.5 py-1 rounded">
                  {language === 'RU' ? program.duration : (program.durationEn || program.duration)}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#0B1F3A] mb-2 leading-snug group-hover:text-[#2457A6] transition-colors">
                    {language === 'RU' ? program.name : (program.nameEn || program.name)}
                  </h3>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed line-clamp-3">
                    {language === 'RU' ? program.description : (program.descriptionEn || program.description)}
                  </p>

                  <div className="space-y-2 border-t border-slate-50 pt-4 mb-6">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Clock className="w-4 h-4 text-[#2457A6] shrink-0" />
                      <span className="font-bold">{language === 'RU' ? 'Для кого:' : 'Audience:'}</span>
                      <span className="truncate max-w-[180px]">{language === 'RU' ? program.targetAudience : (program.targetAudienceEn || program.targetAudience)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <DollarSign className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-bold">{language === 'RU' ? 'Стоимость:' : 'Est. Tuition:'}</span>
                      <span className="truncate max-w-[180px]">{language === 'RU' ? program.estimatedCost : (program.estimatedCostEn || program.estimatedCost)}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D93A45]">
                    F-1 VISA ELIGIBLE
                  </span>
                  <Link
                    to={`/programs/${program.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2457A6] hover:text-[#1a407d] hover:underline"
                  >
                    <span>{language === 'RU' ? 'Подробнее' : 'Learn details'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Matrix Section */}
        <section className="mt-20 bg-white rounded-2xl border border-slate-100 p-8 shadow-sm overflow-hidden">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600">
              {language === 'RU' ? 'Какая программа вам подходит?' : 'Program Selection Matrix'}
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B1F3A] mt-1.5">
              {language === 'RU' ? 'Сравнение образовательных путей' : 'Pathways Side-by-Side Comparison'}
            </h2>
            <p className="text-slate-500 text-xs mt-1.5">
              {language === 'RU'
                ? 'Сравните ключевые параметры различных образовательных вариантов в США, чтобы принять взвешенное решение.'
                : 'Analyze requirements, cost envelopes, and graduation options before submitting applications.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-600 border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="p-4 font-bold text-slate-700">{language === 'RU' ? 'Параметр' : 'Parameter'}</th>
                  <th className="p-4 font-bold text-slate-700">{language === 'RU' ? 'Языковые курсы' : 'Language'}</th>
                  <th className="p-4 font-bold text-slate-700">{language === 'RU' ? 'Колледж (2+2)' : 'College (2+2)'}</th>
                  <th className="p-4 font-bold text-slate-700">{language === 'RU' ? 'Бакалавриат' : 'Bachelor'}</th>
                  <th className="p-4 font-bold text-slate-700">{language === 'RU' ? 'Магистратура' : 'Master'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 font-bold text-slate-800">{language === 'RU' ? 'Продолжительность' : 'Duration'}</td>
                  <td className="p-4">2-48 {language === 'RU' ? 'недель' : 'weeks'}</td>
                  <td className="p-4">2 + 2 {language === 'RU' ? 'года' : 'years'}</td>
                  <td className="p-4">4 {language === 'RU' ? 'года' : 'years'}</td>
                  <td className="p-4">1.5 - 2 {language === 'RU' ? 'года' : 'years'}</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">{language === 'RU' ? 'Требования IELTS' : 'IELTS Requirements'}</td>
                  <td className="p-4">{language === 'RU' ? 'Не требуется' : 'Not required'}</td>
                  <td className="p-4">5.0 - 5.5</td>
                  <td className="p-4">6.0 - 6.5</td>
                  <td className="p-4">6.5 - 7.5</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">{language === 'RU' ? 'Примерная стоимость' : 'Average Tuition'}</td>
                  <td className="p-4">от $1,000 / мес</td>
                  <td className="p-4">$9,500 - $13,000 / год</td>
                  <td className="p-4">$15,000 - $45,000 / год</td>
                  <td className="p-4">$18,000 - $50,000 / год</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">{language === 'RU' ? 'Возможность работы' : 'Working Rights'}</td>
                  <td className="p-4">{language === 'RU' ? 'Нет' : 'No'}</td>
                  <td className="p-4">CPT / OPT (1 {language === 'RU' ? 'год' : 'year'})</td>
                  <td className="p-4">CPT / OPT (1-3 {language === 'RU' ? 'года' : 'years'})</td>
                  <td className="p-4">CPT / OPT (1-3 {language === 'RU' ? 'года' : 'years'})</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">{language === 'RU' ? 'Шанс на стипендию' : 'Scholarship Chances'}</td>
                  <td className="p-4">{language === 'RU' ? 'Минимальный' : 'Minimal'}</td>
                  <td className="p-4">{language === 'RU' ? 'Небольшой' : 'Low'}</td>
                  <td className="p-4">{language === 'RU' ? 'Высокий' : 'High'}</td>
                  <td className="p-4">{language === 'RU' ? 'Высокий (влияет GRE)' : 'High (GRE affects)'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* "Как выбрать программу" section */}
        <section className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
          <div className="space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 block">
              {language === 'RU' ? 'Инструкция по выбору' : 'How to Choose Your Path'}
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B1F3A]">
              {language === 'RU' ? 'С чего начать планирование обучения?' : 'Where Should You Start Planning?'}
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              {language === 'RU'
                ? 'Выбор образовательной программы — это решение, определяющее вашу карьеру на годы вперед. Мы рекомендуем опираться на 3 главных фактора:'
                : 'Choosing a path determines your long-term F-1 visa approvals and career OPT tracks. Consider these main markers:'}
            </p>

            <div className="space-y-4">
              {[
                { title: '1. Ваши текущие оценки и уровень языка', desc: 'Если у вас IELTS ниже 5.5, лучше начать с языковой школы в Бостоне или Бостонского Pathway. Если оценки высокие (GPA 3.5+) — можно претендовать на прямую подачу с хорошей стипендией.' },
                { title: '2. Финансовые возможности семьи', desc: 'Бюджетный вариант — комьюнити-колледж «2+2» в Сиэтле (Green River) за $10,500 в год. Элитный вариант — Нью-Йоркский университет (NYU) с бюджетом от $58,000 в год.' },
                { title: '3. Конечные иммиграционные и карьерные планы', desc: 'Для получения права работы на 3 года (STEM OPT) лучше выбирать технические специальности на бакалавриате или магистратуре.' }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-sm text-[#0B1F3A]">{item.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto max-w-md lg:max-w-none">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
              alt="Students talking on campus"
              className="rounded-2xl shadow-xl object-cover aspect-[4/3] border border-slate-100"
            />
          </div>
        </section>

        {/* FAQ Area */}
        <section className="mt-20 text-left max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-[#0B1F3A] mb-8 text-center">
            {language === 'RU' ? 'Вопросы о программах и зачислении' : 'Program Admission FAQ'}
          </h2>

          <div className="space-y-4">
            {programFAQ.map((faq) => {
              const isOpened = openFAQ === faq.id;
              return (
                <div key={faq.id} className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFAQ(isOpened ? null : faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 font-bold text-sm text-[#0B1F3A] hover:bg-slate-50 transition-colors text-left"
                  >
                    <span>{language === 'RU' ? faq.question : (faq.questionEn || faq.question)}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpened ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpened && (
                    <div className="px-6 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-50">
                      {language === 'RU' ? faq.answer : (faq.answerEn || faq.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="mt-20">
          <div className="bg-[#0B1F3A] rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#D93A45]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#D93A45]">
                  {language === 'RU' ? 'Индивидуальный подбор за 1 день' : 'Custom Shortlist in 24 Hours'}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
                  {language === 'RU' ? 'Не уверены, какую траекторию выбрать?' : 'Unsure Which Pathway Fits Your Profile?'}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {language === 'RU'
                    ? 'Заполните быструю форму — наши консультанты проведут бесплатный разбор ваших шансов на зачисление и стипендию.'
                    : 'Submit your current grades and language scores to get a custom roadmap from our founder.'}
                </p>
              </div>

              <form onSubmit={handleConsult} className="lg:col-span-5 bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={language === 'RU' ? 'Имя' : 'Name'}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+7 (707) 123-4567"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-[#2457A6] hover:bg-[#1a407d] text-white font-bold text-xs rounded-lg transition-colors cursor-pointer shadow-md"
                >
                  {language === 'RU' ? 'Получить расчет траектории' : 'Get Program Assessment'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
