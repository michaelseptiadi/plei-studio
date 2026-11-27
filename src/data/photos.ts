/**
 * All Plei Studio photography, imported statically so next/image knows each
 * photo's size and can show a blurred preview while it loads.
 *
 * Files live in src/assets/photos/. The four originals are full frames; the
 * rest are crops of them, one per layout slot or product.
 * To add a photo: drop the file in src/assets/photos/ and import it here.
 */

// Full frames
import beadTray from "@/assets/photos/bead-tray.jpg";
import bowlDuo from "@/assets/photos/bowl-duo.jpg";
import cushionDuo from "@/assets/photos/cushion-duo.jpg";
import tableSet from "@/assets/photos/table-set.jpg";

// Editorial crops
import allTheColors from "@/assets/photos/all-the-colors.jpg";
import collectionHandles from "@/assets/photos/collection-handles.jpg";
import collectionHero from "@/assets/photos/collection-hero.jpg";
import colors from "@/assets/photos/colors.jpg";
import contact from "@/assets/photos/contact.jpg";
import homeHero from "@/assets/photos/home-hero.jpg";
import homeHeroDetail from "@/assets/photos/home-hero-detail.jpg";
import introLooseBeads from "@/assets/photos/intro-loose-beads.jpg";
import introTray from "@/assets/photos/intro-tray.jpg";
import kits from "@/assets/photos/kits.jpg";
import storyBeads from "@/assets/photos/story-beads.jpg";
import storyMess from "@/assets/photos/story-mess.jpg";

// Products
import spoon01Main from "@/assets/photos/products/spoon-no-01-main.jpg";
import spoon01Closeup from "@/assets/photos/products/spoon-no-01-closeup.jpg";
import spoon02Main from "@/assets/photos/products/spoon-no-02-main.jpg";
import spoon02Closeup from "@/assets/photos/products/spoon-no-02-closeup.jpg";
import fork03Main from "@/assets/photos/products/fork-no-03-main.jpg";
import fork03Closeup from "@/assets/photos/products/fork-no-03-closeup.jpg";
import knife04Main from "@/assets/photos/products/knife-no-04-main.jpg";
import knife04Closeup from "@/assets/photos/products/knife-no-04-closeup.jpg";
import spoon05Main from "@/assets/photos/products/spoon-no-05-main.jpg";
import spoon05Closeup from "@/assets/photos/products/spoon-no-05-closeup.jpg";
import spoon06Main from "@/assets/photos/products/spoon-no-06-main.jpg";
import spoon06Closeup from "@/assets/photos/products/spoon-no-06-closeup.jpg";

export const photos = {
  beadTray,
  bowlDuo,
  cushionDuo,
  tableSet,
  allTheColors,
  collectionHandles,
  collectionHero,
  colors,
  contact,
  homeHero,
  homeHeroDetail,
  introLooseBeads,
  introTray,
  kits,
  storyBeads,
  storyMess,
  products: {
    spoon01Main,
    spoon01Closeup,
    spoon02Main,
    spoon02Closeup,
    fork03Main,
    fork03Closeup,
    knife04Main,
    knife04Closeup,
    spoon05Main,
    spoon05Closeup,
    spoon06Main,
    spoon06Closeup,
  },
};
