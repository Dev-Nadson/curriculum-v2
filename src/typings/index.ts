/*
 * Este arquivo é importado também pelos scripts de Node (scripts/) e pelas
 * bases (base/), que rodam via type stripping do Node 24. Por isso: nenhum
 * import de valor e só sintaxe apagável (sem enum, namespace etc.).
 */

/**
 * Nome do ícone do link, e não o componente em si: o currículo é um JSON em
 * disco. A tradução de volta para o componente do lucide-react acontece em
 * `@/lib/icons`.
 */
export type IconName = "phone" | "mail" | "linkedin" | "github" | "globe"

export type ILinkProps = {
    icon: IconName
    text: string
    url: string
}

export type IExperienceProps = {
    description: string[]
    enterprise?: string
    role: string
    worktype?: string
    date: string
}

export type IAcademicProps = {
    description?: string
    school: string
    date: string
    title: string
}

export type ICertificationsProps = {
    description?: string
    institution: string
    date: string
    title: string
}

export type IProjectProps = {
    description: string
    stack?: string
    url?: string
    date?: string
    title: string
}

export type ICompetencesProps = {
    data: string[]
}

export type ITechStackProps = {
    data: string[]
}

export type IHeaderProps = {
    Name: string
    Subtitle?: string
    Links: ILinkProps[]
}

export type SectionName =
    | "AboutMe"
    | "Experiences"
    | "Academics"
    | "Certifications"
    | "Projects"
    | "Competences"
    | "TechStack"
    | "Languages"

/**
 * Modelo de EXIBIÇÃO: o que os componentes de seção recebem. É derivado de um
 * `Resume` por `toView` (@/lib/resumes), que descarta ids e origens.
 */
export type ProfileData = {
    Header: IHeaderProps
    AboutMe?: string
    Experiences?: IExperienceProps[]
    Academics?: IAcademicProps[]
    Certifications?: ICertificationsProps[]
    Projects?: IProjectProps[]
    Competences?: ICompetencesProps
    TechStack?: ITechStackProps
    Languages?: ICompetencesProps
    /** Ordem das seções no currículo. Ausente = ordem padrão de DEFAULT_ORDER. */
    Order?: SectionName[]
}

/* =============================================================================
 * BASE — tudo o que é verdade sobre uma pessoa (base/<pessoa>.ts)
 * ========================================================================== */

/**
 * Um fato atômico: uma entrega, com métrica quando houver. É a unidade que a
 * IA seleciona e reformula; o id é o que o validador usa para rastrear de onde
 * veio cada texto do currículo.
 */
export type Fact = {
    id: string
    text: string
    /** Temas para facilitar a seleção (backend, frontend, ia, devops...). */
    tags?: string[]
}

export type BaseExperience = {
    id: string
    enterprise: string
    role: string
    worktype?: string
    date: string
    facts: Fact[]
}

export type BaseAcademic = IAcademicProps & { id: string }

export type BaseCertification = ICertificationsProps & { id: string }

export type BaseProject = {
    id: string
    title: string
    stack?: string
    url?: string
    date?: string
    facts: Fact[]
}

export type Base = {
    person: {
        /** Nome como aparece no cabeçalho. */
        name: string
        /** Nome do arquivo do PDF, sem extensão (ex.: "nadson-alex"). */
        pdfName: string
        links: ILinkProps[]
    }
    /** Fatos que alimentam o "Sobre": trajetória, momento atual, objetivo. */
    about: Fact[]
    experiences: BaseExperience[]
    academics: BaseAcademic[]
    certifications: BaseCertification[]
    projects: BaseProject[]
    /** Habilidades técnicas por grupo. O currículo pode reagrupar à vontade. */
    skills: Record<string, string[]>
    /** Competências não técnicas ou de suporte, por grupo. */
    competences?: Record<string, string[]>
    /**
     * O que a pessoa ainda está estudando. Só pode aparecer no currículo numa
     * linha rotulada como aprendizado, nunca misturado com o que já domina.
     */
    learning?: string[]
    /** Uma entrada por idioma (ex.: "Português: Nativo"). */
    languages: string[]
}

/* =============================================================================
 * RESUME — o currículo gerado para uma vaga (resumes/<pessoa>/<pasta>/resume.json)
 * ========================================================================== */

/** Texto reformulado + ids dos fatos da base que o sustentam. */
export type Sourced = {
    text: string
    from: string[]
}

export type ResumeJob = {
    company: string
    title: string
    /** Data de geração, AAAA-MM-DD. */
    date: string
    url?: string
}

export type ResumeExperience = Omit<IExperienceProps, "description" | "enterprise"> & {
    id: string
    enterprise: string
    description: Sourced[]
}

export type ResumeProject = Omit<IProjectProps, "description"> & {
    id: string
    description: Sourced
}

export type Resume = {
    Job: ResumeJob
    Header: IHeaderProps
    AboutMe?: Sourced
    Experiences?: ResumeExperience[]
    Academics?: BaseAcademic[]
    Certifications?: BaseCertification[]
    Projects?: ResumeProject[]
    Competences?: ICompetencesProps
    TechStack?: ITechStackProps
    Languages?: ICompetencesProps
    Order?: SectionName[]
}
