# 📄 Curriculum v2

Gerador de currículo sob medida para cada vaga, de uso local. Uma base de
fatos por pessoa, o Claude Code escolhe e reformula o que importa para a vaga,
um validador garante que nada foi inventado, e o Puppeteer imprime o PDF.

## Fluxo

```
base/<pessoa>.ts  +  prints/descrição da vaga
        │
        ▼  /resume <pessoa> <vaga>   (Claude Code)
resumes/<pessoa>/<AAAA-MM-DD>-<vaga>/resume.json
        │
        ▼  npm run resume:pdf        (valida + Puppeteer)
resumes/<pessoa>/<AAAA-MM-DD>-<vaga>/<nome>.pdf
```

1. Rode `/resume nadson <empresa>` no Claude Code e cole a descrição da vaga ou
   aponte os prints. O material fica salvo em `vaga/`, dentro da pasta da vaga.
2. O Claude lê a vaga e a base, escreve o `resume.json`, valida e gera o PDF.
3. Revise o PDF. Para ajustar, peça no chat ou edite o `resume.json` e rode
   `npm run resume:pdf -- <pasta>` de novo.

## Editando um currículo

1. Edite o `resume.json` da pasta, por exemplo
   `resumes/nadson/2026-11-24-padrao-fullstack/resume.json`.
2. Opcional: com `npm run start:dev` rodando, abra o currículo em
   `http://localhost:3004`. A página atualiza a cada vez que você salva o JSON.
3. Gere o PDF de novo:

   ```bash
   npm run resume:pdf -- resumes/nadson/2026-11-24-padrao-fullstack
   ```

   O comando valida o JSON contra a base e sobrescreve o PDF da pasta. Para só
   validar, sem gerar: `npm run resume:check -- <pasta>`.

Bullet novo precisa de `from` com os ids dos fatos da base que o sustentam.
Erros comuns na validação:

- **Número sem fonte:** um número no texto que não aparece em nenhum fato do
  `from`. Ajuste o texto ou, se for verdade, adicione o fato em `base/<pessoa>.ts`.
- **Skill fora da base:** os itens da stack precisam estar escritos igual à
  base. Pode tirar o trecho entre parênteses ("AWS (S3, VPS)" → "AWS").
- **Mais de 1 página:** o PDF é gerado mesmo assim, mas o comando avisa. Corte
  algum bullet e rode de novo.

## Estrutura

```
base/                 # um arquivo por pessoa: tudo o que é verdade sobre ela
  nadson.ts
  pedro.ts
resumes/              # um currículo por vaga, com o material da vaga junto
  nadson/2026-11-24-empresa/
    vaga/             # prints, PDFs, descricao.md
    resume.json       # o currículo gerado (editável)
    nadson-alex.pdf
scripts/
  validate.ts         # checa resume.json contra a base
  pdf.ts              # valida, sobe o Vite, imprime com Puppeteer
src/                  # o app React: o molde visual do currículo
.claude/skills/resume # o roteiro do /resume
```

## A base

Cada `base/<pessoa>.ts` exporta um objeto `satisfies Base` (veja
`src/typings/index.ts`). Experiências e projetos são listas de **fatos**, cada
um com um `id`. A base deve ter mais fatos do que cabe em uma página: cada
currículo usa um subconjunto.

Pendências de conteúdo ficam em comentários no topo de cada arquivo. O `/resume`
lê esses comentários antes de gerar.

## "Reformula, não inventa"

Todo texto do `resume.json` cita em `from` os fatos que o sustentam. O
`scripts/validate.ts` recusa:

- experiência, formação, certificação ou projeto que não existe na base;
- empresa, período, modalidade, título ou instituição diferentes da base;
- `from` vazio, com id inexistente ou com fato de outra experiência;
- número no texto que não aparece nos fatos citados;
- skill que não existe na base, ou item "em aprendizado" fora da linha de aprendizado.

Cargo diferente do da base e descrição reformulada viram avisos para revisão.

## Scripts

```bash
npm run start:dev                 # app em http://localhost:3004 (lista e visualiza)
npm run resume:check -- <pasta>   # só valida
npm run resume:pdf -- <pasta>     # valida e gera o PDF
npm run build                     # tsc -b (inclui as bases) + vite build
npm run lint
```

O Puppeteer usa o `chrome-headless-shell`. Se o Chrome não estiver baixado:

```bash
npx puppeteer browsers install chrome-headless-shell
```
