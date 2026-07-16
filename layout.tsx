@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap');
@import "tailwindcss";

:root {
  --forest: #0E3B2E;
  --forest-light: #1F5C46;
  --forest-dark: #082921;
  --gold: #B8923F;
  --gold-light: #D9B978;
  --ivory: #FAF7F0;
  --ivory-dim: #F1ECE1;
  --charcoal: #191D1A;
  --sage: #8FA593;
  --line: #E4DDCB;
}

@theme inline {
  --color-forest: var(--forest);
  --color-forest-light: var(--forest-light);
  --color-forest-dark: var(--forest-dark);
  --color-gold: var(--gold);
  --color-gold-light: var(--gold-light);
  --color-ivory: var(--ivory);
  --color-ivory-dim: var(--ivory-dim);
  --color-charcoal: var(--charcoal);
  --color-sage: var(--sage);
  --color-line: var(--line);
  --font-display: 'Fraunces', serif;
  --font-body: 'Manrope', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--ivory);
  color: var(--charcoal);
  font-family: var(--font-body);
}

.font-display {
  font-family: var(--font-display);
}

.font-mono {
  font-family: var(--font-mono);
}

/* Contour-line signature motif — Rwanda, "land of a thousand hills" */
.contour-bg {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Cg fill='none' stroke='%23B8923F' stroke-opacity='0.16' stroke-width='1'%3E%3Cpath d='M-20 340 Q 100 300 180 340 T 340 330 T 500 350 T 660 320'/%3E%3Cpath d='M-20 300 Q 110 260 190 300 T 350 288 T 510 308 T 660 278'/%3E%3Cpath d='M-20 258 Q 120 218 200 258 T 360 244 T 520 264 T 660 232'/%3E%3Cpath d='M-20 214 Q 130 172 210 214 T 370 198 T 530 218 T 660 184'/%3E%3C/g%3E%3C/svg%3E");
  background-repeat: repeat-x;
  background-size: 600px 400px;
}

.contour-divider {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='40' viewBox='0 0 800 40'%3E%3Cpath d='M0 20 Q 100 2 200 20 T 400 20 T 600 20 T 800 20' fill='none' stroke='%230E3B2E' stroke-opacity='0.5' stroke-width='1.5'/%3E%3C/svg%3E");
  background-repeat: repeat-x;
  background-size: 800px 40px;
  height: 20px;
}

::selection {
  background: var(--gold-light);
  color: var(--forest-dark);
}

:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}
