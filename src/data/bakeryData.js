import heroImg from '../assets/hero-bakery.jpg';
import storyImg from '../assets/story-baker.jpg';
import breadsImg from '../assets/breads.jpg';
import pastriesImg from '../assets/pastries.jpg';
import cakesCookiesImg from '../assets/cakes-cookies.jpg';
import interiorImg from '../assets/bakery-interior.jpg';

export const bakeryImages = {
  hero: heroImg,
  story: storyImg,
  interior: interiorImg,
  categories: {
    breads: breadsImg,
    pastries: pastriesImg,
    'cakes-cookies': cakesCookiesImg,
  },
};

export const bakeryInfo = {
  name: 'Golden Crumb',
  announcement:
    'Fresh sourdough loaves pull out daily at 8:00 AM & 1:00 PM · Reserve celebration cakes 48 hours ahead',
  tagline:
    'Small-batch sourdough, hand-laminated pastries, and seasonal bakes made from stone-milled local grain and cultured butter.',
  menuIntro:
    'Tap any bake to reserve it in your pickup bag — no payment online, just pay warm at the counter.',
  year: 2026,
  footerNote: 'Baked fresh daily.',
};

export const heroHighlights = [
  { value: '4:00 AM', label: 'Daily ovens fired up' },
  { value: '48-Hour', label: 'Slow cold fermentation' },
  { value: '100% Local', label: 'Stone-milled regional flour' },
  { value: 'Same-Day', label: 'Warm counter pickup' },
];

export const bakeSchedule = [
  {
    time: '7:00 AM',
    hour: 7,
    endHour: 8,
    title: 'First Morning Tray',
    items: 'Butter croissants, pain au chocolat, cardamom cinnamon rolls, blueberry muffins',
  },
  {
    time: '8:00 AM',
    hour: 8,
    endHour: 10,
    title: 'Bread Rack Opens',
    items: 'Country sourdough boules, whole wheat loaves, crisp French baguettes',
  },
  {
    time: '10:30 AM',
    hour: 10,
    endHour: 13,
    title: 'Mid-Morning Hearth',
    items: 'Rosemary sea salt focaccia, brown butter chocolate chip cookies',
  },
  {
    time: '1:00 PM',
    hour: 13,
    endHour: 17,
    title: 'Afternoon Loaves & Tarts',
    items: 'Second batch country sourdough, lemon almond tarts, spiced carrot cake slices',
  },
];

export const menuCategories = [
  {
    id: 'breads',
    title: 'Artisan Breads',
    shortTitle: 'Breads',
    subtitle: 'Wild Levain · Stone-Deck Baked',
    description:
      'Long-fermented daily loaves built on our 18-year wild sourdough starter for blistered crusts and tender, fragrant crumb.',
    items: [
      {
        id: 'country-sourdough',
        name: 'Country Sourdough Loaf',
        price: 7.5,
        description: 'Naturally leavened white and heritage wheat blend with a caramelized crackling crust.',
        note: 'Warm at 8 AM & 1 PM',
        badges: ['Bestseller', 'Vegan'],
        filters: ['bestseller', 'vegan'],
      },
      {
        id: 'rosemary-focaccia',
        name: 'Rosemary Sea Salt Focaccia',
        price: 8.0,
        description: 'Extra-virgin olive oil dimpled flatbread topped with fresh garden rosemary and flaky salt.',
        note: 'Baked daily at 10:30 AM',
        badges: ['Vegan'],
        filters: ['vegan'],
      },
      {
        id: 'whole-wheat-boule',
        name: 'Whole Wheat Boule',
        price: 7.0,
        description: 'Hearty, gently nutty round loaf milled from regional stone-ground red fife wheat.',
        note: 'Sliced on request',
        badges: ['Vegan'],
        filters: ['vegan'],
      },
      {
        id: 'french-baguette',
        name: 'Traditional French Baguette',
        price: 4.5,
        description: 'Crisp, golden crust and airy honeycombed interior — best torn warm the same day.',
        note: 'Morning & noon batches',
        badges: ['Bestseller', 'Vegan'],
        filters: ['bestseller', 'vegan'],
      },
    ],
  },
  {
    id: 'pastries',
    title: 'Pastries & Morning Bakes',
    shortTitle: 'Pastries',
    subtitle: '3-Day Laminated · Cultured Butter',
    description:
      'Folded slowly over three mornings with pasture-raised European-style butter for delicate shatter and honeycombed layers.',
    items: [
      {
        id: 'butter-croissant',
        name: 'Butter Croissant',
        price: 4.0,
        description: 'Classic flaky crescent laminated with cultured butter and baked to a deep mahogany gold.',
        note: 'First tray at 7:00 AM',
        badges: ['Bestseller'],
        filters: ['bestseller'],
      },
      {
        id: 'pain-au-chocolat',
        name: 'Pain au Chocolat',
        price: 4.75,
        description: 'Crisp croissant dough wrapped around two batons of 70% dark single-origin chocolate.',
        note: 'Pairs with espresso',
        badges: ['Bestseller'],
        filters: ['bestseller'],
      },
      {
        id: 'cardamom-cinnamon-roll',
        name: 'Cardamom Cinnamon Roll',
        price: 5.0,
        description: 'Pillow-soft brioche swirled with freshly ground green cardamom, brown sugar, and vanilla glaze.',
        note: 'Weekdays & weekends',
        badges: [],
        filters: [],
      },
      {
        id: 'blueberry-muffin',
        name: 'Blueberry Crumb Muffin',
        price: 3.75,
        description: 'Buttermilk sponge bursting with wild blueberries and crowned with sparkling raw sugar.',
        note: 'Kid favorite',
        badges: [],
        filters: [],
      },
    ],
  },
  {
    id: 'cakes-cookies',
    title: 'Cakes & Cookies',
    shortTitle: 'Cakes & Cookies',
    subtitle: 'Small-Batch Patisserie',
    description:
      'Sweet afternoon treats baked with browned butter, seasonal citrus, toasted nuts, and pure Madagascar vanilla.',
    items: [
      {
        id: 'choc-chip-cookie',
        name: 'Brown Butter Chocolate Chip Cookie',
        price: 3.25,
        description: 'Chewy toffee-scented center, lacy crisp edges, dark chocolate pools, and Maldon flaky salt.',
        note: 'Refreshed hourly',
        badges: ['Bestseller'],
        filters: ['bestseller'],
      },
      {
        id: 'lemon-almond-tart',
        name: 'Lemon Almond Tart (Slice)',
        price: 5.5,
        description: 'Bright Meyer lemon curd layered over lightly toasted almond frangipane in crisp pâte sucrée.',
        note: 'Chilled counter case',
        badges: [],
        filters: [],
      },
      {
        id: 'carrot-cake-slice',
        name: 'Spiced Carrot Cake (Slice)',
        price: 6.0,
        description: 'Moist walnut and ginger cake layered with tangy whipped cream cheese frosting.',
        note: 'Contains walnuts',
        badges: [],
        filters: [],
      },
      {
        id: 'whole-celebration-cake',
        name: 'Whole Celebration Cake (8")',
        price: 45.0,
        description: 'Serves 10–12. Choose vanilla bean, dark chocolate fudge, or lemon curd filling.',
        note: 'Order 48 hrs ahead',
        badges: ['Pre-Order'],
        filters: ['pre-order'],
      },
    ],
  },
];

export const storyInfo = {
  lead: 'Every morning before Maple Street wakes up, our bakers pull proofed wooden bannetons from cold rest and load our stone-deck ovens by hand.',
  body: 'We started Golden Crumb in 2018 with one table mixer, a jar of wild levain, and a simple conviction: great bread shouldn’t rush. By partnering with regional mills and local dairy farms, we keep our ingredient list short and our flavor unmistakably real.',
  quote: 'You can taste the difference between dough that rested overnight and dough pushed through a machine in an hour.',
  author: 'Hannah Morales, Founder & Head Baker',
  stats: [
    { value: '18 yrs', label: 'Wild starter age' },
    { value: '420+', label: '5-star local reviews' },
    { value: '6 days', label: 'Baked fresh weekly' },
  ],
};

export const reviews = [
  {
    name: 'Maya Patel',
    initials: 'MP',
    rating: 5,
    favorite: 'Regular · Country Sourdough',
    text: 'I walk three blocks out of my way every Saturday just for the warm country sourdough and a cardamom roll. Nothing in the city comes close to that crust.',
  },
  {
    name: 'Daniel Brooks',
    initials: 'DB',
    rating: 5,
    favorite: 'Ordered · 8" Lemon Cake',
    text: 'They made my mom’s birthday cake with lemon curd and light vanilla frosting. It looked effortlessly elegant and every single guest asked where it came from.',
  },
  {
    name: 'Elena Rossi',
    initials: 'ER',
    rating: 5,
    favorite: 'Regular · Butter Croissant',
    text: 'True honeycomb layers inside the croissants and real espresso at the counter. It feels like the neighborhood bakery I grew up visiting in northern Italy.',
  },
];

export const contactInfo = {
  addressLines: ['123 Maple Street', 'Your City, ST 12345'],
  hoursStructured: [
    { days: 'Tuesday – Friday', time: '7:00 AM – 5:00 PM' },
    { days: 'Saturday – Sunday', time: '8:00 AM – 3:00 PM' },
    { days: 'Monday', time: 'Closed' },
  ],
  phoneDisplay: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  email: 'hello@goldencrumbbakery.com',
};
