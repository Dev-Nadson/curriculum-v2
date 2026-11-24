/**
 * Gera o PDF de um currículo.
 *
 *   node scripts/pdf.ts resumes/<pessoa>/<pasta>
 *
 * 1. Valida o resume.json contra a base (aborta se houver erro).
 * 2. Sobe o Vite em memória e abre /curriculo/<pessoa>/<pasta> no Puppeteer.
 * 3. Imprime em <pasta>/<pdfName>.pdf. Tamanho e margens vêm do @page de
 *    src/index.css, o mesmo CSS do Ctrl+P.
 * 4. Conta as páginas e avisa se passou de uma.
 */
import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { PDFDocument } from "pdf-lib"
import puppeteer from "puppeteer"
import { createServer } from "vite"
import { printReport, validate } from "./validate.ts"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

let report
try {
    report = await validate(process.argv[2])
} catch (cause) {
    console.error((cause as Error).message)
    process.exit(2)
}

printReport(report)
if (report.errors.length > 0 || !report.base) process.exit(1)

const output = path.join(report.dir, `${report.base.person.pdfName}.pdf`)

// Sem porta fixa: se o dev server do usuário estiver na 3004, o Vite pega a próxima.
const server = await createServer({
    root: ROOT,
    configFile: path.join(ROOT, "vite.config.ts"),
    logLevel: "error",
    clearScreen: false,
    server: { hmr: false },
})

try {
    await server.listen()
    const baseUrl = server.resolvedUrls?.local[0]
    if (!baseUrl) throw new Error("o Vite não informou a URL local")

    const browser = await puppeteer.launch({ headless: "shell" })
    try {
        const page = await browser.newPage()
        const url = new URL(`curriculo/${report.person}/${report.folder}`, baseUrl).href

        await page.goto(url, { waitUntil: "load" })
        await page.waitForSelector("header h1", { timeout: 20_000 })

        // Currículo não encontrado redireciona para a home: não imprimir a lista.
        if (!page.url().includes(`/curriculo/${report.person}/${report.folder}`)) {
            throw new Error(`a página redirecionou para ${page.url()}; o Vite não achou o resume.json`)
        }

        await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true })
    } finally {
        await browser.close()
    }
} finally {
    await server.close()
}

const pages = (await PDFDocument.load(await readFile(output))).getPageCount()

console.log(`✔ PDF: ${path.relative(ROOT, output)} (${pages} página${pages > 1 ? "s" : ""})`)
if (pages > 1) {
    console.log(`  aviso  passou de 1 página: corte os fatos menos relevantes para a vaga e gere de novo`)
    process.exit(3)
}
