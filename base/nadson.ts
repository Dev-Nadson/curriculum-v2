import type { Base } from "../src/typings/index.ts"

/*
 * =============================================================================
 * BASE — NADSON
 *
 * Fonte da verdade para todo currículo gerado pelo /resume. Cada fato tem um id
 * estável: o resume.json cita esses ids em `from`, e o validador
 * (scripts/validate.ts) recusa número, empresa, data ou skill que não estejam
 * aqui. Mudar o texto de um fato é seguro; mudar um id quebra os currículos
 * antigos que o citam (eles deixam de validar, mas o PDF já gerado fica).
 *
 * Montada pela união dos antigos perfis nadson, nadson-backend e
 * nadson-frontend. Onde eles divergiam, valeu o perfil fullstack (o editado
 * por último): empresa "Catsuc" e LinkedIn "dev-nadson".
 *
 * Enriquecida em 2026-11-24 a partir dos repositórios públicos do GitHub
 * (Dev-Nadson), do nadstech.dev e do código da NeuroKids. Só entrou o que o
 * código sustenta: freelance (catalogo-web, ldbarber-web), projetos, fatos da
 * NeuroKids já publicados no site e o template Next.js da Catsuc.
 *
 * -----------------------------------------------------------------------------
 * PENDÊNCIAS
 *   - Academics: "Fevereiro 2025 - Dezembro 2029" — confirmar previsão de conclusão.
 *   - A vaga de atendente na PANIFICADORA JR (2023-2024) ficou de fora de
 *     propósito: a progressão Suporte -> Dev dentro da Catsuc já sustenta o
 *     histórico. Se quiser que o /resume possa usá-la (vaga fora de TI, por
 *     exemplo), adicione como experiência aqui.
 *   - Freelance: a data está "2026 - Atual" porque os repositórios foram
 *     publicados em novembro/2026 já prontos. Confirmar o mês de início e o
 *     nome da loja cliente do catálogo (hoje o fato diz só "loja cliente").
 *   - Cobertura de testes na Catsuc: a base diz 12% -> 68%; o nadstech.dev diz
 *     12% -> 67%. Confirmar e alinhar os dois.
 *   - NeuroKids: o site diz 21 migrations; o repositório tem 20 (vale o 20).
 *     O site chama o cargo de "Desenvolvedor Fullstack"; aqui está "Engenheiro
 *     de Software Pleno". Confirmar qual usar.
 *   - O nadstech.dev cita "2+ anos na área de TI" e "94% de redução de falhas",
 *     sem fato correspondente aqui. Se forem verdade, adicionar com a origem.
 *   - Projeto nfse-giss (repo extractor, out/2025): se foi trabalho da Catsuc,
 *     mover o fato para catsuc-suporte.
 *   - learning: veio do "estudando agora" do README do perfil. Manter só o que
 *     ainda estuda de fato.
 *   - Projeto aprovador-midias está em desenvolvimento: sessões, mídias, Google
 *     Drive e autenticação ainda não existem no código. Os fatos citam só o que
 *     está pronto; não reformular como produto completo.
 * =============================================================================
 */
export default {
    person: {
        name: "NADSON ALEX DA SILVA",
        pdfName: "nadson-alex",
        links: [
            { icon: "phone", text: "(81) 98978-5231", url: "tel:+5581989785231" },
            { icon: "mail", text: "nadson.pros@gmail.com", url: "mailto:nadson.pros@gmail.com" },
            { icon: "linkedin", text: "linkedin.com/in/dev-nadson", url: "https://linkedin.com/in/dev-nadson" },
            { icon: "github", text: "github.com/Dev-Nadson", url: "https://github.com/Dev-Nadson" },
            { icon: "globe", text: "nadstech.dev", url: "https://nadstech.dev" },
        ],
    },

    about: [
        {
            id: "about-trajetoria",
            text: "Entrei na Catsuc como Técnico de Suporte e cheguei a Pleno em um ano, cada etapa sustentada por entrega medida.",
            tags: ["trajetoria"],
        },
        {
            id: "about-neurokids",
            text: "Hoje sou responsável técnico pela NeuroKids, onde projetei a API, o frontend e o pipeline de IA (RAG) de uma plataforma clínica.",
            tags: ["fullstack", "ia", "lideranca"],
        },
        {
            id: "about-catsuc-atual",
            text: "Hoje sou o principal desenvolvedor da aplicação na Catsuc, da modelagem no PostgreSQL ao deploy e à observabilidade com Grafana.",
            tags: ["backend", "devops"],
        },
        {
            id: "about-ponta-a-ponta",
            text: "Também construo o backend que consumo, o que mantém contrato e tipagem alinhados de ponta a ponta.",
            tags: ["frontend", "fullstack"],
        },
        {
            id: "about-freelance",
            text: "Em paralelo, atendo pequenos negócios como freelancer, com sistemas completos como um catálogo com pedidos via WhatsApp e o agendamento de uma barbearia.",
            tags: ["fullstack", "freelance"],
        },
        {
            id: "about-assistiva",
            text: "Na faculdade, participo de um projeto de tecnologia assistiva: um wearable com ESP32 que alerta pessoas cegas sobre obstáculos.",
            tags: ["impacto", "hardware"],
        },
    ],

    experiences: [
        {
            id: "catsuc-pleno",
            enterprise: "Catsuc",
            role: "Desenvolvedor Fullstack Pleno",
            worktype: "Presencial",
            date: "Julho 2026 - Atual",
            facts: [
                {
                    id: "catsuc-pleno-dono-app",
                    text: "Sou o principal desenvolvedor de uma aplicação Node.js, Fastify e PostgreSQL, da investigação de problemas à evolução técnica.",
                    tags: ["backend", "fullstack"],
                },
                {
                    id: "catsuc-pleno-claude-code",
                    text: "Estruturei o desenvolvimento com Claude Code: contexto versionado (CLAUDE.md, regras, docs) e git worktrees em paralelo.",
                    tags: ["ia", "produtividade"],
                },
                {
                    id: "catsuc-pleno-upload",
                    text: "Desenvolvi o fluxo de importação, upload e download de arquivos grandes de ponta a ponta, da interface ao backend, por streaming (Fastify Multipart, streams e AWS S3), com uso de memória constante.",
                    tags: ["backend", "frontend", "aws"],
                },
                {
                    id: "catsuc-pleno-filas",
                    text: "Implementei processamento assíncrono com BullMQ e Redis, com workers, jobs agendados e mecanismo de retry para executar operações em background, mantendo a interface responsiva durante importações e relatórios demorados.",
                    tags: ["backend", "filas"],
                },
                {
                    id: "catsuc-pleno-auth",
                    text: "Implementei autenticação com JWT em cookies HttpOnly e autorização baseada em RBAC, com atualização dinâmica das permissões em sessões ativas, sem exigir novo login e com reflexo imediato na interface.",
                    tags: ["backend", "seguranca", "frontend"],
                },
                {
                    id: "catsuc-pleno-deploy",
                    text: "Realizo o ciclo completo de entrega das aplicações, do desenvolvimento ao deploy com Docker, Nginx, GitHub Actions, VPS e AWS.",
                    tags: ["devops"],
                },
                {
                    id: "catsuc-pleno-observabilidade",
                    text: "Configurei dashboards, métricas e alertas no Grafana para monitoramento de mais de 300 máquinas virtuais e atuo na investigação de incidentes em produção por meio de métricas e logs.",
                    tags: ["devops", "observabilidade"],
                },
                {
                    id: "catsuc-pleno-template-next",
                    text: "Criei o template Next.js do time: sessão JWT verificada no servidor, variáveis de ambiente validadas com Zod no build, CI no GitHub Actions (lint, typecheck, build e testes E2E com Playwright) e convenções documentadas também para agentes de IA.",
                    tags: ["frontend", "devops", "testes", "processo"],
                },
            ],
        },
        {
            id: "catsuc-junior",
            enterprise: "Catsuc",
            role: "Desenvolvedor Fullstack Júnior",
            date: "Fevereiro 2026 - Julho 2026",
            facts: [
                {
                    id: "catsuc-junior-endpoints",
                    text: "Desenvolvi mais de 40 endpoints REST multi-tenant com Node.js, Fastify, TypeScript e Zod, com isolamento entre tenants, validação type-safe e tratamento centralizado de erros, atendendo mais de 10.000 requisições por dia.",
                    tags: ["backend"],
                },
                {
                    id: "catsuc-junior-postgres",
                    text: "Modelei estruturas relacionais no PostgreSQL e otimizei consultas com Knex.js e SQL, utilizando JOINs e agregações para operações e relatórios.",
                    tags: ["backend", "dados"],
                },
                {
                    id: "catsuc-junior-cache",
                    text: "Implementei cache com Redis em mais de 30 funcionalidades, reduzindo a carga sobre o PostgreSQL e melhorando o tempo de resposta da aplicação.",
                    tags: ["backend", "performance"],
                },
                {
                    id: "catsuc-junior-testes",
                    text: "Elevei a cobertura de testes de 12% para 68% com testes unitários, de integração e end-to-end utilizando Vitest, Jest e Supertest.",
                    tags: ["testes", "backend", "frontend"],
                },
                {
                    id: "catsuc-junior-componentes",
                    text: "Contribuí para uma biblioteca interna com mais de 25 componentes React reutilizáveis em TypeScript, Radix UI e TailwindCSS, eliminando código duplicado em mais de 15 telas.",
                    tags: ["frontend"],
                },
                {
                    id: "catsuc-junior-formularios",
                    text: "Construí formulários complexos com React Hook Form e Zod, aplicando validações condicionais com superRefine e feedback de erro consistente em toda a aplicação.",
                    tags: ["frontend"],
                },
                {
                    id: "catsuc-junior-tanstack",
                    text: "Implementei gerenciamento de estado assíncrono com TanStack Query (queries, mutations e cache invalidation), reduzindo requisições redundantes e melhorando a resposta percebida da interface.",
                    tags: ["frontend"],
                },
                {
                    id: "catsuc-junior-contratos",
                    text: "Padronizei a tipagem entre frontend e backend com TypeScript e schemas Zod compartilhados, garantindo contratos de API type-safe de ponta a ponta e eliminando divergências em tempo de compilação.",
                    tags: ["fullstack", "frontend", "backend"],
                },
            ],
        },
        {
            id: "catsuc-suporte",
            enterprise: "Catsuc",
            role: "Técnico de Suporte em TI",
            date: "Julho 2025 - Fevereiro 2026",
            facts: [
                {
                    id: "catsuc-suporte-automacao",
                    text: "Automatizei mais de 18 processos operacionais com uma CLI em Python (Typer, Paramiko e Pydantic), economizando mais de 120 horas mensais e reduzindo tarefas de até 6 horas para cerca de 30 minutos.",
                    tags: ["automacao", "python"],
                },
                {
                    id: "catsuc-suporte-vms",
                    text: "Realizei manutenção preventiva e corretiva em mais de 300 máquinas virtuais Linux, sustentando disponibilidade superior a 97% nos ambientes.",
                    tags: ["infra", "linux"],
                },
                {
                    id: "catsuc-suporte-rede",
                    text: "Administrei mais de 200 configurações de rede com Nginx e VyOS, implementando proxy reverso, DNS, NAT e liberação de portas.",
                    tags: ["infra", "redes"],
                },
                {
                    id: "catsuc-suporte-backup",
                    text: "Automatizei rotinas de backup de mais de 30 sistemas Linux e ambientes Docker e atuei no diagnóstico de incidentes em produção por meio de análise de logs e ferramentas de sistema.",
                    tags: ["infra", "devops"],
                },
                {
                    id: "catsuc-suporte-base-devops",
                    text: "A administração de ambientes Linux, Docker e Nginx é a base que hoje aplico na configuração de build e deploy das aplicações.",
                    tags: ["devops", "frontend"],
                },
            ],
        },
        {
            id: "neurokids",
            enterprise: "NeuroKids",
            role: "Engenheiro de Software Pleno",
            worktype: "Remoto",
            date: "Maio 2026 - Atual",
            facts: [
                {
                    id: "neurokids-arquitetura",
                    text: "Responsável técnico: defini a arquitetura e projetei uma API REST multi-tenant em NestJS com mais de 110 rotas e 25 módulos, documentada com Swagger.",
                    tags: ["backend", "arquitetura", "lideranca"],
                },
                {
                    id: "neurokids-frontend",
                    text: "Liderei o frontend web: mais de 20 telas responsivas em Next.js, React 19 e Shadcn UI (dashboards, agenda, prontuário e configurações), com TanStack Query, Zustand e formulários com React Hook Form e Zod.",
                    tags: ["frontend", "lideranca"],
                },
                {
                    id: "neurokids-modelagem",
                    text: "Modelei 20 tabelas e 12 enums com Prisma ORM e PostgreSQL ao longo de 20 migrations, com soft delete e relacionamentos N:N entre usuários, pacientes e organizações.",
                    tags: ["backend", "dados"],
                },
                {
                    id: "neurokids-filas",
                    text: "Estruturei filas com BullMQ e Redis em um worker separado da API, com retry e backoff exponencial, jobs agendados e graceful shutdown no deploy com PM2.",
                    tags: ["backend", "filas", "devops"],
                },
                {
                    id: "neurokids-upload",
                    text: "Construí o upload de arquivos para o Cloudflare R2 (API S3) processado em fila, validando o tipo real do arquivo pelos magic bytes, com checksum SHA-256 e download por URL pré-assinada.",
                    tags: ["backend", "seguranca"],
                },
                {
                    id: "neurokids-rbac",
                    text: "Implementei RBAC com Guards e Decorators, isolando os dados de cada clínica e o acesso de cada profissional aos seus pacientes.",
                    tags: ["backend", "seguranca"],
                },
                {
                    id: "neurokids-auditoria",
                    text: "Criei uma trilha de auditoria para toda escrita da API via Decorator, com estado antes e depois nos dados de saúde.",
                    tags: ["backend", "seguranca", "compliance"],
                },
                {
                    id: "neurokids-rag",
                    text: "Construí um pipeline RAG para documentos clínicos: extração de PDFs, classificação por LLM, chunking e embeddings no pgvector.",
                    tags: ["ia", "backend", "dados"],
                },
                {
                    id: "neurokids-spec",
                    text: "Adotei desenvolvimento guiado por spec com Claude Code: spec e workplan revisados antes do código, sobre uma wiki técnica.",
                    tags: ["ia", "produtividade", "processo"],
                },
            ],
        },
        {
            id: "freelance",
            enterprise: "Freelancer",
            role: "Desenvolvedor Fullstack",
            worktype: "Remoto",
            date: "2026 - Atual",
            facts: [
                {
                    id: "freelance-catalogo",
                    text: "Desenvolvi um catálogo online white-label para uma loja cliente: carrinho, checkout com entrega ou retirada, busca de CEP (ViaCEP) e pedido enviado ao WhatsApp da loja, com painel de pedidos, produtos, categorias e equipe.",
                    tags: ["fullstack", "frontend", "freelance"],
                },
                {
                    id: "freelance-catalogo-regras",
                    text: "Levei as regras críticas do pedido para o PostgreSQL (Supabase): trigger que recalcula preços, valida estoque, pedido mínimo e horário da loja, baixa o estoque e o devolve no cancelamento.",
                    tags: ["backend", "dados"],
                },
                {
                    id: "freelance-catalogo-ux",
                    text: "Implementei acompanhamento do pedido em tempo real com Supabase Realtime, compressão de imagens para WebP antes do upload e cores da marca ajustadas automaticamente para contraste WCAG AA.",
                    tags: ["frontend"],
                },
                {
                    id: "freelance-ldbarber",
                    text: "Estou desenvolvendo para uma barbearia um sistema de agendamento e assinaturas: planos mensais e trimestrais com cota por categoria de serviço, pagamentos, caixa e painel administrativo, em 24 telas.",
                    tags: ["fullstack", "freelance"],
                },
                {
                    id: "freelance-ldbarber-banco",
                    text: "Modelei 13 tabelas no Supabase com 14 triggers e 41 políticas de RLS, e uma constraint de exclusão (GiST) que impede horários sobrepostos para o mesmo barbeiro.",
                    tags: ["backend", "dados", "seguranca"],
                },
                {
                    id: "freelance-ldbarber-perfis",
                    text: "Implementei quatro perfis de acesso (cliente, barbeiro, gerente e admin), aplicados por RLS no banco e por guards de rota no Next.js.",
                    tags: ["seguranca", "frontend"],
                },
                {
                    id: "freelance-testes-sql",
                    text: "Cobri as regras de negócio do banco com scripts de teste em SQL: 86 asserções no sistema da barbearia e 50 no catálogo.",
                    tags: ["testes", "dados"],
                },
                {
                    id: "freelance-stack",
                    text: "Os dois projetos usam Next.js 16 (App Router), React 19, TanStack Query, Zustand, React Hook Form com Zod e Supabase (Auth, Postgres, Realtime e Storage), com deploy na Vercel.",
                    tags: ["frontend", "fullstack"],
                },
            ],
        },
    ],

    academics: [
        {
            id: "ccomp",
            title: "Bacharelado em Ciência da Computação",
            school: "UNIFAVIP WYDEN",
            date: "Fevereiro 2025 - Dezembro 2029",
            description: "Bolsista PROUNI integral. Ênfase em Algoritmos e Estruturas de Dados, Redes de Computadores, Arquitetura de Computadores, Programação em C e Engenharia de Software.",
        },
        {
            id: "ensino-medio",
            title: "Ensino Médio Completo",
            school: "Escola de Referência em Ensino Médio de Panelas",
            date: "Fevereiro 2021 - Dezembro 2023",
            description: "Medalhista de Prata na Olimpíada Brasileira de Geografia (2022) e Menção Honrosa na Olimpíada Brasileira de Química (2023).",
        },
    ],

    certifications: [
        {
            id: "rocketseat-fullstack",
            title: "Formação Fullstack — Node.js e React",
            institution: "Rocketseat",
            date: "2025 • 380 horas",
            description: "Node.js, React, TypeScript, Fastify, PostgreSQL, testes automatizados e Clean Architecture.",
        },
    ],

    projects: [
        {
            id: "curriculo-jogo",
            title: "Currículo Interativo em Pixel Art",
            stack: "TypeScript, Phaser 3, Vite",
            url: "https://github.com/Dev-Nadson/game-portfolio-web",
            date: "2026",
            facts: [
                {
                    id: "curriculo-jogo-conceito",
                    text: "Jogo top-down em pixel art que funciona como currículo: cada prédio da vila é uma experiência, formação ou stack, com diálogos, minimapa clicável e progresso salvo no navegador.",
                    tags: ["frontend", "criatividade"],
                },
                {
                    id: "curriculo-jogo-engine",
                    text: "Sprites gerados por código com um gerador próprio em TypeScript, autotiling de terreno com 13 peças e física arcade, distribuídos em 6 cenas.",
                    tags: ["frontend"],
                },
            ],
        },
        {
            id: "finance-bot",
            title: "Finance Bot (Telegram)",
            stack: "TypeScript, grammY, Knex.js, PostgreSQL, Chart.js, PM2, Python, SQLAlchemy, Flask, OpenAI",
            url: "https://github.com/Dev-Nadson/ts-finance-bot",
            date: "2026",
            facts: [
                {
                    id: "finance-bot-produto",
                    text: "Bot de finanças pessoais para Telegram com contas compartilhadas entre usuários, receitas e despesas por competência e gráficos gerados no servidor.",
                    tags: ["backend", "fullstack"],
                },
                {
                    id: "finance-bot-python",
                    text: "Primeira versão em Python, com SQLAlchemy assíncrono, dashboard em Flask e relatório mensal gerado pela OpenAI em asyncio.to_thread, sem bloquear o bot.",
                    tags: ["python", "ia"],
                },
                {
                    id: "finance-bot-reescrita",
                    text: "Reescrevi em TypeScript com grammY e Knex: valores em centavos inteiros, lançamentos recorrentes materializados de forma idempotente e checagem de membro da conta em todo repositório.",
                    tags: ["backend"],
                },
                {
                    id: "finance-bot-qualidade",
                    text: "24 testes com node:test, 8 migrations e deploy em VPS com PM2 por script (git pull, npm ci, migrations e reload).",
                    tags: ["testes", "devops"],
                },
            ],
        },
        {
            id: "busca-sigtap",
            title: "Busca SIGTAP do SUS",
            stack: "Node.js, Fastify, Knex.js, SQLite, Zod",
            url: "https://github.com/Dev-Nadson/search-cids-server",
            date: "2025",
            facts: [
                {
                    id: "busca-sigtap-etl",
                    text: "ETL que converte os arquivos de largura fixa do SIGTAP/DATASUS e carrega cerca de 296 mil registros (14.242 CIDs, 4.948 procedimentos, 2.718 ocupações e seus vínculos) em lotes de 500.",
                    tags: ["dados", "backend", "saude"],
                },
                {
                    id: "busca-sigtap-api",
                    text: "API Fastify com 5 rotas de busca paginada, contagem e consulta executadas em paralelo e erros de validação Zod padronizados.",
                    tags: ["backend"],
                },
            ],
        },
        {
            id: "aprovador-midias",
            title: "Aprovador de Mídias",
            stack: "NestJS, TypeScript, Knex.js, PostgreSQL, Redis, Jest, Supertest, Swagger",
            url: "https://github.com/Dev-Nadson/media-approval-server",
            date: "2026",
            facts: [
                {
                    id: "aprovador-midias-cache",
                    text: "API em NestJS com cache em duas camadas (LRU em memória e Redis) e invalidação por versão disparada por eventos.",
                    tags: ["backend", "performance"],
                },
                {
                    id: "aprovador-midias-testes",
                    text: "32 testes com Jest e Supertest, incluindo e2e em um PostgreSQL isolado com migrations recriadas a cada suíte, além de Swagger e health check.",
                    tags: ["testes", "backend"],
                },
            ],
        },
        {
            id: "provisao",
            title: "PróVisão — Horizonte Inovação Assistiva",
            stack: "ESP32, Next.js, TailwindCSS",
            date: "2026",
            facts: [
                {
                    id: "provisao-wearable",
                    text: "Projeto acadêmico em equipe, com parceria da ACACE (Associação Caruaruense de Cegos): participei do protótipo de um wearable com ESP32 e sensores ultrassônicos que alerta pessoas cegas sobre obstáculos na altura do rosto.",
                    tags: ["hardware", "impacto"],
                },
                {
                    id: "provisao-site",
                    text: "Desenvolvi o site do projeto em Next.js e TailwindCSS.",
                    tags: ["frontend"],
                },
            ],
        },
        {
            id: "nfse-giss",
            title: "Cliente NFS-e GISS Online",
            stack: "Node.js, SOAP, node-forge, xml2js, Jest",
            url: "https://github.com/Dev-Nadson/extractor",
            date: "2025",
            facts: [
                {
                    id: "nfse-giss-integracao",
                    text: "Cliente Node.js que consulta notas fiscais de serviço no GISS Online (padrão ABRASF 2.04) via SOAP sobre TLS mútuo com certificado digital A1, coberto por 16 testes com Jest.",
                    tags: ["backend", "integracoes"],
                },
            ],
        },
        {
            id: "curriculum-v2",
            title: "Gerador de Currículos com IA",
            stack: "React, TypeScript, Vite, Zod, Puppeteer, Claude Code",
            url: "https://github.com/Dev-Nadson/curriculum-v2",
            date: "2026",
            facts: [
                {
                    id: "curriculum-v2-validador",
                    text: "Base de fatos por pessoa, currículos sob medida gerados por uma skill do Claude Code e um validador que recusa número, empresa, data ou skill que não esteja na base.",
                    tags: ["ia", "produtividade"],
                },
                {
                    id: "curriculum-v2-pdf",
                    text: "PDF impresso com Puppeteer a partir do mesmo app React usado na pré-visualização, com aviso quando passa de uma página.",
                    tags: ["frontend"],
                },
            ],
        },
    ],

    skills: {
        "Backend": [
            "Node.js", "NestJS", "Fastify", "Express", "TypeScript", "Zod", "Prisma ORM",
            "Knex.js", "Fastify Multipart e streams", "APIs REST", "Swagger (OpenAPI)",
        ],
        "Frontend": [
            "React", "Next.js", "Vite", "JavaScript (ES6+)", "HTML5", "CSS3",
            "TanStack Query (React Query)", "Zustand", "React Hook Form", "Axios", "React Router",
            "WebSockets", "Phaser 3 (jogos 2D)",
        ],
        "UI e Estilização": [
            "TailwindCSS", "Shadcn UI", "Radix UI (componentes acessíveis)",
            "design system e componentes reutilizáveis",
        ],
        "Dados, Cache e Filas": [
            "PostgreSQL", "pgvector", "MySQL", "SQLite", "Redis (ioredis)",
            "BullMQ (workers e jobs agendados)", "modelagem relacional", "otimização de queries SQL",
            "Supabase (Auth, Realtime, Storage)", "Row Level Security (RLS)", "triggers e funções no PostgreSQL",
        ],
        "Arquitetura e Segurança": [
            "multi-tenant", "arquitetura em camadas", "Clean Architecture",
            "JWT em cookies HttpOnly", "RBAC",
        ],
        "IA": [
            "OpenAI API (embeddings e structured outputs)", "RAG", "busca híbrida", "Claude Code",
            "engenharia de contexto", "git worktrees",
        ],
        "DevOps, Infra e Observabilidade": [
            "Docker", "Docker Compose", "Linux (Ubuntu, CentOS)", "Nginx", "VyOS", "AWS (S3, VPS)",
            "Cloudflare R2", "CI/CD", "GitHub Actions", "Grafana", "Git", "GitHub", "PM2", "Vercel",
        ],
        "Testes e Ferramentas": ["Vitest", "Jest", "Supertest", "Playwright", "node:test", "Postman", "VS Code"],
        "Integrações": [
            "Bots para Telegram (grammY, python-telegram-bot)", "SOAP e TLS mútuo (certificado A1)",
            "APIs públicas (ViaCEP)",
        ],
        "Outras linguagens": [
            "Python (Typer, Pandas)", "Python (SQLAlchemy, Flask, Pydantic)", "C++ (Arduino, ESP32)",
        ],
    },

    learning: ["Pulumi (IaC na AWS)", "System design", "Microsserviços e API Gateway", "React Native"],

    languages: [
        "Português: Nativo",
        "Inglês: Leitura técnica intermediária, conversação em evolução",
    ],
} satisfies Base
