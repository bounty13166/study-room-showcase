# Study Room

I built Study Room for my engineering classmates. I wanted to start a lecture on my laptop, pick up on the same page on my phone, and check my exam hall on the way to campus.

**[Download the demo](https://github.com/bounty13166/study-room-showcase/archive/refs/heads/main.zip)** · [Browse the frontend](demo/) · [My portfolio](https://bountyy.tech/)

![Study Room at sunset with course cards and exam shortcuts](gallery/campus.jpg)

## Try the offline demo

Extract the ZIP and open **demo/index.html** in a browser. No installation or account is required.

1. Choose **Software** or **Mechatronics**. Each room has three sample lessons and its own finals schedule.
2. Start a focus timer, open a worked example and mark the lesson as studied. Switch rooms and back to see your progress for each department.
3. Open **Finals schedule** and compare the times with **Exam location**. Try **DEMO-01** or **DEMO-02** for Software and **DEMO-03** or **DEMO-04** for Mechatronics. You can search across both rooms.

I wrote this smaller version for the showcase. It uses fictional records and keeps progress in memory until you reload the page. The screenshots show the full product with sample content.

## From a slide to a worked example

The reader puts PDFs and PowerPoint slides beside explanations and worked examples. Select a figure to jump to its source page, set a focus timer, or mark a lecture as studied. Saved lectures, reading progress, and notes sync across devices.

![A sample lesson comparing two signals, with a graph, explanation and focus timer](gallery/reader.jpg)

## Two departments, two schedules

Software and Mechatronics each have their own course library and finals schedule. Switch rooms to see the six Mechatronics courses, from Electrical Power Engineering to Machine Elements Design.

![Mechatronics Study Room with six course cards and shortcuts for finals and exam halls](gallery/mechatronics.jpg)

## Finding an exam hall

Open **Exam location** to check your hall or look up a friend’s assignment. In this example, the student has Electrical Power Engineering in A 101 and Fluid Mechanics in C 102. The times come from the Mechatronics schedule shown alongside the results.

I built a background service that checks for updated exam lists every five minutes. It validates the student counts on each page before replacing the previous results. When a list leaves out the time, Study Room checks the course code and date against the finals schedule.

<p align="center">
  <img src="gallery/finals.jpg" width="42%" alt="Sample Mechatronics finals schedule on a phone">
  &nbsp;&nbsp;
  <img src="gallery/exams.jpg" width="42%" alt="Exam halls and times for a fictional student">
</p>

## A study break inside Bounty OS

I designed a pixel-art desktop with three short games, a shared leaderboard, and a notebook. Players can unlock a pet, customize it, and bring it back into the lecture reader. The campus skyline changes with the time of day in Cairo.

![Bounty OS with the arcade open and a pixel-art sunset](gallery/bounty-os.jpg)

**Built with** JavaScript, HTML, CSS, Canvas, Cloudflare Pages, Workers, and D1.

## How the full product works

```mermaid
flowchart TD
  A[Phone or laptop] --> B[Study Room]
  B --> L[Software or Mechatronics]
  L --> C[Lecture reader and focus timer]
  B --> D[Exam lookup]
  B --> E[Bounty OS]
  C <--> F[Saved progress]
  E <--> G[Notes and rewards]
  H[Published exam lists] --> I[Scheduled validation]
  I --> J[Verified exam index]
  J --> D
  L --> K[Department finals schedule]
  K --> D
```

## Inside the demo

- [HTML](demo/index.html) defines the navigation, timer controls and lesson dialogs.
- [CSS](demo/style.css) adapts the course grid and skyline to smaller screens.
- [JavaScript](demo/app.js) draws the animated campus, handles local searches and uses a deadline to keep the timer accurate when the tab is in the background.

The production source, course files, student records and access links stay private.

© 2026 Noureldin Bounty. All rights reserved. See the [copyright notice](NOTICE.md).

[More work by Noureldin Bounty](https://bountyy.tech/)
