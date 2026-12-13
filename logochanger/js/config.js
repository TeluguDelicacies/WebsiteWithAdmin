/**
 * Logo Changer - Brand Registry & Design Spec Configuration
 * Pre-configured with all 5 Telugu Delicacies family brands and their official variants.
 */

export const BRAND_REGISTRY = {
  td: {
    id: 'td',
    name: 'Telugu Delicacies',
    tagline: 'Parent Brand • Monogram',
    fontNote: 'Custom Hand-Drawn Monogram',
    thumbnailKey: 'td_01',
    defaultVariantId: 'td_01',
    variants: [
      {
        id: 'td_01',
        label: 'Full Colour',
        description: 'Heritage Yellow square badge with Chilli Red & Black TD monogram',
        baseWidth: 700,
        baseHeight: 698,
        targets: [
          { id: 'squareFill', label: 'Square Badge', selector: '#inner-square', attr: 'fill', default: '#eedc29', allowNone: true },
          { id: 'squareStroke', label: 'Badge Keyline', selector: '#inner-square', attr: 'stroke', default: '#000000', allowNone: true },
          { id: 'monogramFill', label: 'TD Monogram', selector: '#td-monogram', attr: 'fill', default: '#d22828' },
          { id: 'monogramStroke', label: 'Monogram Keyline', selector: '#td-monogram', attr: 'stroke', default: '#000000', allowNone: true }
        ]
      },
      {
        id: 'td_02',
        label: 'Outline Box',
        description: 'Transparent background with Heritage Yellow outline box',
        baseWidth: 700,
        baseHeight: 698,
        targets: [
          { id: 'squareStroke', label: 'Box Outline', selector: '#inner-square', attr: 'stroke', default: '#eedc29' },
          { id: 'monogramFill', label: 'TD Monogram', selector: '#td-monogram', attr: 'fill', default: '#d22828' },
          { id: 'monogramStroke', label: 'Monogram Keyline', selector: '#td-monogram', attr: 'stroke', default: '#000000', allowNone: true }
        ]
      },
      {
        id: 'td_03',
        label: 'Monochrome',
        description: 'Monochrome ink on knockout white badge',
        baseWidth: 700,
        baseHeight: 698,
        targets: [
          { id: 'squareFill', label: 'Badge Fill', selector: '#inner-square', attr: 'fill', default: '#ffffff', allowNone: true },
          { id: 'squareStroke', label: 'Badge Border', selector: '#inner-square', attr: 'stroke', default: '#111111', allowNone: true },
          { id: 'monogramFill', label: 'TD Monogram', selector: '#td-monogram', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'td_04',
        label: 'Mono TD Only',
        description: 'Monochrome TD monogram only (no outer box)',
        baseWidth: 700,
        baseHeight: 698,
        targets: [
          { id: 'monogramFill', label: 'TD Monogram', selector: '#td-monogram', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'td_05',
        label: 'Colour TD Only',
        description: 'Chilli Red & Black TD monogram only (no outer box)',
        baseWidth: 700,
        baseHeight: 698,
        targets: [
          { id: 'monogramFill', label: 'TD Monogram', selector: '#td-monogram', attr: 'fill', default: '#d22828' },
          { id: 'monogramStroke', label: 'Monogram Keyline', selector: '#td-monogram', attr: 'stroke', default: '#000000', allowNone: true }
        ]
      }
    ]
  },

  akshaya: {
    id: 'akshaya',
    name: 'Akshaya',
    tagline: 'Natural & Botanical',
    fontNote: 'Alex Brush (Outlined)',
    thumbnailKey: 'akshaya_01',
    defaultVariantId: 'akshaya_01',
    variants: [
      {
        id: 'akshaya_01',
        label: 'Full Colour',
        description: 'Akshaya Green wordmark & leaf on Splash Yellow brush stroke',
        baseWidth: 1530,
        baseHeight: 580,
        targets: [
          { id: 'splashFill', label: 'Brush Splash', selector: '#yellow-background', attr: 'fill', default: '#fdf311', allowNone: true },
          { id: 'textFill', label: 'Wordmark', selector: '#akshaya-text', attr: 'fill', default: '#18aa3e' },
          { id: 'leafFill', label: 'Leaf Sprig', selector: '#leaf', attr: 'fill', default: '#18aa3e' }
        ]
      },
      {
        id: 'akshaya_02',
        label: 'Outline Splash',
        description: 'Green text & leaf with yellow stroke-only brush splash',
        baseWidth: 1530,
        baseHeight: 580,
        targets: [
          { id: 'splashStroke', label: 'Splash Outline', selector: '#yellow-background', attr: 'stroke', default: '#fdf311' },
          { id: 'textFill', label: 'Wordmark', selector: '#akshaya-text', attr: 'fill', default: '#18aa3e' },
          { id: 'leafFill', label: 'Leaf Sprig', selector: '#leaf', attr: 'fill', default: '#18aa3e' }
        ]
      },
      {
        id: 'akshaya_03',
        label: 'Monochrome',
        description: 'Monochrome ink on white brush splash',
        baseWidth: 1530,
        baseHeight: 580,
        targets: [
          { id: 'splashFill', label: 'Splash Fill', selector: '#yellow-background', attr: 'fill', default: '#ffffff', allowNone: true },
          { id: 'splashStroke', label: 'Splash Outline', selector: '#yellow-background', attr: 'stroke', default: '#111111', allowNone: true },
          { id: 'textFill', label: 'Wordmark', selector: '#akshaya-text', attr: 'fill', default: '#111111' },
          { id: 'leafFill', label: 'Leaf Sprig', selector: '#leaf', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'akshaya_04',
        label: 'Mono Text & Leaf',
        description: 'Monochrome wordmark & leaf only (transparent bg)',
        baseWidth: 1530,
        baseHeight: 580,
        targets: [
          { id: 'textFill', label: 'Wordmark', selector: '#akshaya-text', attr: 'fill', default: '#111111' },
          { id: 'leafFill', label: 'Leaf Sprig', selector: '#leaf', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'akshaya_05',
        label: 'Colour Text & Leaf',
        description: 'Akshaya Green wordmark & leaf only (transparent bg)',
        baseWidth: 1530,
        baseHeight: 580,
        targets: [
          { id: 'textFill', label: 'Wordmark', selector: '#akshaya-text', attr: 'fill', default: '#18aa3e' },
          { id: 'leafFill', label: 'Leaf Sprig', selector: '#leaf', attr: 'fill', default: '#18aa3e' }
        ]
      },
      {
        id: 'akshaya_leaf',
        label: 'Leaf Icon Only',
        description: 'Isolated botanical leaf sprig icon',
        baseWidth: 924,
        baseHeight: 400,
        targets: [
          { id: 'leafFill', label: 'Leaf Sprig', selector: '#leaf', attr: 'fill', default: '#18aa3e' }
        ]
      }
    ]
  },

  tasty: {
    id: 'tasty',
    name: 'Tasty Pinch',
    tagline: 'Spices & Condiments',
    fontNote: 'Coregia Soft Black Condensed (Outlined)',
    thumbnailKey: 'tasty_01',
    defaultVariantId: 'tasty_01',
    variants: [
      {
        id: 'tasty_01',
        label: 'Full Colour',
        description: 'Maroon text, hand & border on Warm Cream badge',
        baseWidth: 700,
        baseHeight: 675,
        targets: [
          { id: 'badgeFill', label: 'Badge Fill', selector: '#rect-background', attr: 'fill', default: '#fff0c4', allowNone: true },
          { id: 'borderStroke', label: 'Border Frame', selector: '#rect-background', attr: 'stroke', default: '#761e1a', allowNone: true },
          { id: 'textFill', label: 'Wordmark', selector: '#tasty-pinch-text', attr: 'fill', default: '#761e1a' },
          { id: 'handFill', label: 'Pinch Hand', selector: '#tasty-pinch-hand', attr: 'fill', default: '#761e1a' }
        ]
      },
      {
        id: 'tasty_02',
        label: 'Outline Badge',
        description: 'Maroon text, hand & border with transparent badge bg',
        baseWidth: 700,
        baseHeight: 675,
        targets: [
          { id: 'borderStroke', label: 'Border Frame', selector: '#rect-background', attr: 'stroke', default: '#761e1a' },
          { id: 'textFill', label: 'Wordmark', selector: '#tasty-pinch-text', attr: 'fill', default: '#761e1a' },
          { id: 'handFill', label: 'Pinch Hand', selector: '#tasty-pinch-hand', attr: 'fill', default: '#761e1a' }
        ]
      },
      {
        id: 'tasty_03',
        label: 'Monochrome',
        description: 'Monochrome ink on white badge',
        baseWidth: 700,
        baseHeight: 675,
        targets: [
          { id: 'badgeFill', label: 'Badge Fill', selector: '#rect-background', attr: 'fill', default: '#ffffff', allowNone: true },
          { id: 'borderStroke', label: 'Border Frame', selector: '#rect-background', attr: 'stroke', default: '#111111', allowNone: true },
          { id: 'textFill', label: 'Wordmark', selector: '#tasty-pinch-text', attr: 'fill', default: '#111111' },
          { id: 'handFill', label: 'Pinch Hand', selector: '#tasty-pinch-hand', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'tasty_04',
        label: 'Mono Text & Hand',
        description: 'Monochrome text & hand only (no rectangle)',
        baseWidth: 700,
        baseHeight: 675,
        targets: [
          { id: 'textFill', label: 'Wordmark', selector: '#tasty-pinch-text', attr: 'fill', default: '#111111' },
          { id: 'handFill', label: 'Pinch Hand', selector: '#tasty-pinch-hand', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'tasty_05',
        label: 'Colour Text & Hand',
        description: 'Tasty Pinch Maroon text & hand only (no rectangle)',
        baseWidth: 700,
        baseHeight: 675,
        targets: [
          { id: 'textFill', label: 'Wordmark', selector: '#tasty-pinch-text', attr: 'fill', default: '#761e1a' },
          { id: 'handFill', label: 'Pinch Hand', selector: '#tasty-pinch-hand', attr: 'fill', default: '#761e1a' }
        ]
      },
      {
        id: 'tasty_hand',
        label: 'Hand Icon Only',
        description: 'Standalone pinch-hand icon',
        baseWidth: 630,
        baseHeight: 700,
        targets: [
          { id: 'handFill', label: 'Pinch Hand', selector: '#tasty-pinch-hand', attr: 'fill', default: '#761e1a' }
        ]
      }
    ]
  },

  teepi: {
    id: 'teepi',
    name: 'Teepi Gurthu',
    tagline: 'Traditional Sweets',
    fontNote: 'Cooper Black (Outlined)',
    thumbnailKey: 'teepi_01',
    defaultVariantId: 'teepi_01',
    variants: [
      {
        id: 'teepi_01',
        label: 'Full Colour',
        description: 'Golden Yellow badge, Tangerine accents & Deep Terracotta frame',
        baseWidth: 1000,
        baseHeight: 1000,
        targets: [
          { id: 'badgeFill', label: 'Golden Badge', selector: '#badge_gold_base', attr: 'fill', default: '#f0bc54', allowNone: true },
          { id: 'orangeFill', label: 'Lollipop & Reel', selector: '#emblem_orange_faces', attr: 'fill', default: '#ee8214' },
          { id: 'frameFill', label: 'Frame & Emblem', selector: '#frame_and_top_emblem', attr: 'fill', default: '#922902' },
          { id: 'teepiText', label: 'TEEPI Text', selector: '#layer_text_teepi path', attr: 'fill', default: '#922902' },
          { id: 'gurtuText', label: 'GURTU Text', selector: '#layer_text_gurtu path', attr: 'fill', default: '#922902' }
        ]
      },
      {
        id: 'teepi_02',
        label: 'Transparent Badge',
        description: 'Transparent badge background, keeping Tangerine & Terracotta',
        baseWidth: 1000,
        baseHeight: 1000,
        targets: [
          { id: 'orangeFill', label: 'Lollipop & Reel', selector: '#emblem_orange_faces', attr: 'fill', default: '#ee8214' },
          { id: 'frameFill', label: 'Frame & Emblem', selector: '#frame_and_top_emblem', attr: 'fill', default: '#922902' },
          { id: 'teepiText', label: 'TEEPI Text', selector: '#layer_text_teepi path', attr: 'fill', default: '#922902' },
          { id: 'gurtuText', label: 'GURTU Text', selector: '#layer_text_gurtu path', attr: 'fill', default: '#922902' }
        ]
      },
      {
        id: 'teepi_03',
        label: 'Monochrome',
        description: 'Monochrome ink on white badge fill',
        baseWidth: 1000,
        baseHeight: 1000,
        targets: [
          { id: 'badgeFill', label: 'Badge Fill', selector: '#badge_gold_base', attr: 'fill', default: '#ffffff', allowNone: true },
          { id: 'frameFill', label: 'Frame & Emblem', selector: '#frame_and_top_emblem', attr: 'fill', default: '#111111' },
          { id: 'teepiText', label: 'TEEPI Text', selector: '#layer_text_teepi path', attr: 'fill', default: '#111111' },
          { id: 'gurtuText', label: 'GURTU Text', selector: '#layer_text_gurtu path', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'teepi_04',
        label: 'Mono Transparent',
        description: 'Monochrome ink only on transparent background',
        baseWidth: 1000,
        baseHeight: 1000,
        targets: [
          { id: 'frameFill', label: 'Frame & Emblem', selector: '#frame_and_top_emblem', attr: 'fill', default: '#111111' },
          { id: 'teepiText', label: 'TEEPI Text', selector: '#layer_text_teepi path', attr: 'fill', default: '#111111' },
          { id: 'gurtuText', label: 'GURTU Text', selector: '#layer_text_gurtu path', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'teepi_05',
        label: 'Mono White',
        description: 'White ink only (for dark backgrounds & Reels)',
        baseWidth: 1000,
        baseHeight: 1000,
        preferDarkPreview: true,
        targets: [
          { id: 'frameFill', label: 'Frame & Emblem', selector: '#frame_and_top_emblem', attr: 'fill', default: '#ffffff' },
          { id: 'teepiText', label: 'TEEPI Text', selector: '#layer_text_teepi path', attr: 'fill', default: '#ffffff' },
          { id: 'gurtuText', label: 'GURTU Text', selector: '#layer_text_gurtu path', attr: 'fill', default: '#ffffff' }
        ]
      }
    ]
  },

  aira: {
    id: 'aira',
    name: 'Aira',
    tagline: 'Botanical Elixirs',
    fontNote: 'Palatino Linotype & Trebuchet MS (Outlined)',
    thumbnailKey: 'aira_01',
    defaultVariantId: 'aira_01',
    variants: [
      {
        id: 'aira_01',
        label: 'Full Colour',
        description: 'Soft Cream medallion, Champagne Gold rings & 5-petal botanical gradient',
        baseWidth: 700,
        baseHeight: 700,
        targets: [
          { id: 'medallionFill', label: 'Medallion Fill', selector: '#seal-outer-ring', attr: 'fill', default: '#F6EFE0', allowNone: true },
          { id: 'sealRings', label: 'Gold Rings', selector: '#seal-outer-ring, #seal-inner-ring', attr: 'stroke', default: '#D4AF37' },
          { id: 'petalOutlines', label: 'Petal Outlines', selector: '#flower-petals-outline path', attr: 'stroke', default: '#d4af37', allowNone: true },
          { id: 'petalCenter', label: 'Center Petal', selector: '#petal-3-center', attr: 'fill', default: '#163832' },
          { id: 'petalMidLeft', label: 'Mid-Left Petal', selector: '#petal-2-mid-left', attr: 'fill', default: '#1b5e57' },
          { id: 'petalFarLeft', label: 'Far-Left Petal', selector: '#petal-1-far-left', attr: 'fill', default: '#2b6b63' },
          { id: 'petalMidRight', label: 'Mid-Right Petal', selector: '#petal-4-mid-right', attr: 'fill', default: '#234876' },
          { id: 'petalFarRight', label: 'Far-Right Petal', selector: '#petal-5-far-right', attr: 'fill', default: '#3b5c8a' },
          { id: 'waveDivider', label: 'Wave Divider', selector: '#wave-divider', attr: 'stroke', default: '#1b5e57' },
          { id: 'airaFill', label: 'AIRA Wordmark', selector: '#brand-aira', attr: 'fill', default: '#0f2924' },
          { id: 'airaStroke', label: 'AIRA Outline', selector: '#brand-aira', attr: 'stroke', default: '#d4af37', allowNone: true },
          { id: 'taglineFill', label: 'Tagline', selector: '#tagline-botanical-elixirs', attr: 'fill', default: '#0F2924' }
        ]
      },
      {
        id: 'aira_02',
        label: 'Colour No Bg',
        description: 'Transparent medallion background, keeping Gold rings, flower & text',
        baseWidth: 700,
        baseHeight: 700,
        targets: [
          { id: 'sealRings', label: 'Gold Rings', selector: '#seal-outer-ring, #seal-inner-ring', attr: 'stroke', default: '#D4AF37' },
          { id: 'petalOutlines', label: 'Petal Outlines', selector: '#flower-petals-outline path', attr: 'stroke', default: '#d4af37', allowNone: true },
          { id: 'petalCenter', label: 'Center Petal', selector: '#petal-3-center', attr: 'fill', default: '#163832' },
          { id: 'petalMidLeft', label: 'Mid-Left Petal', selector: '#petal-2-mid-left', attr: 'fill', default: '#1b5e57' },
          { id: 'petalFarLeft', label: 'Far-Left Petal', selector: '#petal-1-far-left', attr: 'fill', default: '#2b6b63' },
          { id: 'petalMidRight', label: 'Mid-Right Petal', selector: '#petal-4-mid-right', attr: 'fill', default: '#234876' },
          { id: 'petalFarRight', label: 'Far-Right Petal', selector: '#petal-5-far-right', attr: 'fill', default: '#3b5c8a' },
          { id: 'waveDivider', label: 'Wave Divider', selector: '#wave-divider', attr: 'stroke', default: '#1b5e57' },
          { id: 'airaFill', label: 'AIRA Wordmark', selector: '#brand-aira', attr: 'fill', default: '#0f2924' },
          { id: 'airaStroke', label: 'AIRA Outline', selector: '#brand-aira', attr: 'stroke', default: '#d4af37', allowNone: true },
          { id: 'taglineFill', label: 'Tagline', selector: '#tagline-botanical-elixirs', attr: 'fill', default: '#0F2924' }
        ]
      },
      {
        id: 'aira_03',
        label: 'Monochrome',
        description: 'Monochrome ink on white medallion',
        baseWidth: 700,
        baseHeight: 700,
        targets: [
          { id: 'medallionFill', label: 'Medallion Fill', selector: '#seal-outer-ring', attr: 'fill', default: '#FFFFFF', allowNone: true },
          { id: 'sealRings', label: 'Seal Rings', selector: '#seal-outer-ring, #seal-inner-ring', attr: 'stroke', default: '#111111' },
          { id: 'petalOutlines', label: 'Petal Outlines', selector: '#flower-petals-outline path', attr: 'stroke', default: '#FFFFFF', allowNone: true },
          { id: 'petalsFill', label: 'Flower Petals', selector: '#flower-petals-fill path', attr: 'fill', default: '#111111' },
          { id: 'waveDivider', label: 'Wave Divider', selector: '#wave-divider', attr: 'stroke', default: '#111111' },
          { id: 'airaFill', label: 'AIRA Wordmark', selector: '#brand-aira', attr: 'fill', default: '#111111' },
          { id: 'taglineFill', label: 'Tagline', selector: '#tagline-botanical-elixirs', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'aira_04',
        label: 'Mono No Rings',
        description: 'Monochrome flower, wave & text without outer seal rings',
        baseWidth: 700,
        baseHeight: 700,
        targets: [
          { id: 'petalOutlines', label: 'Petal Outlines', selector: '#flower-petals-outline path', attr: 'stroke', default: '#FFFFFF', allowNone: true },
          { id: 'petalsFill', label: 'Flower Petals', selector: '#flower-petals-fill path', attr: 'fill', default: '#111111' },
          { id: 'waveDivider', label: 'Wave Divider', selector: '#wave-divider', attr: 'stroke', default: '#111111' },
          { id: 'airaFill', label: 'AIRA Wordmark', selector: '#brand-aira', attr: 'fill', default: '#111111' },
          { id: 'taglineFill', label: 'Tagline', selector: '#tagline-botanical-elixirs', attr: 'fill', default: '#111111' }
        ]
      },
      {
        id: 'aira_05',
        label: 'Colour No Rings',
        description: 'Full-colour flower, wave & text without outer seal rings',
        baseWidth: 700,
        baseHeight: 700,
        targets: [
          { id: 'petalOutlines', label: 'Petal Outlines', selector: '#flower-petals-outline path', attr: 'stroke', default: '#d4af37', allowNone: true },
          { id: 'petalCenter', label: 'Center Petal', selector: '#petal-3-center', attr: 'fill', default: '#163832' },
          { id: 'petalMidLeft', label: 'Mid-Left Petal', selector: '#petal-2-mid-left', attr: 'fill', default: '#1b5e57' },
          { id: 'petalFarLeft', label: 'Far-Left Petal', selector: '#petal-1-far-left', attr: 'fill', default: '#2b6b63' },
          { id: 'petalMidRight', label: 'Mid-Right Petal', selector: '#petal-4-mid-right', attr: 'fill', default: '#234876' },
          { id: 'petalFarRight', label: 'Far-Right Petal', selector: '#petal-5-far-right', attr: 'fill', default: '#3b5c8a' },
          { id: 'waveDivider', label: 'Wave Divider', selector: '#wave-divider', attr: 'stroke', default: '#1b5e57' },
          { id: 'airaFill', label: 'AIRA Wordmark', selector: '#brand-aira', attr: 'fill', default: '#0f2924' },
          { id: 'airaStroke', label: 'AIRA Outline', selector: '#brand-aira', attr: 'stroke', default: '#d4af37', allowNone: true },
          { id: 'taglineFill', label: 'Tagline', selector: '#tagline-botanical-elixirs', attr: 'fill', default: '#0F2924' }
        ]
      },
      {
        id: 'aira_flower',
        label: 'Flower Icon Only',
        description: 'Isolated 5-petal botanical flower icon',
        baseWidth: 800,
        baseHeight: 556,
        targets: [
          { id: 'petalOutlines', label: 'Petal Outlines', selector: '#flower-petals-outline path', attr: 'stroke', default: '#d4af37', allowNone: true },
          { id: 'petalCenter', label: 'Center Petal', selector: '#petal-3-center', attr: 'fill', default: '#163832' },
          { id: 'petalMidLeft', label: 'Mid-Left Petal', selector: '#petal-2-mid-left', attr: 'fill', default: '#1b5e57' },
          { id: 'petalFarLeft', label: 'Far-Left Petal', selector: '#petal-1-far-left', attr: 'fill', default: '#2b6b63' },
          { id: 'petalMidRight', label: 'Mid-Right Petal', selector: '#petal-4-mid-right', attr: 'fill', default: '#234876' },
          { id: 'petalFarRight', label: 'Far-Right Petal', selector: '#petal-5-far-right', attr: 'fill', default: '#3b5c8a' }
        ]
      }
    ]
  }
};

export const QUICK_TINT_SWATCHES = [
  { label: 'Ink Black', hex: '#111111' },
  { label: 'Pure White', hex: '#ffffff', border: true },
  { label: 'Champagne Gold', hex: '#D4AF37' },
  { label: 'Chilli Red', hex: '#d22828' },
  { label: 'Deep Pine', hex: '#0F2924' },
  { label: 'Akshaya Green', hex: '#18aa3e' },
  { label: 'Maroon', hex: '#761e1a' },
  { label: 'Terracotta', hex: '#922902' }
];
