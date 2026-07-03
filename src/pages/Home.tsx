import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { mockPrograms, mockUniversities, mockArticles, mockTeam, mockTestimonials, mockFAQ, mockPackages } from '../data/mockData';
import { VideoStory } from '../types';
import { 
  Play, Users, Award, BookOpen, Building, CheckCircle2, 
  ArrowRight, Landmark, Calendar, Clock, ChevronDown, Send, Check
} from 'lucide-react';

export const Home: React.FC = () => {
  const { language, videos, setActiveVideo, addRequest } = useApp();
  const navigate = useNavigate();
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  // Form submission handler
  const handleConsultationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const city = formData.get('city') as string;
    const method = formData.get('method') as 'WhatsApp' | 'Telegram' | 'Phone';

    if (!name || !phone) return;

    addRequest({
      name,
      phone,
      city,
      communicationMethod: method
    });
    e.currentTarget.reset();
  };

  // Featured videos (limit to 4)
  const featuredVideos = videos.slice(0, 4);

  // Filtered universities for showcase (limit to 3)
  const showcasedUniversities = mockUniversities.slice(0, 3);

  // Filtered programs for showcase (limit to 4)
  const showcasedPrograms = mockPrograms.slice(0, 4);

  // Filtered articles (limit to 3)
  const showcasedArticles = mockArticles.slice(0, 3);

  return (
    <div id="home-page-wrapper" className="bg-[#F8FAFC]">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B1F3A] overflow-hidden text-white pt-16 pb-20 md:py-28">
        {/* Background Accent Graphics */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-blue-500 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-red-500 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EAF2FF] border border-blue-200/30 text-xs font-bold text-[#2457A6] rounded-full uppercase tracking-wider shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#D93A45] animate-pulse" />
                <span>
                  {language === 'RU' 
                    ? 'Поступление в США 2026' 
                    : 'US Admission 2026'}
                </span>
              </div>

              <h1 className="text-3.5xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                {language === 'RU' 
                  ? 'Ваш путь к обучению в США начинается здесь' 
                  : 'Your Journey to US Higher Education Starts Here'}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {language === 'RU'
                  ? 'Индивидуальный подбор престижных университетов и языковых школ, безупречная подготовка документов и сопровождение до успешного получения студенческой визы F-1.'
                  : 'Tailored matches with U.S. colleges and languages schools, immaculate document preparation, and rigorous training until you secure your F-1 student visa.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => navigate('/contacts')}
                  className="px-8 py-4 bg-[#2457A6] hover:bg-[#1a407d] text-white font-bold rounded-lg shadow-xl transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {language === 'RU' ? 'Бесплатная консультация' : 'Get Free Consultation'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/videos"
                  className="px-8 py-4 bg-white hover:bg-slate-50 text-[#0B1F3A] border border-slate-200 rounded-lg font-bold shadow-sm transition-all text-sm flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 text-[#2457A6] fill-current" />
                  <span>{language === 'RU' ? 'Смотреть истории' : 'Watch Student Stories'}</span>
                </Link>
              </div>

              {/* Trust badges */}
              <div className="pt-4 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5">• {language === 'RU' ? 'Поступление в вузы' : 'College Entry'}</span>
                <span className="flex items-center gap-1.5">• {language === 'RU' ? 'Студенческая Виза F-1' : 'F-1 Student Visa'}</span>
                <span className="flex items-center gap-1.5">• {language === 'RU' ? 'Адаптация в США' : 'US Support'}</span>
              </div>
            </div>

            {/* Hero Right: Video Highlight Overlay */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group bg-slate-950 aspect-video lg:aspect-[4/3] flex items-center justify-center">
                {/* Hero Video Image Cover */}
                <img 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80" 
                  alt="Student campus" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                
                {/* Play Button Overlay */}
                <button
                  onClick={() => setActiveVideo(videos[0])}
                  className="relative z-10 w-16 h-16 rounded-full bg-[#2457A6] hover:bg-[#1a407d] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-current ml-1" />
                </button>

                {/* Cover Badge */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-left bg-slate-900/90 backdrop-blur border border-slate-800 rounded-xl p-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-[#D93A45]">
                      {language === 'RU' ? 'Рекомендованная история' : 'Featured Success Story'}
                    </p>
                    <p className="text-xs font-bold text-white mt-0.5">
                      {language === 'RU' ? 'Аружан из Алматы • ASU' : 'Aruzhan from Almaty • ASU'}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[#EAF2FF] text-[#2457A6] rounded">
                    12:45
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST AND STATISTICS */}
      <section className="bg-white border-b border-slate-100 py-10 shadow-sm relative z-20 -mt-6 max-w-6xl mx-auto rounded-2xl grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        {[
          { label: '10+ лет опыта', labelEn: '10+ Years Experience', sub: 'На рынке с 2016 года', subEn: 'In market since 2016' },
          { label: '500+ студентов', labelEn: '500+ Enrolled', sub: 'Учатся прямо сейчас', subEn: 'Studying in USA' },
          { label: '95% виз одобрено', labelEn: '95% Visa Success', sub: 'Рекордный показатель', subEn: 'Industry leading' },
          { label: '50+ партнерств', labelEn: '50+ University Partners', sub: 'Прямые контакты', subEn: 'Direct agreements' },
          { label: '3 офиса в РК', labelEn: '3 Office Hubs', sub: 'Алматы, Астана, Актау', subEn: 'Almaty, Astana, Aktau' }
        ].map((stat, idx) => (
          <div key={idx} className="p-4 text-center flex flex-col justify-center">
            <span className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] block">
              {language === 'RU' ? stat.label : stat.labelEn}
            </span>
            <span className="text-xs text-slate-400 font-semibold mt-1">
              {language === 'RU' ? stat.sub : stat.subEn}
            </span>
          </div>
        ))}
      </section>

      {/* 3. SERVICES */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            {language === 'RU' ? 'Комплексные услуги консалтинга' : 'Our Professional Services'}
          </h2>
          <p className="text-slate-500 mt-3">
            {language === 'RU'
              ? 'Мы берем на себя все заботы по организации вашей учебы за рубежом, гарантируя высокий уровень надежности на каждом этапе.'
              : 'From university matching to the physical visa in your hand, we deliver highly reliable processing at every step.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Поступление в университеты США',
              titleEn: 'US University Admissions',
              desc: 'Подбор программ бакалавриата и магистратуры, полное управление процессом подачи и получение оффера.',
              descEn: 'Full support for Bachelor and Master programs, application profiling, and prompt offer collection.',
              icon: <Building className="w-6 h-6 text-[#2457A6]" />
            },
            {
              title: 'Языковые программы',
              titleEn: 'Language Programs',
              desc: 'Интенсивные курсы английского языка в лучших языковых школах Нью-Йорка, Бостона, Сиэтла и Майами.',
              descEn: 'Intensive English learning pathways at premium English schools based in New York, Boston, and Miami.',
              icon: <BookOpen className="w-6 h-6 text-[#D93A45]" />
            },
            {
              title: 'Подготовка к визе F-1',
              titleEn: 'Visa F-1 Preparation',
              desc: 'Детальный разбор визового кейса, заполнение анкеты DS-160 и интенсивные симуляции собеседования.',
              descEn: 'Granular file assessment, meticulous DS-160 filling, and rigorous mock interview training cycles.',
              icon: <Award className="w-6 h-6 text-[#2457A6]" />
            },
            {
              title: 'Подготовка документов',
              titleEn: 'Document Dossier Build',
              desc: 'Редактирование мотивационных писем, резюме, оформление рекомендаций согласно американским стандартам.',
              descEn: 'Proofreading and polishing personal statements, academic CVs, and teacher recommendation letters.',
              icon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            },
            {
              title: 'Подбор учебного заведения',
              titleEn: 'University Selection Matrix',
              desc: 'Анализ ваших оценок, уровня английского языка и бюджета для составления идеального списка вузов.',
              descEn: 'Analytical matching using your academic profile, IELTS targets, and budget boundaries.',
              icon: <Landmark className="w-6 h-6 text-[#2457A6]" />
            },
            {
              title: 'Сопровождение после поступления',
              titleEn: 'Post-Arrival Integration',
              desc: 'Помощь с поиском жилья, оформлением страховки, покупкой авиабилетов и адаптацией по приезде.',
              descEn: 'Dorm placement support, local airport transfers, SIM registration, bank accounts, and student insurance.',
              icon: <Users className="w-6 h-6 text-amber-600" />
            }
          ].map((service, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:border-[#2457A6]/30 hover:shadow-md transition-all text-left flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0B1F3A] mb-3 leading-snug group-hover:text-[#2457A6] transition-colors">
                  {language === 'RU' ? service.title : service.titleEn}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  {language === 'RU' ? service.desc : service.descEn}
                </p>
              </div>
              <Link
                to="/programs"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2457A6] hover:text-[#1a407d]"
              >
                <span>{language === 'RU' ? 'Подробнее' : 'Learn More'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED VIDEO STORIES */}
      <section className="py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="text-left">
              <h2 className="text-3xl font-extrabold tracking-tight">
                {language === 'RU' ? 'Истории успеха наших студентов' : 'Real Student Success Stories'}
              </h2>
              <p className="text-slate-400 mt-2 max-w-2xl">
                {language === 'RU'
                  ? 'Послушайте реальные отзывы ребят из Казахстана, которые уже учатся в престижных университетах США.'
                  : 'Listen to genuine journeys of students from Kazakhstan currently studying in elite U.S. states.'}
              </p>
            </div>
            <Link
              to="/videos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-all font-bold text-xs"
            >
              <span>{language === 'RU' ? 'Смотреть все видео' : 'View All Video Catalog'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mixed grid showing horizontal & vertical videos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVideos.map((video) => {
              const isVert = video.orientation === 'vertical';
              return (
                <div
                  key={video.id}
                  id={`featured-video-card-${video.id}`}
                  className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between group"
                >
                  <div className="relative aspect-video bg-black overflow-hidden flex items-center justify-center">
                    <img
                      src={video.thumbnail}
                      alt={video.studentName}
                      className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Duration chip */}
                    <span className="absolute bottom-2.5 right-2.5 text-[10px] font-mono bg-slate-950/80 px-2 py-0.5 rounded text-slate-300">
                      {video.duration}
                    </span>

                    {/* Result badge */}
                    <span className="absolute top-2.5 left-2.5 text-[9px] uppercase font-extrabold tracking-wider bg-emerald-600 text-white px-2 py-1 rounded shadow">
                      {video.visaType}
                    </span>

                    {/* Play Button */}
                    <button
                      onClick={() => setActiveVideo(video)}
                      className="w-12 h-12 rounded-full bg-[#2457A6] hover:bg-[#1a407d] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  </div>

                  <div className="p-5 text-left flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1">
                        {language === 'RU' ? video.tags[0] : 'Visa Approved'}
                      </span>
                      <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug mb-2 group-hover:text-blue-300 transition-colors">
                        {language === 'RU' ? video.title : (video.titleEn || video.title)}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mb-4">
                        {language === 'RU' ? video.excerpt : (video.excerptEn || video.excerpt)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-300">
                        {language === 'RU' ? video.studentName : (video.studentNameEn || video.studentName)}
                      </span>
                      <span className="truncate max-w-[120px]">
                        {language === 'RU' ? video.university.split(' (')[0] : video.university.split(' (')[0]}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            {language === 'RU' ? 'Понятные этапы до вашей цели' : 'Your Clear Road to the USA'}
          </h2>
          <p className="text-slate-500 mt-3">
            {language === 'RU'
              ? 'Прозрачный пошаговый процесс от первой консультации до трапа самолета в США.'
              : 'Our detailed step-by-step process eliminates stress and leads you securely to your F-1 Visa.'}
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-10 right-10 h-0.5 bg-slate-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Бесплатная встреча', desc: 'Первичный разбор вашего кейса, оценка шансов и выбор направления.', descEn: 'Initial case evaluation, GPA check, and destination matching.' },
              { num: '02', title: 'Подбор программ', desc: 'Выбор идеальных университетов / языковых школ согласно бюджету.', descEn: 'Compiling target list of colleges based on budget bounds.' },
              { num: '03', title: 'Сбор & Подача документов', desc: 'Написание сильного эссе, подготовка резюме и отправка заявок.', descEn: 'Polishing Statement of Purpose, CV edits, and application submission.' },
              { num: '04', title: 'Одобрение & Форма I-20', desc: 'Получение официального письма о зачислении и оригинальных документов.', descEn: 'Collecting official admission offer letters and Form I-20.' },
              { num: '05', title: 'Подготовка анкеты DS-160', desc: 'Тщательное заполнение визовой формы и оплата консульского сбора.', descEn: 'Accurate DS-160 processing and scheduling interview dates.' },
              { num: '06', title: 'Тренинги собеседования', desc: 'Интенсивные симуляции интервью в нашем офисе до полной уверенности.', descEn: 'Aggressive face-to-face mock interview drills with experts.' },
              { num: '07', title: 'Успешное собеседование', desc: 'Уверенное прохождение интервью в консульстве США в РК.', descEn: 'Going confidently to the US Consulate with our dossier.' },
              { num: '08', title: 'Получение визы & Вылет', desc: 'Выдача паспорта с визой F-1, бронь жилья и групповой вылет.', descEn: 'F-1 Visa sticker in hand, airport pickup coordination.' }
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm relative z-10 text-left">
                <span className="text-2xl font-extrabold text-blue-100 block mb-3 font-mono">
                  {step.num}
                </span>
                <h3 className="text-sm font-extrabold text-[#0B1F3A] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {language === 'RU' ? step.desc : (step.descEn || step.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROGRAMS PREVIEW */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              {language === 'RU' ? 'Выберите подходящую программу' : 'Find Your Academic Program'}
            </h2>
            <p className="text-slate-500 mt-2">
              {language === 'RU'
                ? 'От краткосрочных курсов английского до фундаментальной учебы на бакалавриате и магистратуре.'
                : 'From short-term language immersion to comprehensive undergraduate and master studies.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {showcasedPrograms.map((program) => (
              <div
                key={program.id}
                id={`showcase-program-${program.id}`}
                className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row group"
              >
                <div className="w-full sm:w-48 relative min-h-[160px] sm:min-h-0 bg-slate-200 shrink-0">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent sm:hidden" />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1 text-left">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-xs font-mono font-bold text-[#D93A45]">
                      <span>{language === 'RU' ? 'Срок:' : 'Duration:'}</span>
                      <span>{language === 'RU' ? program.duration : (program.durationEn || program.duration)}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0B1F3A] mb-2 group-hover:text-[#2457A6] transition-colors">
                      {language === 'RU' ? program.name : (program.nameEn || program.name)}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-3 mb-4 leading-relaxed">
                      {language === 'RU' ? program.description : (program.descriptionEn || program.description)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold pt-4 border-t border-slate-50">
                    <span className="text-slate-500 font-semibold truncate max-w-[150px]">
                      {language === 'RU' ? program.estimatedCost : (program.estimatedCostEn || program.estimatedCost)}
                    </span>
                    <Link
                      to={`/programs/${program.slug}`}
                      className="text-[#2457A6] hover:text-[#1a407d] flex items-center gap-1 shrink-0"
                    >
                      <span>{language === 'RU' ? 'Подробнее' : 'Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. UNIVERSITIES SHOWCASE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              {language === 'RU' ? 'Популярные университеты-партнеры' : 'Featured Partner Universities'}
            </h2>
            <p className="text-slate-500 mt-2">
              {language === 'RU'
                ? 'Мы напрямую сотрудничаем с десятками авторитетных вузов по всей территории Соединенных Штатов.'
                : 'Direct linkages with state universities and private colleges across U.S. states.'}
            </p>
          </div>
          <Link
            to="/universities"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all text-xs font-bold shrink-0"
          >
            <span>{language === 'RU' ? 'Все университеты' : 'All Universities'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {showcasedUniversities.map((uni) => (
            <div
              key={uni.id}
              id={`showcase-uni-${uni.id}`}
              className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md hover:border-slate-200 transition-all text-left flex flex-col justify-between group"
            >
              <div className="relative aspect-video bg-slate-100 overflow-hidden">
                <img
                  src={uni.image}
                  alt={uni.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#0B1F3A] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                  {uni.city}, {uni.state}
                </span>
                
                {/* Scholarship Badge */}
                <span className="absolute bottom-3 right-3 bg-[#D93A45] text-white text-[9px] uppercase font-extrabold tracking-wider px-2 py-1 rounded shadow">
                  {language === 'RU' ? uni.scholarship : (uni.scholarshipEn || uni.scholarship)}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0B1F3A] mb-2 group-hover:text-[#2457A6] transition-colors">
                    {uni.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 mb-4 leading-relaxed">
                    {language === 'RU' ? uni.description : (uni.descriptionEn || uni.description)}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                      {language === 'RU' ? 'Стоимость года:' : 'Tuition:'}
                    </span>
                    <span className="text-xs font-extrabold text-slate-700">
                      {language === 'RU' ? uni.tuition : (uni.tuitionEn || uni.tuition)}
                    </span>
                  </div>
                  <Link
                    to={`/universities/${uni.slug}`}
                    className="px-3.5 py-1.5 bg-[#EAF2FF] hover:bg-[#2457A6] text-[#2457A6] hover:text-white font-bold text-xs rounded-lg transition-colors border border-blue-100"
                  >
                    {language === 'RU' ? 'Детали' : 'Details'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. WHY ENGLISH GLOBAL */}
      <section className="py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-6">
              <h2 className="text-3xl font-extrabold tracking-tight leading-snug">
                {language === 'RU' 
                  ? 'Почему студенты и родители доверяют именно нам?' 
                  : 'Why Families in Kazakhstan Choose Us'}
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                {language === 'RU'
                  ? 'English Global — это не просто агентство, которое отправляет документы. Мы являемся вашими наставниками и защитниками на всех этапах визового и образовательного трека.'
                  : 'We are mentors, advisors, and advocates, helping families structure clean, honest visafiles.'}
              </p>

              <div className="space-y-4 pt-4">
                {[
                  { title: 'Персональный квалифицированный куратор', desc: 'У вас будет личный менеджер, который ведет всю коммуникацию и знает нюансы вашего кейса.' },
                  { title: 'Доступ в личный кабинет студента', desc: 'Прозрачные этапы, дедлайны, собранные документы и контакты хранятся на нашей платформе.' },
                  { title: 'Интенсивная симуляция интервью', desc: 'Проводим стресс-тесты собеседования с вопросами визовых офицеров до тех пор, пока вы не будете чувствовать себя уверенно.' },
                  { title: 'Поддержка после прилета в США', desc: 'На связи 24/7 в первый месяц жизни. Помогаем адаптироваться в новой стране.' }
                ].map((adv, idx) => (
                  <div key={idx} className="flex gap-3">
                    <Check className="w-5 h-5 text-[#D93A45] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{adv.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{adv.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto max-w-md lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
                alt="US Campus university students"
                className="rounded-2xl shadow-2xl border border-slate-800 object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#D93A45] text-white p-6 rounded-2xl shadow-xl border border-red-500 max-w-xs text-left hidden sm:block">
                <span className="text-3xl font-extrabold block">95%</span>
                <span className="text-xs font-bold leading-tight block mt-1">
                  {language === 'RU'
                    ? 'Успешно полученных виз F-1 даже после предыдущих отказов'
                    : 'F-1 success rate even for prior refusals'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PACKAGES */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            {language === 'RU' ? 'Пакеты услуг и стоимость' : 'Service Packages & Pricing'}
          </h2>
          <p className="text-slate-500 mt-3">
            {language === 'RU'
              ? 'Выберите подходящий объем поддержки. Прозрачные цены без скрытых комиссий.'
              : 'Choose the exact level of support you need. Transparent prices with no hidden markups.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          {mockPackages.map((pack) => (
            <div
              key={pack.id}
              className={`bg-white rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                pack.recommended 
                  ? 'border-blue-600 ring-4 ring-blue-50 shadow-lg relative -translate-y-2' 
                  : 'border-slate-100 shadow-sm hover:shadow-md'
              }`}
            >
              {pack.recommended && (
                <span className="absolute -top-3 left-6 bg-[#D93A45] text-white text-[9px] uppercase font-extrabold tracking-widest px-3 py-1 rounded-full">
                  {language === 'RU' ? 'Рекомендуем' : 'Most Popular'}
                </span>
              )}

              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A] mb-1">
                  {language === 'RU' ? pack.name : (pack.nameEn || pack.name)}
                </h3>
                <p className="text-xs text-slate-400 mb-4 h-12 line-clamp-3">
                  {language === 'RU' ? pack.description : (pack.descriptionEn || pack.description)}
                </p>

                <div className="mb-6">
                  <span className="text-2xl font-extrabold text-[#0B1F3A]">
                    {language === 'RU' ? pack.price : (pack.priceEn || pack.price)}
                  </span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-600 mb-8 border-t border-slate-50 pt-6">
                  {(language === 'RU' ? pack.services : (pack.servicesEn || pack.services)).map((srv, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => navigate('/contacts')}
                className={`w-full py-2.5 font-bold text-xs rounded-lg text-center transition-all cursor-pointer ${
                  pack.recommended
                    ? 'bg-[#2457A6] hover:bg-[#1a407d] text-white shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-[#0B1F3A] border border-slate-200'
                }`}
              >
                {language === 'RU' ? 'Оставить заявку' : 'Apply Now'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 10. TEAM */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              {language === 'RU' ? 'Наша команда сертифицированных экспертов' : 'Our Team of Experts'}
            </h2>
            <p className="text-slate-500 mt-2">
              {language === 'RU'
                ? 'Дипломированные консультанты с многолетним опытом работы с посольством США и американскими вузами.'
                : 'Certified counselors possessing years of hands-on coordination experience.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockTeam.map((member) => (
              <div key={member.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 text-left group">
                <div className="relative aspect-[4/5] bg-slate-200">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#D93A45] text-white text-[9px] font-bold px-2.5 py-1 rounded shadow uppercase">
                    {member.office}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm text-[#0B1F3A]">
                    {language === 'RU' ? member.name : (member.nameEn || member.name)}
                  </h3>
                  <p className="text-xs text-[#2457A6] font-semibold mt-1">
                    {language === 'RU' ? member.position : (member.positionEn || member.position)}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {language === 'RU' ? member.experience : (member.experienceEn || member.experience)}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-3 mt-3 border-t border-slate-50 pt-3 leading-relaxed">
                    {language === 'RU' ? member.description : (member.descriptionEn || member.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            {language === 'RU' ? 'Что говорят наши студенты' : 'What Our Students Say'}
          </h2>
          <p className="text-slate-500 mt-2">
            {language === 'RU'
              ? 'Искренние отзывы ребят, которые воплотили свои мечты в реальность.'
              : 'Honest reviews from students who successfully obtained their F-1 visas and settled.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {mockTestimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-slate-500 italic leading-relaxed mb-6">
                  " {language === 'RU' ? test.quote : (test.quoteEn || test.quote)} "
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-slate-50 pt-4">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover shrink-0 bg-slate-200"
                />
                <div>
                  <h4 className="font-bold text-xs text-[#0B1F3A]">
                    {language === 'RU' ? test.name : (test.nameEn || test.name)}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {language === 'RU' ? test.university : (test.universityEn || test.university)}
                  </p>
                  <span className="inline-block text-[9px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded mt-1.5">
                    {language === 'RU' ? test.result : (test.resultEn || test.result)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12. ARTICLES */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="text-left">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
                {language === 'RU' ? 'Статьи, гайды и инструкции' : 'Educational Guides & Articles'}
              </h2>
              <p className="text-slate-500 mt-2">
                {language === 'RU'
                  ? 'Полезные авторские материалы о подготовке к интервью, сборе документов и адаптации в Америке.'
                  : 'Practical reading materials from our consultants about F-1 visa tricks and IELTS prep.'}
              </p>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all text-xs font-bold shrink-0"
            >
              <span>{language === 'RU' ? 'Все статьи' : 'All Articles'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {showcasedArticles.map((article) => (
              <div
                key={article.id}
                id={`article-${article.id}`}
                className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-video bg-slate-100 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#D93A45] text-white text-[9px] uppercase font-extrabold tracking-wider px-2 py-1 rounded">
                      {language === 'RU' ? article.category : (article.categoryEn || article.category)}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-semibold mb-2">
                      <span className="flex items-center gap-0.5">
                        <Clock className="w-3 h-3" />
                        {language === 'RU' ? article.readingTime : (article.readingTimeEn || article.readingTime)}
                      </span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#0B1F3A] mb-3 leading-snug group-hover:text-blue-700 transition-colors line-clamp-2">
                      {language === 'RU' ? article.title : (article.titleEn || article.title)}
                    </h3>

                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {language === 'RU' ? article.excerpt : (article.excerptEn || article.excerpt)}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-[#2457A6] hover:text-[#1a407d]">
                  <span>{language === 'RU' ? 'Читать статью' : 'Read Article'}</span>
                  <Link to={`/articles/${article.slug}`}>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ ACCORDION */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            {language === 'RU' ? 'Часто задаваемые вопросы' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-slate-500 mt-2">
            {language === 'RU'
              ? 'Отвечаем на популярные вопросы абитуриентов и родителей о поступлении и визах США.'
              : 'Quick answers regarding admissions, F-1 visa preparation, and finance audits.'}
          </p>
        </div>

        <div className="space-y-4 text-left">
          {mockFAQ.map((item) => {
            const isOpened = openFAQ === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenFAQ(isOpened ? null : item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 font-bold text-sm text-[#0B1F3A] hover:bg-slate-50 transition-colors text-left"
                >
                  <span>{language === 'RU' ? item.question : (item.questionEn || item.question)}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpened ? 'rotate-180' : ''}`} />
                </button>
                {isOpened && (
                  <div className="px-6 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-50">
                    {language === 'RU' ? item.answer : (item.answerEn || item.answer)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 14. FINAL CTA FORM */}
      <section className="py-20 bg-white border-t border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1F3A] rounded-2xl overflow-hidden shadow-xl text-white p-8 md:p-12 relative">
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="absolute top-0 right-0 w-80 h-80 bg-red-500 rounded-full blur-3xl" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-6 space-y-4 text-left">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#D93A45]">
                  {language === 'RU' ? 'Сделайте первый шаг' : 'Take the First Step'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  {language === 'RU' 
                    ? 'Запишитесь на бесплатный разбор вашего профиля' 
                    : 'Book Your Free Academic Case Audit'}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {language === 'RU'
                    ? 'Оценим шансы на получение визы, подберем до 3 университетов и определим траекторию поступления.'
                    : 'We will check your current GPA, recommend 3 target colleges, and lay out an F-1 visa action plan.'}
                </p>
              </div>

              {/* In-page Form */}
              <form onSubmit={handleConsultationSubmit} className="lg:col-span-6 bg-slate-900/60 backdrop-blur border border-slate-800 p-6 rounded-xl space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={language === 'RU' ? 'Имя' : 'Name'}
                      className="w-full px-4 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+7 (707) 123-4567"
                      className="w-full px-4 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <select
                      name="city"
                      className="w-full px-4 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Алматы">Алматы</option>
                      <option value="Астана">Астана</option>
                      <option value="Актау">Актау</option>
                      <option value="Другой">Другой город</option>
                    </select>
                  </div>
                  <div>
                    <select
                      name="method"
                      className="w-full px-4 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Telegram">Telegram</option>
                      <option value="Phone">{language === 'RU' ? 'Звонок' : 'Phone Call'}</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-[10px] text-slate-400">
                  <input
                    type="checkbox"
                    defaultChecked
                    required
                    id="consent-form-home"
                    className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="consent-form-home">
                    {language === 'RU'
                      ? 'Соглашаюсь на обработку моих персональных данных согласно оферте.'
                      : 'I consent to the collection of my details.'}
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#2457A6] hover:bg-[#1a407d] text-white font-extrabold text-xs rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-[#2457A6]/20 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{language === 'RU' ? 'Отправить запрос' : 'Submit Audit Inquire'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 15. CONTACTS PREVIEW */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-[#0B1F3A]">
              {language === 'RU' ? 'Наши представительства' : 'Office Hub Locations'}
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              {language === 'RU'
                ? 'Вы всегда можете прийти в один из наших уютных офисов в Алматы, Астане и Актау для личной беседы с вашим куратором.'
                : 'Meet your academic advisor face-to-face in the major hubs.'}
            </p>

            <div className="text-xs text-slate-600 space-y-1.5 bg-slate-50 p-5 rounded-xl border border-slate-100">
              <p className="font-bold text-[#0B1F3A] mb-1">{language === 'RU' ? 'РЕЖИМ РАБОТЫ:' : 'OFFICE HOURS:'}</p>
              <p>{language === 'RU' ? 'Понедельник — Пятница: 09:00 - 19:00' : 'Monday — Friday: 09:00 - 19:00'}</p>
              <p>{language === 'RU' ? 'Суббота (по записи): 10:00 - 15:00' : 'Saturday (by booking): 10:00 - 15:00'}</p>
              <p>{language === 'RU' ? 'Воскресенье: Выходной' : 'Sunday: Closed'}</p>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                city: 'Алматы (Головной)',
                cityEn: 'Almaty (HQ)',
                addr: 'ул. Абая 42, БЦ «Байконур», 3 этаж, офис 302',
                phone: '+7 (707) 123-45-67',
                email: 'almaty@englishglobal.kz',
                bg: 'bg-blue-50/40 border-blue-100'
              },
              {
                city: 'Астана',
                cityEn: 'Astana',
                addr: 'ул. Кабанбай батыра 17, ЖК «Каскад», офис 405',
                phone: '+7 (707) 123-45-68',
                email: 'astana@englishglobal.kz',
                bg: 'bg-white border-slate-100'
              },
              {
                city: 'Актау',
                cityEn: 'Aktau',
                addr: '12-й микрорайон, БЦ «Каспий», 5 этаж, офис 511',
                phone: '+7 (707) 123-45-69',
                email: 'aktau@englishglobal.kz',
                bg: 'bg-white border-slate-100'
              }
            ].map((office, idx) => (
              <div key={idx} className={`p-6 rounded-xl border shadow-sm ${office.bg}`}>
                <h3 className="font-extrabold text-sm text-[#0B1F3A] mb-3">
                  {language === 'RU' ? office.city : office.cityEn}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 h-12">
                  {office.addr}
                </p>
                <div className="space-y-1.5 text-xs font-semibold pt-3 border-t border-slate-100 text-slate-700">
                  <a href={`tel:${office.phone.replace(/[\s\(\)-]/g, '')}`} className="block hover:text-blue-600">
                    {office.phone}
                  </a>
                  <a href={`mailto:${office.email}`} className="block text-slate-400 hover:text-blue-600 text-[11px]">
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
