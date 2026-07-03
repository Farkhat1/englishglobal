import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  Calendar, Eye, Play, GraduationCap, Compass, Award, 
  ArrowLeft, ArrowRight, Share2, Send, CheckCircle2 
} from 'lucide-react';

export const VideoDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, videos, setActiveVideo, addRequest, showToast } = useApp();
  const navigate = useNavigate();

  // Find current video
  const video = videos.find((v) => v.slug === slug) || videos[0];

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

  const handleShare = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl);
    showToast(
      language === 'RU' 
        ? 'Ссылка скопирована в буфер обмена!' 
        : 'Link copied to clipboard!',
      'success'
    );
  };

  // Find related videos (different from current, limit to 3)
  const relatedVideos = videos.filter((v) => v.slug !== video.slug).slice(0, 3);

  // Next story link
  const currentIndex = videos.findIndex((v) => v.slug === video.slug);
  const nextVideo = videos[(currentIndex + 1) % videos.length];

  return (
    <div id="video-details-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      <Breadcrumbs customItem={{ label: video.title, labelEn: video.titleEn }} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Back link */}
        <Link 
          to="/videos"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'RU' ? 'Назад ко всем историям' : 'Back to video list'}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content (Left Column) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Widescreen Video Box Container */}
            <div className="bg-black aspect-video rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 relative">
              <iframe
                src={`${video.videoUrl}?autoplay=0`}
                title={video.title}
                className="w-full h-full border-0 absolute inset-0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Title & Metadata */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-bold px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-full">
                  {video.visaType}
                </span>
                <span className="text-xs font-bold px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded-full">
                  {language === 'RU' ? video.tags[0] : 'Alumni success'}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A] leading-snug">
                {language === 'RU' ? video.title : (video.titleEn || video.title)}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 border-b border-slate-50 pb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{video.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{video.views} {language === 'RU' ? 'просмотров' : 'views'}</span>
                </div>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1 text-blue-600 hover:underline font-bold ml-auto"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{language === 'RU' ? 'Поделиться' : 'Share story'}</span>
                </button>
              </div>

              <div className="space-y-4 text-sm text-slate-600 leading-relaxed pt-2">
                <p className="font-semibold text-[#0B1F3A] text-base">
                  {language === 'RU' ? video.excerpt : (video.excerptEn || video.excerpt)}
                </p>
                <p>
                  {language === 'RU' ? video.description : (video.descriptionEn || video.description)}
                </p>
              </div>
            </div>

            {/* Video chapters timeline */}
            {video.timeline && video.timeline.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm text-left">
                <h3 className="text-md font-bold text-[#0B1F3A] mb-6 border-b border-slate-50 pb-3">
                  {language === 'RU' ? 'Ключевые моменты рассказа' : 'Interview Milestones'}
                </h3>
                <div className="relative border-l-2 border-slate-100 ml-4 pl-6 space-y-6">
                  {video.timeline.map((step, idx) => (
                    <div key={idx} className="relative">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white" />
                      <span className="font-mono text-xs font-bold text-blue-600 mr-3">{step.time}</span>
                      <p className="text-xs text-slate-700 inline-block font-semibold">
                        {language === 'RU' ? step.text : (step.textEn || step.text)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Fact Sheet */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-[#0B1F3A] uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">
                {language === 'RU' ? 'Карточка студента' : 'Student Fact Sheet'}
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">
                      {language === 'RU' ? 'Студент' : 'Student'}
                    </span>
                    <span className="text-sm font-bold text-slate-800">
                      {language === 'RU' ? video.studentName : (video.studentNameEn || video.studentName)}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Compass className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">
                      {language === 'RU' ? 'Учебное заведение' : 'US Institution'}
                    </span>
                    <span className="text-sm font-bold text-slate-800">
                      {language === 'RU' ? video.university : (video.universityEn || video.university)}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">
                      {language === 'RU' ? 'Результат' : 'Target Result'}
                    </span>
                    <span className="text-sm font-extrabold text-emerald-600">
                      {language === 'RU' ? video.result : (video.resultEn || video.result)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Consultation Form */}
            <div className="bg-gradient-to-br from-[#0B1F3A] to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
              <h3 className="text-base font-bold mb-2">
                {language === 'RU' ? 'Хотите такой же результат?' : 'Ready to Start your Path?'}
              </h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                {language === 'RU'
                  ? 'Оставьте свои контакты, мы проанализируем ваши шансы на зачисление и визу совершенно бесплатно.'
                  : 'Get a professional, zero-cost evaluation of your study abroad profile.'}
              </p>

              <form onSubmit={handleConsultation} className="space-y-3">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={language === 'RU' ? 'Ваше имя' : 'Your name'}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+7 (707) 123-4567"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{language === 'RU' ? 'Начать поступление' : 'Consult with Advisor'}</span>
                </button>
              </form>
            </div>

            {/* Next Story Quick Link */}
            {nextVideo && (
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm text-left">
                <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider mb-2">
                  {language === 'RU' ? 'Следующая история' : 'Next Student Story'}
                </span>
                <Link 
                  to={`/videos/${nextVideo.slug}`}
                  className="group block"
                >
                  <h4 className="text-xs font-bold text-[#0B1F3A] group-hover:text-blue-600 line-clamp-2 leading-snug">
                    {language === 'RU' ? nextVideo.title : (nextVideo.titleEn || nextVideo.title)}
                  </h4>
                  <div className="flex items-center gap-1 text-[10px] text-blue-600 font-bold mt-2">
                    <span>{language === 'RU' ? 'Смотреть' : 'Watch now'}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Related videos grid */}
        <section className="mt-16 border-t border-slate-100 pt-12 text-left">
          <h3 className="text-lg font-bold text-[#0B1F3A] mb-8">
            {language === 'RU' ? 'Рекомендуемые видеоистории' : 'Other Recommended Stories'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedVideos.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:border-slate-200 transition-all flex flex-col justify-between group"
              >
                <div className="relative aspect-video bg-black overflow-hidden flex items-center justify-center">
                  <img
                    src={item.thumbnail}
                    alt={item.studentName}
                    className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                  <button
                    onClick={() => navigate(`/videos/${item.slug}`)}
                    className="relative z-10 w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg cursor-pointer"
                  >
                    <Play className="w-4.5 h-4.5 fill-current ml-0.5" />
                  </button>
                  <span className="absolute bottom-2 right-2 text-[9px] font-mono bg-slate-900/90 text-slate-300 px-2 py-0.5 rounded">
                    {item.duration}
                  </span>
                </div>
                <div className="p-4">
                  <span className="text-[9px] font-bold text-blue-500 block mb-1">
                    {item.tags[0]}
                  </span>
                  <Link to={`/videos/${item.slug}`}>
                    <h4 className="text-xs font-bold text-[#0B1F3A] hover:text-blue-700 leading-snug line-clamp-2">
                      {language === 'RU' ? item.title : (item.titleEn || item.title)}
                    </h4>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
