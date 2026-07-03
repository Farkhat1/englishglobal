import React from 'react';
import { useApp } from '../context/AppContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Mail, Phone, Clock, MapPin, Send, MessageSquare } from 'lucide-react';

export const ContactsPage: React.FC = () => {
  const { language, addRequest } = useApp();

  const handleFeedbackSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const city = formData.get('city') as string;
    const method = formData.get('method') as string;
    const message = formData.get('message') as string;

    if (!name || !phone) return;

    addRequest({
      name,
      phone,
      city: city || 'Алматы',
      communicationMethod: (method as any) || 'WhatsApp'
    });
    e.currentTarget.reset();
  };

  return (
    <div id="contacts-page-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'Контакты English Global' : 'Contact Us'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Наши офисы открыты для вас по всему Казахстану. Свяжитесь с нами любым удобным способом или запишитесь на личную встречу в Алматы, Астане или Актау.'
              : 'Our regional office hubs directly coordinate admissions. Call, email, or stop by for coffee.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        
        {/* Office Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              city: 'Алматы (Головной офис)',
              cityEn: 'Almaty (HQ)',
              address: 'ул. Абая 42, БЦ «Байконур», 3 этаж, офис 302',
              addressEn: '42 Abay Ave, BC Baykonur, Floor 3, Office 302',
              phone: '+7 (707) 123-45-67',
              email: 'almaty@englishglobal.kz',
              mapUrl: 'https://yandex.ru/map-widget/v1/?ll=76.920556%2C43.242055&z=16'
            },
            {
              city: 'Астана',
              cityEn: 'Astana Hub',
              address: 'ул. Кабанбай батыра 17, ЖК «Каскад», офис 405',
              addressEn: '17 Kabanbay Batyr Ave, Cascade Complex, Office 405',
              phone: '+7 (707) 123-45-68',
              email: 'astana@englishglobal.kz',
              mapUrl: 'https://yandex.ru/map-widget/v1/?ll=71.419084%2C51.127814&z=16'
            },
            {
              city: 'Актау',
              cityEn: 'Aktau Branch',
              address: '12-й микрорайон, БЦ «Каспий», 5 этаж, офис 511',
              addressEn: '12th Microdistrict, BC Caspiy, Floor 5, Office 511',
              phone: '+7 (707) 123-45-69',
              email: 'aktau@englishglobal.kz',
              mapUrl: 'https://yandex.ru/map-widget/v1/?ll=51.157833%2C43.642935&z=16'
            }
          ].map((office, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="p-6 md:p-8 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                
                <h3 className="text-base font-extrabold text-[#0B1F3A]">
                  {language === 'RU' ? office.city : office.cityEn}
                </h3>
                
                <p className="text-xs text-slate-500 leading-relaxed min-h-[40px]">
                  {language === 'RU' ? office.address : office.addressEn}
                </p>

                <div className="pt-4 border-t border-slate-50 text-xs font-semibold space-y-2 text-slate-700">
                  <a href={`tel:${office.phone.replace(/[\s\(\)-]/g, '')}`} className="flex items-center gap-2 hover:text-blue-600">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>{office.phone}</span>
                  </a>
                  <a href={`mailto:${office.email}`} className="flex items-center gap-2 text-slate-500 hover:text-blue-600">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="text-[11px] font-mono">{office.email}</span>
                  </a>
                </div>
              </div>

              {/* Map embed simulated */}
              <div className="aspect-video bg-slate-100 border-t border-slate-50">
                <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-100">
                  <span>[ Интерактивная карта {office.city.split(' ')[0]} ]</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form and Hours Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Hours (Left Side) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B1F3A]">
              {language === 'RU' ? 'Режим работы офисов' : 'Hours & Support Hotlines'}
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              {language === 'RU'
                ? 'Наши кураторы и визовые эксперты рады встретить вас для подробного анализа вашего кейса.'
                : 'Book direct face-to-face appointments using the contact sheet.'}
            </p>

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4 text-xs text-slate-600">
              <div className="flex gap-3 items-start">
                <Clock className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-800">{language === 'RU' ? 'РАБОЧЕЕ ВРЕМЯ:' : 'WORKING TIMELINE:'}</h4>
                  <p className="mt-1">{language === 'RU' ? 'Понедельник — Пятница: 09:00 - 19:00' : 'Monday — Friday: 09:00 - 19:00'}</p>
                  <p>{language === 'RU' ? 'Суббота (по записи): 10:00 - 15:00' : 'Saturday (by booking): 10:00 - 15:00'}</p>
                  <p className="text-red-600 font-semibold mt-1">{language === 'RU' ? 'Воскресенье: Выходной' : 'Sunday: Closed'}</p>
                </div>
              </div>

              <div className="flex gap-3 items-start pt-4 border-t border-slate-50">
                <MessageSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-800">{language === 'RU' ? 'ПОДДЕРЖКА В WHATSAPP:' : 'WHATSAPP ASSISTANCE:'}</h4>
                  <p className="mt-1">{language === 'RU' ? 'Отвечаем на сообщения ежедневно с 09:00 до 21:00.' : 'Active every day from 09:00 to 21:00.'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Form (Right Side) */}
          <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#0B1F3A] mb-2">
              {language === 'RU' ? 'Напишите нам' : 'Drop Us a Message'}
            </h2>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              {language === 'RU'
                ? 'Заполните быструю форму обратной связи — дежурный сертифицированный куратор свяжется с вами в течение 15 минут.'
                : 'We will process your academic files and answer within 15 minutes.'}
            </p>

            <form onSubmit={handleFeedbackSubmit} className="space-y-4 text-xs text-slate-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-500 mb-1 uppercase tracking-wider text-[10px]">
                    {language === 'RU' ? 'Имя' : 'Name'} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={language === 'RU' ? 'Например, Ербол' : 'e.g. Erbol'}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-500 mb-1 uppercase tracking-wider text-[10px]">
                    {language === 'RU' ? 'Телефон' : 'Phone'} *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+7 (707) 123-4567"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-500 mb-1 uppercase tracking-wider text-[10px]">
                    {language === 'RU' ? 'Предпочтительный город' : 'Nearest office'}
                  </label>
                  <select
                    name="city"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="Алматы">Алматы (Главный офис)</option>
                    <option value="Астана">Астана</option>
                    <option value="Актау">Актау</option>
                    <option value="Другой">Другой город</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-500 mb-1 uppercase tracking-wider text-[10px]">
                    {language === 'RU' ? 'Способ связи' : 'Preferred Contact'}
                  </label>
                  <select
                    name="method"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Telegram">Telegram</option>
                    <option value="Phone">{language === 'RU' ? 'Звонок' : 'Phone call'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-500 mb-1 uppercase tracking-wider text-[10px]">
                  {language === 'RU' ? 'Ваше сообщение / вопрос' : 'Inquiry details'}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder={language === 'RU' ? 'Опишите вашу ситуацию (оценки, уровень языка, желаемый штат)...' : 'Type GPA, IELTS scores...'}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none placeholder:text-slate-400"
                />
              </div>

              <div className="flex items-start gap-2 text-[10px] text-slate-400">
                <input
                  type="checkbox"
                  required
                  defaultChecked
                  id="consent-feedback"
                  className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="consent-feedback">
                  {language === 'RU'
                    ? 'Соглашаюсь на хранение и обработку моих персональных данных согласно оферте.'
                    : 'I consent to the collection of my details.'}
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>{language === 'RU' ? 'Отправить сообщение' : 'Submit Inquire'}</span>
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};
