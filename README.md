# AxiosTech Systems — Landing Page

Landing page de alta conversão para a **AxiosTech Systems**, construída com foco em performance, design moderno e experiência do usuário.

## Stack

- **React 18** + **TypeScript**
- **Vite** (build e dev server)
- **Tailwind CSS** (estilização utilitária)
- **Framer Motion** (animações de scroll)
- **Lucide React** (ícones)

## Estrutura

```
src/
├── components/         # Componentes de seção (Hero, Services, Process, etc.)
│   └── ui/             # Componentes reutilizáveis (Reveal, SectionHeading)
├── data/
│   └── site.ts         # Conteúdo centralizado (textos, serviços, contatos)
├── App.tsx             # Composição das seções
├── main.tsx            # Entry point
└── index.css           # Estilos base + utilitários Tailwind
```

Todo o conteúdo textual e os dados de contato ficam centralizados em `src/data/site.ts`,
facilitando manutenção sem tocar na estrutura dos componentes.

## Scripts

```bash
npm install     # instala as dependências
npm run dev     # ambiente de desenvolvimento (http://localhost:5173)
npm run build   # gera a build de produção em /dist
npm run preview # pré-visualiza a build de produção
```

## Deploy (Vercel)

Framework Preset: **Vite** · Root Directory: `./` · Build Command: `npm run build` · Output: `dist`

Conecte o repositório na Vercel — a detecção automática do Vite basta para o deploy.

## Personalização

Para atualizar textos, serviços ou dados de contato, edite apenas `src/data/site.ts`.
