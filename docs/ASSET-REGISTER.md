# Asset register

Public pages do not display image sources. This register is internal.

## Approved COHDEI artwork

- COHDEI supplied the original purple, kraft and white artwork. The published [package](../public/brand/COHDEI-Brand/) contains the eight regular and reverse SVGs in `Web/`, the SVG and seven-size ICO favicons, the opaque 180 × 180 Apple icon and `PNG/COHDEI-Favicon.png` at 128 × 128. All are delivered byte-for-byte. The code and reference materials remain outside the GitHub build.
- CI copies `Web/favicon.ico` to the root and renders the 1200 × 630 `/brand/social.png` from the regular Header logo, Montserrat and the registered farmer and cattle photograph.
- The homepage slideshow reuses the registered farmer and cattle photograph, Kaduna outreach, community portrait and rural visit. The photographs illustrate context and do not establish COHDEI involvement.
- The donation page uses the registered Kaduna checkup photograph. The homepage invitation uses Kaduna outreach and classroom photographs.
- Montserrat and Inter are served through Next font. The build also uses the [Google Fonts Montserrat variable TTF](https://github.com/google/fonts/tree/main/ofl/montserrat) for the social headline. Its SIL Open Font License is in `scripts/fonts/OFL.txt`.
- The One Health story uses the existing river and farmland, forest river, tea harvest, cattle, checkup and rural visit photographs below. The four focus pages also use photographs for context. The previous cartoon scenes have been removed. The people shown are illustrative and have no stated affiliation with COHDEI.
- The CI image pipeline generates WebP variants at widths up to 480, 768, 1200, 1680 and 2160 px in `public/responsive/` from the originals below. Their sources and licences remain the same.

## Photography

| File                                                | Source                                                                                          | Creator               | Licence | Illustrative |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------- | ------- | ------------ |
| `/images/hero/hero-farmer-cattle.jpg`               | https://www.pexels.com/photo/smiling-female-farmer-in-nigerian-field-with-cattle-34705723/      | Achor David           | Pexels  | Yes          |
| `/images/health/healthcare-rural-visit.jpg`         | https://www.pexels.com/photo/healthcare-workers-visiting-a-rural-community-in-nigeria-37285163/ | Adamu Galadima        | Pexels  | Yes          |
| `/images/health/kaduna-outreach.jpg`                | https://www.pexels.com/photo/healthcare-community-outreach-in-kaduna-nigeria-33127693/          | mk_photoz             | Pexels  | Yes          |
| `/images/health/kaduna-clinician.jpg`               | https://www.pexels.com/photo/healthcare-outreach-in-kaduna-nigeria-33132346/                    | mk_photoz             | Pexels  | Yes          |
| `/images/health/kaduna-checkup.jpg`                 | https://www.pexels.com/photo/community-health-checkup-in-kaduna-nigeria-33127869/               | mk_photoz             | Pexels  | Yes          |
| `/images/animals/farmer-cattle-adamawa.jpg`         | https://www.pexels.com/photo/farmer-with-cows-in-village-20407614/                              | Aisha Hamasani        | Pexels  | Yes          |
| `/images/animals/livestock-market-lagos.jpg`        | https://www.pexels.com/photo/lagos-livestock-market-with-local-farmer-33119601/                 | Aminu Fahd            | Pexels  | Yes          |
| `/images/environment/river-fields-abuja.jpg`        | https://www.pexels.com/photo/river-by-the-fields-20433353/                                      | David Kwewum          | Pexels  | Yes          |
| `/images/environment/lush-river-abuja.jpg`          | https://www.pexels.com/photo/aerial-view-of-a-river-in-the-jungle-16237520/                     | Stuffedbox NG         | Pexels  | Yes          |
| `/images/environment/hand-pump-village.jpg`         | https://www.pexels.com/photo/boy-drinking-water-in-village-20008982/                            | Achor David           | Pexels  | Yes          |
| `/images/community/aerial-village-kaduna.jpg`       | https://www.pexels.com/photo/aerial-view-of-rural-village-in-kaduna-nigeria-36224105/           | LekePOV               | Pexels  | Yes          |
| `/images/community/schoolchildren-classroom.jpg`    | https://www.pexels.com/photo/group-of-nigerian-schoolchildren-in-classroom-34162709/            | Tosin Olowoleni       | Pexels  | Yes          |
| `/images/community/woman-harvesting-yams.jpg`       | https://www.pexels.com/photo/woman-harvesting-yams-in-rural-nigeria-31820028/                   | Jessica Iroh          | Pexels  | Yes          |
| `/images/community/village-gathering.jpg`           | https://www.pexels.com/photo/community-gathering-in-a-nigerian-village-38226078/                | unique bash Creative  | Pexels  | Yes          |
| `/images/community/market-katsina.jpg`              | https://www.pexels.com/photo/colorful-traditional-market-scene-in-nigeria-31935317/             | Najim Kurfi           | Pexels  | Yes          |
| `/images/editorial/woman-harvesting-tea-taraba.jpg` | https://www.pexels.com/photo/african-woman-harvesting-tea-in-lush-taraba-field-31537319/        | AHMED ABUBAKAR BATURE | Pexels  | Yes          |
| `/images/editorial/woman-harvesting-grains.jpg`     | https://www.pexels.com/photo/african-woman-harvesting-grains-outdoors-in-nigeria-36169271/      | Umar Aliyu            | Pexels  | Yes          |
| `/images/hero/hero-community-portrait.jpg`          | https://www.pexels.com/photo/vibrant-community-gathering-in-nigerian-village-38226080/          | unique bash Creative  | Pexels  | Yes          |

`/images/environment/countryside-farmland.jpg` was downloaded and then excluded because the landscape is not geographically consistent with the rest of the set.

## Earth textures

The smaller `/earth/earth-small.jpg` is a 520 px version of the static fallback listed below.

| File                        | Source                                                                                                          | Licence                                                                   | Notes                                                                                                |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `/earth/earth-color-2k.jpg` | NASA Blue Marble Next Generation, topography and bathymetry                                                     | NASA Earth Observatory imagery, generally not subject to US copyright     | Prepared in GitHub Actions. No NASA insignia. No endorsement implied.                                |
| `/earth/earth-color-4k.jpg` | Same as above                                                                                                   | Same                                                                      | Desktop texture                                                                                      |
| `/earth/earth-bump.jpg`     | Derived from the NASA colour map                                                                                | Same                                                                      | Relief approximation                                                                                 |
| `/earth/earth-clouds.png`   | NASA cloud composite when reachable; otherwise the Three.js example cloud map derived from public Earth imagery | NASA imagery generally not subject to US copyright; Three.js examples MIT | Independent cloud layer. NASA hosts for the 2002 cloud composite were unreachable during this build. |
| `/earth/earth-night.jpg`    | NASA Black Marble 2012                                                                                          | Same                                                                      | Optional night-side lights                                                                           |
| `/earth/earth-fallback.jpg` | Derived from the NASA colour map                                                                                | Same                                                                      | Static fallback composition                                                                          |
