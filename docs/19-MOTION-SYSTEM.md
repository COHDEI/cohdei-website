# Motion system

The shared motion variables live in `src/styles/tokens.css`. Use 200 ms for controls, 320 ms for navigation, 650 ms for editorial copy and 900 ms for image reveals. CSS animates visible content on entry. A failed observer must leave the text readable.

The homepage uses a short photographic entrance and underline, an illustrated story and an approach path drawn as its section enters. The native mobile dialog animates into view and closes immediately on dismissal. No splash screen or mandatory wait precedes navigation.

See [chapter controls](07-MOTION-AND-INTERACTIONS.md) and [Earth lifecycle](18-EARTH-VISUALISATION.md) for reduced motion, resource management and fallbacks.
