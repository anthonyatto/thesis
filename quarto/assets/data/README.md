# Accompanying Data for "The Future of Technology Bargaining in the Information Age"

This directory contains the data behind the charts in the thesis. Each CSV file represents data used in a figure.

## Files

| File               | Figure | Data source                                                                                  | Notes                                                          |
| ------------------ | ------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `labor-share.csv`  | 1.1a   | Giandrea & Sprague: Estimating the U.S. labor share                                          |                                                                |
| `wage-gap.csv`     | 1.1b   | <https://www.epi.org/productivity-pay-gap/>                                                  |                                                                |
| `devices.csv`      | 3.1a   | Statista. Internet of Things (IoT)                                                           |                                                                |
| `data.csv`         | 3.1b   | Statista. Big data                                                                           |                                                                |
| `fig-3.csv`        | 5.1a   | Acemoglu & Restrepo: Automation and New Tasks: How Technology Displaces and Reinstates Labor | Used PlotDigitizer to turn Figure 3 into structured data.      |
| `fig-5.csv`        | 5.1b   | Acemoglu & Restrepo: Automation and New Tasks: How Technology Displaces and Reinstates Labor | Used PlotDigitizer to turn Figure 5 into structured data.      |

The "Figure" column refers to figure numbers in the thesis. For `fig-3.csv` and
`fig-5.csv`, "Figure 3" and "Figure 5" refer to figures in Acemoglu & Restrepo's paper.

## Columns

Every file has a header row, and the first column of each file is `year`.

| File               | Rows | Years          | Columns                                                                      |
| ------------------ | ---- | -------------- | ---------------------------------------------------------------------------- |
| `labor-share.csv`  | 279  | 1947--2016.5   | `year`, `labor_share`                                                        |
| `wage-gap.csv`     | 73   | 1948--2020     | `year`, `productivity`, `compensation`                                       |
| `devices.csv`      | 16   | 2010--2025     | `year`, `iot`, `non_iot`                                                     |
| `data.csv`         | 16   | 2010--2025     | `year`, `volume`                                                             |
| `fig-3.csv`        | 41   | 1947--1987     | `year`, `productivity`, `wage_bill`, `task_content_change`, `reinstatement`, `displacement` |
| `fig-5.csv`        | 30   | 1987--2016     | `year`, `productivity`, `wage_bill`, `task_content_change`, `reinstatement`, `displacement` |

- `labor-share.csv` is quarterly: `year` advances in steps of 0.25 (for example, 1947,
  1947.25, 1947.5, 1947.75).
- In `fig-3.csv` and `fig-5.csv`, all values are 0 in the first year.
