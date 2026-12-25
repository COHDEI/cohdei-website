# Accessibility and performance

The site includes a skip link, landmarks, visible focus, alternative text, keyboard menu support and reduced-motion handling.

Images are local. The static export uses unoptimized `next/image` because the default optimiser is unavailable. CI can generate WebP and AVIF derivatives.

Three.js loads only in the One Health experience, and only when that section approaches the viewport. The Earth scene starts with the 2K colour map, then adds optional maps and a 4K upgrade on capable desktop devices.
