# 📅 Beautiful Calendar App

A modern, responsive calendar application built with Next.js, React, and TypeScript. Create, view, and manage events with a beautiful weekly calendar interface.

![Calendar App](https://img.shields.io/badge/Next.js-15.5.3-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19.1.0-blue?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-teal?style=flat&logo=tailwindcss)

## ✨ Features

- 📊 **Weekly Calendar View** - Clean, intuitive weekly layout
- ➕ **Event Creation** - Click any time slot to create events
- 🎨 **Beautiful UI** - Modern design with gradients and smooth animations
- 🎯 **Event Management** - Add titles, descriptions, and time ranges
- 🌈 **Color Coding** - 8 different colors to categorize events
- 💾 **Persistent Storage** - Events saved to JSON file
- 📱 **Responsive Design** - Works on desktop and mobile
- ⚡ **Fast Performance** - Built with Next.js and Turbopack

## 🚀 Quick Start

### Prerequisites

- Node.js 24.3.0+ (use `.nvmrc` if you have nvm)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jjdiaz24/calendar-app.git
   cd calendar-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📦 Dependencies

### Runtime Dependencies
- **Next.js 15.5.3** - React framework
- **React 19.1.0** - UI library
- **date-fns 4.1.0** - Date utility library
- **lucide-react 0.544.0** - Icon library

### Development Dependencies
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first CSS
- **ESLint 9** - Code linting

## 🏗️ Project Structure

```
calendar-app/
├── src/
│   ├── app/
│   │   ├── api/events/          # API routes for event management
│   │   └── page.tsx             # Main app component
│   ├── components/
│   │   ├── Calendar.tsx         # Weekly calendar view
│   │   └── EventModal.tsx       # Event creation modal
│   └── types/
│       └── event.ts             # TypeScript interfaces
├── data/
│   └── events.json              # Event storage (auto-generated)
├── public/                      # Static assets
└── package.json                 # Dependencies and scripts
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Setup

If using nvm (Node Version Manager):
```bash
nvm use  # Uses version from .nvmrc
```

## 🎯 API Endpoints

### GET /api/events
Retrieve all events
```bash
curl http://localhost:3000/api/events
```

### POST /api/events
Create a new event
```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "id": "unique-id",
    "title": "Meeting",
    "date": "2025-09-16T00:00:00.000Z",
    "startTime": "10:00",
    "endTime": "11:00",
    "description": "Team standup",
    "color": "bg-blue-500"
  }'
```

## 💾 Data Storage

Events are stored locally in `data/events.json`. The file structure:

```json
[
  {
    "id": "1758033119745",
    "title": "Team Meeting",
    "date": "2025-09-16T00:00:00.000Z",
    "startTime": "10:00",
    "endTime": "11:00",
    "description": "Weekly team standup",
    "color": "bg-blue-500"
  }
]
```

## 🎨 Customization

### Event Colors
Available color options in `src/components/EventModal.tsx`:
- `bg-blue-500`, `bg-green-500`, `bg-purple-500`, `bg-red-500`
- `bg-yellow-500`, `bg-pink-500`, `bg-indigo-500`, `bg-teal-500`

### Styling
The app uses Tailwind CSS. Modify styles in component files or extend the theme in `tailwind.config.js`.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
1. Build the app: `npm run build`
2. Deploy the `.next` folder to your hosting provider

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔮 Future Enhancements

- [ ] Event editing and deletion
- [ ] Recurring events support
- [ ] Calendar export/import
- [ ] Multiple calendar views (month, day)
- [ ] Event reminders
- [ ] User authentication
- [ ] Database integration

---

Built with ❤️ using Next.js and React
