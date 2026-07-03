import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockFAQ } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Search, ChevronDown, HelpCircle, Mail, Phone, MessageSquare } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const { language } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Все');
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  const categories = ['Все', 'Admission', 'Visa F-1', 'IELTS и TOEFL', 'Финансы', 'Адаптация'];

  const filteredFAQ = mockFAQ.filter((item) => {
    const matchesSearch = 
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase()) ||
      (item.questionEn && item.questionEn.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = 
      activeCategory === 'Все' || 
      item.category === activeCategory ||
      (activeCategory === 'Финансы' && item.category === 'Sponsor') ||
      (activeCategory === 'Адаптация' && item.category === 'Adaptation');

    return matchesSearch && matchesCategory;
  });

  return (
    <div id="faq-page-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'Часто задаваемые вопросы' : 'Frequently Asked Questions'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Собрали подробные ответы на популярные вопросы студентов и родителей о процессе поступления в вузы, заполнении документов и прохождении собеседования в посольстве США.'
              : 'Our interactive directory of direct Q&As regarding budget sheets, IELTS wavers, and pre-departure briefs.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column categories & search */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {language === 'RU' ? 'Быстрый поиск' : 'Search FAQ'}
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={language === 'RU' ? 'Введите ключевые слова...' : 'Type keywords...'}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50">
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {language === 'RU' ? 'Тематические разделы' : 'Sections'}
              </span>
              <div className="space-y-1 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg font-bold cursor-pointer transition-all ${
                      activeCategory === cat
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    {cat === 'Все' ? (language === 'RU' ? 'Все вопросы' : 'All Q&As') : cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Support Card */}
          <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 shadow-md border border-slate-800 text-left">
            <h4 className="text-sm font-bold mb-1">
              {language === 'RU' ? 'Не нашли ответ?' : 'Still Need Assistance?'}
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              {language === 'RU'
                ? 'Напишите нашему дежурному визовому консультанту прямо в WhatsApp для мгновенной консультации.'
                : 'Message our support hotline on WhatsApp directly.'}
            </p>
            <a
              href="https://wa.me/77071234567"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-lg flex items-center justify-center gap-1.5 shadow-md transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{language === 'RU' ? 'Написать в WhatsApp' : 'Write to WhatsApp'}</span>
            </a>
          </div>
        </div>

        {/* Right column Accordions listing */}
        <section className="lg:col-span-8 space-y-4">
          {filteredFAQ.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center max-w-md mx-auto shadow-sm">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-base font-bold text-[#0B1F3A]">{language === 'RU' ? 'Вопросы не найдены' : 'No questions match'}</h3>
              <button onClick={() => { setSearch(''); setActiveCategory('Все'); }} className="mt-3 text-xs font-bold text-blue-600 hover:underline">
                {language === 'RU' ? 'Сбросить поиск' : 'Clear search'}
              </button>
            </div>
          ) : (
            filteredFAQ.map((faq) => {
              const isOpened = openFAQ === faq.id;
              return (
                <div
                  key={faq.id}
                  id={`faq-item-${faq.id}`}
                  className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:border-slate-200 transition-all text-left"
                >
                  <button
                    onClick={() => setOpenFAQ(isOpened ? null : faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 font-bold text-sm text-[#0B1F3A] hover:bg-slate-50 transition-colors text-left"
                  >
                    <span>{language === 'RU' ? faq.question : (faq.questionEn || faq.question)}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpened ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpened && (
                    <div className="px-6 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-50 bg-slate-50/20">
                      {language === 'RU' ? faq.answer : (faq.answerEn || faq.answer)}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
};
