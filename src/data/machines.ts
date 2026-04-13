/**
 * ============================================================
 *  EQUIPAMENTOS DISPONÍVEIS — Configuração centralizada
 * ============================================================
 *
 * 📌 COMO ADICIONAR NOVOS EQUIPAMENTOS:
 *
 *  1. Coloque a imagem do equipamento na pasta:
 *       /public/images/nome-do-equipamento.jpg
 *
 *  2. Adicione uma nova entrada no array abaixo seguindo o padrão:
 *       {
 *         name: 'Nome do Equipamento',
 *         desc: 'Descrição breve do que ele faz.',
 *         image: '/images/nome-do-equipamento.jpg',
 *         tag: 'Categoria',
 *       }
 *
 *  ⚠️  Use sempre o caminho começando com '/images/' (sem '/public/').
 *      No Vite, arquivos em /public são servidos diretamente da raiz.
 *
 * ============================================================
 *
 * 📁 NOMES DE ARQUIVO PADRÃO (já esperados pela configuração):
 *
 *   escavadeira.jpg  →  Escavadeira Hidráulica
 *   munck.jpg        →  Caminhão Munck
 *   cacamba.jpg      →  Caminhão Caçamba
 *   trator.jpg       →  Trator
 *   rolo.jpg         →  Rolo Compactador
 *   esteira.jpg      →  Trator de Esteira
 *
 *   Coloque todos esses arquivos em:  /public/images/
 *
 * ============================================================
 */

export interface Machine {
  /** Nome do equipamento exibido no card */
  name: string;
  /** Descrição breve exibida abaixo do nome */
  desc: string;
  /**
   * Caminho da imagem.
   * Use '/images/nome-do-arquivo.jpg' para fotos em /public/images/
   */
  image: string;
  /** Tag de categoria exibida no canto do card (ex: 'Escavação') */
  tag: string;
}

/**
 * Lista de equipamentos exibidos na seção "Equipamentos Disponíveis".
 *
 * Para adicionar um novo equipamento:
 *  1. Copie a imagem para /public/images/
 *  2. Adicione um novo objeto neste array
 */
export const machines: Machine[] = [
  // ─── Adicione ou edite equipamentos abaixo ─────────────────────

  {
    name: 'Escavadeira Hidráulica',
    desc: 'Equipamento de grande porte para escavação, demolição e movimentação de terra em obras de infraestrutura.',
    image: '/images/escavadeira.jpg', // coloque o arquivo em /public/images/escavadeira.jpg
    tag: 'Escavação',
  },
  {
    name: 'Caminhão Munck',
    desc: 'Caminhão equipado com guindaste articulado para içamento e transporte de cargas pesadas com precisão.',
    image: '/images/munck.jpg', // coloque o arquivo em /public/images/munck.jpg
    tag: 'Içamento',
  },
  {
    name: 'Caminhão Caçamba',
    desc: 'Transporte de materiais a granel como areia, brita, aterro e resíduos de obras com alta capacidade de carga.',
    image: '/images/cacamba.jpg', // coloque o arquivo em /public/images/cacamba.jpg
    tag: 'Transporte',
  },
  {
    name: 'Trator',
    desc: 'Versátil e potente, ideal para movimentação de terra, auxílio em obras e trabalhos em terrenos difíceis.',
    image: '/images/trator.jpg', // coloque o arquivo em /public/images/trator.jpg
    tag: 'Terraplanagem',
  },
  {
    name: 'Rolo Compactador',
    desc: 'Compactação de solo, bases de pavimentação e camadas de aterro para garantir estrutura sólida e durável.',
    image: '/images/rolo.jpg', // coloque o arquivo em /public/images/rolo.jpg
    tag: 'Compactação',
  },
  {
    name: 'Trator de Esteira',
    desc: 'Equipamento robusto para desmatamento, remoção de toco e preparação inicial de terrenos acidentados.',
    image: '/images/esteira.jpg', // coloque o arquivo em /public/images/esteira.jpg
    tag: 'Destocamento',
  },
];
