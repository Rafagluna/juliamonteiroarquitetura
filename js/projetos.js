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
      { src: 'img/tcc-interior-2.jpg',  alt: 'Acolhimento no ambiente técnico, jardim interno' },
      { src: 'img/tcc-fachada-01.jpg',  alt: 'Fachada 01 do terminal', tag: 'Fachada 01', fit: 'contain' },
      { src: 'img/tcc-fachada-02.jpg',  alt: 'Fachada 02 do terminal', tag: 'Fachada 02', fit: 'contain' },
      { src: 'img/tcc-fachada-03-04.jpg', alt: 'Fachadas 03 e 04 do terminal', tag: 'Fachada 03 e Fachada 04', fit: 'contain' },
      { src: 'img/tcc-manutencao-planta.jpg', alt: 'Planta técnica do prédio de manutenção', tag: 'Prédio de manutenção · Planta técnica', fit: 'contain' },
      { src: 'img/tcc-cortes.jpg',      alt: 'Cortes AA e BB do terminal', tag: 'Cortes', fit: 'contain' },
      { src: 'img/tcc-adm-2-pavimento.jpg', alt: 'Planta do 2º pavimento do prédio administrativo', tag: 'Prédio administrativo · 2º pavimento', fit: 'contain' },
      { src: 'img/tcc-adm-terreo.jpg',  alt: 'Planta do térreo do prédio administrativo', tag: 'Prédio administrativo · Térreo', fit: 'contain' },
      { src: 'img/tcc-manutencao-cobertura.jpg', alt: 'Planta de cobertura do prédio de manutenção', tag: 'Prédio de manutenção · Planta de cobertura', fit: 'contain' }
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
      'Unificação de duas áreas no RIOgaleão (Aeroporto Tom Jobim), com compatibilização entre disciplinas.',
      '<span class="m-sub">Quatro frentes, um mesmo território</span>',
      '<strong>Projetista</strong> · desenvolvimento e compatibilização.<br>Projetos multidisciplinares, executivos e detalhamentos em AutoCAD; análise de interferências.',
      '<strong>Técnica de campo</strong> · levantamentos e infraestrutura.<br>Vistorias e levantamentos das condições físicas e operacionais.',
      '<strong>Relatorista</strong> · diagnósticos e viabilidade.<br>RVP, diagnósticos e estudos de viabilidade técnica para novas ocupações comerciais.',
      '<strong>Planta cadastral</strong> · informação e qualidade.<br>Gestão e controle de qualidade da base cadastral arquitetônica de todo o sítio aeroportuário do Galeão, somando 18,8 milhões de m².'
    ],
    tags: 'Arquitetura · Incêndio · HVAC · Elétrica · Hidrossanitária',
    imagens: [
      { src: 'img/galeao.jpg', alt: 'Planta de unificação de áreas no RIOgaleão', fit: 'contain' }
    ]
  }
};
