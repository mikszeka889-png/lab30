# Лабораторная работа №31 - Прогноз погоды с Firebase и PWA

## Описание проекта

Приложение для прогноза погоды с интеграцией Firebase и поддержкой Progressive Web App (PWA). Включает 5-секундный экран загрузки и может быть установлено как мобильное приложение.

## Функциональность

- 🌤️ Прогноз погоды для любого города
- 🔥 Интеграция с Firebase Firestore
- 📱 PWA поддержка (установка как приложение)
- ⏱️ 5-секундный экран загрузки с анимацией
- 📦 Оффлайн работа с кэшированием
- 🎨 Адаптивный дизайн

## Технологический стек

- **Frontend**: React 19, Vite
- **Бэкенд**: Firebase Firestore
- **PWA**: Vite PWA Plugin, Workbox
- **API**: Open-Meteo Weather API
- **Стили**: CSS3 с анимациями

## Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка Firebase

1. Создайте проект в [Firebase Console](https://console.firebase.google.com/)
2. Включите Firestore Database
3. Скопируйте конфигурацию проекта
4. Создайте файл `.env` в корне проекта:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 3. Запуск приложения

```bash
# Разработка
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр сборки
npm run preview
```

## Установка как мобильное приложение

### На Android/Chrome:

1. Откройте приложение в браузере Chrome
2. Нажмите на меню (три точки) → "Установить приложение"
3. Подтвердите установку

### На iOS/Safari:

1. Откройте приложение в Safari
2. Нажмите кнопку "Поделиться" → "На экран «Домой»"
3. Подтвердите добавление

## Структура проекта

```
src/
├── App.jsx          # Основной компонент приложения
├── App.css          # Стили приложения
├── firebase.js      # Конфигурация Firebase
├── main.jsx         # Точка входа с PWA регистрацией
└── index.css        # Глобальные стили

public/
├── manifest.json    # PWA манифест
├── sw.js           # Service Worker
└── vite.svg        # Иконка приложения
```

## Особенности реализации

### Экран загрузки

- 5-секундный splash screen с градиентным фоном
- Анимированная иконка погоды и загрузчик
- Плавные переходы с CSS анимациями

### PWA функциональность

- Автоматическая регистрация Service Worker
- Кэширование API запросов погоды
- Оффлайн работа базовых функций
- Адаптация под мобильные устройства

### Firebase интеграция

- Проверка подключения к Firestore
- Запись тестовых данных при проверке соединения
- Обработка ошибок инициализации

## API

Приложение использует [Open-Meteo API](https://open-meteo.com/) для получения данных о погоде:

- Геокодинг городов
- Текущая температура
- Скорость ветра
- Код состояния погоды

## Сборка для продакшена

```bash
npm run build
```

После сборки в папке `dist` будут все необходимые файлы для деплоя.

## Деплой

Приложение можно развернуть на любой статической платформе:

- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

---

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
