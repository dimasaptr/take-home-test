# Dominoes

Single Page Application (SPA) untuk menampilkan dan memanipulasi kartu domino menggunakan React + TypeScript.

## Fitur

- Menampilkan semua kartu domino dari `defaultData`
- Menampilkan jumlah double number
- Sort `ASC` dan `DESC` berdasarkan angka sisi atas
- Flip kartu (atas <-> bawah)
- Remove duplicate kombinasi (`[a,b]` sama dengan `[b,a]`)
- Remove berdasarkan total angka tertentu
- Reset ke data awal

## Menjalankan Project

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run build
npm run lint
```

## Struktur Utama

- `src/App.tsx` - state, handler, dan render UI
- `src/utils/domino.ts` - logic domino
- `src/App.css` - styling utama
- `src/index.css` - styling global
