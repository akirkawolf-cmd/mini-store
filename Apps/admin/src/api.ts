// src/api.ts
import { App, AppFormData } from './types';

// Имитация API запросов
const STORAGE_KEY = 'apps_data';

// Получение всех приложений
export const getApps = (): App[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  // Начальные данные
  const initialApps: App[] = [
    {
      id: 1,
      title: 'Яндекс',
      category: 'Поисковик',
      description: 'Поиск информации, карты, музыка и погода',
      icon: 'https://avatars.mds.yandex.net/i?id=911e09b445237fe333b5e9de35c3305334a3dd7a-9066051-images-thumbs&n=13',
      rating: 4.8,
    },
    {
      id: 2,
      title: 'Одноклассники',
      category: 'Соцсеть',
      description: 'Общайся с одноклассниками и старыми друзьями',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Odnoklassniki.svg/960px-Odnoklassniki.svg.png',
      rating: 4.4,
    },
    {
      id: 3,
      title: '2ГИС',
      category: 'Карты',
      description: 'Карты городов, организации и маршруты',
      icon: 'https://logo-teka.com/wp-content/uploads/2025/06/2gis-icon-logo.png',
      rating: 4.7,
    },
    {
      id: 4,
      title: 'Mail.ru',
      category: 'Почта',
      description: 'Электронная почта, облако и новости',
      icon: 'https://logo-teka.com/wp-content/uploads/2025/08/mail-ru-sign-logo.png',
      rating: 4.5,
    },
    {
      id: 5,
      title: 'ВКонтакте',
      category: 'Соцсеть',
      description: 'Общайся с друзьями, слушай музыку и смотри видео',
      icon: 'https://img.freepik.com/premium-vector/vkontakte-icon-paper-cut-style-social-media-icons_505135-262.jpg?semt=ais_hybrid&w=740&q=80',
      rating: 4.6,
    },
    {
      id: 6,
      title: 'Telegram',
      category: 'Мессенджер',
      description: 'Быстрый и безопасный обмен сообщениями',
      icon: 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png',
      rating: 4.9,
    },
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialApps));
  return initialApps;
};

// Добавление нового приложения
export const addApp = (appData: AppFormData): App => {
  const apps = getApps();
  const newId = Math.max(...apps.map(a => a.id), 0) + 1;
  const newApp: App = { ...appData, id: newId };
  apps.push(newApp);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  return newApp;
};

// Обновление приложения
export const updateApp = (id: number, appData: Partial<AppFormData>): App | null => {
  const apps = getApps();
  const index = apps.findIndex(a => a.id === id);
  if (index === -1) return null;
  apps[index] = { ...apps[index], ...appData };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  return apps[index];
};

// Удаление приложения
export const deleteApp = (id: number): boolean => {
  const apps = getApps();
  const filtered = apps.filter(a => a.id !== id);
  if (filtered.length === apps.length) return false;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
};

// Получение уникальных категорий
export const getCategories = (): string[] => {
  const apps = getApps();
  return ['all', ...new Set(apps.map(app => app.category))];
};