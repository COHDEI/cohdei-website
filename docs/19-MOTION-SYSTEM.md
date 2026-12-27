# Motion system

The shared motion variables live in `src/styles/tokens.css`. Use 200 ms for controls, 320 ms for navigation, 650 ms for editorial copy and 900 ms for image reveals. CSS animates visible content on entry. A failed observer must leave the text readable.

The homepage uses a brief headline entrance, a photo story with short transitions and an approach path drawn as its section enters. Show the lead photograph immediately. Request the next scene after eight seconds in view and crossfade over 900 ms. Suspend the timer offscreen and in hidden tabs. Keep the first image still for reduced motion. Leave the hero free of slideshow controls and progress indicators. The mobile dialog opens from the menu control. Masked link titles rise in sequence and the closing animation releases focus through the native dialog. PageTransition observes groups once per route. Headings, photographic crops and the following copy arrive in sequence. Keyboard focus and reduced motion take precedence.

See [chapter controls](07-MOTION-AND-INTERACTIONS.md) and [Earth lifecycle](18-EARTH-VISUALISATION.md) for reduced motion, resource management and fallbacks.
