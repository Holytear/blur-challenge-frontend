# Blur Challenge Frontend - React Uygulaması

Bu proje, Blur Teknoloji firmasının Full-Stack pozisyonu için geliştirdiğim modern React frontend uygulamasıdır. Şirket yönetim sistemi için kullanıcı arayüzü sağlıyor.

### Ana Teknolojiler:
- React, Vite, React Router, TailwindCSS, DaisyUI 

### Gereksinimler:
- Node.js, npm, Git

### 1. Repository'yi Clone Et:
```bash
git clone <frontend-repo-url>
cd blur-challenge-frontend-main
```

### 2. Dependencies'leri Yükle:
```bash
npm install
```

### 3. Development Server'ı Başlat:
```bash
npm run dev
```

Frontend `http://localhost:5173` portunda çalışacak

### 4. Test:
- Ana sayfa: `http://localhost:5173`
- Şirketler sayfası: `http://localhost:5173/enterprises`

### Ana Özellikler:
- Şirket listesi, oluşturma, detayları, durum yönetimi, silme

### UI/UX Özellikleri:
- Responsive design, modern interface, form validation, loading states, error handling, Türkçe dil desteği

### Teknik Özellikler:
- Component architecture, state management, API integration, configuration management, code quality

## Proje Yapısı

```
src/
├── components/     # Reusable UI components
├── contexts/       # React contexts
├── requests/       # API call functions
├── routes/         # Page components
├── utils/          # Utility functions
└── config/         # Configuration management
```

### Önemli Component'ler:
- `Enterprises.jsx` - Ana şirket yönetim sayfası
- `App.jsx` - Ana uygulama component'i
- `config/config.js` - Uygulama konfigürasyonu
- `utils/requesting.jsx` - API communication utilities

### Development:
```bash
npm run dev
```

### Production:
```bash
npm run build
npm run preview
```

### Backend Gereksinimleri:
- `GET /api/Company` - Şirket listesi
- `POST /api/Company` - Yeni şirket oluşturma
- `PUT /api/Company/{id}/toggle-status` - Durum değiştirme
- `DELETE /api/Company/{id}` - Şirket silme

### Gereksinimler:
- Modern React Development (React + Vite)
- Professional UI/UX (TailwindCSS + DaisyUI)
- Responsive Design (Mobile-first approach)
- Form Validation (Client-side validation)
- API Integration (Backend communication)
- Configuration Management (Environment variables)
- Code Quality (ESLint + best practices)

### Yetkinlikler:
- Modern Frontend (React, Vite, TailwindCSS)
- Component Architecture (Reusable, maintainable components)
- State Management (React hooks ve modern patterns)
- API Integration (RESTful API communication)
- Configuration (Environment-based settings)
- Build & Deployment (Production-ready builds)
- Code Quality (Professional development standards)
