/**
 * Valida um resume.json contra a base da pessoa.
 *
 *   node scripts/validate.ts resumes/<pessoa>/<pasta>
 *
 * A IA pode reformular o texto, mas não pode inventar. Este script garante a
 * parte mecanicamente verificável disso: ids, empresas, datas, números e
 * skills precisam existir na base. O texto reformulado em si fica para a
 * revisão humana; os avisos apontam onde olhar.
 */
import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { z } from "zod"
import type { Base, Fact, Resume } from "../src/typings/index.ts"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

/* ---------------------------------------------------------------------------
 * Forma do resume.json
 * ------------------------------------------------------------------------ */

const text = z.string().trim().min(1)
const sourced = z.object({ text, from: z.array(text).min(1, "precisa citar ao menos um fato") })
const lines = z.object({ data: z.array(text).min(1) })
const SECTIONS = [
    "AboutMe", "Experiences", "Academics", "Certifications",
    "Projects", "Competences", "TechStack", "Languages",
] as const

const resumeSchema = z.object({
    Job: z.object({
        company: text,
        title: text,
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use AAAA-MM-DD"),
        url: z.string().optional(),
    }),
    Header: z.object({
        Name: text,
        Subtitle: z.string().optional(),
        Links: z.array(z.object({
            icon: z.enum(["phone", "mail", "linkedin", "github", "globe"]),
            text: z.string(),
            url: z.string(),
        })),
    }),
    AboutMe: sourced.optional(),
    Experiences: z.array(z.object({
        id: text,
        enterprise: text,
        role: text,
        worktype: z.string().optional(),
        date: text,
        description: z.array(sourced).min(1),
    })).optional(),
    Academics: z.array(z.object({
        id: text, title: text, school: text, date: text, description: z.string().optional(),
    })).optional(),
    Certifications: z.array(z.object({
        id: text, title: text, institution: text, date: text, description: z.string().optional(),
    })).optional(),
    Projects: z.array(z.object({
        id: text,
        title: text,
        stack: z.string().optional(),
        url: z.string().optional(),
        date: z.string().optional(),
        description: sourced,
    })).optional(),
    Competences: lines.optional(),
    TechStack: lines.optional(),
    Languages: lines.optional(),
    Order: z.array(z.enum(SECTIONS)).optional(),
})

/* ---------------------------------------------------------------------------
 * Utilitários de comparação
 * ------------------------------------------------------------------------ */

const norm = (value: string) => value.normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim()

/**
 * Números "soltos" de um texto, normalizados: "10.000" e "10,000" viram
 * "10000". Números colados a letras (S3, HTML5, N1, Cat6) são nomes, não
 * métricas, e ficam de fora.
 */
function numbers(value: string): string[] {
    const found = value.match(/(?<![\p{L}\d])\d+(?:[.,]\d+)*/gu) ?? []
    return found.map((n) => n.replace(/[.,](?=\d{3}(?!\d))/g, ""))
}

/** Divide "a, b (c, d); e" em ["a", "b (c, d)", "e"], respeitando parênteses. */
function splitItems(value: string): string[] {
    const items: string[] = []
    let depth = 0
    let current = ""

    for (const char of value) {
        if (char === "(") depth++
        if (char === ")") depth = Math.max(0, depth - 1)

        if ((char === "," || char === ";") && depth === 0) {
            items.push(current)
            current = ""
        } else {
            current += char
        }
    }

    items.push(current)
    return items.map((item) => item.trim()).filter(Boolean)
}

/** "Grupo: a, b" -> { label: "Grupo", items: [a, b] }. Rótulo é opcional. */
function parseLine(line: string): { label: string; items: string[] } {
    const colon = line.indexOf(":")
    if (colon === -1) return { label: "", items: splitItems(line) }
    return { label: line.slice(0, colon).trim(), items: splitItems(line.slice(colon + 1)) }
}

/** Um item da base vale também sem o detalhe entre parênteses: "AWS (S3, VPS)" aceita "AWS". */
function itemVariants(item: string): string[] {
    const short = item.replace(/\s*\([^)]*\)\s*$/, "")
    return short && short !== item ? [norm(item), norm(short)] : [norm(item)]
}

/* ---------------------------------------------------------------------------
 * Validação
 * ------------------------------------------------------------------------ */

export type Report = {
    dir: string
    person: string
    folder: string
    errors: string[]
    warnings: string[]
    base?: Base
    resume?: Resume
}

/** resumes/<pessoa>/<pasta> -> { dir absoluto, pessoa, pasta }. */
export function parseTarget(target: string | undefined) {
    if (!target) throw new Error("uso: node scripts/<script>.ts resumes/<pessoa>/<pasta>")

    const dir = path.resolve(target)
    const relative = path.relative(path.join(ROOT, "resumes"), dir)
    const parts = relative.split(path.sep)

    if (relative.startsWith("..") || parts.length !== 2) {
        throw new Error(`"${target}" não é uma pasta resumes/<pessoa>/<pasta>`)
    }

    return { dir, person: parts[0], folder: parts[1] }
}

export async function validate(target: string | undefined): Promise<Report> {
    const { dir, person, folder } = parseTarget(target)
    const report: Report = { dir, person, folder, errors: [], warnings: [] }
    const error = (message: string) => report.errors.push(message)
    const warn = (message: string) => report.warnings.push(message)

    let base: Base
    try {
        const module = await import(pathToFileURL(path.join(ROOT, "base", `${person}.ts`)).href)
        base = module.default as Base
    } catch (cause) {
        error(`não consegui carregar base/${person}.ts: ${(cause as Error).message}`)
        return report
    }

    let raw: unknown
    try {
        raw = JSON.parse(await readFile(path.join(dir, "resume.json"), "utf8"))
    } catch (cause) {
        error(`não consegui ler ${path.join(dir, "resume.json")}: ${(cause as Error).message}`)
        return report
    }

    const parsed = resumeSchema.safeParse(raw)
    if (!parsed.success) {
        for (const issue of parsed.error.issues) {
            error(`formato: ${issue.path.join(".") || "(raiz)"}: ${issue.message}`)
        }
        return report
    }

    const resume = parsed.data as Resume
    report.base = base
    report.resume = resume

    // Índice de todos os fatos da base, para o "Sobre" (que pode citar qualquer um).
    const allFacts = new Map<string, Fact>()
    for (const fact of [
        ...base.about,
        ...base.experiences.flatMap((experience) => experience.facts),
        ...base.projects.flatMap((project) => project.facts),
    ]) {
        if (allFacts.has(fact.id)) error(`base: id de fato duplicado "${fact.id}"`)
        allFacts.set(fact.id, fact)
    }

    /**
     * Confere um texto reformulado: todo id citado existe no escopo permitido
     * e todo número do texto aparece em algum fato citado.
     */
    function checkSourced(where: string, item: { text: string; from: string[] }, scope: Map<string, Fact>) {
        const sources: Fact[] = []

        for (const id of item.from) {
            const fact = scope.get(id)
            if (fact) sources.push(fact)
            else if (allFacts.has(id)) error(`${where}: cita "${id}", que é de outra seção da base`)
            else error(`${where}: cita "${id}", que não existe na base`)
        }

        const allowed = new Set(sources.flatMap((fact) => numbers(fact.text)))
        for (const n of numbers(item.text)) {
            if (!allowed.has(n)) {
                error(`${where}: o número "${n}" não aparece em nenhum fato citado (${item.from.join(", ")})`)
            }
        }
    }

    const factsOf = (facts: Fact[]) => new Map(facts.map((fact) => [fact.id, fact]))

    // --- Cabeçalho ----------------------------------------------------------
    if (resume.Header.Name !== base.person.name) {
        error(`Header.Name: "${resume.Header.Name}" difere da base ("${base.person.name}")`)
    }
    for (const link of resume.Header.Links) {
        const known = base.person.links.some(
            (b) => b.icon === link.icon && b.text === link.text && b.url === link.url,
        )
        if (!known) error(`Header.Links: "${link.text}" (${link.url}) não está na base`)
    }
    for (const n of numbers(resume.Header.Subtitle ?? "")) {
        error(`Header.Subtitle: o número "${n}" não tem fonte; o subtítulo não pode trazer métrica`)
    }

    // --- Sobre ----------------------------------------------------------------
    if (resume.AboutMe) checkSourced("AboutMe", resume.AboutMe, allFacts)

    // --- Experiências ---------------------------------------------------------
    const seenExperiences = new Set<string>()
    for (const [index, experience] of (resume.Experiences ?? []).entries()) {
        const where = `Experiences[${index}] (${experience.id})`
        const original = base.experiences.find((b) => b.id === experience.id)

        if (!original) {
            error(`${where}: experiência não existe na base`)
            continue
        }
        if (seenExperiences.has(experience.id)) error(`${where}: experiência repetida`)
        seenExperiences.add(experience.id)

        if (experience.enterprise !== original.enterprise) {
            error(`${where}: empresa "${experience.enterprise}" difere da base ("${original.enterprise}")`)
        }
        if (experience.date !== original.date) {
            error(`${where}: período "${experience.date}" difere da base ("${original.date}")`)
        }
        if (experience.worktype !== undefined && experience.worktype !== original.worktype) {
            error(`${where}: modalidade "${experience.worktype}" difere da base ("${original.worktype ?? "—"}")`)
        }
        if (experience.role !== original.role) {
            warn(`${where}: cargo "${experience.role}" difere da base ("${original.role}") — confira se não infla o cargo`)
        }

        const scope = factsOf(original.facts)
        for (const [i, bullet] of experience.description.entries()) {
            checkSourced(`${where}.description[${i}]`, bullet, scope)
        }
    }

    // --- Formação e certificações ---------------------------------------------
    const fixedFields = <T extends { id: string; description?: string }>(
        section: string,
        items: T[] | undefined,
        originals: T[],
        fields: (keyof T)[],
    ) => {
        for (const [index, item] of (items ?? []).entries()) {
            const where = `${section}[${index}] (${item.id})`
            const original = originals.find((b) => b.id === item.id)

            if (!original) {
                error(`${where}: não existe na base`)
                continue
            }
            for (const field of fields) {
                if (item[field] !== original[field]) {
                    error(`${where}: ${String(field)} "${String(item[field])}" difere da base ("${String(original[field])}")`)
                }
            }
            if (item.description !== undefined && item.description !== original.description) {
                const allowed = new Set(numbers(original.description ?? ""))
                for (const n of numbers(item.description)) {
                    if (!allowed.has(n)) error(`${where}: o número "${n}" da descrição não está na base`)
                }
                warn(`${where}: descrição reformulada — confira`)
            }
        }
    }

    fixedFields("Academics", resume.Academics, base.academics, ["title", "school", "date"])
    fixedFields("Certifications", resume.Certifications, base.certifications, ["title", "institution", "date"])

    // --- Projetos -------------------------------------------------------------
    for (const [index, project] of (resume.Projects ?? []).entries()) {
        const where = `Projects[${index}] (${project.id})`
        const original = base.projects.find((b) => b.id === project.id)

        if (!original) {
            error(`${where}: projeto não existe na base`)
            continue
        }
        if (project.title !== original.title) error(`${where}: título difere da base ("${original.title}")`)
        if (project.url && project.url !== original.url) error(`${where}: url difere da base`)
        if (project.date && project.date !== original.date) error(`${where}: data difere da base`)
        if (project.stack) {
            const known = new Set(splitItems(original.stack ?? "").map(norm))
            for (const item of splitItems(project.stack)) {
                if (!known.has(norm(item))) error(`${where}: stack "${item}" não está na stack do projeto na base`)
            }
        }
        checkSourced(`${where}.description`, project.description, factsOf(original.facts))
    }

    // --- Skills, competências e idiomas ---------------------------------------
    const mastered = new Set(
        [...Object.values(base.skills), ...Object.values(base.competences ?? {})]
            .flat()
            .flatMap(itemVariants),
    )
    const learning = new Set((base.learning ?? []).flatMap(itemVariants))

    for (const item of [...mastered, ...learning]) {
        if (splitItems(item).length > 1) error(`base: o item "${item}" tem vírgula fora de parênteses; separe em dois`)
    }

    for (const section of ["TechStack", "Competences"] as const) {
        for (const [index, line] of (resume[section]?.data ?? []).entries()) {
            const { label, items } = parseLine(line)
            const isLearningLine = /aprend|estud/i.test(label)

            for (const item of items) {
                const key = norm(item)
                if (mastered.has(key) && !isLearningLine) continue
                if (learning.has(key) && isLearningLine) continue

                if (learning.has(key)) {
                    error(`${section}[${index}]: "${item}" está em aprendizado na base; só pode aparecer numa linha "Em aprendizado"`)
                } else if (mastered.has(key)) {
                    error(`${section}[${index}]: "${item}" já é dominado na base; não vai numa linha de aprendizado`)
                } else {
                    error(`${section}[${index}]: "${item}" não existe na base (use o item exatamente como está lá)`)
                }
            }
        }
    }

    const languages = new Set(base.languages.map(norm))
    for (const [index, line] of (resume.Languages?.data ?? []).entries()) {
        for (const part of line.split("•").map((p) => p.trim()).filter(Boolean)) {
            if (!languages.has(norm(part))) error(`Languages[${index}]: "${part}" não existe na base`)
        }
    }

    return report
}

export function printReport(report: Report) {
    const label = `${report.person}/${report.folder}`

    for (const warning of report.warnings) console.log(`  aviso  ${warning}`)
    for (const error of report.errors) console.log(`  ERRO   ${error}`)

    if (report.errors.length === 0) {
        console.log(`✔ ${label}: válido (${report.warnings.length} aviso(s))`)
    } else {
        console.log(`✘ ${label}: ${report.errors.length} erro(s), ${report.warnings.length} aviso(s)`)
    }
}

// Executado direto (e não importado pelo pdf.ts)?
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const report = await validate(process.argv[2])
        printReport(report)
        process.exit(report.errors.length === 0 ? 0 : 1)
    } catch (cause) {
        console.error((cause as Error).message)
        process.exit(2)
    }
}
