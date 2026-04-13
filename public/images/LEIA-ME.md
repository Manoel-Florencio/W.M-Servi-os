# 📁 Pasta de Imagens da Galeria de Obras

Esta pasta armazena todas as imagens exibidas na **Galeria de Obras** do site.

---

## ➕ Como adicionar novas imagens

1. Copie o arquivo de imagem para esta pasta (`/public/images/`)
   - Formatos recomendados: `.jpg`, `.jpeg`, `.webp`
   - Resolução sugerida: mínimo 800×600px
   - Tamanho recomendado: abaixo de 500KB por imagem (para carregamento rápido)

2. Abra o arquivo `src/data/galleryImages.ts`

3. Adicione uma nova entrada no array `galleryImages`:

```ts
{
  src: '/images/nome-do-arquivo.jpg', // nome exato do arquivo nesta pasta
  alt: 'Descrição da obra',           // texto alternativo (acessibilidade)
}
```

---

## 🗂️ Estrutura de exemplo

```
public/
  images/
    obra-01.jpg
    obra-02.jpg
    terraplanagem-manaus.jpg
```

```ts
// src/data/galleryImages.ts
export const galleryImages = [
  { src: '/images/obra-01.jpg',             alt: 'Obra de terraplanagem' },
  { src: '/images/obra-02.jpg',             alt: 'Transporte de materiais' },
  { src: '/images/terraplanagem-manaus.jpg', alt: 'Terraplanagem em Manaus' },
];
```

> **Atenção:** No Vite, tudo dentro de `/public` é servido a partir da raiz. Por isso o caminho no código é `/images/arquivo.jpg` e não `/public/images/arquivo.jpg`.
