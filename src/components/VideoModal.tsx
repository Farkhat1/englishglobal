import React from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Milestone, Calendar, Eye, GraduationCap, Award, Compass } from 'lucide-react';

export const VideoModal: React.FC = () => {
  const { activeVideo, setActiveVideo, language, addRequest } = useApp();

  const handleClose = () => {
    setActiveVideo(null);
  };

  const handleQuickConsultation = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const city = formData.get('city') as string;

    if (!name || !phone) return;

    addRequest({
      name,
      phone,
      city: city || 'Алматы',
      communicationMethod: 'WhatsApp'
    });
    e.currentTarget.reset();
  };

  if (!activeVideo) return null;

  const isVertical = activeVideo.orientation === 'vertical';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        {/* Backdrop close area */}
        <div className="absolute inset-0" onClick={handleClose} />

        <motion.div
          id="video-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-5xl bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-all border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Video Player Side */}
          <div className={`flex-1 bg-black flex items-center justify-center relative ${isVertical ? 'md:max-w-md' : ''}`}>
            <div className={`w-full relative ${isVertical ? 'aspect-[9/16] max-h-[75vh]' : 'aspect-video'}`}>
              <iframe
                src={`${activeVideo.videoUrl}?autoplay=1`}
                title={activeVideo.title}
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          {/* Details Side */}
          <div className="w-full md:w-80 lg:w-96 p-6 overflow-y-auto flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-800 bg-slate-900">
            <div>
              {/* Header Details */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-semibold px-2.5 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full">
                  {activeVideo.visaType}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full">
                  {language === 'RU' ? activeVideo.tags[0] : 'Visa Approved'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                {language === 'RU' ? activeVideo.title : (activeVideo.titleEn || activeVideo.title)}
              </h3>

              <div className="flex items-center gap-3 text-slate-400 text-xs mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{activeVideo.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{activeVideo.views} {language === 'RU' ? 'просмотров' : 'views'}</span>
                </div>
              </div>

              {/* Student Bio Info */}
              <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-4 mb-6 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-500">{language === 'RU' ? 'Студент' : 'Student'}</div>
                    <div className="font-semibold text-slate-200">
                      {language === 'RU' ? activeVideo.studentName : (activeVideo.studentNameEn || activeVideo.studentName)}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Compass className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-500">{language === 'RU' ? 'Вуз в США' : 'US Institution'}</div>
                    <div className="font-semibold text-slate-200">
                      {language === 'RU' ? activeVideo.university : (activeVideo.universityEn || activeVideo.university)}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-500">{language === 'RU' ? 'Результат' : 'Result'}</div>
                    <div className="font-semibold text-emerald-400">
                      {language === 'RU' ? activeVideo.result : (activeVideo.resultEn || activeVideo.result)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Story Description */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  {language === 'RU' ? 'О истории' : 'About the story'}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {language === 'RU' ? activeVideo.description : (activeVideo.descriptionEn || activeVideo.description)}
                </p>
              </div>

              {/* Timeline Milestones if available */}
              {activeVideo.timeline && activeVideo.timeline.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <Milestone className="w-4 h-4 text-blue-400" />
                    {language === 'RU' ? 'Хронология истории' : 'Video chapters'}
                  </h4>
                  <div className="relative border-l border-slate-800 ml-2 pl-4 space-y-3">
                    {activeVideo.timeline.map((step, idx) => (
                      <div key={idx} className="relative text-xs">
                        {/* Bullet */}
                        <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-slate-900" />
                        <span className="font-mono text-blue-400 font-semibold mr-2">{step.time}</span>
                        <span className="text-slate-300">
                          {language === 'RU' ? step.text : (step.textEn || step.text)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* In-Modal Consultation CTA Form */}
            <div className="border-t border-slate-800 pt-6 mt-6">
              <h4 className="text-sm font-semibold text-white mb-2">
                {language === 'RU' ? 'Хотите такой же результат?' : 'Want a similar result?'}
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                {language === 'RU' ? 'Запишитесь на бесплатный разбор вашего кейса:' : 'Book a free audit of your study abroad profile:'}
              </p>
              <form onSubmit={handleQuickConsultation} className="space-y-2">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={language === 'RU' ? 'Ваше имя' : 'Your name'}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+7 (707) 123-4567"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-500 transition-colors text-white font-semibold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {language === 'RU' ? 'Хочу учиться в США' : 'Apply for consultation'}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
