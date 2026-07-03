import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockArticles } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Clock, ArrowRight, ShieldAlert } from 'lucide-react';

export const ArticleCatalog: React.FC = () => {
  const { language } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Все');

  const categories = ['Все', 'Виза США', 'Поступление', 'IELTS', 'Жизнь в США'];

  const filteredArticles = mockArticles.filter((art) => {
    const matchesSearch = 
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      (art.excerpt && art.excerpt.toLowerCase().includes(search.toLowerCase())) ||
      (art.titleEn && art.titleEn.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = 
      activeCategory === 'Все' || 
      art.category === activeCategory ||
      art.categoryEn === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div id="articles-catalog-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'База знаний English Global' : 'Educational Blog & Guides'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Эксклюзивные статьи, пошаговые инструкции и лайфхаки от наших визовых экспертов. Узнайте всё о заполнении формы DS-160, подготовке к IELTS и обучении в Америке.'
              : 'Our verified wiki and strategy guides regarding F-1 Visa preparation, IELTS targets, and scholarship letters.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar categories */}
        <aside className="lg:col-span-3 space-y-6 text-left">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider mb-4 border-b border-slate-50 pb-2">
              {language === 'RU' ? 'Разделы блога' : 'Categories'}
            </h3>
            <div className="space-y-1 text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg font-bold cursor-pointer transition-all ${
                    activeCategory === cat
                      ? 'bg-[#2457A6] text-white shadow-sm shadow-[#2457A6]/10'
                      : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  {cat === 'Все' ? (language === 'RU' ? 'Все статьи' : 'All Articles') : cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Article results column */}
        <section className="lg:col-span-9 space-y-6">
          {/* Search container */}
          <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'RU' ? 'Поиск статей по названию или содержанию...' : 'Search guides by keywords...'}
              className="w-full bg-transparent focus:outline-none text-sm text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Grid listing */}
          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center max-w-md mx-auto shadow-sm">
              <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-base font-bold text-[#0B1F3A]">{language === 'RU' ? 'Статьи не найдены' : 'No articles match'}</h3>
              <button onClick={() => { setSearch(''); setActiveCategory('Все'); }} className="mt-4 text-xs font-bold text-[#2457A6] hover:underline cursor-pointer">
                {language === 'RU' ? 'Сбросить поиск' : 'Clear filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative aspect-video bg-slate-100 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#D93A45] text-white text-[9px] uppercase font-bold px-2.5 py-1 rounded">
                        {language === 'RU' ? article.category : (article.categoryEn || article.category)}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold mb-2">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{language === 'RU' ? article.readingTime : (article.readingTimeEn || article.readingTime)}</span>
                        <span>•</span>
                        <span>{article.date}</span>
                      </div>

                      <h3 className="text-base font-extrabold text-[#0B1F3A] mb-2 leading-snug group-hover:text-[#2457A6] transition-colors line-clamp-2">
                        {language === 'RU' ? article.title : (article.titleEn || article.title)}
                      </h3>

                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {language === 'RU' ? article.excerpt : (article.excerptEn || article.excerpt)}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-bold">
                      {language === 'RU' ? 'Автор: Куратор' : 'By Advisor'}
                    </span>
                    <Link
                      to={`/articles/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#2457A6] hover:text-[#1a407d]"
                    >
                      <span>{language === 'RU' ? 'Читать' : 'Read'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
