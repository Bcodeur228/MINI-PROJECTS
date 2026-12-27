# 01 · New Year Countdown

A countdown to New Year's Day, displayed as an animated black and gold hourglass.
Based on a weekend challenge by [Codeurs Pro](https://codeurspro.com).

## Features

- Today's date, days left before New Year, day of the year and year progress.
- Hourglass filled according to the progress of the year.
- One diamond per remaining day during the last 15 days.
- Target year computed automatically, leap years supported.
- Automatic refresh at midnight.
- Animations reduced when the system asks for reduced motion.

The interface is in French.

## Calculation rules

| Value         | Rule                                                   |
| ------------- | ------------------------------------------------------ |
| Days in year  | 366 in a leap year, otherwise 365                      |
| Days left     | `days in year - day of year + 1` (today is counted)    |
| Progress      | `day of year / days in year × 100`, one decimal        |
| Target year   | Current year + 1                                       |

## Test cases

| Date       | Day of year | Days left | Progress |
| ---------- | ----------- | --------- | -------- |
| 2026-12-26 | 360 / 365   | 6         | 98.6 %   |
| 2026-12-31 | 365 / 365   | 1         | 100.0 %  |
| 2027-01-01 | 1 / 365     | 365       | 0.3 %    |
| 2028-02-29 | 60 / 366    | 307       | 16.4 %   |
| 2028-12-31 | 366 / 366   | 1         | 100.0 %  |

## Implementations

| Language   | Folder                      | Test cases |
| ---------- | --------------------------- | ---------- |
| JavaScript | [`javascript/`](javascript) | 5 / 5      |

## Run the JavaScript version

No installation or build step is required.

1. Open `javascript/index.html` in a web browser.
2. To simulate another date, add `?date=YYYY-MM-DD` to the address, for example `?date=2028-12-31`.

**Optional font:** place your own copy of the Batman Forever font at `javascript/fonts/batman-forever.ttf`. The font file is not distributed with this repository; without it, [Audiowide](https://fonts.google.com/specimen/Audiowide) is used.
