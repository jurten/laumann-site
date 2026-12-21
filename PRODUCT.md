# Product
<!-- impeccable:product-schema 1 -->

## Platform
Web, mobile and desktop. The homepage, privacy policy and accessibility statement share navigation and contact actions.

## Stack
Static Spanish HTML, Tailwind CSS, vanilla JavaScript, bundled Motion and a Cloudflare Pages form endpoint with Turnstile. The Servicios and Contacto glass cards are a React + TypeScript island (shadcn layout: `components/ui`, `lib/utils`) built by esbuild to `islands/glass.min.js` and loaded when either section nears the viewport; the static markup stays in `index.html`. Run `npm run build` after editing and commit the built files.

## Users
People and families in La Plata seeking help with retirement, pensions, benefit adjustments, health coverage, inheritance or property.

## Product Purpose
Help visitors identify their situation and reach Laumann & Asociados with a clear first question.

## Operating Context
People may start on a phone and may need larger type. In-person visits require an appointment. The WhatsApp assistant takes messages at all hours.

## Capabilities and Constraints
Keep service details, suggested enquiries, FAQ filters, form validation and WhatsApp prefills. The street address remains private.

## Brand Commitments
Use formal, plain Argentine Spanish. Keep the Willed-inspired layout and the supplied navy, sapphire, warm taupe, champagne and ivory palette.

## Evidence on Hand
The homepage identifies Dra. María Angélica Laumann, over thirty years of practice and five service areas. The site has no verified customer ratings. Preserve existing legal review notes and image credits.

## Product Principles
Explain the next step before asking for details. Let people describe their situation without legal terminology.

## Accessibility & Inclusion
Keep readable body type, visible focus, large touch targets, keyboard navigation, reduced motion and labelled form fields.
