export const BUSINESS_INFO = {
  name: 'Clayton Bakery & Cafe',
  shortName: 'Clayton Bakery',
  tagline: 'Family-Owned Artisan Bakery & Cafe',
  address: '8970 US 70 BUS Hwy W, Suite 200-300, Clayton, NC 27520',
  streetAddress: '8970 US 70 BUS Hwy W, Suite 200-300',
  cityStateZip: 'Clayton, NC 27520',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=8970+US+70+BUS+Hwy+W+Suite+200-300+Clayton+NC+27520',
  phone: '919-550-5300',
  phoneHref: 'tel:+19195505300',
  socialHandle: '@ClaytonBakery',
  socials: [
    {
      name: 'Facebook',
      handle: '@ClaytonBakery',
      href: 'https://www.facebook.com/ClaytonBakery',
    },
    {
      name: 'Twitter / X',
      handle: '@ClaytonBakery',
      href: 'https://twitter.com/ClaytonBakery',
    },
    {
      name: 'Instagram',
      handle: '@ClaytonBakery',
      href: 'https://www.instagram.com/ClaytonBakery',
    },
  ],
  hours: [
    { days: 'Tue – Fri', time: '7:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 4:00 PM' },
    { days: 'Sun – Mon', time: 'Closed (Custom Cake Pickups by Appt.)' },
  ],
};

export const HOME_CONTENT = {
  hero: {
    badge: 'Family-Owned in Clayton, NC',
    title: 'Freshly Baked Daily with a Personal Touch',
    subtitle:
      'Welcome to Clayton Bakery & Cafe, where family-owned warmth meets artisanal baking. From our daily fresh pastries and savory lunch paninis to custom celebration cakes designed just for you, we bring the perfect flavor to every moment.',
    primaryCta: 'View Cafe Menu',
    secondaryCta: 'Inquire About a Custom Cake',
    image: '/images/hero-bakery.jpg',
    imageAlt:
      'Sunlit artisan bakery counter with freshly baked croissants, sourdough loaves, fruit danishes, and espresso at Clayton Bakery & Cafe',
  },
  story: {
    eyebrow: 'Our Story',
    title: 'Baked from the Heart for Our Clayton Community',
    copy: "Being a family-owned and operated business, we're able to offer you that personal touch you've been looking for. Our goal is to make all of our customers happy. At Clayton Bakery & Cafe, we really care about the products we sell, and we'd like to share our passion for premium baking with you. We look forward to welcoming you soon!",
    pillars: [
      {
        title: 'Family-Owned Warmth',
        description:
          'Every guest is greeted by name and treated like family, whether grabbing a morning pastry or planning a milestone wedding cake.',
      },
      {
        title: 'Prepared Fresh Daily',
        description:
          'From flaky laminated croissants at dawn to toasted lunch paninis and seasonal homemade soups, wholesome quality comes first.',
      },
      {
        title: 'Custom Craftsmanship',
        description:
          'Bespoke celebration cakes tailored to your flavors, guest count, and vision so every special occasion tastes unforgettable.',
      },
    ],
  },
  highlights: [
    {
      category: 'Cafe Lunch',
      title: 'Artisanal Paninis & Fresh Soups',
      description:
        'Toasted gourmet paninis served hot with side chips or soup, paired with crisp garden-fresh seasonal salads.',
      image: '/images/menu-paninis.jpg',
      to: '/menu',
      cta: 'Explore Lunch Menu',
    },
    {
      category: 'Morning & Afternoon Bakery',
      title: 'Daily Pastries & Signature Treats',
      description:
        'Warm butter croissants, fruit danishes, bakery muffins, cupcakes, sliced tarts, and signature cookies baked fresh.',
      image: '/images/menu-pastries.jpg',
      to: '/menu',
      cta: 'Browse Bakery Case',
    },
    {
      category: 'Celebrations & Weddings',
      title: 'Bespoke Custom Celebration Cakes',
      description:
        'Handcrafted multi-tier wedding, birthday, anniversary, and corporate cakes designed around your exact flavor and style.',
      image: '/images/custom-cake-showcase.jpg',
      to: '/custom-cakes',
      cta: 'Start Cake Inquiry',
    },
  ],
};

export const MENU_CONTENT = {
  intro:
    'Stop by for a fresh, delicious lunch or grab your morning treats. Our standard menu features wholesome ingredients prepared daily.',
  categories: [
    {
      id: 'artisanal-paninis',
      category: 'Cafe Lunch',
      itemType: 'Artisanal Paninis',
      description:
        'Toasted gourmet paninis served hot with side chips or soup option.',
      image: '/images/menu-paninis.jpg',
      imageAlt:
        'Toasted gourmet paninis served hot with kettle chips and homemade tomato basil soup',
      badge: 'Served Hot · Lunch Favorite',
      featuredItems: [
        {
          name: 'Classic Turkey, Pesto & Provolone',
          note: 'Oven-roasted turkey, house basil pesto, heirloom tomato on pressed ciabatta',
        },
        {
          name: 'Caprese & Balsamic Glaze',
          note: 'Fresh mozzarella, vine-ripened tomato, sweet basil leaves, aged balsamic',
        },
        {
          name: 'Smoked Ham & Aged Gruyère',
          note: 'Honey-baked ham, melted Gruyère, Dijon aioli on sourdough',
        },
        {
          name: 'Chipotle Chicken Avocado Melt',
          note: 'Herb chicken breast, pepper jack, smashed avocado, roasted red pepper',
        },
      ],
    },
    {
      id: 'fresh-salads-soups',
      category: 'Cafe Lunch',
      itemType: 'Fresh Salads & Soups',
      description: 'Seasonal homemade soups and crisp garden-fresh greens.',
      image: '/images/menu-salads-soups.jpg',
      imageAlt:
        'Crisp garden-fresh seasonal salad bowl with berries and pecans beside homemade soup and crusty bread',
      badge: 'Made from Scratch Daily',
      featuredItems: [
        {
          name: 'Creamy Roasted Tomato Basil Soup',
          note: 'Slow-simmered vine tomatoes, fresh cream, sweet basil & crusty bread',
        },
        {
          name: 'Seasonal Harvest Berry & Pecan Salad',
          note: 'Mixed baby greens, fresh berries, toasted pecans, crumbled goat cheese',
        },
        {
          name: 'Soup & Half Panini Duo',
          note: 'Pair any toasted panini half with a warm cup of today’s homemade soup',
        },
        {
          name: 'Artisan Chicken Salad Plate',
          note: 'Tender chicken, crisp celery, grapes & herbs over garden greens',
        },
      ],
    },
    {
      id: 'daily-pastries-goods',
      category: 'Bakery',
      itemType: 'Daily Pastries & Goods',
      description:
        'Fresh croissants, muffins, danishes, and signature cookies.',
      image: '/images/menu-pastries.jpg',
      imageAlt:
        'Freshly baked butter croissants, blueberry muffins, berry danishes, and signature cookies',
      badge: 'Fresh Out of the Oven',
      featuredItems: [
        {
          name: 'All-Butter Flaky Croissants',
          note: 'Classic golden butter, pain au chocolat, and toasted almond',
        },
        {
          name: 'Bakery Morning Muffins',
          note: 'Wild blueberry streusel, lemon poppy seed, and cinnamon crumb',
        },
        {
          name: 'Fruit & Cream Cheese Danishes',
          note: 'Laminated pastry filled with sweet vanilla custard and seasonal berries',
        },
        {
          name: 'Signature Bakery Cookies',
          note: 'Brown-butter chocolate chip, oatmeal raisin, and iced sugar cookies',
        },
      ],
    },
    {
      id: 'signature-treats',
      category: 'Bakery',
      itemType: 'Signature Treats',
      description:
        'Assorted cupcakes, sliced tarts, and grab-and-go sweet delights.',
      image: '/images/menu-treats.jpg',
      imageAlt:
        'Assorted gourmet buttercream cupcakes, glossy fruit tarts, macarons, and patisserie treats',
      badge: 'Patisserie Display',
      featuredItems: [
        {
          name: 'Gourmet Swirled Cupcakes',
          note: 'Vanilla bean, rich double fudge, red velvet, and strawberry champagne',
        },
        {
          name: 'Fresh Seasonal Fruit Tarts',
          note: 'Crisp shortbread shell, silky pastry cream, and glazed orchard fruit',
        },
        {
          name: 'Chocolate Ganache & Pecan Bars',
          note: 'Rich dessert bars cut fresh for afternoon coffee or sharing',
        },
        {
          name: 'Grab-and-Go Sweet Boxes',
          note: 'Curated half-dozen and dozen pastry assortments ready for home or office',
        },
      ],
    },
  ],
};

export const CAKE_BUILDER_OPTIONS = {
  eventTypes: ['Wedding', 'Birthday', 'Anniversary', 'Corporate', 'Other'],
  tierOptions: [
    'Intimate · 15–25 Guests (Single Tier / 8")',
    'Classic · 30–50 Guests (Two Tiers)',
    'Grand · 60–100 Guests (Three Tiers)',
    'Estate · 100+ Guests (Four+ Tiers / Custom)',
    'Cupcake Tower + Cutting Cake',
  ],
  flavorOptions: [
    'Classic Vanilla Bean',
    'Rich Belgian Chocolate',
    'Southern Red Velvet',
    'Lemon Raspberry Curd',
    'Almond Amaretto',
    'Strawberries & Cream',
    'Carrot Pecan Spice',
    'Cookies & Cream',
  ],
  frostingStyles: [
    'Silky Swiss Meringue Buttercream',
    'Classic American Buttercream',
    'Whipped Cream Cheese Frosting',
    'Smooth Satin Fondant Finish',
    'Semi-Naked / Rustic Textured',
    'Chocolate Ganache Drip',
  ],
  budgetRanges: [
    '$150 – $300',
    '$300 – $600',
    '$600 – $1,000',
    '$1,000 – $1,800',
    '$1,800+',
  ],
};
