import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { mockUniversities } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, Landmark, MapPin, GraduationCap, DollarSign, 
  SlidersHorizontal, Award, ShieldAlert, CheckCircle2 
} from 'lucide-react';

export const UniversitiesCatalog: React.FC = () => {
  const { language, addRequest } = useApp();
  const navigate = useNavigate();

  // Search and Filter States
  const [search, setSearch] = useState('');
  const [activeState, setActiveState] = useState('Все');
  const [hasScholarship, setHasScholarship] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'tuition-low' | 'tuition-high'>('name');

  // Loading indicator for interactive demonstration
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setIsRefreshing(true);
    const timer = setTimeout(() => {
      setIsRefreshing(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [search, activeState, hasScholarship, sortBy]);

  // Unique list of states in our database
  const statesList = ['Все', ...Array.from(new Set(mockUniversities.map(u => u.state)))];

  // Filtering Logic
  const filteredUnis = mockUniversities.filter((uni) => {
    const matchesSearch = 
      uni.name.toLowerCase().includes(search.toLowerCase()) ||
      uni.city.toLowerCase().includes(search.toLowerCase()) ||
      (uni.description && uni.description.toLowerCase().includes(search.toLowerCase()));

    const matchesState = activeState === 'Все' || uni.state === activeState;

    const matchesScholarship = !hasScholarship || (
      uni.scholarship.toLowerCase().includes('стипенд') ||
      uni.scholarship.toLowerCase().includes('грант') ||
      uni.scholarship.toLowerCase().includes('scholarship') ||
      uni.scholarship.toLowerCase().includes('скидк') ||
      uni.scholarshipEn?.toLowerCase().includes('scholarship')
    );

    return matchesSearch && matchesState && matchesScholarship;
  });

  // Sorting Logic
  const sortedUnis = [...filteredUnis].sort((a, b) => {
    // Helper to parse numeric values from string like "$13,500/год" or "$32,000"
    const parsePrice = (priceStr: string) => {
      const num = parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
      return isNaN(num) ? 0 : num;
    };

    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'tuition-low') {
      return parsePrice(a.tuition) - parsePrice(b.tuition);
    } else {
      return parsePrice(b.tuition) - parsePrice(a.tuition);
    }
  });

  const handleReset = () => {
    setSearch('');
    setActiveState('Все');
    setHasScholarship(false);
    setSortBy('name');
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
    <div id="universities-catalog-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'Университеты и колледжи США' : 'US Partner Universities'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Наши сертифицированные соглашения с государственными университетами, престижными частными школами и комьюнити-колледжами гарантируют быстрое зачисление и высокие шансы на получение финансовой помощи.'
              : 'Our extensive list of partner schools directly accepting students from Central Asia, offering unique funding routes.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Filters Sidebar (Left Column) */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <span className="text-sm font-extrabold text-[#0B1F3A] flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-[#2457A6]" />
                <span>{language === 'RU' ? 'Фильтры' : 'Filters'}</span>
              </span>
              <button
                onClick={handleReset}
                className="text-xs text-[#D93A45] font-bold hover:underline cursor-pointer"
              >
                {language === 'RU' ? 'Сбросить' : 'Reset'}
              </button>
            </div>

            {/* State filter */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {language === 'RU' ? 'Штат США' : 'US State'}
              </label>
              <select
                value={activeState}
                onChange={(e) => setActiveState(e.target.value)}
                className="w-full px-3 py-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#2457A6] focus:ring-1 focus:ring-blue-100 transition-all"
              >
                {statesList.map((st) => (
                  <option key={st} value={st}>
                    {st === 'Все' ? (language === 'RU' ? 'Все штаты' : 'All States') : st}
                  </option>
                ))}
              </select>
            </div>

            {/* Scholarship Checkbox */}
            <div className="flex items-center gap-2.5 pt-2">
              <input
                type="checkbox"
                id="scholarship-cb"
                checked={hasScholarship}
                onChange={(e) => setHasScholarship(e.target.checked)}
                className="rounded text-[#2457A6] focus:ring-[#2457A6]"
              />
              <label htmlFor="scholarship-cb" className="text-xs font-bold text-slate-600 cursor-pointer">
                {language === 'RU' ? 'Доступны стипендии / гранты' : 'Scholarships available'}
              </label>
            </div>

            {/* Sorting */}
            <div className="pt-4 border-t border-slate-50">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {language === 'RU' ? 'Сортировка' : 'Sort By'}
              </label>
              <div className="space-y-1.5 text-xs text-slate-600">
                {[
                  { value: 'name', label: 'По названию', labelEn: 'By Alphabet' },
                  { value: 'tuition-low', label: 'Сначала дешевые', labelEn: 'Tuition: Low to High' },
                  { value: 'tuition-high', label: 'Сначала дорогие', labelEn: 'Tuition: High to Low' }
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center gap-2 cursor-pointer py-1">
                    <input
                      type="radio"
                      name="sort-option"
                      value={opt.value}
                      checked={sortBy === opt.value}
                      onChange={() => setSortBy(opt.value as any)}
                      className="text-[#2457A6] focus:ring-[#2457A6]"
                    />
                    <span>{language === 'RU' ? opt.label : opt.labelEn}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Quick contact form card */}
          <div className="bg-gradient-to-br from-[#0B1F3A] to-slate-900 text-white p-6 rounded-2xl shadow-md border border-slate-800">
            <h4 className="text-sm font-bold mb-1">
              {language === 'RU' ? 'Помощь в выборе вуза' : 'Confused by College Options?'}
            </h4>
            <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
              {language === 'RU'
                ? 'Наши кураторы подберут до 3 идеальных университетов согласно вашему GPA и бюджету.'
                : 'Get an expert study shortlist tailored for your budget.'}
            </p>
            <form onSubmit={handleConsult} className="space-y-3">
              <input
                type="text"
                name="name"
                required
                placeholder={language === 'RU' ? 'Ваше имя' : 'Your Name'}
                className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#2457A6]"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="+7 (707) 123-4567"
                className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#2457A6]"
              />
              <button
                type="submit"
                className="w-full py-2 bg-[#2457A6] hover:bg-[#1a407d] text-white font-bold text-xs rounded-lg transition-colors cursor-pointer shadow-md"
              >
                {language === 'RU' ? 'Получить подборку' : 'Get Shortlist'}
              </button>
            </form>
          </div>
        </aside>

        {/* University Catalog Listings (Right Column) */}
        <section className="lg:col-span-9 space-y-6">
          {/* Search bar */}
          <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'RU' ? 'Поиск университета по названию или городу...' : 'Search university by name or location...'}
              className="w-full bg-transparent focus:outline-none text-sm text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Results list */}
          {isRefreshing ? (
            /* Refresh Skeletons */
            <div className="space-y-6 animate-pulse">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 h-48 space-y-4" />
              ))}
            </div>
          ) : sortedUnis.length === 0 ? (
            /* No Results */
            <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center max-w-md mx-auto shadow-sm">
              <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                {language === 'RU' ? 'Вузы не найдены' : 'No Colleges Match'}
              </h3>
              <p className="text-xs text-slate-500 mt-2">
                {language === 'RU'
                  ? 'Попробуйте изменить поисковый запрос или сбросить активные фильтры.'
                  : 'Try typing other keywords or selecting another U.S. State.'}
              </p>
              <button
                onClick={handleReset}
                className="mt-6 px-4 py-2 bg-[#0B1F3A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                {language === 'RU' ? 'Сбросить фильтры' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            /* University Card List */
            <div className="space-y-6">
              {sortedUnis.map((uni) => (
                <div
                  key={uni.id}
                  id={`uni-row-${uni.id}`}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md hover:border-slate-200 transition-all flex flex-col md:flex-row group"
                >
                  {/* Photo area */}
                  <div className="w-full md:w-64 relative min-h-[160px] md:min-h-0 shrink-0 bg-slate-200">
                    <img
                      src={uni.image}
                      alt={uni.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent md:hidden" />
                    <span className="absolute top-3 left-3 bg-[#0B1F3A] text-white text-[9px] uppercase font-bold px-2.5 py-1 rounded">
                      {uni.city}, {uni.state}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-extrabold text-[#D93A45] bg-[#D93A45]/5 border border-[#D93A45]/15 px-2.5 py-0.5 rounded-full uppercase">
                          {language === 'RU' ? uni.scholarship : (uni.scholarshipEn || uni.scholarship)}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-[#0B1F3A] group-hover:text-[#2457A6] transition-colors">
                        {uni.name}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed mt-2 line-clamp-2">
                        {language === 'RU' ? uni.description : (uni.descriptionEn || uni.description)}
                      </p>

                      {/* Small tags list */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {uni.programs.map((p, pIdx) => (
                          <span
                            key={pIdx}
                            className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-semibold rounded"
                          >
                            {p.charAt(0).toUpperCase() + p.slice(1).replace('-', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer values split */}
                    <div className="pt-4 border-t border-slate-50/80 flex flex-wrap gap-4 items-center justify-between mt-6 text-xs font-bold text-slate-700">
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{language === 'RU' ? 'Обучение/год:' : 'Est. Tuition:'}</span>
                        <span className="text-slate-900">{language === 'RU' ? uni.tuition : (uni.tuitionEn || uni.tuition)}</span>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <GraduationCap className="w-4 h-4 text-[#2457A6] shrink-0" />
                        <span>IELTS:</span>
                        <span className="text-slate-600">5.5 - 6.5</span>
                      </div>

                      <Link
                        to={`/universities/${uni.slug}`}
                        className="px-4 py-2 bg-[#2457A6] hover:bg-[#1a407d] text-white font-extrabold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
                      >
                        {language === 'RU' ? 'Посмотреть вуз' : 'View College'}
                      </Link>
                    </div>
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
