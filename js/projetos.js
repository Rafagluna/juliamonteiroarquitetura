/*
 * CONTEÚDO DOS PROJETOS (modal "Ver mais detalhes")
 * --------------------------------------------------
 * Para adicionar mais imagens: coloque o arquivo em /img e inclua o caminho em "imagens".
 * Para detalhar a descrição: edite "texto" (cada item do array vira um parágrafo, aceita HTML simples).
 * A primeira imagem da lista é a que abre em destaque.
 */
window.PROJETOS = {
  terminal: {
    eyebrow: '01 · Trabalho de Conclusão de Curso · IBMR',
    titulo: 'Terminal Aeroviário de Cargas',
    texto: [
      'Terminal logístico aeroportuário de cargas, pensado para otimizar os fluxos operacionais e integrar diferentes modais de transporte. A proposta alia eficiência funcional, soluções sustentáveis e uma arquitetura contemporânea voltada às demandas do setor logístico.',
      'Autoria do projeto. Programa: terminal logístico aeroportuário de cargas.'
    ],
    tags: 'Fluxo · Integração · Sustentabilidade',
    imagens: [
      { src: 'img/tcc-capa.jpg',        alt: 'Terminal Aeroviário de Cargas ao entardecer' },
      { src: 'img/tcc-fachada.jpg',     alt: 'Fachada do terminal com cobertura em curva' },
      { src: 'img/tcc-patio.jpg',       alt: 'Vista aérea do pátio de cargas' },
      { src: 'img/tcc-interior-1.jpg',  alt: 'Acolhimento no ambiente técnico, estar' },
      { src: 'img/tcc-interior-2.jpg',  alt: 'Acolhimento no ambiente técnico, jardim interno' }
    ]
  },

  paisagismo: {
    eyebrow: '02 · Condomínio residencial',
    titulo: 'Paisagismo',
    texto: [
      'Estudo paisagístico para condomínio residencial, com foco em espaços de convivência, lazer e integração com a natureza.',
      'O projeto contemplou a setorização das áreas externas, a especificação de vegetação, pavimentação e mobiliário urbano, visando conforto ambiental, bem-estar e valorização dos espaços coletivos.'
    ],
    tags: 'Escopo · Setorização · Vegetação · Pavimentação · Mobiliário urbano',
    imagens: [
      { src: 'img/paisagismo-capa.jpg',    alt: 'Praça de convivência com pérgola' },
      { src: 'img/paisagismo-praca.jpg',   alt: 'Pérgola e mobiliário urbano' },
      { src: 'img/paisagismo-lago.jpg',    alt: 'Lago com ponte' },
      { src: 'img/paisagismo-passeio.jpg', alt: 'Passeio arborizado' }
    ]
  },

  galeao: {
    eyebrow: '03 · Projeto profissional RIOgaleão',
    titulo: 'Infraestrutura aeroportuária',
    texto: [
      'Unificação de duas áreas no Aeroporto Internacional Tom Jobim, RIOgaleão, com compatibilização entre disciplinas.',
      'Papel: projetista, desenvolvimento e compatibilização.<br>Disciplinas: arquitetura, incêndio, HVAC, elétrica e hidrossanitária.<br>Ferramenta: AutoCAD.'
    ],
    tags: 'Arquitetura · Incêndio · HVAC · Elétrica · Hidrossanitária',
    imagens: [
      { src: 'img/galeao.jpg', alt: 'Planta de unificação de áreas no RIOgaleão', fit: 'contain' }
    ]
  }
};
