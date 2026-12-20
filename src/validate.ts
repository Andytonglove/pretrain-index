import { validateCorpus } from "./parser.ts";

const asJson = process.argv.includes("--json");
const { corpus, errors, warnings } = validateCorpus();

if (asJson) {
  console.log(
    JSON.stringify(
      {
        ok: errors.length === 0,
        counts: {
          techniques: corpus.techniques.length,
          recipes: corpus.recipes.length,
          playbooks: corpus.playbooks.length,
          open_problems: corpus.openProblems.length,
          labs: corpus.labs.length,
          lab_docs: corpus.labDocs.length,
        },
        errors,
        warnings,
      },
      null,
      2,
    ),
  );
} else {
  console.log(
    `Validated ${corpus.techniques.length} techniques, ${corpus.recipes.length} recipes, ${corpus.playbooks.length} playbooks, ${corpus.openProblems.length} open problems, ${corpus.labs.length} labs (+${corpus.labDocs.length} lab sub-docs).`,
  );
  for (const w of warnings) {
    console.warn(`  WARN  ${w.file}${w.field ? ` [${w.field}]` : ""}: ${w.message}`);
  }
  for (const e of errors) {
    console.error(`  ERROR ${e.file}${e.field ? ` [${e.field}]` : ""}: ${e.message}`);
  }
  if (errors.length === 0) {
    console.log("OK — 0 errors.");
  } else {
    console.error(`FAILED — ${errors.length} error(s).`);
  }
}

process.exit(errors.length === 0 ? 0 : 1);
