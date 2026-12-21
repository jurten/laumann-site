---
name: Laumann & Asociados
description: Illustrated legal guidance for families in La Plata.
colors:
  navy: "#112250"
  sapphire: "#3b507d"
  taupe: "#beb7a7"
  champagne: "#e7e2ce"
  ivory: "#f5f4f0"
  turquoise: "#64dbe8"
  error: "#b42318"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "min(5vw, 4.65rem)"
    fontWeight: 365
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.25rem, 4vw, 3.375rem)"
    fontWeight: 365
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
  gutter: "clamp(1.25rem, 5.8vw, 7rem)"
  grid: "1.5rem"
  section: "5rem"
  wide-section: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.navy}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: "0 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ivory}"
  button-whatsapp:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.full}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: "0 1.5rem"
  button-ghost-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ivory}"
  chip:
    textColor: "{colors.navy}"
    rounded: "{rounded.full}"
    padding: "0.5rem 1rem"
  chip-selected:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ivory}"
  field:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.navy}"
    rounded: "{rounded.xl}"
    padding: "0.75rem 1rem"
  navigation:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ivory}"
  legal-article:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.navy}"
    rounded: "{rounded.3xl}"
    padding: "1.5rem"
---

# Design System for Laumann & Asociados

## Overview

**Creative North Star** “An illustrated legal guide”

On the homepage, a family reads a document together. A sapphire circle with a turquoise ring frames the family against the navy background. The illustration uses ivory, champagne and warm taupe for contrast.

The privacy and accessibility pages carry that warmth into long passages with champagne margins, an ivory reading surface and the same serif headings.

**Key characteristics**

- Light serif headings with short italic phrases
- Ivory and champagne sections separated by warm taupe rules
- Turquoise primary actions with navy text, navy WhatsApp actions

## Colors

Aim for roughly 60% light (ivory, champagne), 30% blue (navy, sapphire) and 10% turquoise.

Navy anchors the header, homepage introduction, “El estudio” and footer. On navy, use ivory for body text, champagne for the italic emphasis, and turquoise for section labels, hovers and focus rings. On light backgrounds, use navy for headings, sapphire for supporting text and field borders, and warm taupe for dividers. Service illustrations sit on turquoise panels. Primary buttons are turquoise with navy text; WhatsApp buttons are navy. Never set turquoise text on a light background, and don't place a large turquoise block directly against a navy section. Reserve red for form errors.

## Typography

Fraunces sets headings and introductory text. Balance large headings and keep the italic emphasis in the same family. Outfit carries body text, navigation and controls. A short line in the label color precedes each uppercase section label.

## Layout

Center the homepage within 83rem with fluid side gutters. The opening pairs text and art in a 1.2 to 1 ratio. Reserve room for “Cómo trabajamos” in the first viewport. Below 56rem the illustration follows the text and scales with available height. Omit the illustration on short, narrow screens. Keep the actions side by side when they fit and allow them to wrap.

Service cards form two columns from 48rem. The studio, FAQ and contact sections split at 64rem. Legal articles stay in one column up to 48rem wide.

## Elevation & Depth

Thin borders separate most surfaces. A subtle navy shadow lifts the services menu. The service drawer slides over a dim backdrop. Reduced motion shows the content in place.

## Shapes

Use pill shapes for actions and filters, smaller rounded corners for fields, and broad curves for articles, service cards and video. Service illustrations sit on a turquoise panel above a fine divider.

## Components

- **Navigation** stays on a sticky navy header. Below 1180px the menu button replaces the full link row.
- **Actions** have a minimum height of 56px, or 48px in the cover below 62rem. The outlined alternative fills with navy on hover on light backgrounds and ivory on the cover. The primary arrow moves diagonally on hover.
- **Chips** wrap and keep a minimum height of 44px. Service suggestions link to the form. FAQ filters show the pressed state in navy.
- **Fields** pair a visible label with an ivory input at least 52px tall. Focus adds a sapphire border and a translucent ring.
- **Legal articles** start with underlined topic links and use 2.5rem between sections.

## Do's and Don'ts

- **Do** keep the 3px keyboard focus outline visible, switching to turquoise on navy.
- **Do** keep the section label and the heading visually distinct.
- **Don't** hide field labels when showing an error.
- **Don't** delay content reveals for visitors who prefer reduced motion.
