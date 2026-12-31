# 01 · New Year Countdown

An interactive black and gold countdown to New Year's Day, built around an animated hourglass.
Based on a weekend challenge by [Codeurs Pro](https://codeurspro.com).

**[Live demo](https://bcodeur228.github.io/MINI-PROJECTS/01-new-year-countdown/javascript/)**

## Goal

Show how much time is left before the new year and how far the current year has progressed, in a visual and lively way.

The project keeps evolving: see the [commit history](https://github.com/Bcodeur228/MINI-PROJECTS/commits/main/01-new-year-countdown) for the latest changes. The interface is in French.

## Core rules

- The countdown targets January 1st of the following year, at 00:00 local time.
- A leap year has 366 days, any other year 365.
- Progress is `day of year / days in year × 100`, with one decimal.

## Reference dates

| Date       | Day of year | Progress |
| ---------- | ----------- | -------- |
| 2026-12-31 | 365 / 365   | 100.0 %  |
| 2027-01-01 | 1 / 365     | 0.3 %    |
| 2028-02-29 | 60 / 366    | 16.4 %   |

## Implementations

| Language   | Folder                      |
| ---------- | --------------------------- |
| JavaScript | [`javascript/`](javascript) |

## Run the JavaScript version

No installation or build step is required.

1. Open `javascript/index.html` in a web browser.
2. To preview another date, pick it in the on-screen calendar or add `?date=YYYY-MM-DD` to the address.

**Optional font:** to use Batman Forever, place your own copy at `javascript/fonts/batman-forever.ttf`. The font file is not distributed with this repository.
