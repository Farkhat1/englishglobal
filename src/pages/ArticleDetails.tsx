import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockArticles } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArrowLeft, Clock, Calendar, ArrowRight, Send, HelpCircle } from 'lucide-react';

export const ArticleDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, addRequest } = useApp();
  const navigate = useNavigate();

  // Find article
  const article = mockArticles.find((a) => a.slug === slug) || mockArticles[0];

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

  // Find related (limit to 2)
  const related = mockArticles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div id="article-details-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      <Breadcrumbs customItem={{ label: article.title, labelEn: article.titleEn }} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Back link */}
        <Link 
          to="/articles"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'RU' ? 'Назад ко всем статьям' : 'Back to blog list'}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Article Main Body (Left Column) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 p-6 md:p-10 shadow-sm space-y-6">
            
            {/* Header statistics */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 border-b border-slate-50 pb-4">
              <span className="px-3 py-1 bg-red-50 text-red-600 font-bold rounded-full uppercase tracking-wider text-[10px]">
                {language === 'RU' ? article.category : (article.categoryEn || article.category)}
              </span>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{language === 'RU' ? article.readingTime : (article.readingTimeEn || article.readingTime)}</span>
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#0B1F3A] leading-snug">
              {language === 'RU' ? article.title : (article.titleEn || article.title)}
            </h1>

            {/* Excerpt panel */}
            <p className="text-sm text-slate-600 italic border-l-4 border-red-500 pl-4 py-1 leading-relaxed bg-slate-50/50 p-3 rounded-r-lg">
              {language === 'RU' ? article.excerpt : (article.excerptEn || article.excerpt)}
            </p>

            {/* Banner photo */}
            <div className="aspect-video bg-slate-100 rounded-xl overflow-hidden shadow-sm relative border border-slate-200/50">
              <img
                src={article.image}
                alt={article.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Article Content Markdown simulated */}
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-5 pt-4">
              <p className="font-bold text-[#0B1F3A] text-base">
                {language === 'RU' ? '1. Понимание структуры американского отбора' : '1. Overview of the U.S. Admission System'}
              </p>
              <p>
                {language === 'RU' 
                  ? 'В отличие от университетов Казахстана, где зачисление происходит преимущественно на основе баллов ЕНТ, американские вузы используют комплексный (holistic) подход. Это означает, что при принятии решения приёмная комиссия оценивает абитуриента всесторонне: оценки, уровень языка, мотивационное эссе, рекомендации преподавателей и внеучебную деятельность.'
                  : 'Unlike other systems focusing only on GPA or single state exams, U.S. admission boards utilize a holistic matrix.'}
              </p>

              <p className="font-bold text-[#0B1F3A] text-base pt-2">
                {language === 'RU' ? '2. Пошаговый алгоритм действий абитуриента' : '2. Key Step-by-Step Milestones'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{language === 'RU' ? 'Шаг 1: Сдайте языковой тест' : 'Step 1: Pass Language Exams'}</strong> — IELTS Academic (от 5.5 до 7.5) или TOEFL/Duolingo.</li>
                <li><strong>{language === 'RU' ? 'Шаг 2: Получите выписку оценок' : 'Step 2: Translate Transcripts'}</strong> — Оценки за последние 3 года с переводом на английский язык.</li>
                <li><strong>{language === 'RU' ? 'Шаг 3: Напишите мотивационное письмо (SOP)' : 'Step 3: Statement of Purpose (SOP)'}</strong> — Расскажите вашу искреннюю историю, почему именно этот вуз важен для вашей карьеры.</li>
                <li><strong>{language === 'RU' ? 'Шаг 4: Соберите рекомендации' : 'Step 4: Request Recommendation letters'}</strong> — Получите 2-3 рекомендательных письма от учителей или работодателей.</li>
              </ul>

              <div className="bg-blue-50/50 border border-blue-100 p-5 rounded-xl my-6">
                <h4 className="font-bold text-[#0B1F3A] mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                  <HelpCircle className="w-4 h-4 text-blue-500" />
                  <span>{language === 'RU' ? 'Совет от эксперта English Global:' : 'Pro-tip from our certified counselor:'}</span>
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {language === 'RU'
                    ? 'Никогда не копируйте мотивационные письма из интернета и не доверяйте генерацию писем искусственному интеллекту. Американские приёмные комиссии используют продвинутые детекторы плагиата и ИИ. Любое совпадение гарантирует моментальный отказ в рассмотрении заявки. Ваша история должна быть подлинной и индивидуальной.'
                    : 'Avoid plagiarized statement letters. Admission boards track clean, human writing styles.'}
                </p>
              </div>

              <p className="font-bold text-[#0B1F3A] text-base pt-2">
                {language === 'RU' ? '3. Работа со спонсорскими документами и выписками' : '3. Dealing with Sponsorship & Bank Audits'}
              </p>
              <p>
                {language === 'RU'
                  ? 'Для зачисления и последующего получения формы I-20 вам потребуется показать финансовую состоятельность. На вашем счету или на счету спонсора (родителя) должна быть сумма, покрывающая полную стоимость одного года обучения и проживания (обычно от $15,000 до $40,000 в зависимости от вуза).'
                  : 'Demonstrating solid financial backing in Kazakhstan banks is a baseline criteria for receiving Form I-20.'}
              </p>
            </div>
          </div>

          {/* Right Sidebar Columns */}
          <div className="lg:col-span-4 space-y-6 text-left">
            {/* Quick lead card */}
            <div className="bg-gradient-to-br from-[#0B1F3A] to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
              <h3 className="text-base font-bold mb-2">
                {language === 'RU' ? 'Остались вопросы?' : 'Have specific questions?'}
              </h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                {language === 'RU'
                  ? 'Оставьте свои контакты, наши эксперты проведут подробную бесплатную консультацию по вашему кейсу.'
                  : 'Get a professional evaluation of your scholarship and visa options.'}
              </p>

              <form onSubmit={handleConsult} className="space-y-3">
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
                  <span>{language === 'RU' ? 'Получить консультацию' : 'Book Free Call'}</span>
                </button>
              </form>
            </div>

            {/* Related articles */}
            {related.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm text-left">
                <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 mb-3 border-b border-slate-50 pb-2">
                  {language === 'RU' ? 'Рекомендуемые статьи' : 'Related wiki articles'}
                </h3>

                <div className="space-y-4">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      to={`/articles/${item.slug}`}
                      className="block group"
                    >
                      <h4 className="text-xs font-bold text-[#0B1F3A] group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                        {language === 'RU' ? item.title : (item.titleEn || item.title)}
                      </h4>
                      <div className="flex items-center gap-1 text-[10px] text-blue-500 font-bold mt-1.5">
                        <span>{language === 'RU' ? 'Читать' : 'Read details'}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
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
