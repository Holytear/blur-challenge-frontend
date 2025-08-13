# Blur Challenge Frontend - React Uygulaması

## Ne Yaptım

Bu proje, Blur Teknoloji firmasının Full-Stack pozisyonu için geliştirdiğim modern React frontend uygulamasıdır. Şirket yönetim sistemi için kullanıcı arayüzü sağlıyor.

## Kullandığım Teknolojiler

### Ana Teknolojiler:
- React 19.1, Vite 6.3.5, React Router 7.6.2, TailwindCSS 4.1.10, DaisyUI 5.0.43

### Geliştirme Araçları:
- ESLint, Vite Dev Server, Environment Variables

## Nasıl Çalıştırılır

### Gereksinimler:
- Node.js (v18+), npm (v8+), Git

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

### 4. Test Et:
- Ana sayfa: `http://localhost:5173`
- Şirketler sayfası: `http://localhost:5173/enterprises`

## Ne Yaptım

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

## Build ve Deployment

### Development:
```bash
npm run dev
```

### Production:
```bash
npm run build
npm run preview
```

### Deployment Seçenekleri:
- Vercel, Netlify, Azure Static Web Apps, GitHub Pages

## Karşılaştığım Sorunlar

### Yaygın Sorunlar:
1. **Frontend Başlamıyor**: Node.js ve npm versiyonlarını kontrol et
2. **Backend Bağlantı Hatası**: Backend'in çalıştığını doğrula
3. **Build Hataları**: Dependencies'leri temizle

## API Integration

### Backend Gereksinimleri:
- `GET /api/Company` - Şirket listesi
- `POST /api/Company` - Yeni şirket oluşturma
- `PUT /api/Company/{id}/toggle-status` - Durum değiştirme
- `DELETE /api/Company/{id}` - Şirket silme

## Neler Başardım

### Tamamladığım Gereksinimler:
- Modern React Development (React 19 + Vite)
- Professional UI/UX (TailwindCSS + DaisyUI)
- Responsive Design (Mobile-first approach)
- Form Validation (Client-side validation)
- API Integration (Backend communication)
- Configuration Management (Environment variables)
- Code Quality (ESLint + best practices)

### Gösterdiğim Yetkinlikler:
- Modern Frontend (React 19, Vite, TailwindCSS)
- Component Architecture (Reusable, maintainable components)
- State Management (React hooks ve modern patterns)
- API Integration (RESTful API communication)
- Configuration (Environment-based settings)
- Build & Deployment (Production-ready builds)
- Code Quality (Professional development standards)

## İletişim

- **Developer**: [Your Name]
- **Position**: Full-Stack Developer
- **Company**: Blur Teknoloji
- **Project Type**: Frontend Case Study

---

*Bu proje, Blur Teknoloji firmasının Full-Stack pozisyonu için hazırladığım bir case study'dir. Modern frontend development practices kullanarak geliştirdim.*

