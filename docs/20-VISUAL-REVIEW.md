# Visual review

The pull request workflow captures all 14 published routes and the 404 page at 390, 768, 1280 and 1440 px. Additional home captures cover 320, 360, 375, 414, 430, 844 landscape, 1024, 1366 and 1920 px. The review includes both entire pages and individual viewports.

## PR #7

Compare the [previous site](https://github.com/COHDEI/cohdei-website/actions/runs/52071158063) with the [first purple and kraft capture](https://github.com/COHDEI/cohdei-website/actions/runs/52100001917). The preview and detail sheets cover all 14 routes and the 404, six photographic chapters, both menu states, the submenu, emblem interaction, reduced motion, globe fallback, sharing image and eight artwork variants. The 320 px opening left too little of the farmer visible, and the 844 × 390 capture placed the actions below the fold. The desktop footer also dominated shorter reading pages.

The [second capture](https://github.com/COHDEI/cohdei-website/actions/runs/52100530684) places the desktop footer logo alongside the links and adjusts short-screen spacing. The subsequent revision uses a full-width background photograph, smaller navigation mark and icon-only buttons. The touch test opens the work submenu before selecting the last link to guard against targets moving during a tap. The [full-width review](https://github.com/COHDEI/cohdei-website/actions/runs/52101796784) informed a warmer hero, the move to a thumbnail outline for chapter selection and a new footer with an independent utility row. The [warm hero revision](https://github.com/COHDEI/cohdei-website/actions/runs/52102333175) precedes the four-scene slideshow and the change to transparent menu controls and a solid purple dialog. The `desktop-slides` and `mobile-slides` sheets show the additional photographs. The `mobile-states` sheet includes the open menu, the Our work arrow on hover and its expanded links. The final hero retains the photographs without slideshow controls. The [menu review](https://github.com/COHDEI/cohdei-website/actions/runs/52104777088) confirmed a white arrow on purple for both the hovered and expanded menu. The next pass adds a full-viewport hero, paired images that respond to scrolling, chapter direction, footer entrances and opening and closing menu recordings. See the [current checks](https://github.com/COHDEI/cohdei-website/pull/7/checks) for the final capture.

## Review record for PR #6

The [first rendered version](https://github.com/COHDEI/cohdei-website/actions/runs/52062888428) showed the approved lockups and icon artwork, the six illustrations and the interactive emblem. Compared with [PR #5](https://github.com/COHDEI/cohdei-website/actions/runs/51756320541), the desktop headline cleared the farmer’s face and the live globe showed Africa without the previous blocky cloud cover.

The first pass also exposed a three-line headline with an off-centre underline, very similar group photographs on About and Contact, a narrow tablet title and a loading capture with an empty Earth frame. Refinements included a two-line headline, a distinct checkup photograph for Contact, revised work index typography and a persistent still image. The loading capture now checks the decoded fallback itself while the colour map request is held.

The [revised capture](https://github.com/COHDEI/cohdei-website/actions/runs/52064197809) passed 30 preview and 48 additional visual cases. Inspection confirmed a two-line home headline and a visible Africa-facing Earth while the colour map request was paused. The 320 px and landscape captures prompted a further adjustment to the space above the home actions. Check the latest PR artifacts for those views.

## Photographic revision

The [first photo review](https://github.com/COHDEI/cohdei-website/actions/runs/52068237178) shows the six new photographs on mobile and desktop. It also exposed an old row of chapter buttons above the new thumbnails. The correction removes the duplicate controls and positions the thumbnails above the photograph on phones so changing the length of a caption cannot move the targets. The full-page sheets show the four revised focus pages, the new invitation and the footer name below the logo.

The browser suite checks six distinct decoded photographs at 320 px and the full name at the end of the footer.

## Artifacts

The [full-screen review](https://github.com/COHDEI/cohdei-website/actions/runs/52106879521) shows the white menu exit, the Our work chevron and the gradient into the headline on all four mobile scenes. All 80 cases passed. Four graphics-heavy captures reached the test timeout before passing on retry. The workflow now runs the second batch with one Chromium worker to isolate the recordings and wide captures. The preview batch remains parallel.

- `review-preview` contains phone and desktop viewport and full-page sheets plus the social preview and artwork on white and purple.
- `review-details` contains other viewport sizes and interactive states.
- `full-visual-review` contains the original captures and desktop and mobile recordings.

These are Chromium checks. Real-device and assistive-technology review remain separate from screenshots and automated accessibility scans.
