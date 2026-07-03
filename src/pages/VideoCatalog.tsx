import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { VideoStory } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  Search, Play, RefreshCw, SlidersHorizontal, Calendar, Eye, 
  Tv, Film, Grid, List, Compass, BookOpen 
} from 'lucide-react';

export const VideoCatalog: React.FC = () => {
  const { language, videos, setActiveVideo } = useApp();
  
  // State for search and filters
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Все');
  const [activeProgram, setActiveProgram] = useState('Все');
  const [activeFormat, setActiveFormat] = useState('Все'); // 'Все' | 'horizontal' | 'vertical'
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('newest');
  
  // Demonstration states
  const [isLoading, setIsLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);

  // Trigger loading skeleton simulation when filters change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [search, activeCategory, activeProgram, activeFormat, sortBy]);

  // Categories list
  const categories = [
    'Все',
    'Получили визу',
    'Поступили в университет',
    'Уже учатся в США',
    'Отзывы родителей',
    'Подготовка к собеседованию',
    'Жизнь в США',
    'Советы экспертов'
  ];

  const programs = [
    'Все',
    'Бакалавриат',
    'Магистратура',
    'Языковые программы',
    'Community College',
    'Foundation',
    'Летние программы'
  ];

  // Apply filters
  const filteredVideos = videos.filter((video) => {
    // Search match
    const matchesSearch = 
      video.title.toLowerCase().includes(search.toLowerCase()) ||
      (video.titleEn && video.titleEn.toLowerCase().includes(search.toLowerCase())) ||
      video.studentName.toLowerCase().includes(search.toLowerCase()) ||
      video.university.toLowerCase().includes(search.toLowerCase()) ||
      video.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));

    // Category match
    const matchesCategory = 
      activeCategory === 'Все' || 
      video.tags.includes(activeCategory);

    // Program match
    const matchesProgram = 
      activeProgram === 'Все' || 
      video.tags.includes(activeProgram) || 
      video.program.toLowerCase().includes(activeProgram.toLowerCase());

    // Format match
    const matchesFormat = 
      activeFormat === 'Все' || 
      video.orientation === activeFormat;

    return matchesSearch && matchesCategory && matchesProgram && matchesFormat;
  });

  // Apply sorting
  const sortedVideos = [...filteredVideos].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return b.views - a.views;
    }
  });

  // Reset all filters
  const handleReset = () => {
    setSearch('');
    setActiveCategory('Все');
    setActiveProgram('Все');
    setActiveFormat('Все');
    setSortBy('newest');
    setVisibleCount(8);
  };

  const loadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  return (
    <div id="video-catalog-wrapper" className="bg-[#F8FAFC] pb-24">
      {/* Hero Header */}
      <section className="bg-[#0B1F3A] text-white py-12 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'Видеоистории студентов' : 'Student Success Stories'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Каталог честных рассказов казахстанских студентов об их пути к обучению в США. Только реальные люди, подлинные кейсы и полезные советы.'
              : 'Our interactive directory of video guides, embassy debriefs, and campus diaries directly from our alumni.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Featured Video Section */}
        {videos.length > 0 && !search && activeCategory === 'Все' && activeProgram === 'Все' && (
          <section className="mb-12 text-left">
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-0">
              <div className="lg:col-span-7 bg-black aspect-video relative flex items-center justify-center">
                <img
                  src={videos[0].thumbnail}
                  alt={videos[0].title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button
                  onClick={() => setActiveVideo(videos[0])}
                  className="relative z-10 w-16 h-16 rounded-full bg-[#2457A6] hover:bg-[#1a407d] text-white flex items-center justify-center shadow-xl cursor-pointer hover:scale-105 transition-transform"
                >
                  <Play className="w-6 h-6 fill-current ml-1" />
                </button>
                <span className="absolute bottom-4 right-4 text-xs font-mono bg-slate-900/90 text-slate-200 px-2.5 py-1 rounded">
                  {videos[0].duration}
                </span>
                <span className="absolute top-4 left-4 bg-[#D93A45] text-white text-[10px] uppercase font-extrabold tracking-widest px-3 py-1 rounded-full">
                  {language === 'RU' ? 'Главная история' : 'Featured Story'}
                </span>
              </div>

              <div className="lg:col-span-5 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
                      {videos[0].visaType}
                    </span>
                    <span className="text-xs text-slate-400">• {videos[0].date}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#0B1F3A] mb-3 leading-snug">
                    {language === 'RU' ? videos[0].title : (videos[0].titleEn || videos[0].title)}
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    {language === 'RU' ? videos[0].description : (videos[0].descriptionEn || videos[0].description)}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <div>
                    <span className="text-slate-400 block font-normal text-[10px] uppercase tracking-wider">
                      {language === 'RU' ? 'Студент:' : 'Student Name:'}
                    </span>
                    <span className="text-[#0B1F3A] font-bold text-sm">
                      {language === 'RU' ? videos[0].studentName : (videos[0].studentNameEn || videos[0].studentName)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-normal text-[10px] uppercase tracking-wider text-right">
                      {language === 'RU' ? 'Университет:' : 'Target School:'}
                    </span>
                    <span className="text-slate-800 text-xs">
                      {videos[0].university.split(' (')[0]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Filter Bar */}
        <section className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm text-left mb-8 space-y-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={language === 'RU' ? 'Поиск по имени, вузу, специальности...' : 'Search by name, school, tags...'}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Formatting & Sorting Controls */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
              {/* Orientation Format */}
              <div className="flex items-center gap-1.5 bg-slate-50 p-1 border border-slate-200 rounded-lg text-xs font-semibold">
                <button
                  onClick={() => setActiveFormat('Все')}
                  className={`px-2.5 py-1.5 rounded-md transition-colors ${activeFormat === 'Все' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  {language === 'RU' ? 'Все' : 'All'}
                </button>
                <button
                  onClick={() => setActiveFormat('horizontal')}
                  className={`px-2.5 py-1.5 rounded-md transition-colors flex items-center gap-1 ${activeFormat === 'horizontal' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  title="Widescreen Videos"
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>{language === 'RU' ? 'Widescreen' : 'Horizontal'}</span>
                </button>
                <button
                  onClick={() => setActiveFormat('vertical')}
                  className={`px-2.5 py-1.5 rounded-md transition-colors flex items-center gap-1 ${activeFormat === 'vertical' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  title="Vertical Stories / Shorts"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>{language === 'RU' ? 'Shorts' : 'Vertical'}</span>
                </button>
              </div>

              {/* Sorting option */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'popular')}
                className="px-3 py-2 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="newest">{language === 'RU' ? 'Сначала новые' : 'Newest First'}</option>
                <option value="popular">{language === 'RU' ? 'Сначала популярные' : 'Most Popular'}</option>
              </select>

              {/* Reset button */}
              <button
                onClick={handleReset}
                className="p-2.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors cursor-pointer"
                title="Сбросить все фильтры"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Categories chips scroll */}
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">
              {language === 'RU' ? 'Категории историй:' : 'Filter by category:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                    activeCategory === cat
                      ? 'bg-[#2457A6] text-white shadow-sm shadow-blue-500/20'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-950 border border-slate-200/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Program filter dropdowns */}
          <div className="pt-4 border-t border-slate-50 flex flex-wrap gap-3 items-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              {language === 'RU' ? 'По образовательной программе:' : 'Academic path:'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {programs.map((prog) => (
                <button
                  key={prog}
                  onClick={() => setActiveProgram(prog)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                    activeProgram === prog
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-100'
                  }`}
                >
                  {prog}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Filter Chips display */}
        {(activeCategory !== 'Все' || activeProgram !== 'Все' || activeFormat !== 'Все' || search) && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-left">
            <span className="text-xs font-medium text-slate-400 mr-1">
              {language === 'RU' ? 'Выбранные фильтры:' : 'Active Filters:'}
            </span>
            {search && (
              <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                "{search}"
              </span>
            )}
            {activeCategory !== 'Все' && (
              <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                {activeCategory}
              </span>
            )}
            {activeProgram !== 'Все' && (
              <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                {activeProgram}
              </span>
            )}
            {activeFormat !== 'Все' && (
              <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                {activeFormat === 'horizontal' ? 'Widescreen' : 'Shorts / Vertical'}
              </span>
            )}
            <button
              onClick={handleReset}
              className="text-xs text-red-500 font-bold hover:underline ml-1"
            >
              {language === 'RU' ? 'Очистить всё' : 'Clear All'}
            </button>
          </div>
        )}

        {/* Video Grid */}
        {isLoading ? (
          /* Loading Skeletons */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[400px]">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-xl overflow-hidden p-4 space-y-4 animate-pulse text-left">
                <div className="aspect-video bg-slate-200 rounded-lg" />
                <div className="h-4 bg-slate-200 rounded w-1/3" />
                <div className="h-6 bg-slate-200 rounded" />
                <div className="h-4 bg-slate-200 rounded w-5/6" />
                <div className="h-8 bg-slate-200 rounded pt-3 border-t border-slate-100" />
              </div>
            ))}
          </div>
        ) : sortedVideos.length === 0 ? (
          /* Empty State */
          <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center max-w-xl mx-auto shadow-sm">
            <SlidersHorizontal className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#0B1F3A]">
              {language === 'RU' ? 'Ничего не найдено' : 'No Stories Found'}
            </h3>
            <p className="text-xs text-slate-500 mt-2">
              {language === 'RU'
                ? 'К сожалению, видео по вашему запросу не найдены. Попробуйте изменить фильтры или сбросить их.'
                : 'Try adjusting your search keywords, clearing categories, or selecting another format.'}
            </p>
            <button
              onClick={handleReset}
              className="mt-6 px-4 py-2 bg-[#0B1F3A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
            >
              {language === 'RU' ? 'Сбросить фильтры' : 'Reset All Filters'}
            </button>
          </div>
        ) : (
          /* Result Grid */
          <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {sortedVideos.slice(0, visibleCount).map((video) => {
                const isVertical = video.orientation === 'vertical';
                return (
                  <div
                    key={video.id}
                    id={`catalog-video-card-${video.id}`}
                    className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:border-slate-200 hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="relative aspect-video bg-black overflow-hidden flex items-center justify-center">
                      <img
                        src={video.thumbnail}
                        alt={video.studentName}
                        className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      
                      {/* Play Button */}
                      <button
                        onClick={() => setActiveVideo(video)}
                        className="relative z-10 w-11 h-11 rounded-full bg-[#2457A6] hover:bg-[#1a407d] text-white flex items-center justify-center shadow-lg cursor-pointer group-hover:scale-110 transition-transform"
                      >
                        <Play className="w-4.5 h-4.5 fill-current ml-0.5" />
                      </button>

                      {/* Video Format Chip */}
                      <span className="absolute top-2.5 left-2.5 text-[9px] uppercase font-extrabold tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded shadow">
                        {video.visaType}
                      </span>

                      {/* Duration */}
                      <span className="absolute bottom-2.5 right-2.5 text-[9px] font-mono bg-slate-950/80 px-2 py-0.5 rounded text-slate-300">
                        {video.duration}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Category tag */}
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-extrabold text-[#2457A6] uppercase tracking-widest">
                            {video.tags[0]}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {video.date}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-[#0B1F3A] mb-2 leading-snug line-clamp-2 group-hover:text-[#2457A6] transition-colors">
                          {language === 'RU' ? video.title : (video.titleEn || video.title)}
                        </h3>

                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                          {language === 'RU' ? video.excerpt : (video.excerptEn || video.excerpt)}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] text-slate-500">
                        <div>
                          <span className="text-slate-400 block text-[9px] uppercase">
                            {language === 'RU' ? 'Студент' : 'Student'}
                          </span>
                          <span className="font-bold text-slate-700">
                            {language === 'RU' ? video.studentName : (video.studentNameEn || video.studentName)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-slate-400 block text-[9px] uppercase">
                            {language === 'RU' ? 'Вуз' : 'School'}
                          </span>
                          <span className="font-semibold text-slate-600 truncate max-w-[120px] block">
                            {video.university.split(' (')[0]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Load More Button */}
            {sortedVideos.length > visibleCount && (
              <div className="text-center">
                <button
                  onClick={loadMore}
                  className="px-6 py-3 bg-[#0B1F3A] hover:bg-slate-800 text-white font-extrabold text-xs rounded-lg shadow-sm hover:shadow transition-colors cursor-pointer"
                >
                  {language === 'RU' ? 'Показать еще' : 'Load More Stories'}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
