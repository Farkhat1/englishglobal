import React from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle, HelpCircle } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const { language, addRequest } = useApp();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
      city: city || 'Алматы',
      communicationMethod: method || 'WhatsApp'
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
        {/* Backdrop overlay */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          id="consultation-modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden text-slate-800"
        >
          {/* Header */}
          <div className="bg-[#0B1F3A] text-white p-6 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-extrabold tracking-tight">
              {language === 'RU' ? 'Бесплатная консультация' : 'Free Consultation'}
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              {language === 'RU'
                ? 'Оставьте контакты, и наш сертифицированный визовый эксперт свяжется с вами в течение 15 минут.'
                : 'Leave your contacts, and our certified visa counselor will get in touch with you within 15 minutes.'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                {language === 'RU' ? 'Ваше имя' : 'Your name'} *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder={language === 'RU' ? 'Например, Алимхан' : 'e.g. Alimkhan'}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                {language === 'RU' ? 'Номер телефона' : 'Phone number'} *
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="+7 (707) 123-4567"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                {language === 'RU' ? 'Ближайший город' : 'Nearest City'}
              </label>
              <select
                name="city"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm bg-slate-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              >
                <option value="Алматы">{language === 'RU' ? 'Алматы (Главный офис)' : 'Almaty (Main)'}</option>
                <option value="Астана">{language === 'RU' ? 'Астана' : 'Astana'}</option>
                <option value="Актау">{language === 'RU' ? 'Актау' : 'Aktau'}</option>
                <option value="Другой">{language === 'RU' ? 'Другой город' : 'Other'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {language === 'RU' ? 'Способ связи' : 'Preferred Contact'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'WhatsApp', label: 'WhatsApp', color: 'border-emerald-200 text-emerald-700 bg-emerald-50/40 hover:bg-emerald-50' },
                  { value: 'Telegram', label: 'Telegram', color: 'border-sky-200 text-sky-700 bg-sky-50/40 hover:bg-sky-50' },
                  { value: 'Phone', label: 'Звонок', labelEn: 'Call', color: 'border-blue-200 text-blue-700 bg-blue-50/40 hover:bg-blue-50' }
                ].map((item, idx) => (
                  <label
                    key={idx}
                    className="flex flex-col items-center justify-center p-2.5 border rounded-lg text-xs font-bold cursor-pointer transition-all hover:scale-[1.02] relative"
                  >
                    <input
                      type="radio"
                      name="method"
                      value={item.value}
                      defaultChecked={idx === 0}
                      className="absolute top-1.5 right-1.5 w-3 h-3 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="mt-1">{language === 'RU' ? item.label : (item.labelEn || item.label)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1 text-slate-500 text-[11px] leading-relaxed">
              <input
                type="checkbox"
                required
                defaultChecked
                id="modal-consent"
                className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="modal-consent">
                {language === 'RU'
                  ? 'Я согласен на обработку персональных данных и соглашаюсь с условиями политики конфиденциальности.'
                  : 'I consent to the processing of my personal details in line with the privacy policy.'}
              </label>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-red-600 hover:bg-red-500 text-white font-extrabold text-sm rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-red-600/30 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{language === 'RU' ? 'Отправить запрос' : 'Submit Inquire'}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
