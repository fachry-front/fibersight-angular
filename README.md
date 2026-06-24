# FiberSight — Angular Edition

> IoT Fiber Optic Monitoring Dashboard  
> Dibangun dengan Angular 17 (Standalone Components) + Tailwind CSS + Angular Signals

---

## 🆚 Perbandingan Framework

| Aspek | Vue 3 | Angular 17 |
|---|---|---|
| State | `ref()`, `computed()` (Pinia) | `signal()`, `computed()` (built-in) |
| Template | `v-if`, `v-for` | `@if`, `@for` (new syntax) |
| Lifecycle | `onMounted`, `onUnmounted` | `ngOnInit`, `ngOnDestroy` |
| Routing | Vue Router | Angular Router |
| DI | `inject()` composable | `inject()` / constructor DI |
| Build | Vite | Angular CLI (Webpack) |
| Bundle size | ~60kb gzip | ~130kb gzip |

---

## 🚀 Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm start
# atau
ng serve
```

Buka: `http://localhost:4200`

### 3. Pastikan backend jalan
```bash
# Di folder fibersight-vue-backend
npm run dev
```

---

## 📁 Struktur

```
src/app/
├── models/
│   └── device.model.ts      # Interface + threshold constants
├── services/
│   ├── device.service.ts    # API + WebSocket (Angular Signals)
│   └── theme.service.ts     # Auto dark/light mode by time
├── components/
│   └── common/
│       ├── badge.component.ts
│       └── safe-html.pipe.ts
├── pages/
│   ├── overview/            # Dashboard utama
│   ├── devices/             # Device management
│   ├── topology/            # Network tree SVG
│   ├── analytics/           # Trend charts SVG
│   ├── alerts/              # Alarm center
│   └── settings/            # Config + theme
├── app.component.ts         # Root: sidebar + header
├── app.routes.ts            # Lazy-loaded routes
└── app.config.ts            # App bootstrap config
```

---

## 🌙 Dark / Light Mode

Mode berubah **otomatis berdasarkan waktu sistem** tanpa refresh:

```
Dark Mode:  17:00 – 05:00
Light Mode: 05:01 – 16:59
```

Diimplementasikan di `ThemeService` menggunakan `setInterval` yang cek waktu tiap menit.

---

## ⚡ Angular Signals vs Vue ref()

```typescript
// Angular Signals
const count = signal(0)
count.set(1)
count.update(v => v + 1)
count()  // baca nilai

// Vue ref()
const count = ref(0)
count.value = 1
count.value++
count.value  // baca nilai
```

---

## 📊 Aspek yang Diukur (Tugas Perbandingan)

Gunakan **Chrome DevTools → Performance / Lighthouse** untuk ukur:

| Metrik | Cara ukur |
|---|---|
| First Load Time | Network tab → lihat DOMContentLoaded |
| Time to Interactive | Lighthouse → TTI score |
| Bundle Size | Network tab → JS bundle size |
| First Navigation | Performance tab → measure route change |

---

> © 2026 FiberSight v1.0.0 · Angular Edition · PT. SOLU
