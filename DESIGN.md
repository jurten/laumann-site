---
name: Laumann & Asociados
description: Illustrated legal guidance for families in La Plata.
colors:
  plum: "#301c4a"
  accent: "#6131a5"
  cream: "#f3eade"
  paper: "#faf7f1"
  white: "#ffffff"
  ink: "#141114"
  muted: "#484040"
  line: "#dfd2c2"
  field: "#887969"
  error: "#b42318"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "min(5.25vw, 4.75rem)"
    fontWeight: 370
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.25rem, 4vw, 3.375rem)"
    fontWeight: 370
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.16em"
  action:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.25
rounded:
  xl: "0.75rem"
  2xl: "1rem"
  3xl: "1.5rem"
  full: "9999px"
spacing:
  chips: "0.5rem"
  actions: "0.75rem"
  gutter: "1rem"
  grid: "1.5rem"
  section: "5rem"
  wide-section: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: "0 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: "0 1.5rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0.5rem 1rem"
  chip-selected:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.white}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "0.75rem 1rem"
  navigation:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  legal-article:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.3xl}"
    padding: "1.5rem"
---

# Design System for Laumann & Asociados

## Overview

**Creative North Star** “An illustrated legal guide”

On the homepage, a family reads a document together. Fine outlines, a lavender glow and generous space around the drawing give the opening a personal tone.

The privacy and accessibility pages carry that warmth into long passages with cream margins, a light paper surface and the same serif headings.

**Key characteristics**

- Light serif headings with short italic phrases
- Cream and paper sections separated by fine rules
- Plum actions and violet interaction cues

## Colors

Deep plum fills primary buttons, selected filters and the footer. Violet marks section labels, link underlines, hover states and focus. Ink leads on light surfaces, with muted brown for supporting text. The darker field border distinguishes inputs from the lighter section dividers. Red marks validation errors.

## Typography

Fraunces sets headings and introductory text. Balance large headings and keep the italic emphasis in the same family. Outfit carries body text, navigation and controls. A short violet line precedes each uppercase section label.

## Layout

Center the homepage within 88rem with 1rem side gutters. The opening pairs text and art in a 1.28 to 1 ratio. Below 56rem the art follows the text and the heading scales to `min(9.75vw, 3.75rem)`. Below 32rem the actions stack.

Service cards form two columns from 48rem. The studio, FAQ and contact sections split at 64rem. Legal articles stay in one column up to 48rem wide.

## Elevation & Depth

Thin borders separate most surfaces. A subtle plum shadow lifts the services menu. The service drawer slides over a dim backdrop. Reduced motion shows the content in place.

## Shapes

Use pill shapes for actions and filters, smaller rounded corners for fields, and broad curves for articles, service cards and video. Service illustrations sit over a lavender wash above a fine divider.

## Components

- **Navigation** stays on a sticky cream header. Below 1180px the menu button replaces the full link row.
- **Actions** have a minimum height of 56px. The outlined alternative fills with ink on hover. The primary arrow moves diagonally on hover.
- **Chips** wrap and keep a minimum height of 44px. Service suggestions link to the form. FAQ filters show the pressed state in plum.
- **Fields** pair a visible label with a white input at least 52px tall. Focus adds a violet border and a translucent ring.
- **Legal articles** start with underlined topic links and use 2.5rem between sections.

## Do's and Don'ts

- **Do** keep the 3px keyboard focus outline visible, switching to white on plum.
- **Do** keep the section label and the heading visually distinct.
- **Don't** hide field labels when showing an error.
- **Don't** delay content reveals for visitors who prefer reduced motion.
