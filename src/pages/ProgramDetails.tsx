import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockPrograms, mockUniversities } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  ArrowLeft, Clock, DollarSign, Users, CheckSquare, 
  Milestone, FileText, Landmark, Play, Send 
} from 'lucide-react';

export const ProgramDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, videos, setActiveVideo, addRequest } = useApp();
  const navigate = useNavigate();

  // Find current program
  const program = mockPrograms.find((p) => p.slug === slug) || mockPrograms[0];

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

  // Find related universities (those offering this program)
  const relatedUnis = mockUniversities.filter((uni) => 
    uni.programs.includes(program.slug) || uni.programs.includes(program.id)
  );

  // Find student videos matching this program
  const relatedVideos = videos.filter((v) => 
    v.program.toLowerCase().includes(program.name.toLowerCase()) ||
    v.tags.includes(program.name) ||
    v.tags.includes(language === 'RU' ? 'Бакалавриат' : 'Bachelor')
  ).slice(0, 2);

  return (
    <div id="program-details-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      <Breadcrumbs customItem={{ label: program.name, labelEn: program.nameEn }} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Back Link */}
        <Link 
          to="/programs"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'RU' ? 'Назад ко всем программам' : 'Back to program list'}</span>
        </Link>

        {/* Hero split card */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-10">
          <div className="lg:col-span-7 p-8 md:p-10 space-y-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
              {language === 'RU' ? program.name : (program.nameEn || program.name)}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === 'RU' ? program.description : (program.descriptionEn || program.description)}
            </p>

            {/* Quick stats columns */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-50">
              <div className="flex items-start gap-2.5">
                <Clock className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                    {language === 'RU' ? 'Продолжительность' : 'Duration'}
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {language === 'RU' ? program.duration : (program.durationEn || program.duration)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <DollarSign className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                    {language === 'RU' ? 'Примерная стоимость' : 'Estimated Cost'}
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {language === 'RU' ? program.estimatedCost : (program.estimatedCostEn || program.estimatedCost)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative bg-slate-900 min-h-[240px] lg:min-h-0">
            <img 
              src={program.image} 
              alt={program.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] to-transparent lg:hidden" />
          </div>
        </div>

        {/* Requirements, documents and timeline block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main info (left column) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Requirements & Profile */}
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6">
              <h3 className="text-base font-bold text-[#0B1F3A] flex items-center gap-2 border-b border-slate-50 pb-3">
                <CheckSquare className="w-5 h-5 text-blue-500" />
                <span>{language === 'RU' ? 'Критерии зачисления' : 'Admission Requirements'}</span>
              </h3>

              <div className="text-xs text-slate-600 space-y-3">
                {(language === 'RU' ? program.requirements : (program.requirementsEn || program.requirements)).map((req, rIdx) => (
                  <div key={rIdx} className="flex gap-2.5 items-start">
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-1.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50/40 border border-blue-100/50 p-4 rounded-xl mt-6">
                <h4 className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wider mb-1">
                  {language === 'RU' ? 'Профиль кандидата:' : 'Ideal Student Profile:'}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {language === 'RU' ? program.profile : (program.profileEn || program.profile)}
                </p>
              </div>
            </div>

            {/* Application Timeline */}
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
              <h3 className="text-base font-bold text-[#0B1F3A] flex items-center gap-2 border-b border-slate-50 pb-3 mb-6">
                <Milestone className="w-5 h-5 text-blue-500" />
                <span>{language === 'RU' ? 'Хронология поступления' : 'Application Timeline'}</span>
              </h3>

              <div className="relative border-l border-slate-100 ml-4 pl-6 space-y-6">
                {(language === 'RU' ? program.timeline : (program.timelineEn || program.timeline)).map((step, sIdx) => (
                  <div key={sIdx} className="relative">
                    <span className="absolute -left-[30px] top-1 w-2 h-2 rounded-full bg-red-500 ring-4 ring-white" />
                    <p className="text-xs text-slate-700 font-bold">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Document Checklist */}
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm space-y-6">
              <h3 className="text-base font-bold text-[#0B1F3A] flex items-center gap-2 border-b border-slate-50 pb-3">
                <FileText className="w-5 h-5 text-blue-500" />
                <span>{language === 'RU' ? 'Необходимые документы' : 'Required Documents Checklist'}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(language === 'RU' ? program.documents : (program.documentsEn || program.documents)).map((doc, dIdx) => (
                  <div key={dIdx} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex gap-2.5 items-start text-xs">
                    <CheckSquare className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="font-semibold text-slate-700">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Consultation CTA */}
            <div className="bg-gradient-to-br from-[#0B1F3A] to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 text-left">
              <h3 className="text-base font-bold mb-2">
                {language === 'RU' ? 'Хотите поступить на эту программу?' : 'Ready to Enroll?'}
              </h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                {language === 'RU'
                  ? 'Оставьте заявку, и сертифицированный менеджер English Global свяжется с вами для подробного анализа кейса.'
                  : 'Receive complete admission and F-1 visa assistance from our managers.'}
              </p>

              <form onSubmit={handleConsultation} className="space-y-3">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={language === 'RU' ? 'Ваше имя' : 'Your name'}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+7 (707) 123-45-67"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{language === 'RU' ? 'Получить консультацию' : 'Book Counseling'}</span>
                </button>
              </form>
            </div>

            {/* Related Universities */}
            {relatedUnis.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm text-left">
                <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 mb-3 flex items-center gap-1">
                  <Landmark className="w-4 h-4 text-blue-500" />
                  <span>{language === 'RU' ? 'Университеты-партнеры' : 'Associated Universities'}</span>
                </h3>

                <div className="space-y-3">
                  {relatedUnis.map((uni) => (
                    <Link
                      key={uni.id}
                      to={`/universities/${uni.slug}`}
                      className="block p-3 rounded-lg border border-slate-50 hover:bg-slate-50 transition-colors"
                    >
                      <span className="text-xs font-bold text-[#0B1F3A] block">{uni.name}</span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">{uni.city}, {uni.state}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Related Student Videos */}
            {relatedVideos.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm text-left">
                <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 mb-3 flex items-center gap-1">
                  <Play className="w-4 h-4 text-red-500" />
                  <span>{language === 'RU' ? 'Видеоотзывы по программе' : 'Student Video Vlogs'}</span>
                </h3>

                <div className="space-y-3">
                  {relatedVideos.map((video) => (
                    <button
                      key={video.id}
                      onClick={() => setActiveVideo(video)}
                      className="w-full text-left p-3 rounded-lg border border-slate-50 hover:bg-slate-50 transition-colors flex items-center gap-3 group"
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
                        <span className="text-[10px] text-slate-400 block line-clamp-1">{video.university.split(' (')[0]}</span>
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
