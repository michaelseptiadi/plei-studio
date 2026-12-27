/**
 * All Plei Studio photography, imported statically so next/image knows each
 * photo's size and can show a blurred preview while it loads.
 *
 * Files live in src/assets/photos/:
 *   - catalogue/  the cover and cutlery shots from PLEI STUDIO_CATALOGUE 2026.pdf
 *   - beads/      the bead library shots from the same catalogue (see src/data/beads.ts)
 *   - the rest    the four original photo shoots and crops of them
 * To add a photo: drop the file in src/assets/photos/ and import it here.
 */

// Catalogue 2026
import catalogueCover from "@/assets/photos/catalogue/cover.jpg";
import beerOpener from "@/assets/photos/catalogue/beer-opener.jpg";
import butterKnifeA from "@/assets/photos/catalogue/butter-knife-a.jpg";
import butterKnifeB from "@/assets/photos/catalogue/butter-knife-b.jpg";
import regularFork from "@/assets/photos/catalogue/regular-fork.jpg";
import regularSpoon from "@/assets/photos/catalogue/regular-spoon.jpg";
import sugarSpoon from "@/assets/photos/catalogue/sugar-spoon.jpg";
import teaSpoon from "@/assets/photos/catalogue/tea-spoon.jpg";

// Full frames
import beadTray from "@/assets/photos/bead-tray.jpg";
import bowlDuo from "@/assets/photos/bowl-duo.jpg";
import cushionDuo from "@/assets/photos/cushion-duo.jpg";
import tableSet from "@/assets/photos/table-set.jpg";

// Editorial crops
import allTheColors from "@/assets/photos/all-the-colors.jpg";
import collectionHandles from "@/assets/photos/collection-handles.jpg";
import collectionHero from "@/assets/photos/collection-hero.jpg";
import contact from "@/assets/photos/contact.jpg";
import introTray from "@/assets/photos/intro-tray.jpg";
import storyBeads from "@/assets/photos/story-beads.jpg";
import storyMess from "@/assets/photos/story-mess.jpg";

export const photos = {
  catalogue: {
    cover: catalogueCover,
    regularFork,
    regularSpoon,
    butterKnifeA,
    butterKnifeB,
    teaSpoon,
    sugarSpoon,
    beerOpener,
  },
  beadTray,
  bowlDuo,
  cushionDuo,
  tableSet,
  allTheColors,
  collectionHandles,
  collectionHero,
  contact,
  introTray,
  storyBeads,
  storyMess,
};
