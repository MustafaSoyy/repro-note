# Repro Note

[Open the editor](https://mustafasoyy.github.io/repro-note/) · [Inspect the source](index.html)

A small tool for turning “it broke” into a GitHub issue someone else can reproduce. It runs in one HTML file with no dependencies, analytics or backend. Download index.html and open it locally to work offline.

## Try it in 30 seconds

1. Choose **Load example** to see a fictional filter regression.
2. Make the actual result match the expected result. Export pauses until the two descriptions differ.
3. Restore the actual result, then download **issue.md** or copy the Markdown into an issue. Nothing is posted automatically.

## What leaves the editor?

The report includes the summary, environment, frequency, numbered steps and outcomes. Only severity counts from the optional log field appear in the output. Review the other fields yourself before sharing. Reloading discards the draft.

| Input in the log field | Exported summary |
| --- | --- |
| WARN slow response | WARNING × 1 |
| {"severity":"fatal","message":"example"} | FATAL × 1 |
| {broken ERROR | UNKNOWN × 1 |

The parser treats each nonempty line as one record. It uses level or severity for JSON objects and the first recognized severity word for plain text. A message containing the word “error” can therefore be misclassified. Large files are better suited to [Log Report](https://github.com/MustafaSoyy/log-report), which streams records.

## Design choices

The preview uses textContent so pasted markup stays inert in the editor. The clipboard may require a secure browser context, so the download works independently. Required fields check completeness, while reproducing the issue still requires a human tester.
