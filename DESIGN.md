---
name: Rechie G. Dagunan Portfolio
description: An engineering portfolio with light surfaces and deep green accents.
colors:
  paper: "#f7f7f1"
  surface: "#ffffff"
  tint: "#edf0e8"
  portrait: "#dce5d7"
  ink: "#1c2922"
  muted: "#4d5b51"
  accent: "#205441"
  accent-hover: "#143d2e"
  panel: "#17372b"
  panel-detail: "#224638"
  panel-text: "#f7f8ef"
  panel-muted: "#cee0d2"
  line: "#cdd5ca"
  panel-line: "#577b6a"
typography:
  display:
    fontFamily: "Space Grotesk, Inter, system-ui, sans-serif"
    fontSize: "clamp(56px, 8.3vw, 96px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "Space Grotesk, Inter, system-ui, sans-serif"
    fontSize: "clamp(36px, 5vw, 58px)"
    fontWeight: 700
    lineHeight: 1.07
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  control: "8px"
  panel: "14px"
spacing:
  gutter: "clamp(20px, 5vw, 64px)"
  section: "clamp(64px, 8vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.accent}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  button-light:
    backgroundColor: "{colors.panel-text}"
    textColor: "{colors.panel}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  featured-project:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-text}"
    rounded: "{rounded.panel}"
    padding: "clamp(24px, 4vw, 56px)"
---

## Overview

The portfolio uses a light canvas and strong typography for quick reading. The portrait and featured project carry the largest blocks of color. The project summaries, experience, and technical skills use aligned type and horizontal rules.

## Colors

Paper is the base. Tint separates a section, and portrait gives the existing cutout a pale green field. Ink and muted text carry the reading hierarchy. Accent identifies controls and navigational states. Panel and panel detail suit featured technical work and contact, with panel text and panel muted for contrast.

## Typography

Use Space Grotesk for display and headings and Inter for body copy, labels, and controls. Larger headings can balance across lines where the content needs it. Keep longer body passages to roughly 70 characters per line where space permits.

## Layout

Use a shared container capped at 1160px. Split the hero, featured project, and paired content into columns on larger screens. Stack their content in reading order on phones. Keep section links in the sticky header across viewport sizes.

## Elevation & Depth

Use changes in surface color and thin borders to show grouping.

## Shapes

Use 8px radii for controls and 14px for the portrait and featured project. Separate ordinary rows with rules.

## Components

- Primary actions are solid green on light surfaces. Secondary actions use an outline. On dark surfaces, the main action is light.
- Navigation uses an underline for its current destination and a visible focus outline for keyboard use.
- The featured project places the contribution and demonstrated result beside a numbered sequence of system behavior.
- More Projects uses a native disclosure with a directional indicator and a visible item count.
