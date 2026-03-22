# Design System: Numerology - The Cosmic Portal (Indian Aesthetic)
**Project ID:** 13116381003575684430

## 1. Visual Theme & Atmosphere
The aesthetic philosophy is "Ancient Vedic wisdom meets modern mathematical precision". The atmosphere is ethereal, spiritual, warm, and highly editorial. It rejects traditional boxed web structures, instead favoring intentional asymmetry, floating structural elements, and ambient "cosmic" spatial flow. It utilizes intricate but subtle "jali-patterns" as background textures, and heavily employs glassmorphism (frosted glass) to signify layers of mystical depth without adding heavy visual weight.

## 2. Color Palette & Roles
* **Parchment White (#fef8f1):** The primary background and surface color. Warm, airy, and inviting, like an ancient manuscript.
* **Deep Earth Amber (#8f4e00):** The primary action color. Used for key call-to-action buttons, high-emphasis icons, and gradient bases.
* **Solar Gold (#ff9933 & #feb300):** Secondary interaction and accent color. Used for hover states, card top-borders, and highlighting divine text.
* **Cosmic Indigo (#000767 & #4c56af):** Tertiary accent. Serves as a grounding, intellectual color for specific high-contrast cards and stylized typography.
* **Espresso Black (#1d1b17):** Primary text color. Deep, rich, and grounding for maximum readability on light parchment backgrounds.
* **Muted Sand Tone (#dbc2b0 & #e7e2db):** Used for subtle dividing lines, ghost borders, and structural background layering to separate sections gently.

## 3. Typography Rules
* **Headlines & Display (Newsreader, serif):** Represents the "Wisdom" voice. Used for large section titles and display quotes. Often styled with tight tracking, and sometimes dramatically italicized for a bespoke, organic feel.
* **Body & Labels (Be Vietnam Pro, sans-serif):** Represents the "Clarity" voice. Anchors the floating serif headings with modern structural readability.
* **Micro-copy & Overlines:** Frequently styled in uppercase, highly tracked (widest spacing), and bold to serve as anchor points (e.g., "UNLOCK YOUR DESTINY").

## 4. Component Stylings
* **Buttons:** Pill-shaped (fully rounded). Primary buttons use a warm gradient (`linear-gradient(135deg, #8f4e00 0%, #ff9933 100%)`) with a soft, diffused shadow tinted the primary color. Secondary buttons use ghost borders with crisp text. Interaction is smooth and gently scales up on hover.
* **Cards/Containers:** Generously rounded corners (`border-radius: 0.75rem` to `1rem`). They do not use solid borders; instead, they rely on tonal background shifts across the surface palette. Highlight cards use a bold top-border (`border-t-4`) using the Primary or Secondary colors rather than a full outline border.
* **Structural Elements:** Heavy use of "Atmospheric Light" via glassmorphism (backdrop-blur) for floating navigation bars and overlay chips, creating a "frosted crystal" effect.
* **Accents:** The inclusion of subtle SVGs, rotating cosmic mandalas, and "jali" (traditional Indian lattice) patterns at 10% opacity in backgrounds.

## 5. Layout Principles
* **Whitespace as Luxury:** Employs massive vertical spacing (padding-12 to padding-24) to let the content "breathe".
* **Asymmetry:** Grid layouts are often staggered. Floating metric "chips" overlap larger focal images (like mandalas) to break the grid organically.
* **Layering & Elevation:** Depth is achieved by placing lighter elements (e.g., surface-container-lowest) on slightly darker backgrounds (e.g., surface-container-low), with large, extra-diffused shadows creating a hovering effect rather than a grounded drop shadow.
