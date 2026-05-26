// ╔═══════════════════════════════════════════════════════════════════╗
// ║   LUFRIVEL AUTO CENTER — PAINEL DE CONTROLE DO SITE              ║
// ║   Edite APENAS este arquivo para alterar qualquer conteúdo.      ║
// ║   Não é necessário tocar no HTML. Tudo que aparece no site       ║
// ║   está aqui organizado por seção.                                ║
// ╚═══════════════════════════════════════════════════════════════════╝

const SITE = {

  // ── 1. DADOS DA EMPRESA ──────────────────────────────────────────────
  empresa: {
    nome:      "Lufrivel",
    subtitulo: "Auto Center",
    cidade:    "Lucas do Rio Verde – MT",
    badge:     "🏆 Referência em Lucas do Rio Verde – MT",

    // Hero: cada item do array é uma linha do título principal
    heroLinhas:      ["Cuidamos", "do seu", "carro."],
    heroDestaqueIdx: 2,   // índice (0 = primeira linha) da linha que fica amarela

    heroSub: "Do motor ao acabamento, oferecemos mais de 30 serviços automotivos com equipe especializada e atendimento humanizado.",

    stats: [
      { numero: "30+",  label: "Serviços"    },
      { numero: "6",    label: "Dias/semana" },
      { numero: "100%", label: "Compromisso" },
    ],
  },


  // ── 2. SEÇÃO SOBRE ───────────────────────────────────────────────────
  sobre: {
    imagemUrl:    "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80",
    imagemAlt:    "Mecânico trabalhando no carro",
    badgeNumero:  "+10",
    badgeTexto:   "Anos de\nExperiência",   // \n quebra em duas linhas

    tituloParte1: "Uma equipe que",         // linha normal (escura)
    tituloParte2: "você pode confiar.",     // linha destacada (amarela)

    textos: [
      "A Lufrivel Auto Center é um centro automotivo completo em Lucas do Rio Verde, MT. Nossa missão é cuidar do seu veículo como se fosse nosso, com honestidade, transparência e técnica de excelência.",
      "Temos profissionais altamente capacitados e equipamentos modernos para resolver desde a troca de óleo até diagnósticos eletrônicos avançados — tudo com o calor humano do atendimento que só uma empresa local oferece.",
    ],

    diferenciais: [
      { icon: "🔍", titulo: "Diagnóstico Preciso",      texto: "Scanner de última geração para identificar falhas com exatidão."   },
      { icon: "💡", titulo: "Atendimento Transparente", texto: "Orçamento sem surpresas e explicações claras sobre o serviço."     },
      { icon: "⚡", titulo: "Rapidez e Eficiência",     texto: "Respeitamos o seu tempo e cumprimos os prazos combinados."         },
      { icon: "🛡️", titulo: "Garantia nos Serviços",   texto: "Trabalhamos com qualidade e responsabilidade em tudo que fazemos." },
    ],
  },


  // ── 3. HORÁRIOS DE FUNCIONAMENTO ─────────────────────────────────────
  // Use \n para separar dois horários dentro do mesmo card
  horarios: [
    { dia: "Segunda – Sexta", horario: "7h15 – 11h30\n13h15 – 18h00", fechado: false },
    { dia: "Sábado",          horario: "7h15 – 12h00",                 fechado: false },
    { dia: "Domingo",         horario: "Fechado",                       fechado: true  },
  ],


  // ── 4. SERVIÇOS ──────────────────────────────────────────────────────
  servicos: [
    { icon: "🔧",  nome: "Ajuste de Motores"                },
    { icon: "🛞",  nome: "Alinhamento de Pneus"             },
    { icon: "❄️",  nome: "Ar-condicionado"                  },
    { icon: "⚡",  nome: "Autoelétrico"                     },
    { icon: "⚖️",  nome: "Balanceamento das Rodas"          },
    { icon: "🔋",  nome: "Bateria"                          },
    { icon: "🔬",  nome: "Diagnóstico de Motor"             },
    { icon: "✨",  nome: "Enceramento"                      },
    { icon: "🛑",  nome: "Freios"                           },
    { icon: "🔨",  nome: "Funilaria"                        },
    { icon: "🧹",  nome: "Limpeza Geral de Veículos"        },
    { icon: "🛢️",  nome: "Lubrificantes"                    },
    { icon: "🎨",  nome: "Personalização"                   },
    { icon: "🏎️",  nome: "Pneus"                            },
    { icon: "🔩",  nome: "Reparo de Motor"                  },
    { icon: "🔗",  nome: "Suspensão e Direção"              },
    { icon: "🪟",  nome: "Reparo de Vidros"                 },
    { icon: "💨",  nome: "Reparo e Instalação A/C"          },
    { icon: "⚙️",  nome: "Reparo Elétrico"                  },
    { icon: "🔄",  nome: "Manutenção Geral"                 },
    { icon: "🕯️",  nome: "Reparos em Vela"                  },
    { icon: "🌀",  nome: "Amortecedor"                      },
    { icon: "💡",  nome: "Restauração de Farol"             },
    { icon: "🔥",  nome: "Sistema de Exaustão"              },
    { icon: "✦",   nome: "Soldagem em Automóveis"           },
    { icon: "🔁",  nome: "Transmissão"                      },
    { icon: "🌬️",  nome: "Troca de Filtro A/C e Cabine"     },
    { icon: "🛢️",  nome: "Troca de Óleo e Filtros"          },
    { icon: "💉",  nome: "Limpeza de Bicos"                 },
    { icon: "📡",  nome: "Regulagem da Injeção Eletrônica"  },
    { icon: "🎛️",  nome: "Regulagem de Motor"               },
    { icon: "💨",  nome: "Escapamento"                      },
  ],


  // ── 5. GALERIA ───────────────────────────────────────────────────────
  // A PRIMEIRA foto é a destaque (aparece maior).
  // Para trocar uma foto, substitua a URL pela foto desejada.
  // Recomendado: mínimo 4 fotos, máximo 7.
  galeria: [
    { url: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=900&q=80", alt: "Oficina mecânica"          },
    { url: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80", alt: "Motor sendo diagnosticado" },
    { url: "https://images.unsplash.com/photo-1600177537924-4040c5e1b9c7?w=600&q=80", alt: "Troca de pneu"             },
    { url: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=600&q=80", alt: "Mecânico especializado"    },
    { url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",    alt: "Serviço de freios"         },
  ],


  // ── 6. PERGUNTAS FREQUENTES ──────────────────────────────────────────
  faq: [
    {
      pergunta: "Preciso agendar ou posso ir direto?",
      resposta:  "Você pode ir direto à nossa loja dentro do horário de atendimento. Para garantir que a equipe certa estará disponível, recomendamos agendar pelo WhatsApp — é rápido e fácil!",
    },
    {
      pergunta: "Quanto tempo leva uma troca de óleo?",
      resposta:  "Uma troca de óleo padrão leva em torno de 30 a 60 minutos, dependendo do modelo do veículo e dos filtros a serem substituídos.",
    },
    {
      pergunta: "Vocês atendem todos os tipos de veículo?",
      resposta:  "Sim! Atendemos carros de passeio, caminhonetes e utilitários leves de diversas marcas e modelos, tanto a gasolina quanto flex e diesel.",
    },
    {
      pergunta: "O diagnóstico é cobrado?",
      resposta:  "Oferecemos diagnóstico inicial gratuito para identificar a origem do problema. Após a identificação, passamos um orçamento detalhado para sua aprovação antes de qualquer serviço.",
    },
    {
      pergunta: "Como funcionam os serviços de ar-condicionado?",
      resposta:  "Realizamos limpeza, recarga de gás, troca de filtros de cabine, reparo de vazamentos e instalação completa de sistemas A/C.",
    },
    {
      pergunta: "Atendem no sábado à tarde?",
      resposta:  "Aos sábados funcionamos das 7h15 às 12h. Domingo estamos fechados para descanso da equipe. Planeje sua visita com antecedência!",
    },
  ],


  // ── 7. INFORMAÇÕES DE CONTATO ─────────────────────────────────────────
  contato: {
    endereco:      "Av. Amazonas, 1163–1407\nCentro – Lucas do Rio Verde, MT\nCEP 78460-001",
    whatsapp:      "(65) 98411-8639",
    whatsappLink:  "https://wa.me/5565984118639",
    instagram:     "@lufrivel_autocenter",
    instagramLink: "https://www.instagram.com/lufrivel_autocenter/",
    mapEmbedUrl:   "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3809.1!2d-55.342!3d-13.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93a0f3cf276d7ed5%3A0xb564e11627883d21!2sLufrivel%20Auto%20Center!5e0!3m2!1spt-BR!2sbr!4v1716000000000",
  },

};
