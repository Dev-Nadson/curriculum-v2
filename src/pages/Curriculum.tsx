import { Fragment, type ReactNode } from "react"
import { Navigate, useParams } from "react-router-dom"
import { Header } from "@/components/Header"
import { AboutMe } from "@/components/AboutMe"
import { WorkExperience } from "@/components/WorkExperience"
import { Academic } from "@/components/Academic"
import { Projects } from "@/components/Projects"
import { TechStack } from "@/components/TechStack"
import { Certifications } from "@/components/Certifications"
import { Competences } from "@/components/Competences"
import { findResume, toView } from "@/lib/resumes"
import type { SectionName } from "@/typings"

const DEFAULT_ORDER: SectionName[] = [
    "AboutMe",
    "Experiences",
    "Academics",
    "Certifications",
    "Projects",
    "Competences",
    "TechStack",
    "Languages",
]

/**
 * Página do currículo. É também o que o scripts/pdf.ts imprime com o
 * Puppeteer, então nada aqui pode depender de interação.
 */
export function Curriculum() {
    const { person, folder } = useParams<{ person: string; folder: string }>()
    const entry = findResume(person, folder)

    if (!entry) return <Navigate to="/" replace />

    const profile = toView(entry.resume)

    // Cada seção só entra se o currículo tiver o dado correspondente.
    const sections: Record<SectionName, ReactNode> = {
        AboutMe: profile.AboutMe && <AboutMe content={profile.AboutMe} />,
        Experiences: profile.Experiences && <WorkExperience contents={profile.Experiences} />,
        Academics: profile.Academics && <Academic contents={profile.Academics} />,
        Certifications: profile.Certifications && <Certifications contents={profile.Certifications} />,
        Projects: profile.Projects && <Projects contents={profile.Projects} />,
        Competences: profile.Competences && <Competences content={profile.Competences} />,
        TechStack: profile.TechStack && <TechStack content={profile.TechStack} />,
        Languages: profile.Languages && <Competences content={profile.Languages} title="Idiomas" />,
    }

    const order = profile.Order ?? DEFAULT_ORDER

    return (
        <>
            {/* React 19 iça o <title> para o <head> e o remove ao desmontar,
                então a aba volta ao título do index.html ao sair daqui. No PDF
                gerado pelo Puppeteer, vira o título do documento. */}
            <title>{profile.Header.Name}</title>

            <Header content={profile.Header} />
            {order.map((section) => (
                <Fragment key={section}>{sections[section]}</Fragment>
            ))}
        </>
    )
}
