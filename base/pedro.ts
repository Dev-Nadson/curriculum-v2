import type { Base } from "../src/typings/index.ts"

/*
 * =============================================================================
 * BASE — PEDRO
 *
 * Fonte da verdade para todo currículo gerado pelo /resume. Ver o cabeçalho de
 * base/nadson.ts para as regras de ids e validação.
 *
 * Montada pela união dos antigos perfis pedro-suporte e pedro-dev.
 *
 * -----------------------------------------------------------------------------
 * PENDÊNCIAS
 *   - TELEFONE: o número abaixo é o mesmo da base do Nadson. Provavelmente foi
 *     copiado; trocar pelo do Pedro antes de gerar qualquer currículo.
 *   - "3 anos de experiência" (about-experiencia): a MASTERDRIVE começou em
 *     janeiro de 2023, então em 2026 já são quase 4. Confirmar e atualizar.
 *   - Academics: "Fevereiro 2025 - Dezembro 2029" — confirmar previsão de conclusão.
 *   - Certifications: "Python e Algoritmos" — confirmar o ano de conclusão.
 *   - Projects: as três entradas estão escritas mas SEM repositório publicado.
 *     Todas têm `url` vazia. Sem projetos publicados, um currículo de dev júnior
 *     sem experiência em código não passa da triagem técnica. Prioridade para o
 *     "Sistema de Inventário de TI": nasce da rotina real do Pedro e demonstra
 *     POO + banco de dados. Publicar e preencher cada `url`, ou REMOVER a
 *     entrada — projeto listado sem link é pior do que seção menor.
 *   - Fato "masterdrive-automacao-python": manter SOMENTE se for verdade.
 *   - `learning`: manter só o que estiver estudando de fato.
 * =============================================================================
 */
export default {
    person: {
        name: "PEDRO HENRIQUE DE O. DA SILVA",
        pdfName: "pedro-henrique",
        links: [
            { icon: "phone", text: "(81) 98978-5231", url: "tel:+5581989785231" },
            { icon: "mail", text: "pedrohenrique20059980@gmail.com", url: "mailto:pedrohenrique20059980@gmail.com" },
            { icon: "linkedin", text: "in/pedro-henrique-7427b4261", url: "https://www.linkedin.com/in/pedro-henrique-7427b4261" },
            { icon: "github", text: "github.com/PedroHenriqueOSilva", url: "https://github.com/PedroHenriqueOSilva" },
        ],
    },

    about: [
        {
            id: "about-experiencia",
            text: "Profissional de TI com 3 anos de experiência em suporte técnico e infraestrutura, atuando com Service Desk (N1 e N2), administração de sistema ERP, manutenção de hardware e estruturação de redes corporativas.",
            tags: ["suporte", "infra"],
        },
        {
            id: "about-parque",
            text: "Atendo aproximadamente 20 usuários e mantenho mais de 30 estações de trabalho, com foco em disponibilidade e padronização do parque tecnológico.",
            tags: ["suporte"],
        },
        {
            id: "about-graduacao",
            text: "Graduando em Ciência da Computação pela UNIFAVIP Wyden.",
            tags: ["formacao"],
        },
        {
            id: "about-transicao",
            text: "Em transição para desenvolvimento de software, com base em Python (algoritmos e Programação Orientada a Objetos), JavaScript, HTML, CSS, SQL e versionamento com Git e GitHub.",
            tags: ["dev"],
        },
        {
            id: "about-vivencia",
            text: "A experiência dando suporte a sistema ERP, diagnosticando falhas e atendendo usuários de diferentes setores consolidou raciocínio lógico, investigação de causa raiz e comunicação com áreas de negócio.",
            tags: ["dev", "suporte"],
        },
        {
            id: "about-objetivo-dev",
            text: "Busco oportunidade como Desenvolvedor Júnior ou estagiário em desenvolvimento.",
            tags: ["dev"],
        },
    ],

    experiences: [
        {
            id: "masterdrive",
            enterprise: "MASTERDRIVE IMPORTAÇÃO",
            role: "Suporte Técnico em TI / Auxiliar Administrativo",
            worktype: "Presencial",
            date: "Janeiro 2023 - Atual",
            facts: [
                {
                    id: "masterdrive-erp",
                    text: "Administrei o sistema ERP da empresa, executando configurações e parametrizações a partir de necessidades levantadas com usuários de diferentes setores, traduzindo demandas de negócio em ajustes do sistema.",
                    tags: ["suporte", "dev", "erp"],
                },
                {
                    id: "masterdrive-treinamento",
                    text: "Treinei aproximadamente 20 usuários no uso do ERP, o que padronizou processos e reduziu retrabalho nas rotinas administrativas.",
                    tags: ["suporte", "erp"],
                },
                {
                    id: "masterdrive-service-desk",
                    text: "Atuei como responsável pelo Service Desk (N1 e N2), registrando e tratando chamados de hardware, software e conectividade com atendimento presencial e remoto a todos os setores.",
                    tags: ["suporte"],
                },
                {
                    id: "masterdrive-diagnostico",
                    text: "Diagnostiquei e resolvi falhas de sistema, rede e hardware para aproximadamente 20 usuários, aplicando leitura de logs, interpretação de mensagens de erro e investigação de causa raiz.",
                    tags: ["suporte", "dev"],
                },
                {
                    id: "masterdrive-hardware",
                    text: "Realizei montagem e manutenção preventiva e corretiva de mais de 30 estações de trabalho: diagnóstico de falhas, substituição de componentes (SSD, memória e fonte), formatação e instalação de Windows.",
                    tags: ["suporte", "hardware"],
                },
                {
                    id: "masterdrive-rede",
                    text: "Estruturei a rede corporativa com cabeamento estruturado, crimpagem e organização de rack, configurando roteadores, switches e parâmetros de TCP/IP, DHCP e DNS.",
                    tags: ["suporte", "redes", "infra"],
                },
                {
                    id: "masterdrive-documentacao",
                    text: "Documentei procedimentos de suporte e rotinas de backup do ERP, reduzindo o tempo de atendimento e a recorrência de chamados e o risco de perda de dados.",
                    tags: ["suporte", "erp"],
                },
                {
                    // PENDÊNCIA: manter SOMENTE se for verdade.
                    id: "masterdrive-automacao-python",
                    text: "Automatizei tarefas repetitivas de rotina com scripts em Python, reduzindo o tempo de execução manual dessas atividades.",
                    tags: ["dev", "python", "automacao"],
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
            description: "Ênfase em Algoritmos e Estrutura de Dados, Programação em C, Arquitetura de Computadores, Redes de Computadores e Computação em Nuvem.",
        },
        {
            id: "ensino-medio",
            title: "Ensino Médio Completo",
            school: "SESI - José Ranulfo da Costa Queiroz",
            date: "Dezembro 2022",
        },
    ],

    certifications: [
        {
            id: "unicesumar-programacao",
            title: "Formação em Programação de Software (JavaScript, HTML, CSS)",
            institution: "UNICESUMAR",
            date: "2022 • 440 horas",
        },
        {
            id: "curso-em-video-python",
            title: "Python e Algoritmos (Lógica de Programação e POO)",
            institution: "Curso em Vídeo",
            date: "2024 • 80 horas",
        },
    ],

    // PENDÊNCIA: nenhum projeto tem repositório publicado (ver cabeçalho).
    projects: [
        {
            id: "inventario-ti",
            title: "Sistema de Inventário de TI",
            stack: "Python, SQLite, POO",
            date: "2025",
            facts: [
                {
                    id: "inventario-ti-app",
                    text: "Aplicação de linha de comando para cadastro e consulta de equipamentos de TI, com persistência em SQLite, relatórios por setor e histórico de manutenções.",
                    tags: ["dev", "python", "dados"],
                },
                {
                    id: "inventario-ti-arquitetura",
                    text: "Modelada com classes e separação entre regras de negócio e acesso a dados.",
                    tags: ["dev", "poo"],
                },
            ],
        },
        {
            id: "analisador-chamados",
            title: "Analisador de Chamados de Suporte",
            stack: "Python, Pandas, CSV",
            date: "2025",
            facts: [
                {
                    id: "analisador-chamados-metricas",
                    text: "Script que processa uma base de chamados em CSV e gera métricas de volume por categoria, tempo médio de atendimento e ranking de problemas recorrentes.",
                    tags: ["dev", "python", "dados"],
                },
            ],
        },
        {
            id: "portfolio",
            title: "Portfólio Pessoal",
            stack: "HTML5, CSS3, JavaScript, GitHub Pages",
            date: "2025",
            facts: [
                {
                    id: "portfolio-pagina",
                    text: "Página responsiva reunindo projetos e formação, com layout adaptado para desktop e mobile e publicação contínua via GitHub Pages.",
                    tags: ["dev", "frontend"],
                },
            ],
        },
    ],

    skills: {
        "Linguagens": ["Python", "JavaScript", "C", "SQL", "HTML5", "CSS3"],
        "Python": [
            "Programação Orientada a Objetos", "estruturas de dados", "manipulação de arquivos",
            "tratamento de exceções", "scripts de automação",
        ],
        "Banco de Dados": ["SQL (SELECT, JOIN e agregações)", "modelagem relacional", "SQLite", "MySQL"],
        "Ferramentas": ["Git", "GitHub", "VS Code", "terminal Linux"],
        "Fundamentos": [
            "Algoritmos e Estrutura de Dados", "POO", "Redes de Computadores",
            "Arquitetura de Computadores", "Computação em Nuvem",
        ],
    },

    competences: {
        "Suporte e Service Desk": [
            "Atendimento N1 e N2", "tratativa de chamados", "suporte presencial e remoto",
            "treinamento de usuários", "documentação de procedimentos",
        ],
        "Sistemas Operacionais": [
            "Windows 10 e 11", "instalação e formatação", "drivers", "Linux (Ubuntu)", "linha de comando",
        ],
        "Hardware e Redes": [
            "Manutenção de desktops e notebooks", "troca de componentes", "impressoras e periféricos",
            "cabeamento estruturado (Cat5e/Cat6)", "TCP/IP", "DHCP", "DNS", "roteadores", "switches", "Wi-Fi",
        ],
        "Sistemas e Ferramentas": [
            "ERP", "Pacote Office", "Google Workspace", "acesso remoto (AnyDesk, TeamViewer)",
        ],
        "Programação e Automação": ["Python (lógica e POO)", "SQL básico", "HTML", "CSS"],
    },

    // PENDÊNCIA: manter só o que estiver estudando de fato.
    learning: ["APIs REST", "Flask e FastAPI", "Docker", "testes automatizados"],

    languages: [
        "Português: Nativo",
        "Inglês: Leitura técnica de documentação (intermediário em leitura, básico em conversação)",
    ],
} satisfies Base
