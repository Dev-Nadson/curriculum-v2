---
name: resume
description: Gera um currículo sob medida para uma vaga a partir da base de fatos da pessoa (base/<pessoa>.ts) e do material da vaga (prints, PDFs, texto), valida contra a base e imprime o PDF com Puppeteer. Use quando o usuário rodar /resume <pessoa> <vaga> ou pedir para gerar ou ajustar um currículo para uma vaga.
argument-hint: <pessoa> <vaga>
---

# /resume <pessoa> <vaga>

Regra de ouro: **reformular pode, inventar não.** Todo conteúdo do currículo
precisa vir de um fato da base. Você pode reescrever, encurtar, juntar fatos e
ecoar o vocabulário da vaga, mas nunca acrescentar tecnologia, número, empresa,
cargo, data ou responsabilidade que a base não sustenta.

O `scripts/validate.ts` checa a parte mecânica disso (ids, empresas, datas,
números e skills). O que ele não consegue checar, como o sentido do texto
reformulado, é responsabilidade sua.

## 1. Resolver a pasta

- `<pessoa>` é o nome de um arquivo em `base/` (hoje: `nadson`, `pedro`).
- `<vaga>` vira slug kebab-case, sem acento (ex.: "LiveShop" → `liveshop`).
- Pasta: `resumes/<pessoa>/<AAAA-MM-DD de hoje>-<vaga>/`, com o material da
  vaga em `vaga/` dentro dela.
- Se já existir uma pasta para a mesma vaga (com qualquer data), pergunte se é
  para ajustar aquela ou criar uma nova.

## 2. Reunir o material da vaga

- Texto colado no chat → salve em `vaga/descricao.md`.
- Arquivos citados em outro lugar (ex.: `~/Downloads/print.png`) → copie para `vaga/`.
- Arquivos já em `vaga/` → use-os.
- Nenhum material → peça a descrição ou os prints e pare aqui.

## 3. Ler

- Tudo em `vaga/`. O Read abre imagens e PDFs direto.
- `base/<pessoa>.ts` inteiro, **incluindo os comentários de PENDÊNCIAS**. Se
  alguma pendência afeta este currículo (ex.: telefone errado, fato marcado
  "manter SOMENTE se for verdade"), avise o usuário antes de gerar.
- O tipo `Resume` em `src/typings/index.ts` é o formato do `resume.json`.

## 4. Analisar a vaga

Extraia os requisitos obrigatórios e desejáveis, as palavras-chave, a
senioridade e o foco (backend, frontend, IA, suporte...). Ligue cada requisito
aos fatos que o sustentam. Requisito sem fato é **lacuna**: liste-a no
relatório final e nunca a preencha.

## 5. Escrever `resume.json`

- **Job:** `company`, `title`, `date` (hoje, AAAA-MM-DD) e `url`, se houver.
- **Header:** `Name` e `Links` copiados de `base.person` (pode omitir um link,
  nunca alterar). `Subtitle` no formato "<cargo alvo> | <3 ou 4 skills da base
  mais relevantes>", sem números.
- **AboutMe:** 3 ou 4 linhas, em primeira pessoa. `from` lista todo fato usado,
  de qualquer seção.
- **Experiences:**
  - `id`, `enterprise`, `date` e `worktype` copiados exatamente da base;
    `role` igual ao da base.
  - Cargos da mesma empresa ficam adjacentes (a renderização agrupa sob a empresa).
  - Cada bullet reformula um ou mais fatos **daquela experiência**, com os ids
    em `from`. Números só os que aparecem nos fatos citados. Não atribua a uma
    experiência uma tecnologia que os fatos dela não mencionam.
  - Ecoe o vocabulário da vaga só quando for a mesma coisa (a vaga diz "filas
    assíncronas" e o fato diz BullMQ: ok; a vaga diz Kafka: lacuna).
- **Academics / Certifications:** copiados da base. A descrição pode ser
  encurtada, mas sem acrescentar nada.
- **Projects:** `id`, `title`, `url` e `date` da base; `stack` só com itens da
  stack do projeto; `description` é `Sourced` com fatos do projeto.
- **TechStack / Competences:** linhas no formato "Grupo: item, item". Os grupos
  podem ser renomeados, reordenados e filtrados. Os itens vão **exatamente como
  na base**, ou sem o trecho entre parênteses ("AWS (S3, VPS)" → "AWS"). Itens
  de `learning` só numa linha rotulada "Em aprendizado".
- **Languages:** entradas de `base.languages` unidas por "  •  ".
- **Order:** as seções na ordem que mais favorece a vaga.
- **Uma página A4.** Referência: um currículo com 19 bullets, 5 linhas de
  stack, uma formação e idiomas ocupa cerca de 85% da página.

O layout tem títulos de seção em português. Se a vaga pedir currículo em
inglês, avise o usuário em vez de traduzir.

## 6. Gerar o PDF

```
npm run resume:pdf -- resumes/<pessoa>/<pasta>
```

- **Saída 1 (erros de validação):** corrija o `resume.json` e rode de novo.
  **Nunca edite `base/` para fazer a validação passar.** Se faltar um fato na
  base, isso é lacuna: reporte. A base só muda quando o usuário confirmar que o
  fato é verdadeiro e pedir a inclusão.
- **Saída 3 (passou de 1 página):** corte os bullets menos relevantes para a
  vaga ou junte fatos próximos, e rode de novo.
- **Saída 2:** erro de uso (caminho errado).

Para checar sem gerar PDF: `npm run resume:check -- <pasta>`.

## 7. Relatório

Curto, nesta ordem:
1. Caminho do PDF.
2. Lacunas: requisitos da vaga sem fato na base. Se o usuário tiver mesmo essa
   experiência, sugira adicioná-la à base.
3. Avisos do validador (cargo diferente, descrição reformulada).
4. Pendências da base que afetaram este currículo.

## Ajustes

Quando o usuário pedir mudanças ("tira X", "destaca Y"), edite o `resume.json`
da pasta e rode o passo 6 de novo. Com `npm run start:dev` aberto, o navegador
mostra o resultado na hora.
