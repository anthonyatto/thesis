# The Future of Technology Bargaining in the Information Age

This repo is a collection of 'versions' of my master's thesis. The original, official, canonical, version is published via MIT's DSpace: <https://dspace.mit.edu/handle/1721.1/147381>. The web-based version is available at <https://thesis.anthonyatto.com>.

- `overleaf` contains the LaTeX source used to write the original
- `quarto` contains the lightly modified (spelling, grammar, interactive charts) web-based version

An abridged version of this thesis will be published as a Chapter in the forthcoming festchift: **_Collective Voice in the 21st Century: Essays Honoring Thomas A. Kochan_** from [Cornell University Press](https://cornellpress.cornell.edu/) in 2027.

## Build

- Install the [Quarto CLI](https://quarto.org/docs/get-started/). From the root of the repo, run:
- `quarto preview quarto` to serve a live local preview as edits are made.
- `quarto render quarto` to build the static HTML book into `_book/` at the repository root.

## Host

The static HTML website is hosted at <https://thesis.anthonyatto.com>. Every PR to `main` triggers a github action to build and deploy.
