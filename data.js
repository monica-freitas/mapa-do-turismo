// Conteudo extraido do app original (mesma redacao).
var planoSteps = [
    {
        id: 'p1', num: 1, title: 'Inventário da oferta turística',
        intro: 'Antes de planejar, levantar tudo o que o município já oferece ao visitante: atrativos, serviços, equipamentos e infraestrutura. Este guia traz um roteiro próprio de levantamento, com 43 fichas em três blocos.',
        note: 'O roteiro completo, ficha a ficha, está na seção Inventário deste guia.',
        tasks: [
            { id: 'p1a', label: 'Montar e treinar a equipe de levantamento' },
            { id: 'p1b', label: 'Aplicar as 43 fichas do roteiro de inventário' },
            { id: 'p1c', label: 'Percorrer o município inteiro em campo' },
            { id: 'p1d', label: 'Reunir os dados em uma base única' },
        ],
    },
    {
        id: 'p2', num: 2, title: 'Conhecer a demanda',
        intro: 'Pesquisar quem é o visitante: de onde vem, quanto tempo fica, onde se hospeda, quanto gasta e o que o atraiu. A coleta é feita em rodoviárias, hospedagens, bares, restaurantes e atrativos.',
        tasks: [
            { id: 'p2a', label: 'Definir o questionário do visitante' },
            { id: 'p2b', label: 'Escolher pontos e períodos de coleta' },
            { id: 'p2c', label: 'Aplicar a pesquisa na alta e na baixa temporada' },
            { id: 'p2d', label: 'Consolidar o perfil e o fluxo de visitantes' },
        ],
    },
    {
        id: 'p3', num: 3, title: 'Entender a concorrência',
        intro: 'Situar o município no mercado: comparar a oferta com os destinos que disputam o mesmo turista e identificar onde o município é mais competitivo.',
        tasks: [
            { id: 'p3a', label: 'Listar os destinos concorrentes' },
            { id: 'p3b', label: 'Comparar atrativos, serviços e preços' },
            { id: 'p3c', label: 'Definir o diferencial do município' },
        ],
    },
    {
        id: 'p4', num: 4, title: 'Diagnóstico do turismo no município',
        intro: 'Cruzar os dados do inventário e da demanda em uma análise de pontos fortes e fracos (ambiente interno) e oportunidades e ameaças (ambiente externo): a matriz SWOT.',
        tasks: [
            { id: 'p4a', label: 'Cruzar os dados coletados nos passos 1 a 3' },
            { id: 'p4b', label: 'Montar a matriz SWOT' },
            { id: 'p4c', label: 'Validar o diagnóstico com o conselho e a comunidade' },
        ],
    },
    {
        id: 'p5', num: 5, title: 'Planejar o desenvolvimento',
        intro: 'A partir do diagnóstico, projetar cenários e metas de curto, médio e longo prazo para o turismo do município, com participação da sociedade.',
        tasks: [
            { id: 'p5a', label: 'Projetar cenários futuros' },
            { id: 'p5b', label: 'Definir metas de curto, médio e longo prazo' },
            { id: 'p5c', label: 'Envolver equipe multidisciplinar e sociedade civil' },
        ],
    },
    {
        id: 'p6', num: 6, title: 'Estratégias de ação',
        intro: 'Transformar as metas em planos, programas e projetos, respondendo a sete perguntas: o quê, por quê, quem, como, onde, quando e quanto custa.',
        tasks: [
            { id: 'p6a', label: 'Definir objetivos e metas' },
            { id: 'p6b', label: 'Estruturar programas e projetos' },
            { id: 'p6c', label: 'Estimar recursos, responsáveis e cronograma' },
        ],
    },
    {
        id: 'p7', num: 7, title: 'Aprovação do plano',
        intro: 'O plano é uma construção coletiva: apresentar em audiências públicas, fazer os ajustes e aprovar no Conselho Municipal de Turismo e na Câmara de Vereadores.',
        tasks: [
            { id: 'p7a', label: 'Apresentar o plano em audiências públicas' },
            { id: 'p7b', label: 'Aprovar no Conselho Municipal de Turismo' },
            { id: 'p7c', label: 'Levar à Câmara de Vereadores' },
        ],
    },
    {
        id: 'p8', num: 8, title: 'Implantação e execução',
        intro: 'Colocar os programas e projetos em prática, com responsáveis e prazos. É a etapa em que muitos planos param: sem execução, o plano vira documento de gaveta.',
        tasks: [
            { id: 'p8a', label: 'Designar responsáveis por cada projeto' },
            { id: 'p8b', label: 'Iniciar os projetos prioritários' },
            { id: 'p8c', label: 'Captar recursos para a execução' },
        ],
    },
    {
        id: 'p9', num: 9, title: 'Monitoramento e avaliação',
        intro: 'Acompanhar os resultados, identificar desvios e ajustar o plano no meio do caminho. O turismo muda rápido, e o plano precisa acompanhar.',
        tasks: [
            { id: 'p9a', label: 'Definir indicadores e prazos de avaliação' },
            { id: 'p9b', label: 'Fazer uma avaliação de meio de percurso' },
            { id: 'p9c', label: 'Revisar e ajustar o plano' },
        ],
    },
];

var inventarioBlocks = [
    {
        id: 'b1', num: 1, title: 'O município e sua estrutura',
        intro: 'O raio-X da cidade que recebe o visitante: dados institucionais, chegadas e os serviços de apoio que turista e morador dividem no dia a dia.',
        note: 'Quando uma ficha cobre mais de um tipo de equipamento, registre cada equipamento separadamente.',
        tasks: [
            { id: 't01', label: 'Ficha institucional do município', detail: 'Dados da prefeitura e do órgão de turismo, gestor responsável, história, datas e limites.' },
            { id: 't02', label: 'Retrato do município', detail: 'Perfil social, econômico e geográfico da cidade.' },
            { id: 't03', label: 'Caminhos de chegada', detail: 'Rodovias, ferrovias, hidrovias e aerovias: uma ficha por modal.' },
            { id: 't04', label: 'Portas de entrada', detail: 'Rodoviárias, aeroportos, estações ferroviárias e heliportos: uma ficha por equipamento.' },
            { id: 't05', label: 'Rede de saúde', detail: 'Hospitais, clínicas e postos que também atendem o visitante.' },
            { id: 't06', label: 'Segurança pública', detail: 'Estrutura de segurança do município.' },
            { id: 't07', label: 'Educação', detail: 'Escolas e instituições de ensino.' },
            { id: 't08', label: 'Comunicação', detail: 'Telefonia, internet, rádio e imprensa local.' },
            { id: 't09', label: 'Bancos e câmbio', detail: 'Agências, postos bancários e casas de câmbio.' },
            { id: 't10', label: 'Compras na cidade', detail: 'Feiras, mercados, ruas e galerias comerciais, shoppings e comércio especializado.' },
            { id: 't11', label: 'Comércio de interesse do visitante', detail: 'Artesanato e lembranças, artigos fotográficos, galerias de arte e imóveis de temporada.' },
            { id: 't12', label: 'Reparos e oficinas', detail: 'Serviços para carros, motos, ônibus, caminhões e embarcações.' },
            { id: 't13', label: 'Representações estrangeiras', detail: 'Embaixadas e consulados, quando houver.' },
        ],
    },
    {
        id: 'b2', num: 2, title: 'Quem recebe o visitante',
        intro: 'A cadeia de serviços que sustenta a estadia: onde dormir e comer, quem orienta, quem transporta e onde a cidade se diverte.',
        tasks: [
            { id: 't14', label: 'Hospedagem', detail: 'Hotéis, hotéis históricos e de fazenda, resorts, pousadas, flats, albergues, pensões e demais acomodações.' },
            { id: 't15', label: 'Alimentação', detail: 'Restaurantes, bares, lanchonetes, cafeterias, quiosques, sorveterias e padarias.' },
            { id: 't16', label: 'Informação ao visitante', detail: 'Postos e centrais de informações turísticas.' },
            { id: 't17', label: 'Guiamento', detail: 'Guias, monitores e condutores de turismo.' },
            { id: 't18', label: 'Viagens e receptivo', detail: 'Agências de viagem, operadoras, receptivos e consolidadoras.' },
            { id: 't19', label: 'Transporte do visitante', detail: 'Transportadoras turísticas, locadoras de veículos e outros modais.' },
            { id: 't20', label: 'Parques de visitação', detail: 'Parques aquáticos, temáticos e de diversões.' },
            { id: 't21', label: 'Espaços livres', detail: 'Praças, jardins, parques urbanos, mirantes e largos.' },
            { id: 't22', label: 'Estrutura esportiva', detail: 'Estádios, ginásios, quadras, piscinas, pistas e campos.' },
            { id: 't23', label: 'Diversão e cultura', detail: 'Casas de show, cinemas, clubes sociais, centros de tradições e vida noturna.' },
            { id: 't24', label: 'Lazer rural', detail: 'Pesque-pague, colha-pague e propriedades de recreação.' },
            { id: 't25', label: 'Locais para eventos', detail: 'Centros de convenções, pavilhões de exposição e auditórios.' },
            { id: 't26', label: 'Serviços de eventos', detail: 'Empresas organizadoras e promotoras.' },
            { id: 't27', label: 'Associações do setor', detail: 'Entidades que reúnem o trade turístico local.' },
        ],
    },
    {
        id: 'b3', num: 3, title: 'O que atrai o turista',
        intro: 'Os motivos da viagem: natureza, patrimônio, cultura viva, economia e os eventos que enchem a agenda da cidade.',
        tasks: [
            { id: 't28', label: 'Águas', detail: 'Rios, lagos e lagoas, fontes e quedas d’água.' },
            { id: 't29', label: 'Relevo', detail: 'Montanhas, serras, chapadas, vales e planaltos.' },
            { id: 't30', label: 'Litoral', detail: 'Praias, dunas, restingas, mangues, falésias e ilhas.' },
            { id: 't31', label: 'Cavernas', detail: 'Grutas, cavernas e furnas.' },
            { id: 't32', label: 'Natureza protegida', detail: 'Unidades de conservação, parques naturais, zoológicos e jardins botânicos.' },
            { id: 't33', label: 'Patrimônio histórico e arqueológico', detail: 'Conjuntos históricos, sítios arqueológicos e paleontológicos, parques históricos.' },
            { id: 't34', label: 'Arquitetura e monumentos', detail: 'Casarios, igrejas, fortes, prédios públicos e marcos históricos.' },
            { id: 't35', label: 'Museus e memória', detail: 'Museus, bibliotecas, centros culturais, teatros e ruínas.' },
            { id: 't36', label: 'Povos e rotas', detail: 'Comunidades tradicionais e itinerários culturais.' },
            { id: 't37', label: 'Fé e tradição', detail: 'Romarias, celebrações, lugares de memória e feiras culturais.' },
            { id: 't38', label: 'Sabores e ofícios', detail: 'Culinária típica, artesanato e atividades tradicionais de trabalho.' },
            { id: 't39', label: 'Artes e expressão', detail: 'Música, dança, literatura e artes cênicas.' },
            { id: 't40', label: 'Personagens da cidade', detail: 'Personalidades ligadas à história local.' },
            { id: 't41', label: 'Economia visitável', detail: 'Produção rural, industrial, comercial e tecnológica que recebe visita.' },
            { id: 't42', label: 'Ciência e engenharia', detail: 'Centros de pesquisa, parques tecnológicos, usinas, planetários e aquários.' },
            { id: 't43', label: 'Eventos da cidade', detail: 'Feiras, congressos, festivais, competições e festas programadas.' },
        ],
    },
];

var dicasInventario = [
    'Treine a equipe inteira antes de ir a campo, com um roteiro único de perguntas, e explique o trabalho à comunidade.',
    'Coloque o levantamento inteiro no orçamento: pessoal, deslocamentos, diárias, alimentação e material de apoio.',
    'Se uma consultoria executar o trabalho, receba os dados em arquivo editável e com a localização de cada ponto no mapa. Atualizar depois sai muito mais barato.',
    'Cidades pequenas podem dividir o custo com universidades e cursos de turismo da região, ou fazer um mutirão com os municípios vizinhos, em consórcio.',
    'Hoje não há programa federal que banque esse levantamento. Planeje o custo dentro do próprio município.',
];

var fichaComum = [
    'O que é e onde fica',
    'Como chegar e quando abre',
    'Capacidade e estrutura disponível',
    'Estado de conservação',
    'Quem administra e como falar com o responsável',
];

var mapaSteps = [
    {
        id: 'm1', num: 1, title: 'Órgão municipal de turismo',
        intro: 'Comprovar que existe uma secretaria ou departamento responsável pelo turismo no município.',
        tasks: [
            { id: 'm1a', label: 'Normativo com a estrutura administrativa da prefeitura' },
        ],
    },
    {
        id: 'm2', num: 2, title: 'Orçamento para o turismo',
        intro: 'Comprovar dotação orçamentária destinada ao turismo, com os dois documentos do ano vigente.',
        tasks: [
            { id: 'm2a', label: 'Lei Orçamentária Anual (LOA) vigente' },
            { id: 'm2b', label: 'Quadro de Detalhamento de Despesa (QDD) vigente' },
        ],
    },
    {
        id: 'm3', num: 3, title: 'Prestador no CADASTUR',
        intro: 'Ter ao menos um prestador de serviços turísticos de cadastro obrigatório em situação regular no CADASTUR, o cadastro nacional do Ministério do Turismo.',
        tasks: [
            { id: 'm3a', label: 'Verificar a situação dos prestadores no CADASTUR' },
        ],
    },
    {
        id: 'm4', num: 4, title: 'Conselho de turismo ativo',
        intro: 'Conselho ou fórum municipal de turismo em funcionamento, comprovado com quatro documentos.',
        note: 'Conselho instituído no mesmo mês do cadastro dispensa as atas de reunião e o plano de trabalho.',
        tasks: [
            { id: 'm4a', label: 'Ato normativo que instituiu o conselho' },
            { id: 'm4b', label: 'Ata de posse da diretoria atual' },
            { id: 'm4c', label: 'Duas atas de reunião dos últimos 12 meses' },
            { id: 'm4d', label: 'Plano de trabalho do conselho' },
        ],
    },
    {
        id: 'm5', num: 5, title: 'Termo de compromisso',
        intro: 'Termo do ano vigente, no modelo do Anexo II da portaria, assinado por três pessoas.',
        tasks: [
            { id: 'm5a', label: 'Assinatura do prefeito' },
            { id: 'm5b', label: 'Assinatura do dirigente responsável pelo turismo' },
            { id: 'm5c', label: 'Assinatura do presidente do conselho' },
        ],
    },
];

var fluxoMapa = [
    'Fale com o Interlocutor Estadual do Programa de Regionalização do Turismo (PRT), no órgão oficial de turismo do seu estado, e peça a senha do SISMAPA. A lista de interlocutores está em regionalizacao.turismo.gov.br.',
    'Confirme com o estado se há critérios complementares além dos cinco nacionais.',
    'Faça o cadastro do município no SISMAPA (sistema.mapa.turismo.gov.br) e anexe os documentos dos cinco critérios.',
    'O órgão estadual de turismo analisa e homologa o cadastro em até 30 dias corridos; ele pode devolver o pedido para ajustes.',
    'O Ministério do Turismo aprova em até 15 dias corridos e publica o município no Mapa.',
    'Baixe o certificado de cadastro. Ele vale por 1 ano.',
];

var compromissos = [
    'Indicar um representante titular e um suplente para o programa.',
    'Participar ativamente da governança regional de turismo (IGR).',
    'Executar, todo ano, os recursos do turismo previstos na LOA.',
    'Manter o conselho municipal de turismo ativo.',
    'Ter um planejamento estratégico do turismo ou, no mínimo, um plano de trabalho da gestão.',
    'Manter os dados do município atualizados no SISMAPA.',
];

var fontes = [
    { label: 'Portaria MTur nº 1, de 30 de janeiro de 2026', desc: 'Regras atuais do Mapa do Turismo Brasileiro e da categorização.', href: 'https://www.gov.br/turismo/pt-br/publicacoes/atos-normativos-2/2026/portaria-mtur-no-1-de-30-de-janeiro-de-2026' },
    { label: 'Inventário da Oferta Turística (Ministério do Turismo)', desc: 'Metodologia pública de inventário do MTur (projeto Invtur), com os formulários originais por categoria: base do roteiro de 43 fichas deste guia.', href: 'https://www.gov.br/turismo/pt-br/centrais-de-conteudo-/publicacoes/inventario-da-oferta-turistica' },
    { label: 'Mapa do Turismo Brasileiro', desc: 'Consulta pública dos municípios, regiões turísticas e categorias.', href: 'https://www.mapa.turismo.gov.br' },
    { label: 'SISMAPA', desc: 'Sistema onde o município faz o cadastro no Mapa.', href: 'https://www.sistema.mapa.turismo.gov.br' },
    { label: 'Interlocutores estaduais do PRT', desc: 'Quem libera a senha do SISMAPA em cada estado.', href: 'https://www.regionalizacao.turismo.gov.br' },
    { label: 'CADASTUR', desc: 'Cadastro de prestadores de serviços turísticos do MTur.', href: 'https://www.gov.br/turismo/pt-br/acesso-a-informacao/acoes-e-programas/cadastur/cadastur' },
];

/* ---------- dados de formulario (app standalone) ---------- */

var dadosMunicipioFields = [
    { id: 'municipio', label: 'Município', ph: 'Ex.: Alto Paraíso de Goiás' },
    { id: 'uf', label: 'UF', ph: 'Ex.: GO' },
    { id: 'orgao', label: 'Órgão municipal de turismo', ph: 'Ex.: Secretaria Municipal de Turismo e Cultura' },
    { id: 'gestor', label: 'Gestor(a) responsável pelo turismo', ph: 'Nome e cargo' },
    { id: 'contato', label: 'Contato do órgão', ph: 'E-mail e telefone' },
    { id: 'prefeito', label: 'Prefeito(a) municipal' },
    { id: 'presidenteConselho', label: 'Presidente do conselho de turismo (se já houver)' },
    { id: 'dataDoc', label: 'Cidade e data para os documentos', ph: 'Ex.: Alto Paraíso de Goiás, 12 de janeiro de 2027' }
];

var fichaFields = [
    { id: 'nome', label: 'Nome e localização', ph: 'O que é e onde fica' },
    { id: 'acesso', label: 'Como chegar e quando abre', ph: 'Acessos, horários, temporadas' },
    { id: 'estrutura', label: 'Capacidade e estrutura disponível', ph: 'O que oferece ao visitante' },
    { id: 'conservacao', label: 'Estado de conservação', ph: 'Condições atuais' },
    { id: 'administracao', label: 'Quem administra', ph: 'Responsável e contato' }
];

var fichaStatus = [
    { id: 'pendente', label: 'Não iniciada' },
    { id: 'andamento', label: 'Em levantamento' },
    { id: 'concluida', label: 'Concluída' },
    { id: 'naoaplica', label: 'Não se aplica ao município' }
];

var planoInputs = {
    p2: [{ id: 'perfil', label: 'Perfil do visitante', hint: 'Quem vem, de onde, quanto tempo fica, onde se hospeda, quanto gasta e o que o atraiu.' }],
    p3: [{ id: 'concorrencia', label: 'Concorrência e diferencial', hint: 'Com quais destinos o município disputa o turista e qual é o diferencial dele.' }],
    p4: [
        { id: 'forcas', label: 'Pontos fortes', hint: 'Ambiente interno: o que o município tem a favor.' },
        { id: 'fraquezas', label: 'Pontos fracos', hint: 'Ambiente interno: o que precisa melhorar.' },
        { id: 'oportunidades', label: 'Oportunidades', hint: 'Ambiente externo: o que pode ajudar.' },
        { id: 'ameacas', label: 'Ameaças', hint: 'Ambiente externo: o que pode atrapalhar.' }
    ],
    p5: [{ id: 'metas', label: 'Cenários e metas', hint: 'Curto, médio e longo prazo, definidos com a sociedade.' }],
    p6: [{ id: 'projetos', label: 'Programas e projetos', hint: 'Para cada um: o quê, por quê, quem, como, onde, quando e quanto custa.' }],
    p8: [{ id: 'execucao', label: 'Andamento da execução', hint: 'Responsáveis, prazos e o que já saiu do papel.' }],
    p9: [{ id: 'indicadores', label: 'Indicadores e avaliação', hint: 'Como o município vai medir os resultados e quando revisar o plano.' }]
};

var conselhoDocs = [
    { id: 'c1', label: 'Ato normativo que institui o conselho' },
    { id: 'c2', label: 'Ata de posse da diretoria atual' },
    { id: 'c3', label: 'Duas atas de reunião dos últimos 12 meses' },
    { id: 'c4', label: 'Plano de trabalho do conselho' }
];
