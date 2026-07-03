import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockTeam, mockArticles, mockUniversities, mockPrograms } from '../data/mockData';
import { 
  Users, Video, Upload, FileText, Landmark, Settings, 
  Layers, ChevronRight, Inbox, Plus, CheckCircle2, 
  Trash2, Eye, HelpCircle, AlertCircle, Sparkles 
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { language, videos, requests, addVideoStory, removeVideoStory, clearRequests, showToast } = useApp();
  
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'videos' | 'add-video' | 'requests' | 'settings'>('overview');

  // Add video form state
  const [title, setTitle] = useState('');
  const [studentName, setStudentName] = useState('');
  const [university, setUniversity] = useState('');
  const [visaType, setVisaType] = useState('F-1 Student Visa Approved');
  const [duration, setDuration] = useState('11:20');
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [description, setDescription] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [categoryTag, setCategoryTag] = useState('Получили визу');

  // Thumbnail upload simulation
  const [thumbnailUrl, setThumbnailUrl] = useState('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // File picker simulation
  const handleThumbnailSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsUploading(true);
    setUploadProgress(10);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Set a cute random stock student image
          const images = [
            'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
          ];
          setThumbnailUrl(images[Math.floor(Math.random() * images.length)]);
          showToast(
            language === 'RU' 
              ? 'Эскиз видео успешно загружен!' 
              : 'Video thumbnail uploaded successfully!',
            'success'
          );
          return 100;
        }
        return prev + 30;
      });
    }, 300);
  };

  // Form submit
  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !studentName || !university) {
      showToast(
        language === 'RU' ? 'Заполните все обязательные поля!' : 'Fill all required values!',
        'error'
      );
      return;
    }

    const cleanSlug = studentName.toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .trim();

    addVideoStory({
      id: `story-${Date.now()}`,
      slug: cleanSlug || `story-${Date.now()}`,
      title,
      titleEn: title,
      studentName,
      studentNameEn: studentName,
      university,
      visaType,
      duration,
      orientation,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Ricroll placeholder
      thumbnail: thumbnailUrl,
      description,
      descriptionEn: description,
      excerpt,
      excerptEn: excerpt,
      tags: [categoryTag, 'Успешный кейс'],
      date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
      views: 1,
      timeline: [
        { time: '0:00', text: 'Знакомство со студентом', textEn: 'Student introduction' },
        { time: '3:15', text: 'Сбор досье документов в Казахстане', textEn: 'Assembling document portfolio' },
        { time: '7:40', text: 'Прохождение стресс-интервью в посольстве', textEn: 'Embassy interview simulation' }
      ]
    });

    // Reset fields
    setTitle('');
    setStudentName('');
    setUniversity('');
    setDescription('');
    setExcerpt('');
    setActiveTab('videos');
  };

  return (
    <div id="admin-dashboard-wrapper" className="bg-slate-900 min-h-screen text-slate-100 text-left pb-20">
      {/* Admin Top Banner */}
      <header className="bg-slate-950 border-b border-slate-800 py-5 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center font-black text-white text-sm">
            EG
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-wide">ENGLISH GLOBAL ADMIN</h1>
            <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest block mt-0.5">
              {language === 'RU' ? 'Демонстрационная панель' : 'Mock Prototype Console'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono">
            v1.2.0-STABLE
          </span>
        </div>
      </header>

      {/* Main split grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar navigation */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
            {[
              { id: 'overview', label: 'Обзор статистики', labelEn: 'Overview', icon: <Layers className="w-4 h-4" /> },
              { id: 'videos', label: 'Каталог видеоисторий', labelEn: 'Video Catalog', icon: <Video className="w-4 h-4" /> },
              { id: 'add-video', label: 'Добавить историю', labelEn: 'Publish Story', icon: <Plus className="w-4 h-4 text-red-500" /> },
              { id: 'requests', label: 'Входящие заявки', labelEn: 'Leads Feed', icon: <Inbox className="w-4 h-4" /> },
              { id: 'settings', label: 'Настройки сайта', labelEn: 'Console Settings', icon: <Settings className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-950/20' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  {tab.icon}
                  <span>{language === 'RU' ? tab.label : tab.labelEn}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </button>
            ))}
          </div>

          <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 text-xs space-y-2 text-slate-400">
            <span className="font-bold text-slate-200 block border-b border-slate-800 pb-1.5 uppercase tracking-wider text-[10px]">
              {language === 'RU' ? 'Структура контента:' : 'Data statistics:'}
            </span>
            <p>• {language === 'RU' ? 'Университетов партнеров:' : 'Universities:'} <strong className="text-white">{mockUniversities.length}</strong></p>
            <p>• {language === 'RU' ? 'Учебных программ:' : 'Programs:'} <strong className="text-white">{mockPrograms.length}</strong></p>
            <p>• {language === 'RU' ? 'Членов команды:' : 'Counselors:'} <strong className="text-white">{mockTeam.length}</strong></p>
            <p>• {language === 'RU' ? 'База знаний (статьи):' : 'Articles:'} <strong className="text-white">{mockArticles.length}</strong></p>
          </div>
        </aside>

        {/* Right Tab Content Column */}
        <main className="lg:col-span-9">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stat Counters Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500">
                    <Inbox className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                      {language === 'RU' ? 'Получено заявок' : 'Total Leads'}
                    </span>
                    <span className="text-2xl font-extrabold text-white mt-1 block">
                      {requests.length}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                    <Video className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                      {language === 'RU' ? 'Опубликовано историй' : 'Videos online'}
                    </span>
                    <span className="text-2xl font-extrabold text-white mt-1 block">
                      {videos.length}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                      {language === 'RU' ? 'Визовых экспертов' : 'Advisors team'}
                    </span>
                    <span className="text-2xl font-extrabold text-white mt-1 block">
                      {mockTeam.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Consultation requests feed log */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      {language === 'RU' ? 'Лента входящих заявок (Консультации)' : 'Consultation Leads Feed'}
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {language === 'RU' ? 'Запросы, отправленные с сайта в реальном времени во время презентации' : 'Inquiries logged from forms during preview sessions'}
                    </p>
                  </div>
                  {requests.length > 0 && (
                    <button
                      onClick={clearRequests}
                      className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      {language === 'RU' ? 'Очистить лог' : 'Clear leads'}
                    </button>
                  )}
                </div>

                {requests.length === 0 ? (
                  <div className="py-12 text-center text-slate-500 space-y-2">
                    <Inbox className="w-10 h-10 mx-auto opacity-40 text-slate-400" />
                    <p className="text-xs font-bold">{language === 'RU' ? 'Лента пуста' : 'Feed is quiet'}</p>
                    <p className="text-[10px]">{language === 'RU' ? 'Отправьте любую форму на сайте, и она появится здесь!' : 'Submit any public form to see real-time updates.'}</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-800/60 max-h-[360px] overflow-y-auto">
                    {requests.map((req) => (
                      <div key={req.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div>
                          <p className="font-extrabold text-white">{req.name}</p>
                          <span className="text-slate-400 text-[10px] font-mono mt-0.5 block">{req.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="px-2 py-0.5 bg-slate-900 text-slate-300 border border-slate-800 text-[10px] font-semibold rounded">
                            {req.city}
                          </span>
                          <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-900 text-[10px] font-bold rounded">
                            {req.communicationMethod}
                          </span>
                          <span className="text-slate-500 text-[10px]">{req.createdAt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: VIDEOS DIRECTORY */}
          {activeTab === 'videos' && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    {language === 'RU' ? 'Каталог видео историй' : 'Videos directory'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {language === 'RU' ? 'Список всех видео отзывов и блогов, отображаемых на сайте.' : 'Edit or delete student stories currently published.'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('add-video')}
                  className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{language === 'RU' ? 'Добавить видео' : 'Add Story'}</span>
                </button>
              </div>

              {/* Videos Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse text-slate-300">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-900">
                      <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Студент' : 'Student'}</th>
                      <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Вуз / Школа' : 'Institution'}</th>
                      <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Заголовок отзыва' : 'Video title'}</th>
                      <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Формат' : 'Layout'}</th>
                      <th className="p-3 font-bold text-slate-400 text-right">{language === 'RU' ? 'Действия' : 'Action'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {videos.map((vid) => (
                      <tr key={vid.id} className="hover:bg-slate-900/40">
                        <td className="p-3 font-bold text-white">{vid.studentName}</td>
                        <td className="p-3 text-slate-400">{vid.university.split(' (')[0]}</td>
                        <td className="p-3 max-w-xs truncate font-medium text-slate-300">{vid.title}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${vid.orientation === 'vertical' ? 'bg-indigo-950 text-indigo-400 border border-indigo-900' : 'bg-blue-950 text-blue-400 border border-blue-900'}`}>
                            {vid.orientation === 'vertical' ? 'Vertical/Short' : 'Widescreen'}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => removeVideoStory(vid.id)}
                            className="p-1.5 bg-slate-900 border border-slate-800 hover:bg-red-950 hover:text-red-400 hover:border-red-900 text-slate-400 rounded transition-all cursor-pointer"
                            title="Удалить отзыв"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ADD NEW VIDEO FORM */}
          {activeTab === 'add-video' && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-base font-extrabold text-white">
                  {language === 'RU' ? 'Опубликовать новую видеоисторию' : 'Publish New Student Vlog'}
                </h3>
                <p className="text-[10px] text-slate-400 mt-1">
                  {language === 'RU' ? 'Заполните форму и загрузите эскиз, чтобы видео мгновенно появилось в общем каталоге.' : 'Upload student testimonials directly to the state machine.'}
                </p>
              </div>

              <form onSubmit={handleSaveVideo} className="space-y-4 text-xs text-slate-300">
                {/* Simulated File upload Dropzone */}
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                    {language === 'RU' ? 'Загрузка обложки (Эскиза)' : 'Dropzone Thumbnail Upload'}
                  </label>
                  <div className="border-2 border-dashed border-slate-800 hover:border-slate-700 bg-slate-900/50 rounded-xl p-6 text-center relative transition-all">
                    {isUploading ? (
                      <div className="space-y-3">
                        <p className="font-bold text-slate-300">{language === 'RU' ? 'Симуляция загрузки...' : 'Uploading mock stream...'}</p>
                        <div className="w-full bg-slate-950 rounded-full h-2 max-w-xs mx-auto overflow-hidden">
                          <div className="bg-red-600 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">{uploadProgress}% Completed</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Upload className="w-8 h-8 text-slate-500 mx-auto" />
                        <p className="font-semibold text-slate-300">
                          {language === 'RU' ? 'Перетащите изображение сюда или выберите' : 'Drag cover files here, or choose file'}
                        </p>
                        <p className="text-[10px] text-slate-500">PNG, JPG, WEBP • Max 5MB</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleThumbnailSelect}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                      </div>
                    )}
                  </div>

                  {thumbnailUrl && !isUploading && (
                    <div className="mt-3 flex items-center gap-3 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                      <img src={thumbnailUrl} alt="" className="w-16 h-10 object-cover rounded" />
                      <div>
                        <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{language === 'RU' ? 'Эскиз готов' : 'Cover ready'}</span>
                        </span>
                        <span className="text-[9px] text-slate-500 block truncate max-w-[240px]">{thumbnailUrl}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      {language === 'RU' ? 'ФИО Студента' : 'Student Name'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder={language === 'RU' ? 'Например, Ануар Смагулов' : 'e.g. Anuar Smagulov'}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      {language === 'RU' ? 'Университет США' : 'Target US University'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      placeholder="e.g. Green River College"
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                    {language === 'RU' ? 'Заголовок отзыва (короткий слоган)' : 'Video Headline Slogan'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={language === 'RU' ? 'Как я получил визу в США за 3 минуты' : 'Securing F-1 visa in 3 minutes'}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      {language === 'RU' ? 'Категория контента' : 'Category'}
                    </label>
                    <select
                      value={categoryTag}
                      onChange={(e) => setCategoryTag(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 focus:outline-none"
                    >
                      <option value="Получили визу">{language === 'RU' ? 'Получили визу' : 'Visa Approved'}</option>
                      <option value="Поступили в университет">{language === 'RU' ? 'Поступили в вуз' : 'College Enrolled'}</option>
                      <option value="Уже учатся в США">{language === 'RU' ? 'Уже учатся в США' : 'Studying in USA'}</option>
                      <option value="Отзывы родителей">{language === 'RU' ? 'Отзывы родителей' : 'Parent Reviews'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      {language === 'RU' ? 'Разметка / Формат' : 'Video Layout'}
                    </label>
                    <select
                      value={orientation}
                      onChange={(e) => setOrientation(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 focus:outline-none"
                    >
                      <option value="horizontal">Widescreen (16:9)</option>
                      <option value="vertical">Shorts / Vertical (9:16)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                      {language === 'RU' ? 'Хронометраж' : 'Duration'}
                    </label>
                    <input
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="e.g. 12:30"
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                    {language === 'RU' ? 'Краткое описание (Превью)' : 'Excerpt Outline'}
                  </label>
                  <input
                    type="text"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder={language === 'RU' ? 'Короткий тизер о сложностях кейса и результате...' : 'Brief summary of GPA difficulties...'}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                    {language === 'RU' ? 'Детальный рассказ истории студента' : 'Full Story Narrative'}
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={language === 'RU' ? 'Развернутое описание визового интервью, вопросов консула и подготовки...' : 'Full transcript outline...'}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-lg transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'RU' ? 'Сохранить и Опубликовать' : 'Publish Story'}</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: LEADS DIRECTORY */}
          {activeTab === 'requests' && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    {language === 'RU' ? 'Входящие заявки от клиентов' : 'Consultation Inquiries Feed'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {language === 'RU' ? 'Список всех лидов, собранных с публичных форм сайта.' : 'Review student contact cards generated by visitors.'}
                  </p>
                </div>
                {requests.length > 0 && (
                  <button
                    onClick={clearRequests}
                    className="px-3.5 py-1.5 bg-red-950 text-red-400 border border-red-900 hover:bg-red-900 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    {language === 'RU' ? 'Очистить лог' : 'Delete all leads'}
                  </button>
                )}
              </div>

              {requests.length === 0 ? (
                <div className="py-16 text-center text-slate-500 space-y-2">
                  <Inbox className="w-12 h-12 mx-auto opacity-40 text-slate-400" />
                  <p className="text-xs font-bold">{language === 'RU' ? 'Заявки отсутствуют' : 'No requests yet'}</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900">
                        <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Имя заявителя' : 'Lead Name'}</th>
                        <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Контакты (Телефон)' : 'Phone number'}</th>
                        <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Город' : 'City office'}</th>
                        <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Канал связи' : 'Preferred Contact'}</th>
                        <th className="p-3 font-bold text-slate-400">{language === 'RU' ? 'Дата отправки' : 'Date'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {requests.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-900/30">
                          <td className="p-3 font-bold text-white">{req.name}</td>
                          <td className="p-3 text-slate-400 font-mono">{req.phone}</td>
                          <td className="p-3">{req.city}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-900 text-[10px] font-bold rounded">
                              {req.communicationMethod}
                            </span>
                          </td>
                          <td className="p-3 text-slate-500 font-mono text-[10px]">{req.createdAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-base font-extrabold text-white">
                  {language === 'RU' ? 'Настройки демонстрационного режима' : 'Prototype System Settings'}
                </h3>
                <p className="text-[10px] text-slate-400 mt-1">
                  {language === 'RU' ? 'Симуляционные параметры локального состояния для презентации' : 'Tune sandbox features for preview demonstrations.'}
                </p>
              </div>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
                  <h4 className="font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-yellow-500" />
                    <span>{language === 'RU' ? 'Инструкции для демонстрации' : 'Admissions Sandbox Guides'}</span>
                  </h4>
                  <p className="text-slate-400 leading-relaxed text-[11px]">
                    {language === 'RU'
                      ? 'Эта панель работает на основе клиентского стейт-менеджера React. Вы можете зайти в раздел «Добавить историю», ввести вымышленный кейс студента и нажать кнопку сохранения. Новая запись мгновенно инжектируется в глобальный контекст и будет видна во всех публичных разделах и на главной странице!'
                      : 'You can add mock student videos which immediately render in the video catalog pages.'}
                  </p>
                </div>

                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white block">
                      {language === 'RU' ? 'Сбросить состояние к начальному' : 'Factory reset state'}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {language === 'RU' ? 'Очистит все добавленные вручную истории и лиды' : 'Restore mock video catalogues.'}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      clearRequests();
                      showToast(language === 'RU' ? 'Состояние консоли сброшено' : 'Console state restored', 'info');
                    }}
                    className="px-3 py-1.5 bg-red-950 hover:bg-red-900 text-red-400 hover:text-white rounded-lg border border-red-900 font-bold transition-all cursor-pointer"
                  >
                    {language === 'RU' ? 'Сбросить' : 'Reset console'}
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};
