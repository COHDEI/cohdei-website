# Design system

## Colour and typography

White space, photography and typography separate most sections. The target balance is about 80% white, 15% purple and 5% kraft outside photographs. Use the semantic variables in [tokens.css](../src/styles/tokens.css) across CSS and Tailwind.

| Purpose                                       | Colour                |
| --------------------------------------------- | --------------------- |
| Page, header, text on actions and mobile menu | White `#FFFFFF`       |
| Headings, links, actions, focus, menu, footer | Deep purple `#492165` |
| Hover and pressed actions                     | `#36184C`, `#2A113C`  |
| Emblem cross and small graphic accents        | Kraft `#BB834C`       |
| Small brown text                              | `#805126`             |
| Body and secondary text                       | `#302636`, `#5F5468`  |
| Occasional lilac and sand surfaces            | `#F8F5FA`, `#FCF8F3`  |
| Selection and divider                         | `#EDE5F2`, `#E8E0EB`  |
| Control boundaries                            | `#876F90`             |

Keep ordinary white text on deep purple. Use dark brown for text on white. Keep Earth textures and photography in natural colour. The hero mixes 16% kraft into sand under the text and lets the photograph show through away from the reading area. Use arrows, dots, weight and keyboard focus outlines to mark interactive states. Keep all text free of underlines.

Montserrat sets headlines. Inter sets text and controls. Both use Next font self-hosting. The logo has its own outlined type. Headings use balanced wrapping and a fluid scale. Keep descriptions short and give the next action a specific label.

## Layout

Use the shared page width and responsive gutters. Follow a photographic opening with editorial text, a change of scale and a clear action. Rounded control and photograph corners come from the shared radius tokens. Donate, page actions and chapter controls share a minimum height of 44 px. At default size the labels are 15 px with 10 px vertical and 16 px horizontal padding. Only the mobile menu’s Donate button fills its row and uses white with a purple label and heart. Other buttons fit their labels. All can grow when text wraps at larger zoom settings. Focus states must remain distinct on white, colour and photography.

Photographs illustrate context. Never attribute a pictured event or outcome to COHDEI without evidence. See [the asset register](ASSET-REGISTER.md).
