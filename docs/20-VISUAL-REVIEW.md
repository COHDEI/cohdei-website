# Visual review

GitHub Actions captures full-page and viewport screenshots across mobile, tablet, laptop and desktop widths. Additional captures cover the Earth section and the open mobile menu.

Review checks composition, wrapping, crops, contrast, borders, mobile layout and whether the Earth or its fallback is visible.

The 25 December 2026 review of commit `f94b2a6` found three product issues: the mobile menu overlay was clipped, some Earth captures were taken before WebGL finished drawing, and full-page captures were distorted by smooth scrolling in automated browsers. Those issues are corrected on this branch. A later artifact review is still required after the next visual-review run.
