import type { ProfileData, Resume } from "@/typings"

/**
 * Todos os currículos gerados, lidos direto de resumes/<pessoa>/<pasta>/resume.json.
 *
 * O glob é resolvido pelo Vite: um resume.json novo ou editado em disco chega
 * à página pelo HMR, sem banco nem estado no navegador. Os arquivos são a
 * fonte da verdade.
 */
const files = import.meta.glob<Resume>("/resumes/*/*/resume.json", {
    eager: true,
    import: "default",
})

export type ResumeEntry = {
    person: string
    folder: string
    resume: Resume
}

const RESUME_PATH = /^\/resumes\/([^/]+)\/([^/]+)\/resume\.json$/

/** Do mais recente para o mais antigo: a pasta começa com a data ISO. */
export const RESUMES: ResumeEntry[] = Object.entries(files)
    .flatMap(([path, resume]) => {
        const match = RESUME_PATH.exec(path)
        return match ? [{ person: match[1], folder: match[2], resume }] : []
    })
    .sort((a, b) => b.folder.localeCompare(a.folder))

export function findResume(person?: string, folder?: string): ResumeEntry | undefined {
    return RESUMES.find((entry) => entry.person === person && entry.folder === folder)
}

/**
 * Converte o currículo gerado no modelo de exibição dos componentes,
 * descartando ids e origens (`from`), que existem só para o validador.
 *
 * Experiências seguidas na mesma empresa mostram o nome da empresa só na
 * primeira: os cargos ficam agrupados embaixo dela, como uma progressão.
 */
export function toView(resume: Resume): ProfileData {
    return {
        Header: resume.Header,
        AboutMe: resume.AboutMe?.text,
        Experiences: resume.Experiences?.map((experience, index, all) => ({
            enterprise:
                index > 0 && all[index - 1].enterprise === experience.enterprise
                    ? undefined
                    : experience.enterprise,
            role: experience.role,
            worktype: experience.worktype,
            date: experience.date,
            description: experience.description.map((bullet) => bullet.text),
        })),
        Academics: resume.Academics,
        Certifications: resume.Certifications,
        Projects: resume.Projects?.map((project) => ({
            title: project.title,
            stack: project.stack,
            url: project.url,
            date: project.date,
            description: project.description.text,
        })),
        Competences: resume.Competences,
        TechStack: resume.TechStack,
        Languages: resume.Languages,
        Order: resume.Order,
    }
}
