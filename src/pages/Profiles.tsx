import { Link } from "react-router-dom"
import { Separator } from "@/components/ui/Page"
import { RESUMES, type ResumeEntry } from "@/lib/resumes"

/** Agrupa por pessoa, preservando a ordem (mais recente primeiro) de RESUMES. */
function groupByPerson(entries: ResumeEntry[]): [string, ResumeEntry[]][] {
    const groups = new Map<string, ResumeEntry[]>()

    for (const entry of entries) {
        const group = groups.get(entry.person) ?? []
        group.push(entry)
        groups.set(entry.person, group)
    }

    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))
}

export function Profiles() {
    const groups = groupByPerson(RESUMES)

    return (
        <div className="w-185 flex flex-col gap-6 my-6">
            {groups.length === 0 && (
                <div className="flex flex-col gap-2">
                    <Separator title="Currículos" />
                    <p className="text-sm text-stone-600">
                        Nenhum currículo gerado ainda. No Claude Code, rode{" "}
                        <code className="font-mono">/resume &lt;pessoa&gt; &lt;vaga&gt;</code>.
                    </p>
                </div>
            )}

            {groups.map(([person, entries]) => (
                <section key={person} className="flex flex-col gap-3">
                    {/* O nome vem do currículo mais recente da pessoa. */}
                    <Separator title={entries[0].resume.Header.Name} />

                    {entries.map(({ folder, resume }) => (
                        <Link
                            key={folder}
                            to={`/curriculo/${person}/${folder}`}
                            className="flex items-center gap-4 rounded border border-stone-300 p-4 transition-colors hover:bg-stone-50"
                        >
                            <div className="flex flex-1 flex-col leading-5">
                                <h1 className="font-bold">{resume.Job.company}</h1>
                                <h2 className="ml-2 text-sm">{resume.Job.title}</h2>
                            </div>
                            <span className="shrink-0 text-sm text-stone-500">{resume.Job.date}</span>
                        </Link>
                    ))}
                </section>
            ))}
        </div>
    )
}
