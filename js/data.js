/* =========================================================================
   DADOS DA LINHA DO TEMPO — Culto de Kosta
   -------------------------------------------------------------------------
   Este é o único arquivo que você precisa editar para mudar o conteúdo.

   Campos de cada evento:
     t        → posição no tempo (número). Para anos reais, use o ano com
                fração para o mês (ex.: 1942.65 ≈ agosto de 1942).
                Para a pré-história/religião, use "pre" (ver abaixo).
     pre      → (só antes de 1871) grupo do período: 0 = Pré-história,
                1 = Antiguidade, 2 = Idade Média, 3 = Idade Moderna.
     date     → texto da data exibido na tela.
     title    → título do evento (mantido no idioma original dos artigos).
     size     → "big" (bola vazada com ícone) ou "small" (bolinha cheia).
     icon     → ícone central dos eventos grandes (ver lista em icons.js).
     badges   → ícones extras ao lado do título (ex.: "wolf", "cross",
                "baby", "tank", "cult").
     anim     → animações: "pulse", "glow", "glitch", "drip", "mist".
     cat      → categoria exibida no quadro.
     people   → personagens envolvidos.
     period   → período (subtítulo do artigo) ao qual o evento pertence.
     summary  → resumo exibido no quadro explicativo.
     wiki     → link da página correspondente no Notion (deixe "" se não
                houver; o botão só aparece quando há link).
   ========================================================================= */

window.TIMELINE = {
  /* Eras do culto e suas cores (linha e marcadores). */
  eras: [
    { id: "founders",      name: "Founders",      start: 1890, color: "#834F41" },
    { id: "consolidators", name: "Consolidators", start: 1930, color: "#472F47" },
    { id: "builders",      name: "Builders",      start: 1955, color: "#5F2E34" },
    { id: "orchestrators", name: "Orchestrators", start: 1985, color: "#1F2839" },
    { id: "stewards",      name: "Stewards",      start: 2010, color: "#3A3E2F" }
  ],

  /* Períodos anteriores ao culto (trecho pontilhado). */
  prePeriods: ["Pré-história", "Antiguidade", "Idade Média", "Idade Moderna"],

  /* Cor do símbolo do culto. */
  cultColor: "#879C97",

  /* Família mais influente por década (gráfico "Influência familiar"). */
  /* Cores iguais às do gráfico "Influência familiar por década". */
  families: {
    VB: { name: "Vaughn-Bouchard", color: "#2B57D7" },
    G:  { name: "Gilmour",         color: "#4A94F6" },
    W:  { name: "Weston",          color: "#8C56D0" },
    F:  { name: "Fowler",          color: "#E45B8B" },
    B:  { name: "Behring",         color: "#E56E31" }
  },
  influence: {
    1890: ["B"], 1900: ["B"], 1910: ["W", "G"], 1920: ["W"],
    1930: ["W", "VB"], 1940: ["W", "G"], 1950: ["W"], 1960: ["W", "G", "VB"],
    1970: ["G"], 1980: ["G"], 1990: ["VB", "W"], 2000: ["VB"],
    2010: ["VB"], 2020: ["VB"]
  },

  events: [
    /* ------------------------------------------------------------------ */
    /* HISTÓRIA DA RELIGIÃO (linha pontilhada)                             */
    /* ------------------------------------------------------------------ */
    {
      pre: 0, date: "Pré-história", size: "big", icon: "wolf",
      title: "Os primeiros lobisomens",
      cat: "Religião · Transformação", period: "Origem da religião",
      people: "Primeiras tribos sedentárias; Kosta",
      summary: "Com a sedentarização, caçar e proteger o grupo ficou mais difícil. Algumas tribos descobriram um deus da selvageria capaz de transformar pessoas comuns em lobisomens. O dom era visto como sagrado e coletivo: só os mais aptos à caça e à defesa eram escolhidos, e os lobisomens eram honrados pelo esforço, pela dor e pelo isolamento que a função exigia.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c44446fe88d80ca970cde8255d973fd"
    },
    {
      pre: 0, date: "Pré-história", size: "small", badges: [],
      title: "A escrita e o nome “Kosta”",
      cat: "Religião", period: "Origem da religião",
      people: "Povos Cree",
      summary: "Com o surgimento da escrita, os povos ligados à entidade passaram a registrar rituais e valores altruístas. O nome “Kosta” vem de kostâtikosiw, “terrível” na língua Cree. A religião nunca teve nome oficial — só apelidos como “povo do espírito lobo” ou “os conectados ao grande lobo”.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#42a4446fe88d809f81f8ff18e1443cef"
    },
    {
      pre: 1, date: "Idade do Bronze – Antiguidade", size: "small",
      title: "Cidades-Estado e a vertente individualista",
      cat: "Religião", period: "Período de transição",
      people: "—",
      summary: "A urbanização, as hierarquias e os exércitos tornaram o protetor coletivo dispensável. Surgiu uma leitura individualista: como Kosta não punia, a transformação passou a ser vista como fonte de prestígio e poder pessoal. A vertente tribal sobreviveu, mas como minoria cada vez mais esquecida.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c44446fe88d80d082b7e78ba2c9085e"
    },
    {
      pre: 2, date: "Idade Média", size: "small",
      title: "Fragmentação da religião",
      cat: "Religião", period: "Período de transição",
      people: "—",
      summary: "As vertentes coletiva e individualista passaram a coexistir, produzindo registros divergentes da doutrina. Sem um corpo unificado de práticas e crenças, a religião original se fragmentou — origem da confusão arqueológica que viria séculos depois.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c44446fe88d802e8e49f56ade5c4f7a"
    },
    {
      pre: 2, date: "Idade Média", size: "small", badges: ["cross"],
      title: "Licantropia julgada como bruxaria",
      cat: "Religião · Violência", period: "Período de transição",
      people: "Acusados na França, Alemanha, Suíça, Livônia e Países Baixos",
      summary: "Na Europa, práticas não cristãs foram demonizadas. Acusações de licantropia eram equiparadas às de bruxaria, e os suspeitos de “se transformarem em besta” eram julgados e executados. A religião de Kosta foi suprimida ou misturada a superstições locais, quase desaparecendo.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c44446fe88d80afb8e0cd2a47ec891a"
    },
    {
      pre: 3, date: "Idade Moderna", size: "small", badges: ["cross"],
      title: "Colonização das Américas",
      cat: "Religião · Violência", period: "Período de transição",
      people: "Tribos indígenas das Américas",
      summary: "A maior parte das tribos que ainda praticava a licantropia em seu sentido original foi dizimada pela colonização europeia. Os sobreviventes sofreram repressão religiosa e embranquecimento. Com a proteção institucionalizada e o capitalismo em ascensão, as transformações tornaram-se raríssimas.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c44446fe88d8023ad0ac951e4b04d25"
    },
    {
      t: 1871, date: "1871", size: "small",
      title: "Redescoberta da religião",
      cat: "Religião · Pesquisa", period: "Redescoberta da religião",
      people: "Historiadores, arqueólogos e linguistas canadenses",
      summary: "Estudiosos de universidades recém-fundadas do Canadá encontram relatos de uma religião antiga, registros incompletos e artefatos rituais. O grupo passa a investigar as Províncias Marítimas, onde aldeias Mi’kmaq e Wolastoqiyik deixaram vestígios ligados à mesma entidade adorada pelos Cree: Kosta.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c44446fe88d8097b888e22279e1977e"
    },
    {
      t: 1884, date: "1884", size: "small",
      title: "Os Behring financiam o projeto",
      cat: "Famílias", period: "Redescoberta da religião",
      people: "Família Behring",
      summary: "A família Behring — industriais de origem germano-anglófona, ligados à química, à metalurgia e a sociedades científicas — passa a financiar as pesquisas. Seu interesse no “progresso humano” se alinhava à ciência racial e às teorias eugenistas da época. Enquanto isso, Moncton vira “the Hub City” e as famílias Bouchard, Weston, Gilmour e Fowler enriquecem.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c54446fe88d8065945dd3f8e64c4e93"
    },

    /* ------------------------------------------------------------------ */
    /* FOUNDERS (1890–1930)                                               */
    /* ------------------------------------------------------------------ */
    {
      t: 1890, date: "1890", size: "big", icon: "book", anim: ["pulse"],
      title: "Fundação do M.E.R.C.",
      cat: "Institucional", period: "Formação do M.E.R.C. e estudos iniciais (1890–1915)",
      people: "Dr. Wilfried Otto Behring, Étienne Bouchard, Dr. Alistair Henry Weston, Malcolm Stuart Gilmour, Bernard Elias Fowler",
      summary: "É oficialmente fundado The Maritimes Esoteric Research Circle, composto por cinco famílias, com sede em Moncton. Os Behring investem, os Weston guardam o conhecimento num archive, os Gilmour cuidam da logística ferroviária, os Fowler da política e dos eventos, e os Bouchard, por ora, apenas investem. O objetivo: desvendar essa religião primitiva e intrigante.",
      wiki: "https://app.notion.com/p/Hist-ria-da-Religi-o-2c44446fe88d80c98f29c9c69fbabf66?source=copy_link#2c54446fe88d809e995bd601fef077e3"
    },
    {
      t: 1900, date: "Virada do século", size: "small",
      title: "O lado místico seduz Weston e Gilmour",
      cat: "Religião", period: "Formação do M.E.R.C. e estudos iniciais (1890–1915)",
      people: "Famílias Weston, Gilmour e Bouchard",
      summary: "Membros dos Weston e dos Gilmour deixam a história de lado e passam a estudar a religião em si, relendo documentos com erros de tradução sob lentes coloniais e do darwinismo social. Atraídos pela promessa de prosperidade, os Bouchard contratam ocultistas para pôr em prática rituais ainda incompletos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c54446fe88d80f085dae555f025d755"
    },
    {
      t: 1908, date: "c. 1908", size: "small",
      title: "Os acadêmicos se afastam",
      cat: "Institucional", period: "Divisão do grupo e formação do proto culto (1915–1930)",
      people: "Estudiosos externos às famílias",
      summary: "Com os recursos desviados para rituais, ocultistas e materiais, os estudiosos que não pertenciam às famílias ficam sem verba e começam a deixar o grupo.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c54446fe88d80d283eed4dcc20e55e1"
    },
    {
      t: 1910, date: "1910", size: "small",
      title: "Saída dos Fowler",
      cat: "Famílias", period: "Divisão do grupo e formação do proto culto (1915–1930)",
      people: "Thomas Fowler, Bernard Fowler",
      summary: "Publicamente, os Fowler dizem que a sociedade ficou “mística demais”. Na verdade, sabiam dos rituais secretos e temiam que o grupo virasse uma seita e arruinasse a carreira política da família. A saída foi sugerida por Thomas Fowler, filho de Bernard.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c54446fe88d80d1afc2db3a885883c5"
    },
    {
      t: 1914.6, date: "1914 – 1918", size: "small", badges: ["tank"],
      title: "Primeira Guerra Mundial",
      cat: "Contexto histórico", period: "Divisão do grupo e formação do proto culto (1915–1930)",
      people: "—",
      summary: "A guerra intensifica a obsessão do grupo por força, pureza e “natureza humana essencial”. No pós-guerra, a crise de identidade e a busca por sentido fazem muitos membros se agarrarem à ideia de um deus que concede força e prosperidade.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c64446fe88d805cb62be2d886d67141"
    },
    {
      t: 1917, date: "1915 – 1920", size: "small",
      title: "Weston e Gilmour assumem a liderança",
      cat: "Ritual", period: "Divisão do grupo e formação do proto culto (1915–1930)",
      people: "Famílias Weston e Gilmour; voluntários",
      summary: "As duas famílias recrutam voluntários — familiares, funcionários fiéis, ocultistas e jovens aspirantes à elite (nunca mulheres). Os rituais dão resultados parciais: sonhos com um “lobo interior”, visões cósmicas, crescimento de pelos, recuperação rápida e instintos aguçados.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c54446fe88d801ba02eda1a1258deed"
    },
    {
      t: 1922, date: "1922", size: "small", badges: ["rings"],
      title: "Nasce o ramo Vaughn-Bouchard",
      cat: "Famílias", period: "Divisão do grupo e formação do proto culto (1915–1930)",
      people: "Émile Bouchard, Florence Vaughn",
      summary: "O casamento de Émile Bouchard e Florence Vaughn une as famílias. Os Vaughn tinham braços no direito, na política, no jornalismo e na educação, e o ramo Vaughn-Bouchard se torna o mais forte da linhagem Bouchard.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c54446fe88d8034983ddb1cd3fa1f7b"
    },
    {
      t: 1928.5, date: "Fim dos anos 1920", size: "small",
      title: "Saída silenciosa dos Behring",
      cat: "Famílias", period: "Divisão do grupo e formação do proto culto (1915–1930)",
      people: "Família Behring",
      summary: "A ala acadêmica desaparece por completo e a religião passa a ser lida como uma filosofia sobre força interior e instinto. Sem ver propósito no financiamento, os Behring se retiram em silêncio.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c64446fe88d80839e16e0a2a297ee34"
    },

    /* ------------------------------------------------------------------ */
    /* CONSOLIDATORS (1930–1955)                                          */
    /* ------------------------------------------------------------------ */
    {
      t: 1932, date: "1930 – 1940", size: "small",
      title: "A tese da linhagem herdada",
      cat: "Religião", period: "Formação do culto (1930–1940)",
      people: "Famílias Gilmour, Weston e Vaughn-Bouchard",
      summary: "Fechado entre três famílias, o grupo nota que voluntários de fora sofrem mais agressividade, paranoia e surtos. Em vez de atribuir isso à classe social e à falta de apoio, os estudiosos concluem que existe uma “estrutura psíquica herdada” — a semente da doutrina da linhagem.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2ca4446fe88d80b4a75bd8b15bebc822"
    },
    {
      t: 1937, date: "1937", size: "big", icon: "moon", badges: ["wolf"], anim: ["glow", "pulse"],
      title: "Primeira transformação bem sucedida",
      cat: "Transformação · Ritual", period: "Formação do culto (1930–1940)",
      people: "Victor Bouchard (32 anos), irmão caçula de Émile Vaughn-Bouchard",
      summary: "Um novo protótipo de ritual, feito numa lua cheia, deixa no peito de Victor uma cicatriz de mordida já fechada. Dias depois, na lua cheia seguinte, ele se transforma: é o primeiro lobisomem do grupo. Victor vira objeto de estudo contínuo, e as famílias se convencem de que tal poder não é para todos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d806dab75e00f442f0ab2"
    },
    {
      t: 1942.3, date: "Abril de 1942", size: "small", badges: ["wolf"],
      title: "Harold Whitman passa pelo ritual",
      cat: "Transformação", period: "Fase de sistematização (1940–1955)",
      people: "Harold Whitman, confidente da família Weston",
      summary: "Advogado criminal ligado ao Estado, Harold aceita participar de um ritual de licantropia e ajuda nas pesquisas relatando seus sintomas.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d80e4a62dc3790dd70f1e"
    },
    {
      t: 1942.65, date: "24–25 de agosto de 1942", size: "big", icon: "bloodmoon", badges: ["cross"], anim: ["drip", "pulse"],
      title: "O incidente de Sunny Brae",
      cat: "Violência · Transformação", period: "Fase de sistematização (1940–1955)",
      people: "Harold Whitman, sua esposa e sua filha",
      summary: "Às vésperas do eclipse lunar total de 26 de agosto, Harold, sem supervisão, se transforma e mata a esposa e a filha em casa, em Sunny Brae, atraído pelo cheiro de sangue. Ele é abatido pela polícia ainda transformado. O M.E.R.C. e as autoridades encobrem o caso como ataque de animal selvagem — e o grupo conclui que só linhagens específicas suportam o poder.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d80aaa4bad762af7b0878"
    },
    {
      t: 1945, date: "1942 – 1950", size: "big", icon: "lock", badges: ["cross"],
      title: "Fechamento do grupo, contenção e organização",
      cat: "Institucional · Violência", period: "Fase de sistematização (1940–1955)",
      people: "Famílias Weston, Gilmour e Vaughn-Bouchard; voluntários externos",
      summary: "Nenhum externo é mais aceito. Os antigos voluntários são vigiados, confinados e afastados — os que resistem sofrem “acidentes” ou desaparecem. Após tentativas de roubo dos escritos, surgem regras e a primeira hierarquia: Famílias → Conselho Esotérico → Auxiliares e Técnicos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d806e9767c1ba46279fe9"
    },
    {
      t: 1949, date: "1947 – 1949", size: "small", badges: ["glyph"],
      title: "Criação do alfabeto Kosthenic",
      cat: "Institucional", period: "Fase de sistematização (1940–1955)",
      people: "Família Gilmour; criptógrafos e filólogos",
      summary: "Em 1947, os chefes das três famílias decidem codificar todo escrito sobre licantropia. Os Gilmour contratam criptógrafos e filólogos, e em 1949 o Kosthenic — um alfabeto fonético com diacríticos e símbolos nulos — está pronto e sendo ensinado internamente.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d8030b907eedb4c745e80"
    },
    {
      t: 1950, date: "1950", size: "big", icon: "cult", anim: ["pulse"],
      title: "Nasce o M.E.O.U.H.C.",
      cat: "Institucional · Religião", period: "Fase de sistematização (1940–1955)",
      people: "Famílias Weston, Gilmour e Vaughn-Bouchard",
      summary: "O grupo passa a se chamar The Maritimes Esoteric Order of the Uninhibited Human Condition. O senso religioso se espalha: eles se veem como guardiões de algo sagrado, e as novas gerações crescem com a ideia de “linhagem perfeita”, alfabetizadas em inglês e em Kosthenic. É aqui que o grupo se torna, de fato, um culto.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d80669aacee708fd19a6c"
    },
    {
      t: 1952.5, date: "1950 – 1955", size: "small",
      title: "Doutrina, juramentos e a Moon Gate",
      cat: "Religião · Ritual", period: "Fase de sistematização (1940–1955)",
      people: "—",
      summary: "O culto, ainda fechado, registra tudo o que aprendeu e tenta responder ao papel moral do lobisomem, à origem de Kosta e à importância da linhagem. Surgem juramentos formais, a Moon Gate oficial na floresta, salas de elementos rituais e Archives selados.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2c54446fe88d80aaa4fce190acbe4cf7"
    },

    /* ------------------------------------------------------------------ */
    /* BUILDERS (1955–1985)                                               */
    /* ------------------------------------------------------------------ */
    {
      t: 1959, date: "Anos 1960", size: "small",
      title: "A nova geração assume",
      cat: "Famílias", period: "Ascensão de novas gerações (1955–1965)",
      people: "Julian Vaughn-Bouchard, Thomas Weston, Charles Gilmour",
      summary: "Os herdeiros, então com 30 a 40 anos, assumem o culto. Jovens demais para terem sido marcados por Sunny Brae, eles planejam abrir o culto gradualmente, movidos pela ideia messiânica de espalhar a palavra de Kosta.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d80bd8638fc49e24169ee"
    },
    {
      t: 1962, date: "c. 1962", size: "big", icon: "eye", badges: ["wolf"], anim: ["glow"],
      title: "A revelação de Charles",
      cat: "Religião · Transformação", period: "Ascensão de novas gerações (1955–1965)",
      people: "Charles Gilmour; Conselho Esotérico",
      summary: "Ao se tornar lobisomem, Charles tem sonhos com visões cósmicas e os interpreta como um chamado de Kosta para revelar a verdade ao mundo. O culto decide se abrir com cautela: os rituais seguem codificados, mas a doutrina será compartilhada. Nasce o símbolo oficial e uma nova imagem pública.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d80ad9d63e4accf359ef6"
    },
    {
      t: 1965.5, date: "1965 – 1975", size: "small",
      title: "Abertura do culto",
      cat: "Institucional", period: "Abertura do culto (1965–1975)",
      people: "—",
      summary: "Apresentado como movimento filosófico contra o mal-estar moderno, o culto se divulga por panfletos, jornais, rádio e eventos gratuitos semanais. Vende livros e cursos de “self improvement”; Kosta aparece como entidade cósmica e o lobo é só iconografia: “liberte seu lobo interior!”.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cb4446fe88d80e99f69f098f86ecd64"
    },
    {
      t: 1969, date: "1969", size: "small",
      title: "Northstar Cultural Centre e Clearwater Lodge",
      cat: "Institucional", period: "Abertura do culto (1965–1975)",
      people: "—",
      summary: "O culto inaugura seu ponto de encontro oficial, o Northstar Cultural Centre, num prédio histórico da cidade, e o Clearwater Lodge, um retiro rústico afastado reservado aos mais devotos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d806fa977f2890277f1f9"
    },
    {
      t: 1970, date: "1970", size: "small",
      title: "600 afiliados",
      cat: "Institucional", period: "Abertura do culto (1965–1975)",
      people: "—",
      summary: "O culto chega a cerca de 600 afiliados, 80 membros realmente engajados e aproximadamente 1000 simpatizantes, vindos de todos os ramos da sociedade de Moncton.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d804c8acec67d7c42b8b5"
    },
    {
      t: 1971.95, date: "Dezembro de 1971", size: "big", icon: "building", badges: ["cross"], anim: ["glitch"],
      title: "A invasão de Northstar e o retorno da família Fowler",
      cat: "Violência · Famílias", period: "Abertura do culto (1965–1975)",
      people: "5 descendentes de externos mortos; seguranças Gilmour; Bill e Lawrence Fowler",
      summary: "Cinco descendentes dos lobisomens eliminados nos anos 1940 invadem o Northstar em busca de vingança e são fuzilados pelos seguranças dos Gilmour. O culto os chama de blasfemos, cria os Executores e rituais de iniciação. Em 1972, os Fowler voltam como aliados políticos — blindagem institucional em troca de apoio eleitoral —, sem saber o que o culto realmente é.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d80ac915bfe8105bfacd1"
    },
    {
      t: 1975, date: "Anos 1970", size: "big", icon: "venus",
      title: "Ascensão das mulheres",
      cat: "Institucional", period: "Abertura do culto (1965–1975)",
      people: "Mulheres do culto",
      summary: "Na segunda onda do feminismo, o culto passa a dizer que o instinto independe de gênero, e mulheres se tornam palestrantes e recrutadoras. Internamente, porém, o machismo persiste: algumas são autorizadas a se transformar como ferramenta de controle e para garantir a continuidade da linhagem.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d808ea5faf6dacd38528b"
    },
    {
      t: 1977, date: "1977", size: "small",
      title: "Southbank Annex, Liaisons e Custodians",
      cat: "Institucional", period: "Disseminação e radicalização (1975–1985)",
      people: "Conselho Esotérico; Auxiliares e Técnicos",
      summary: "Institucionalizado, o culto ergue o Southbank Annex, em Riverview, para reuniões da alta patente, rituais de ascensão e produção de livros doutrinários. Formalizam-se os Liaisons (ponte entre famílias e Conselho) e, mais tarde, os Custodians (líderes dos Executores).",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d803798cdf00a86c323d0"
    },
    {
      t: 1980.2, date: "1980", size: "small", badges: ["cross"],
      title: "Morte de Charles Gilmour",
      cat: "Famílias", period: "Disseminação e radicalização (1975–1985)",
      people: "Charles Gilmour, Richard Gilmour",
      summary: "Charles morre de infarto. Seu filho Richard, nascido em 1954, assume a liderança mesmo sem ter a idade esperada, tornando o culto mais flexível e disposto a riscos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d80909480dc3bbc7ad525"
    },
    {
      t: 1981.2, date: "1980 – 1981", size: "big", icon: "pentagram", anim: ["glitch"],
      title: "Satanic Panic",
      cat: "Contexto histórico", period: "Disseminação e radicalização (1975–1985)",
      people: "Paul Keaton (liaison Vaughn-Bouchard), Richard Gilmour",
      summary: "A onda de pânico contra ocultismo vinda dos EUA esvazia o culto ao longo de 1981. Paul Keaton propõe mostrar o poder real aos seguidores e quase perde o cargo, mas, com Richard insistindo, o culto aprova uma única cerimônia restrita.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d80e198accd510dfb53d0"
    },
    {
      t: 1981.8, date: "Outubro de 1981", size: "big", icon: "fullmoon", anim: ["glow", "pulse"],
      title: "Primeira Night of Witness",
      cat: "Ritual · Transformação", period: "Disseminação e radicalização (1975–1985)",
      people: "Richard Gilmour; Conselho Esotérico; convidados selecionados",
      summary: "Numa lua cheia, Richard se transforma diante de convidados, sob contenção e sem suavizar a dor. Ele é apresentado como mártir, e as famílias como “escolhidas” para carregar o caos até que a humanidade esteja pronta. A fé reacende, e a Night of Witness passa a ser anual.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cc4446fe88d80bb8d8ce28ed41c6ae0"
    },
    {
      t: 1984.8, date: "c. 1985", size: "big", icon: "vessel", anim: ["mist"],
      title: "Nascimento do Projeto Vessel",
      cat: "Religião · Ritual", period: "Disseminação e radicalização (1975–1985)",
      people: "Conselho Esotérico",
      summary: "Com 1600 afiliados e 280 engajados, o culto está no auge. No Conselho surge a hipótese de que Kosta não se comunica diretamente porque não pode: forças abstratas precisariam de um corpo preparado para agir no mundo. A ideia, repudiada por alguns, é o embrião do Projeto Vessel.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2cd4446fe88d809687ffd2bc537b8401"
    },

    /* ------------------------------------------------------------------ */
    /* ORCHESTRATORS (1985–2010)                                          */
    /* ------------------------------------------------------------------ */
    {
      t: 1986, date: "1985", size: "small",
      title: "Richard, Alexander e Jonathan no comando",
      cat: "Famílias", period: "Racionalização do Projeto Vessel (1985–1995)",
      people: "Richard Gilmour, Alexander Vaughn-Bouchard, Jonathan Weston",
      summary: "Os três chefes de família conduzem o culto, que segue com eventos, produção doutrinária, grupos de estudo e disseminação controlada.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d74446fe88d801c8a05c9b2453d3775"
    },
    {
      t: 1989.5, date: "Fim dos anos 1980", size: "small",
      title: "O grupo paralelo de Samuel Rothbury",
      cat: "Religião", period: "Racionalização do Projeto Vessel (1985–1995)",
      people: "Samuel Rothbury, Cornelius Rothbury (falecido); Alaric Hawthorne, Walter Whitaker, Reginald Fairchild",
      summary: "Samuel resgata as teorias do pai, Cornelius, de que o lobisomem não é a forma final. Seu grupo restrito estuda como definir um “recipiente” perfeito. Os veteranos do Conselho reconhecem as ideias de Cornelius e passam a validá-las.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d74446fe88d803ab1a8e9856a03de1b"
    },
    {
      t: 1993.55, date: "Julho de 1993", size: "big", icon: "wolf", badges: ["cross"], anim: ["glitch", "pulse"],
      title: "The ‘93 Incident",
      cat: "Violência · Transformação", period: "Racionalização do Projeto Vessel (1985–1995)",
      people: "William Whitefeather, Ned Weston, Thomas e Jonathan Weston, executores",
      summary: "Executores são atacados na floresta por um lobisomem: William Whitefeather, doutrinador de fora das famílias, que aprendeu o Kosthenic com Ned Weston e decifrou o ritual. Os executores sobreviventes morrem em “rituais corretivos”; o carro de William é sabotado e explode, sem que um corpo seja encontrado. Ned é banido e vigiado até seu suicídio, em 2000.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d74446fe88d80b1afa5f6e9cdf0121f"
    },
    {
      t: 1995.3, date: "c. 1995", size: "small",
      title: "Primeiros rituais de ancoragem",
      cat: "Ritual", period: "Racionalização do Projeto Vessel (1985–1995)",
      people: "Conselho Esotérico",
      summary: "No clima de fechamento pós-93, o núcleo paralelo ganha espaço. Com a validação tácita do Conselho, sai da teoria e começa a elaborar rituais para ancorar Kosta num receptáculo humano.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d74446fe88d8095bbf4c858ab5d40e0"
    },
    {
      t: 1996.5, date: "1996", size: "small",
      title: "O ritual em Lydia Weston",
      cat: "Ritual · Violência", period: "Fase de testes (1995–2002)",
      people: "Lydia Weston (17/18 anos), Jonathan Weston",
      summary: "A primeira tentativa de ancoragem é feita em Lydia, oferecida pelo pai. O ritual instável causa fragmentação psíquica; ela fica catatônica e é internada num hospital psiquiátrico, onde permanece abandonada até hoje. O culto conclui que mulheres não servem como receptáculos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d84446fe88d80adbad3e1ce1b27834d"
    },
    {
      t: 1997.2, date: "1997", size: "small", badges: ["cross"],
      title: "Morte de Timmothy Weston",
      cat: "Ritual · Violência", period: "Fase de testes (1995–2002)",
      people: "Timmothy Weston (21 anos)",
      summary: "Um ritual ainda mais agressivo provoca falência orgânica e morte em poucas horas. Antes de morrer, porém, Timmothy tem momentos de lucidez e descreve o que vê — reações inéditas que o culto lê como aceitação do divino. Os Weston passam a ser vistos como mártires.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d84446fe88d8071938cf4c2c64bdb34"
    },
    {
      t: 1997.6, date: "1997", size: "big", icon: "vessel",
      title: "Criação do dogma do receptáculo",
      cat: "Religião", period: "Fase de testes (1995–2002)",
      people: "Famílias e Conselho Esotérico; Marc Vaughn-Bouchard",
      summary: "O receptáculo perfeito deve ser homem, jovem, saudável, intocado pelo mundo e formado dentro do culto. A escolha recai sobre o primeiro filho homem de Marc Vaughn-Bouchard. Victor Bouchard, o primeiro lobisomem, passa a ser lido como prenúncio.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d84446fe88d8034a1d6fc30e726a60b"
    },
    {
      t: 1998.1, date: "Fevereiro de 1998", size: "small", badges: ["rings"],
      title: "Casamento de Marc e Isabelle",
      cat: "Famílias", period: "Fase de testes (1995–2002)",
      people: "Marc Vaughn-Bouchard, Isabelle Montreux",
      summary: "O casamento é celebrado como mais uma etapa do Projeto Vessel. Enquanto isso, pedagogos e o Conselho montam o currículo de 21 anos do futuro herdeiro, em três ciclos: base afetiva, doutrinação e provas físicas.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d84446fe88d80b5ab82c3abe0af99f6"
    },
    {
      t: 2000.4, date: "2000", size: "small", badges: ["cross"],
      title: "Suicídio de Ned Weston",
      cat: "Famílias", period: "Fase de testes (1995–2002)",
      people: "Ned Weston",
      summary: "Banido e vigiado desde o ’93 Incident, Ned tira a própria vida.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d74446fe88d8012acb6c4db5cce290a"
    },
    {
      t: 2002.52, date: "7 de julho de 2002", size: "small", badges: ["baby"],
      title: "Nascem Vincent e Ronard",
      cat: "Famílias", period: "Fase de testes (1995–2002)",
      people: "Vincent e Ronard (Ronnie) Vaughn-Bouchard; Marc e Isabelle",
      summary: "A gravidez gemelar surpreende o culto. O primeiro a nascer recebe o nome escolhido pelo núcleo — Vincent, “aquele que vence” ou “aquele que suporta” —; o segundo, irrelevante para o projeto, é nomeado pela mãe: Ronard.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d84446fe88d80308c3bc5bc4092eeb4"
    },
    {
      t: 2006, date: "2002 – 2010", size: "small",
      title: "Incubação e declínio",
      cat: "Institucional", period: "Período de incubação (2002–2010)",
      people: "Vincent e Ronnie",
      summary: "Vincent é criado como a criança do culto, com escolas e amigos filtrados; Ronnie, apenas como mais um filho. A cúpula se afasta da base, as Night of Witness rareiam e o culto cai para cerca de 1250 afiliados e 210 engajados.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2d84446fe88d808886c5db2e077c2e6c"
    },
    {
      t: 2009.8, date: "2009 – 2010", size: "big", icon: "crown",
      title: "Mudanças na liderança",
      cat: "Famílias", period: "Período de incubação (2002–2010)",
      people: "Marc Vaughn-Bouchard, Christopher Gilmour, Margot Pierce, Alexander e Richard (Elders)",
      summary: "Após dois anos de tensão, Marc e Christopher assumem suas famílias, e Alexander e Richard se tornam Elders. Sem herdeiros ativos, os Weston ficam com Jonathan até que Margot Pierce, sobrinha dele, se case — ela será líder espiritual, mas as decisões caberão ao marido.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d80bf92dff4e55a841d38"
    },

    /* ------------------------------------------------------------------ */
    /* STEWARDS (2010–hoje)                                               */
    /* ------------------------------------------------------------------ */
    {
      t: 2012, date: "2012", size: "small",
      title: "Debates sobre a imagem do culto",
      cat: "Institucional", period: "Consolidação da doutrina (2010–2019)",
      people: "—",
      summary: "Perdendo seguidores, o culto inicia anos de reuniões sem consenso sobre sua imagem pública. Vincent, no segundo ciclo do currículo, mostra-se gentil e avesso à violência; Ronnie vive com mais liberdade, e a inveja cresce entre os irmãos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d807da5aed4d393fe7fb6"
    },
    {
      t: 2013.3, date: "2013", size: "small", badges: ["wolf", "rings"],
      title: "Margot assume os Weston",
      cat: "Famílias · Transformação", period: "Consolidação da doutrina (2010–2019)",
      people: "Margot Harrington, Michael Harrington",
      summary: "Margot se casa com o promotor Michael Harrington, assume a liderança Weston e se torna lobisomem. Sua liderança é a mais vigiada e contestada; Michael é tratado como o verdadeiro interlocutor político.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d802fa942d0aeef73dc6d"
    },
    {
      t: 2014.5, date: "c. 2014", size: "small",
      title: "Vincent é retirado da escola",
      cat: "Famílias", period: "Consolidação da doutrina (2010–2019)",
      people: "Vincent Vaughn-Bouchard (12 anos)",
      summary: "Para cortar o mundo externo antes da puberdade, Vincent passa a ser educado em casa, com vigílias, jejuns, isolamentos e testes de obediência. Os pais são usados como instrumento de correção, com afeto condicionado ao desempenho espiritual.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d80bfbd95d5e9c130ace6"
    },
    {
      t: 2015.5, date: "2015", size: "small",
      title: "Decisão de fechar o culto",
      cat: "Institucional", period: "Consolidação da doutrina (2010–2019)",
      people: "—",
      summary: "O culto decide parar de crescer e fortalecer a fé dos “verdadeiros”: cerca de 900 afiliados e 240 engajados, número estável até hoje. Os líderes ficam mais próximos, com reuniões íntimas e menos ordens explícitas.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d80bcb3aaffa45e1dd62a"
    },
    {
      t: 2017.52, date: "7 de julho de 2017", size: "big", icon: "eye", anim: ["glow"],
      title: "Revelação do Projeto Vessel",
      cat: "Religião · Institucional", period: "Consolidação da doutrina (2010–2019)",
      people: "Vincent e Ronnie (15 anos); membros do culto",
      summary: "No aniversário de 15 anos dos gêmeos, o culto revela aos membros que há décadas prepara um receptáculo humano para Kosta. Vincent é apresentado não como messias, mas como uma ponte — e passa a ser vigiado por todos como alguém a ser protegido.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d8025bbc4efeec5aab90c"
    },
    {
      t: 2019.6, date: "2019", size: "big", icon: "dagger", badges: ["cross"], anim: ["glitch", "pulse"],
      title: "A mudança de receptáculo",
      cat: "Violência · Ritual", period: "Consolidação da doutrina (2010–2019)",
      people: "Vincent, Ronnie e Marc Vaughn-Bouchard; Alexander, Richard, Samuel Rothbury, Edgar Hawthorne, Philip Collins, Nathaniel Davenport",
      summary: "Ronnie entrega cartas em que Vincent planeja fugir e expor o culto, e propõe uma emboscada. Na cabana de caça de Irishtown, Vincent confirma tudo e tenta trazer o irmão para o seu lado; Ronnie o esfaqueia até a morte diante dos líderes, que não interferem. Após uma semana, o culto conclui que o verdadeiro receptáculo sempre foi Ronnie.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d809899ddfc6d67856ea5"
    },
    {
      t: 2019.7, date: "Setembro de 2019", size: "small",
      title: "Ronnie é confirmado receptáculo",
      cat: "Ritual", period: "Consolidação da doutrina (2010–2019)",
      people: "Ronnie Vaughn-Bouchard; Alexander, Richard, Jonathan, Marc; liaisons e Conselho",
      summary: "Após uma quarentena sem demonstrar remorso, Ronnie é apresentado numa cerimônia de confirmação. Alexander o nomeia oficialmente o novo e verdadeiro receptáculo.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2da4446fe88d8024b326e2754886f066"
    },
    {
      t: 2019.78, date: "Outubro de 2019", size: "small",
      title: "A mudança é anunciada",
      cat: "Religião", period: "Consolidação da doutrina (2010–2019)",
      people: "Membros do culto",
      summary: "Numa reunião geral, a liderança apresenta Vincent como alguém incompatível com o que Kosta exige e Ronnie como prova de fidelidade ao instinto. A morte de Vincent vira lição: a fidelidade ao divino pode exigir a renúncia aos laços humanos mais profundos.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d8044b85ed41c532826dc"
    },
    {
      t: 2019.88, date: "Novembro de 2019", size: "big", icon: "gavel", badges: ["cross"], anim: ["glitch"],
      title: "Caso Landry",
      cat: "Violência", period: "Preparações finais e execução (2019–2023)",
      people: "Patrick Landry, Donna Morin, Robert Levesque, Samuel Rothbury",
      summary: "Vendo a morte de Vincent como licença moral, o seguidor Patrick Landry mata a ex-esposa e o chefe. Preso, diz que seguia sua religião. O culto forja seu suicídio em custódia, usa os Fowler para controlar a imprensa, e Samuel Rothbury prega a diferença entre “instinto soberano” e “instinto sem forma”.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d80dc8719c760c900005c"
    },
    {
      t: 2021, date: "2019 – 2023", size: "small",
      title: "Preparações finais",
      cat: "Ritual", period: "Preparações finais e execução (2019–2023)",
      people: "Ronnie; Custodians e executores",
      summary: "Ronnie se isola para estudar a doutrina e passar por provas físicas diárias. A vigilância interna se intensifica, e o local do ritual é escolhido: uma área profunda da mata de Irishtown Nature Park, fora das trilhas. Polícia, prefeitura e mídia local são mantidas por perto.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d8058b9eaf4a4b1f92a52"
    },
    {
      t: 2023.51, date: "7 de julho de 2023", size: "small",
      title: "Ronnie completa 21 anos",
      cat: "Ritual", period: "Preparações finais e execução (2019–2023)",
      people: "Ronnie Vaughn-Bouchard",
      summary: "O Conselho considera imatura a primeira lua cheia após o aniversário (1º de agosto) e marca o ritual para a lua cheia seguinte, para que mente e vínculo simbólico se estabilizem.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d80829890d2734dd9990c"
    },
    {
      t: 2023.66, date: "30 de agosto de 2023", size: "big", icon: "fullmoon", anim: ["glow", "pulse", "mist"],
      title: "Dia do ritual",
      cat: "Ritual", period: "Preparações finais e execução (2019–2023)",
      people: "Ronnie Vaughn-Bouchard; liderança do culto",
      summary: "Sob a lua cheia, o ritual de ancoragem é realizado na mata de Irishtown, sem interrupções aparentes. Na mesma noite, nas bordas da mesma mata, os formandos de Moncton High School fazem sua tradicional festa de volta às aulas — algo que a liderança considerou mero “ruído social” e escolheu ignorar.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d80e7aa2bec3bb9b9739a"
    },
    {
      t: 2023.67, date: "30 de agosto de 2023", size: "small",
      title: "A festa dos formandos",
      cat: "Ponte com a história", period: "Preparações finais e execução (2019–2023)",
      people: "Estudantes do último ano de Moncton High School",
      summary: "Por problemas com o local original, a festa foi transferida dias antes para as bordas da mata de Irishtown. Alguns membros do culto tinham filhos entre os adolescentes, mas a informação sobre o ritual era compartimentalizada demais para que alguém os alertasse.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d8000a906f27a0e106bbe"
    },
    {
      t: 2023.75, date: "Lua cheia seguinte", size: "small", badges: ["wolf"],
      title: "A transformação de Ronnie",
      cat: "Transformação", period: "Preparações finais e execução (2019–2023)",
      people: "Ronnie Vaughn-Bouchard",
      summary: "Ronnie apresenta apenas os sintomas já conhecidos da licantropia e, na lua cheia seguinte, se transforma dentro dos parâmetros de sempre. Nenhum sinal do divino. A liderança fala em “estágio intermediário”, mas dúvidas silenciosas começam a surgir.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d804eac3bd4830ff7382b"
    },
    {
      t: 2024.2, date: "Dias atuais", size: "big", icon: "question", anim: ["mist", "pulse"],
      title: "Colapso do Projeto Vessel (dias atuais)",
      cat: "Ponte com a história", period: "Colapso do Projeto Vessel (dias atuais)",
      people: "Sarah Hill, Luísa Takayama; o culto",
      summary: "Enquanto o culto procura em Ronnie sinais que nunca vêm, Sarah Hill — a garota mais popular de Moncton High School — é transformada em lobisomem completamente alheia à sua vontade. Ferida e desorientada, só pode contar com Luísa Takayama, a gótica com quem nutria uma rivalidade silenciosa. Um projeto de gerações acaba de encontrar sua peça fundamental.",
      wiki: "https://app.notion.com/p/Hist-ria-do-Culto-2c44446fe88d803ebedfc2aeefadbb6b?source=copy_link#2de4446fe88d80808792d0c5a052f5f1"
    }
  ]
};
