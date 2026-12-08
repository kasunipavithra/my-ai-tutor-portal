# My AI Tutor Portal

A front-end-only prototype of an AI tutoring platform, built to learn React. The data is mocked and there is no real AI yet.

## Stack

- React 19 + TypeScript, built with Vite
- Tailwind CSS v4
- shadcn/ui (Radix, Nova preset) with lucide-react icons

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run lint     # run ESLint
```

## Project structure

```
src/
  components/
    ui/          shadcn components (add more with `npx shadcn@latest add <name>`)
    layout/      AppLayout, Header, Sidebar
    dashboard/   dashboard widgets
  lib/utils.ts   cn() class-name helper
  index.css      Tailwind import and theme (brand colour = --primary)
```

Imports use the `@/` alias for `src/`.
