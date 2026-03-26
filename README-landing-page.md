# Landing Page для майстерні з ремонту побутової техніки

## 🚀 Швидкий старт

### Вимоги
- Node.js 18+
- npm, yarn або bun

### Встановлення

```bash
# Розпакуйте архів
unzip landing-page-remont.zip

# Перейдіть в директорію проекту
cd landing-page-remont

# Встановіть залежності
npm install
# або
yarn install
# або
bun install

# Запустіть сервер розробки
npm run dev
# або
yarn dev
# або
bun dev
```

Відкрийте [http://localhost:3000](http://localhost:3000) у браузері.

## 📁 Структура проекту

```
src/
├── app/
│   ├── page.tsx          # Головна сторінка Landing Page
│   ├── layout.tsx        # Layout з SEO та GTM
│   ├── globals.css       # Глобальні стилі
│   └── api/
│       └── lead/
│           └── route.ts  # API для Telegram сповіщень
├── components/ui/        # shadcn/ui компоненти
├── hooks/               # React хуки
└── lib/                 # Утиліти
```

## ⚙️ Налаштування

### Telegram сповіщення

1. Створіть бота через [@BotFather](https://t.me/BotFather)
2. Отримайте токен бота
3. Дізнайтеся ваш chat_id (напишіть @userinfobot)
4. Створіть файл `.env.local`:

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
```

### Google Analytics

У файлі `src/app/layout.tsx` замініть:
- `GTM-XXXXXXX` → ваш Google Tag Manager ID
- `G-XXXXXXXXXX` → ваш Google Analytics ID

## 🎨 Кастомізація

### Контактні дані
У файлі `src/app/page.tsx` змініть:
```typescript
const PHONE_NUMBER = "+380 (44) 123-45-67"
const PHONE_LINK = "tel:+380441234567"
const VIBER_LINK = "viber://chat?number=%2B380441234567"
const TELEGRAM_LINK = "https://t.me/remont_kyiv"
```

### Кольори
У файлі `src/app/globals.css` змініть CSS змінні:
- `--primary` - основний колір (за замовчуванням зелений)
- `--accent` - акцентний колір

### Послуги
У масиві `services` додайте/видаліть послуги:
```typescript
const services = [
  {
    icon: WashingMachine,
    title: "Ремонт пральних машин",
    description: "...",
    price: "від 400 грн"
  },
  // ...
]
```

## 📱 Mobile-First

Сайт оптимізований для мобільних пристроїв:
- Responsive верстка
- Великі touch-targets (min 44px)
- Sticky CTA панель
- Клікабельні номери телефонів

## 🛠 Технології

- **Next.js 16** - React фреймворк
- **TypeScript** - типізація
- **Tailwind CSS 4** - стилізація
- **shadcn/ui** - UI компоненти
- **Lucide React** - іконки
- **Framer Motion** - анімації

## 📞 Підтримка

При виникненні питань звертайтеся до розробника.

---

© 2024 Landing Page для сервісного центру
