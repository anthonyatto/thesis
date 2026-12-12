# The Future of Technology Bargaining in the Information Age

This project presents a web edition of my MIT master's thesis. The original
LaTeX sources in `overleaf/` are retained as read-only source material; the web
edition and its bibliography copy are in `quarto/`.

## Build locally

Install the [Quarto CLI](https://quarto.org/docs/get-started/) before rendering.
If a Quarto source uses executable code cells, install the runtime and
dependencies required by those cells as well. Run commands from the repository
root.

```sh
quarto preview quarto
```

`quarto preview quarto` serves a live local preview while you work. To generate the
static book, run:

```sh
quarto render quarto
```

`quarto render quarto` builds the static HTML book into `_book/` at the
repository root. Quarto renders into `quarto/_book/` first, then copies the output
to the root using `cp`. The copy overwrites matching files but does not remove
old files from the root output. From inside `quarto/`, use `quarto preview` or
`quarto render`.

## Hosting

The rendered book is a static website. To host it, publish the contents of
`_book/` with any static web host; no application server is required.

The original figures are static images. The Overleaf sources do not contain
the data or plotting code needed to faithfully recreate the charts as
interactive visualizations.

Citations use the bundled
[Cite Them Right author-date CSL style](https://www.zotero.org/styles/harvard-cite-them-right),
which is distributed under the license identified in the CSL file. It produces
author–date citations with links to the bibliography, but its formatting and
sorting may differ from the original thesis's BibLaTeX style.

## Original thesis

The original PDF is available from the
[MIT repository](https://dspace.mit.edu/handle/1721.1/147381).
