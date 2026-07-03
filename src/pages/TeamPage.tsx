import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockTeam } from '../data/mockData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Mail, Phone, Award, ShieldAlert } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const { language } = useApp();
  const [activeOffice, setActiveOffice] = useState('Все');

  const offices = ['Все', 'Алматы', 'Астана', 'Актау'];

  const filteredTeam = mockTeam.filter((member) => 
    activeOffice === 'Все' || member.office === activeOffice
  );

  return (
    <div id="team-page-wrapper" className="bg-[#F8FAFC] pb-24 text-left">
      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {language === 'RU' ? 'Наша команда экспертов' : 'Our Professional Advisors'}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
            {language === 'RU'
              ? 'Сертифицированные образовательные консультанты и визовые стратеги, которые искренне заботятся о будущем каждого студента.'
              : 'Our verified consultants regularly visit U.S. states and colleges to maintain top success standards.'}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        {/* Office Location Filter Chips */}
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-100 pb-6 text-xs">
          <span className="text-slate-400 font-bold uppercase tracking-wider mr-2">
            {language === 'RU' ? 'Выберите филиал:' : 'Filter by office:'}
          </span>
          {offices.map((office) => (
            <button
              key={office}
              onClick={() => setActiveOffice(office)}
              className={`px-4 py-2 rounded-lg font-bold cursor-pointer transition-all ${
                activeOffice === office
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200'
              }`}
            >
              {office === 'Все' ? (language === 'RU' ? 'Все офисы' : 'All Offices') : office}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        {filteredTeam.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-xl p-12 text-center max-w-md mx-auto shadow-sm">
            <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-base font-bold text-[#0B1F3A]">{language === 'RU' ? 'Сотрудники не найдены' : 'No experts found'}</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredTeam.map((member) => (
              <div 
                key={member.id} 
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:border-slate-200 transition-all flex flex-col justify-between group"
              >
                <div className="relative aspect-[4/5] bg-slate-200 overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-red-600 text-white text-[9px] font-bold px-2.5 py-1 rounded shadow uppercase">
                    {member.office}
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-sm text-[#0B1F3A]">
                      {language === 'RU' ? member.name : (member.nameEn || member.name)}
                    </h3>
                    <p className="text-xs text-blue-600 font-semibold">
                      {language === 'RU' ? member.position : (member.positionEn || member.position)}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider pt-1 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-red-500" />
                      <span>{language === 'RU' ? member.experience : (member.experienceEn || member.experience)}</span>
                    </p>
                    <p className="text-xs text-slate-500 line-clamp-4 mt-4 pt-4 border-t border-slate-50 leading-relaxed">
                      {language === 'RU' ? member.description : (member.descriptionEn || member.description)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 mt-6 flex gap-2 justify-between text-[11px] text-slate-400 font-semibold">
                    <span>{member.email || 'counselor@englishglobal.kz'}</span>
                    <span>{language === 'RU' ? 'Сертифицирован' : 'Certified'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
