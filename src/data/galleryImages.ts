/**
 * ============================================================
 *  GALERIA DE OBRAS - Configuracao centralizada das imagens
 * ============================================================
 *
 * COMO ADICIONAR NOVAS IMAGENS:
 *
 * 1. Coloque o arquivo em /public/images/
 * 2. Adicione o caminho no array `obras` abaixo seguindo o mesmo padrao
 * 3. O restante da galeria usa esse array automaticamente
 *
 * Exemplo:
 * '/images/obra44.jpeg'
 *
 * IMPORTANTE:
 * Use sempre o caminho comecando em '/images/'.
 * No Vite, arquivos em /public sao servidos diretamente da raiz.
 */

export interface GalleryImage {
  src: string;
  alt: string;
}

/**
 * Array base da galeria.
 *
 * Adicione novas imagens aqui no futuro para alimentar:
 * - a grade rotativa da secao principal
 * - a visualizacao completa acionada pelo botao "Ver todas as obras"
 * - a navegacao da lightbox (anterior/proxima)
 */
export const obras = [
  '/images/obra.jpeg',
  '/images/obra1.jpeg',
  '/images/obra2.jpeg',
  '/images/obra3.jpeg',
  '/images/obra4.jpeg',
  '/images/obra5.jpeg',
  '/images/obra6.jpeg',
  '/images/obra7.jpeg',
  '/images/obra8.jpeg',
  '/images/obra9.jpeg',
  '/images/obra10.jpeg',
  '/images/obra11.jpeg',
  '/images/obra12.jpeg',
  '/images/obra13.jpeg',
  '/images/obra14.jpeg',
  '/images/obra15.jpeg',
  '/images/obra16.jpeg',
  '/images/obra17.jpeg',
  '/images/obra18.jpeg',
  '/images/obra19.jpeg',
  '/images/obra20.jpeg',
  '/images/obra21.jpeg',
  '/images/obra22.jpeg',
  '/images/obra23.jpeg',
  '/images/obra24.jpeg',
  '/images/obra25.jpeg',
  '/images/obra26.jpeg',
  '/images/obra27.jpeg',
  '/images/obra28.jpeg',
  '/images/obra29.jpeg',
  '/images/obra30.jpeg',
  '/images/obra31.jpeg',
  '/images/obra32.jpeg',
  '/images/obra33.jpeg',
  '/images/obra34.jpeg',
  '/images/obra35.jpeg',
  '/images/obra36.jpeg',
  '/images/obra37.jpeg',
  '/images/obra38.jpeg',
  '/images/obra39.jpeg',
  '/images/obra41.jpeg',
  '/images/obra42.jpeg',
  '/images/obra43.jpeg',
] as const;

export const galleryImages: GalleryImage[] = obras.map((src, index) => ({
  src,
  alt: `Obra ${index + 1}`,
}));
