import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockUniversities, mockPrograms } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  ArrowLeft, MapPin, Landmark, DollarSign, Award, 
  Calendar, CheckSquare, GraduationCap, Play, Send 
} from 'lucide-react';

export const UniversityDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, videos, setActiveVideo, addRequest } = useApp();
  const navigate = useNavigate();

  // Find university
  const university = mockUniversities.find((u) => u.slug === slug) || mockUniversities[0];

  const handleConsultation = (e: React.FormEvent<HTMLFormElement>) => {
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

  // Find programs matching this university
  const offeredPrograms = mockPrograms.filter((prog) => 
    university.programs.includes(prog.slug) || university.programs.includes(prog.id)
  );

  // Find student videos matching this university
  const relatedVideos = videos.filter((v) => 
    v.university.toLowerCase().includes(university.name.toLowerCase()) ||
    v.tags.some(t => university.name.includes(t))
  ).slice(0, 3);

  return (
    <div id="university-details-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      <Breadcrumbs customItem={{ label: university.name, labelEn: university.name }} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Back Link */}
        <Link 
          to="/universities"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'RU' ? 'Назад ко всем университетам' : 'Back to university list'}</span>
        </Link>

        {/* Hero banner split */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-10">
          <div className="lg:col-span-7 p-8 md:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded-full">
                {language === 'RU' ? university.scholarship : (university.scholarshipEn || university.scholarship)}
              </span>
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {university.city}, {university.state}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] leading-snug">
              {university.name}
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed">
              {language === 'RU' ? university.description : (university.descriptionEn || university.description)}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-50 text-xs text-slate-600">
              <div className="flex items-start gap-2.5">
                <DollarSign className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                    {language === 'RU' ? 'Обучение в год' : 'Tuition Per Year'}
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {language === 'RU' ? university.tuition : (university.tuitionEn || university.tuition)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Calendar className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                    {language === 'RU' ? 'Крайние сроки подачи' : 'Application Deadlines'}
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {language === 'RU' ? 'Осень: 1 Июня / Весна: 1 Ноября' : 'Fall: June 1 / Spring: Nov 1'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative bg-slate-900 min-h-[260px] lg:min-h-0">
            <img 
              src={university.image} 
              alt={university.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
          </div>
        </div>

        {/* Requirements, degrees list and sidebar split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Info (Left Column) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Admission Requirements check list */}
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6">
              <h3 className="text-base font-bold text-[#0B1F3A] flex items-center gap-2 border-b border-slate-50 pb-3">
                <GraduationCap className="w-5 h-5 text-blue-500" />
                <span>{language === 'RU' ? 'Критерии для поступления' : 'Admission Requirements'}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
                {[
                  { title: 'Академическая успеваемость (GPA)', val: 'от 2.5 до 3.0+ (из 4.0)' },
                  { title: 'Сертификат английского IELTS', val: 'от 5.5 (Pathway) до 6.5 (Direct)' },
                  { title: 'Английский TOEFL iBT', val: 'от 61 до 80+' },
                  { title: 'Дуолинго (DET)', val: 'от 95 до 115+' },
                  { title: 'Тесты SAT / ACT', val: language === 'RU' ? 'Не требуется для большинства программ' : 'Optional / Test-Blind' },
                  { title: 'Выписка оценок', val: language === 'RU' ? 'За последние 3 года обучения' : 'Transcripts for last 3 years' }
                ].map((req, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-50 bg-slate-50/40 flex flex-col justify-between">
                    <span className="font-bold text-slate-800">{req.title}</span>
                    <span className="text-slate-500 mt-1">{req.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Offered programs at this school */}
            {offeredPrograms.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6">
                <h3 className="text-base font-bold text-[#0B1F3A] flex items-center gap-2 border-b border-slate-50 pb-3">
                  <CheckSquare className="w-5 h-5 text-blue-500" />
                  <span>{language === 'RU' ? 'Доступные направления обучения' : 'Available Programs'}</span>
                </h3>

                <div className="space-y-4">
                  {offeredPrograms.map((prog) => (
                    <div key={prog.id} className="p-4 rounded-xl border border-slate-50 hover:border-blue-100 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold uppercase text-blue-600">{language === 'RU' ? prog.duration : prog.durationEn}</span>
                        <h4 className="text-sm font-bold text-[#0B1F3A]">{language === 'RU' ? prog.name : prog.nameEn}</h4>
                        <p className="text-xs text-slate-500 line-clamp-1">{language === 'RU' ? prog.description : prog.descriptionEn}</p>
                      </div>
                      <Link
                        to={`/programs/${prog.slug}`}
                        className="px-3.5 py-1.5 bg-slate-50 hover:bg-blue-50 text-[#0B1F3A] hover:text-blue-700 text-xs font-bold rounded-lg transition-colors border border-slate-100 shrink-0 text-center"
                      >
                        {language === 'RU' ? 'Программа' : 'Details'}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Scholarships Details Box */}
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-[#0B1F3A] flex items-center gap-2 border-b border-slate-50 pb-3">
                <Award className="w-5 h-5 text-emerald-500" />
                <span>{language === 'RU' ? 'Стипендии и скидки для Казахстана' : 'Scholarships & Funding Options'}</span>
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed">
                {language === 'RU'
                  ? 'Все университеты-партнеры предлагают гибкие форматы снижения стоимости обучения на основе вашей успеваемости (GPA) или спортивных / творческих достижений. Финансовая помощь покрывает от 10% до 50% стоимости обучения.'
                  : 'Merit-based international student waivers directly covering tuition costs up to 50% based on high school GPA.'}
              </p>

              <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1">
                  {language === 'RU' ? 'Размер финансирования:' : 'Funding Cap:'}
                </h4>
                <p className="text-xs leading-relaxed">
                  {language === 'RU' 
                    ? 'Студенты English Global получают гарантированные стипендии до $15,000 в год при своевременной подаче документов!' 
                    : 'Up to $15,000 per academic year applied automatically to matched accounts.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Consultation Form */}
            <div className="bg-gradient-to-br from-[#0B1F3A] to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 text-left">
              <h3 className="text-base font-bold mb-2">
                {language === 'RU' ? 'Хотите поступить сюда?' : 'Ready to Apply here?'}
              </h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                {language === 'RU'
                  ? 'Оставьте заявку, и мы бесплатно проверим ваши оценки и оценим шансы на получение стипендии.'
                  : 'Submit details to perform a certified grade audit.'}
              </p>

              <form onSubmit={handleConsultation} className="space-y-3">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={language === 'RU' ? 'Ваше имя' : 'Your name'}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+7 (707) 123-4567"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{language === 'RU' ? 'Подать заявку' : 'Start Application'}</span>
                </button>
              </form>
            </div>

            {/* Related Student Video Vlogs */}
            {relatedVideos.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm text-left">
                <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 mb-3 flex items-center gap-1">
                  <Play className="w-4 h-4 text-red-500" />
                  <span>{language === 'RU' ? 'Студенты в этом вузе' : 'Student Vlogs here'}</span>
                </h3>

                <div className="space-y-3">
                  {relatedVideos.map((video) => (
                    <button
                      key={video.id}
                      onClick={() => setActiveVideo(video)}
                      className="w-full text-left p-3 rounded-lg border border-slate-50 hover:bg-slate-50 transition-colors flex items-center gap-3 group cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded bg-slate-100 relative shrink-0 overflow-hidden">
                        <img src={video.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        <span className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Play className="w-3 h-3 text-white fill-current" />
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-800 line-clamp-1 block group-hover:text-blue-600">
                          {language === 'RU' ? video.studentName : video.studentNameEn}
                        </span>
                        <span className="text-[10px] text-emerald-600 block line-clamp-1">{video.visaType}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
