/**
 * ============================================================
 *  GALERIA DE OBRAS — Configuração centralizada das imagens
 * ============================================================
 *
 * 📌 COMO ADICIONAR NOVAS IMAGENS:
 *
 *  1. Coloque o arquivo de imagem na pasta:
 *       /public/images/nome-do-arquivo.jpg
 *
 *  2. Adicione uma nova entrada no array abaixo seguindo o padrão:
 *       { src: '/images/nome-do-arquivo.jpg', alt: 'Descrição da obra' }
 *
 *  ⚠️  Use sempre o caminho começando com '/images/' (sem '/public/').
 *      No Vite, arquivos em /public são servidos diretamente da raiz.
 *
 * ============================================================
 *
 * 💡 EXEMPLO com imagem local:
 *
 *    { src: '/images/terraplanagem-manaus.jpg', alt: 'Terraplanagem em Manaus' },
 *
 * ============================================================
 */

export interface GalleryImage {
  /** Caminho da imagem — use '/images/nome-do-arquivo.jpg' para fotos locais */
  src: string;
  /** Texto alternativo exibido por leitores de tela (acessibilidade) */
  alt: string;
}

/**
 * Array principal da Galeria de Obras.
 *
 * Adicione ou remova entradas aqui para controlar quais imagens aparecem
 * na seção "Galeria de Obras" da página Maquinário & Obras.
 *
 * Para usar imagens locais, substitua as URLs externas por:
 *   '/images/nome-do-arquivo.jpg'
 * e coloque o arquivo em /public/images/
 */
export const galleryImages: GalleryImage[] = [
  // ─── Adicione suas fotos de obras abaixo ───────────────────────
  // Exemplo com imagem local:
  // { src: '/images/obra-01.jpg', alt: 'Obra 1 — Terraplanagem' },

  // ─── Imagens atuais (substitua pelos seus arquivos locais) ──────
  {
    src: '/images/imagen1.jpeg',
    alt: 'Obra 1',
  },
  {
    src: '/images/imagen2.jpeg',
    alt: 'Obra 2',
  },
  {
    src: '/images/imagen3.jpeg',
    alt: 'Obra 3',
  },
  {
    src: '/images/imagen4.jpeg',
    alt: 'Obra 4',
  },
  {
    src: '/images/imagen5.jpeg',
    alt: 'Obra 5',
  },
  {
    src: '/images/imagen6.jpeg',
    alt: 'Obra 6',
  },
  {
    src: '/images/imagen7.jpg',
    alt: 'Obra 7',
  },
  {
    src: '/images/imagen8.jpg',
    alt: 'Obra 8',
  },
  {
    src: '/images/imagen9.jpg',
    alt: 'Obra 9',
  },
];
