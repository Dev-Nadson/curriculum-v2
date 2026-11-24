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
 * -----------------------------------------------------------------------------
 * PENDÊNCIAS
 *   - Academics: "Fevereiro 2025 - Dezembro 2029" — confirmar previsão de conclusão.
 *   - A vaga de atendente na PANIFICADORA JR (2023-2024) ficou de fora de
 *     propósito: a progressão Suporte -> Dev dentro da Catsuc já sustenta o
 *     histórico. Se quiser que o /resume possa usá-la (vaga fora de TI, por
 *     exemplo), adicione como experiência aqui.
 *   - Os antigos perfis tinham o LinkedIn "nadson-alex" (backend/frontend) e
 *     "dev-nadson" (fullstack). Ficou o "dev-nadson": confirmar.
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
                    text: "Responsável técnico: defini a arquitetura e projetei uma API REST multi-tenant em NestJS com mais de 110 rotas e 25 módulos.",
                    tags: ["backend", "arquitetura", "lideranca"],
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

    projects: [],

    skills: {
        "Backend": [
            "Node.js", "NestJS", "Fastify", "Express", "TypeScript", "Zod", "Prisma ORM",
            "Knex.js", "Fastify Multipart e streams", "APIs REST",
        ],
        "Frontend": [
            "React", "Next.js", "Vite", "JavaScript (ES6+)", "HTML5", "CSS3",
            "TanStack Query (React Query)", "Zustand", "React Hook Form", "Axios", "React Router",
            "WebSockets",
        ],
        "UI e Estilização": [
            "TailwindCSS", "Shadcn UI", "Radix UI (componentes acessíveis)",
            "design system e componentes reutilizáveis",
        ],
        "Dados, Cache e Filas": [
            "PostgreSQL", "pgvector", "MySQL", "SQLite", "Redis (ioredis)",
            "BullMQ (workers e jobs agendados)", "modelagem relacional", "otimização de queries SQL",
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
            "Cloudflare R2", "CI/CD", "GitHub Actions", "Grafana", "Git", "GitHub",
        ],
        "Testes e Ferramentas": ["Vitest", "Jest", "Supertest", "Postman", "VS Code"],
        "Outras linguagens": ["Python (Typer, Pandas)"],
    },

    languages: [
        "Português: Nativo",
        "Inglês: Leitura técnica intermediária, conversação em evolução",
    ],
} satisfies Base
