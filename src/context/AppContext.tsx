import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, VideoStory, ConsultationRequest } from '../types';
import { mockVideos } from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  videos: VideoStory[];
  addVideo: (video: Omit<VideoStory, 'id' | 'views' | 'date'>) => void;
  deleteVideo: (id: string) => void;
  updateVideoStatus: (id: string, status: VideoStory['status']) => void;
  requests: ConsultationRequest[];
  addRequest: (request: Omit<ConsultationRequest, 'id' | 'status' | 'date'>) => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  activeVideo: VideoStory | null;
  setActiveVideo: (video: VideoStory | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('RU');
  const [videos, setVideos] = useState<VideoStory[]>([]);
  const [requests, setRequests] = useState<ConsultationRequest[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activeVideo, setActiveVideo] = useState<VideoStory | null>(null);

  // Initialize with mock data
  useEffect(() => {
    setVideos(mockVideos);
    setRequests([
      {
        id: 'r1',
        name: 'Айбек Маратов',
        phone: '+7 (707) 123-45-67',
        city: 'Алматы',
        communicationMethod: 'WhatsApp',
        status: 'New',
        date: '2026-07-02'
      },
      {
        id: 'r2',
        name: 'Динара Серикова',
        phone: '+7 (777) 987-65-43',
        city: 'Астана',
        communicationMethod: 'Phone',
        status: 'Processed',
        date: '2026-07-01'
      }
    ]);
  }, []);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addVideo = (newVideoData: Omit<VideoStory, 'id' | 'views' | 'date'>) => {
    const newVideo: VideoStory = {
      ...newVideoData,
      id: `v_${Date.now()}`,
      views: Math.floor(Math.random() * 50) + 1,
      date: new Date().toISOString().split('T')[0],
    };
    setVideos((prev) => [newVideo, ...prev]);
    showToast(
      language === 'RU' 
        ? 'Видео успешно добавлено и опубликовано!' 
        : 'Video successfully added and published!',
      'success'
    );
  };

  const deleteVideo = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    showToast(
      language === 'RU' 
        ? 'Видео удалено' 
        : 'Video deleted',
      'info'
    );
  };

  const updateVideoStatus = (id: string, status: VideoStory['status']) => {
    setVideos((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status } : v))
    );
    showToast(
      language === 'RU'
        ? `Статус изменен на "${status}"`
        : `Status updated to "${status}"`,
      'success'
    );
  };

  const addRequest = (newReq: Omit<ConsultationRequest, 'id' | 'status' | 'date'>) => {
    const request: ConsultationRequest = {
      ...newReq,
      id: `req_${Date.now()}`,
      status: 'New',
      date: new Date().toISOString().split('T')[0]
    };
    setRequests((prev) => [request, ...prev]);
    showToast(
      language === 'RU'
        ? 'Заявка успешно отправлена! Наш менеджер свяжется с вами в течение 15 минут.'
        : 'Consultation request sent! We will contact you within 15 minutes.',
      'success'
    );
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        videos,
        addVideo,
        deleteVideo,
        updateVideoStatus,
        requests,
        addRequest,
        toasts,
        showToast,
        removeToast,
        activeVideo,
        setActiveVideo
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
