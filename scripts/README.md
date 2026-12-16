# Company profile PDF

`npm run build` builds the website and prints the actual `/ko/overview` route to
`dist/public/downloads/synthya-company-profile-ko.pdf`. The text, diagrams and images
come from the same React page and shared content as the website. No separate PDF
copy needs editing. A failed image/font/layout check fails the build.

The site has a direct download link; visitors do not need a print dialog or a
server-side browser. The local Vite server serves the latest built PDF at the same
URL. After changing profile content, run `npm run build` to refresh that file.

The print layout is 12 landscape pages (1440 × 900 CSS pixels), with embedded local
Pretendard and vector text. Browser-only controls are omitted. Hyperlinks in the
PDF point to the public website, not the temporary renderer server.

Build requirements: Node 22.17+, or Node 24+. On macOS/Windows, install Google Chrome
or set `PDF_CHROME_EXECUTABLE`. Linux builds use the packaged Chromium binary.
`npm run pdf:generate` regenerates the PDF from an already-built site. No command
here deploys or publishes anything.
