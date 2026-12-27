COHDEI
One Health. Stronger Communities.

Open COHDEI-Preview.html in a browser to switch between the two backgrounds.
COHDEI-Preview.pdf shows both versions together for client review.

COLOURS
Blue    #125CDE  (website --color-primary)
White   #FFFFFF

The emblem, letters and slogan use one foreground colour. The cross, figures,
cattle, seedling and tap are cut out so the surface shows through. Use a solid
blue or white background for a true reversal.

WEBSITE
Web/COHDEI-Blue.svg belongs on white.
Web/COHDEI-White.svg belongs on blue. The white artwork is transparent
around the logo and can look blank on a white canvas.
Use the matching Emblem file for profile badges or very narrow placements.
Use a width near 300 px for the complete logo and preserve its aspect ratio.
Use the emblem when there is too little room to read the slogan.

In React or Next.js, copy Web/CohdeiLogo.tsx and Web/cohdei-logo.css together.
Import the CSS in your app's global stylesheet or layout. Import CohdeiLogo
from its new location in the project. Match the surface to the same state
that changes the header. For example,

<header data-cohdei-surface={isBlue ? 'blue' : 'white'}>
  <a href="/" aria-label="COHDEI home"><CohdeiLogo /></a>
</header>

The included CSS applies the background and the opposite logo colour in
one state change. If your existing header already sets the background, use
the same state to set --cohdei-ink on the logo or its parent. Keep the two
colours in sync. No theme detection or colour filtering is necessary.

For HTML, place the contents of Web/COHDEI-Inline.html inside a header
with the same data-cohdei-surface attribute and include the stylesheet.
The inline SVG inherits its colour. Standalone SVG files used in img tags
have a fixed colour, so switch their src with the header state.

OTHER FILES
PNG       High-resolution transparent logos and emblems.
Print     Full-colour vector PDFs and artwork on solid blue and white.
Email     Solid-background signature graphics. Display at 360 px wide.
Profile   Square emblems with padding for circular cropping.
The text is outlined in all final files and needs no installed fonts.

Website palette
The site defines --color-primary in src/styles/tokens.css. The component
uses that variable for the blue artwork on white and for the blue background
behind white artwork. Its standalone fallback and export colour is #125CDE.
The slogan is included in the supplied artwork. Remove the previous descriptor
under the old header logo when integrating these files.
