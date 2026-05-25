// SVG food illustrations — fully local, no network needed

const illustrations = {
  burger: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Top bun */}
      <ellipse cx="50" cy="28" rx="34" ry="18" fill="#E8940F"/>
      <ellipse cx="50" cy="24" rx="34" ry="16" fill="#F5A623"/>
      <ellipse cx="50" cy="22" rx="32" ry="13" fill="#FFB84D"/>
      {/* Sesame seeds */}
      <ellipse cx="40" cy="18" rx="3" ry="2" fill="#E8940F"/>
      <ellipse cx="52" cy="14" rx="3" ry="2" fill="#E8940F"/>
      <ellipse cx="62" cy="19" rx="3" ry="2" fill="#E8940F"/>
      {/* Lettuce */}
      <path d="M16 42 Q25 36 35 42 Q45 36 55 42 Q65 36 75 42 Q80 46 84 42 L84 46 Q80 50 75 46 Q65 50 55 46 Q45 50 35 46 Q25 50 16 46 Z" fill="#4CAF50"/>
      {/* Tomato */}
      <rect x="18" y="46" width="64" height="8" rx="2" fill="#E53935"/>
      {/* Cheese */}
      <path d="M16 54 L84 54 L88 60 L84 66 L16 66 L12 60 Z" fill="#FFC107"/>
      {/* Patty */}
      <ellipse cx="50" cy="70" rx="34" ry="10" fill="#5D4037"/>
      <ellipse cx="50" cy="68" rx="32" ry="9" fill="#6D4C41"/>
      {/* Bottom bun */}
      <ellipse cx="50" cy="80" rx="34" ry="10" fill="#E8940F"/>
      <ellipse cx="50" cy="82" rx="34" ry="8" fill="#F5A623"/>
    </svg>
  ),

  pizza: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Crust */}
      <circle cx="50" cy="50" r="42" fill="#E8940F"/>
      <circle cx="50" cy="50" r="38" fill="#FFF3E0"/>
      {/* Sauce */}
      <circle cx="50" cy="50" r="34" fill="#E53935"/>
      {/* Cheese */}
      <circle cx="50" cy="50" r="30" fill="#FFC107" opacity="0.9"/>
      {/* Toppings - pepperoni */}
      <circle cx="40" cy="38" r="6" fill="#C62828"/>
      <circle cx="60" cy="42" r="6" fill="#C62828"/>
      <circle cx="45" cy="58" r="6" fill="#C62828"/>
      <circle cx="62" cy="60" r="5" fill="#C62828"/>
      <circle cx="50" cy="48" r="5" fill="#C62828"/>
      {/* Slice lines */}
      <line x1="50" y1="8" x2="50" y2="92" stroke="#E8940F" strokeWidth="1.5" opacity="0.5"/>
      <line x1="8" y1="50" x2="92" y2="50" stroke="#E8940F" strokeWidth="1.5" opacity="0.5"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#E8940F" strokeWidth="1.5" opacity="0.5"/>
      <line x1="80" y1="20" x2="20" y2="80" stroke="#E8940F" strokeWidth="1.5" opacity="0.5"/>
    </svg>
  ),

  biryani: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Bowl */}
      <path d="M15 55 Q15 85 50 85 Q85 85 85 55 Z" fill="#8D6E63"/>
      <path d="M15 55 Q15 82 50 82 Q85 82 85 55 Z" fill="#A1887F"/>
      {/* Rice base */}
      <ellipse cx="50" cy="55" rx="35" ry="12" fill="#FFF8E1"/>
      {/* Rice grains */}
      <ellipse cx="35" cy="52" rx="4" ry="2" fill="#FFFDE7" transform="rotate(-20 35 52)"/>
      <ellipse cx="45" cy="49" rx="4" ry="2" fill="#FFFDE7" transform="rotate(10 45 49)"/>
      <ellipse cx="55" cy="51" rx="4" ry="2" fill="#FFFDE7" transform="rotate(-15 55 51)"/>
      <ellipse cx="65" cy="50" rx="4" ry="2" fill="#FFFDE7" transform="rotate(25 65 50)"/>
      <ellipse cx="40" cy="56" rx="4" ry="2" fill="#FFFDE7" transform="rotate(5 40 56)"/>
      <ellipse cx="60" cy="57" rx="4" ry="2" fill="#FFFDE7" transform="rotate(-10 60 57)"/>
      {/* Chicken pieces */}
      <ellipse cx="42" cy="46" rx="7" ry="5" fill="#E65100"/>
      <ellipse cx="58" cy="44" rx="7" ry="5" fill="#BF360C"/>
      <ellipse cx="50" cy="42" rx="6" ry="4" fill="#E64A19"/>
      {/* Saffron color */}
      <ellipse cx="50" cy="48" rx="15" ry="5" fill="#FF8F00" opacity="0.4"/>
      {/* Steam */}
      <path d="M38 30 Q36 22 38 15" stroke="#ddd" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"/>
      <path d="M50 28 Q48 20 50 13" stroke="#ddd" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"/>
      <path d="M62 30 Q60 22 62 15" stroke="#ddd" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"/>
    </svg>
  ),

  juice: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Glass */}
      <path d="M28 25 L32 85 L68 85 L72 25 Z" fill="#E3F2FD" opacity="0.6"/>
      <path d="M28 25 L32 85 L68 85 L72 25 Z" fill="none" stroke="#90CAF9" strokeWidth="2"/>
      {/* Juice fill */}
      <path d="M30 40 L33 85 L67 85 L70 40 Z" fill="#FF8F00" opacity="0.85"/>
      {/* Ice cubes */}
      <rect x="36" y="50" width="12" height="12" rx="2" fill="rgba(255,255,255,0.5)"/>
      <rect x="52" y="55" width="10" height="10" rx="2" fill="rgba(255,255,255,0.4)"/>
      {/* Straw */}
      <rect x="58" y="15" width="4" height="55" rx="2" fill="#F48FB1"/>
      {/* Fruit slice on rim */}
      <circle cx="30" cy="30" r="10" fill="#FF8F00"/>
      <circle cx="30" cy="30" r="7" fill="#FFA726"/>
      <line x1="30" y1="23" x2="30" y2="37" stroke="#FF8F00" strokeWidth="1"/>
      <line x1="23" y1="30" x2="37" y2="30" stroke="#FF8F00" strokeWidth="1"/>
      {/* Bubbles */}
      <circle cx="40" cy="65" r="2" fill="rgba(255,255,255,0.4)"/>
      <circle cx="50" cy="60" r="1.5" fill="rgba(255,255,255,0.4)"/>
      <circle cx="45" cy="72" r="1.5" fill="rgba(255,255,255,0.4)"/>
    </svg>
  ),

  shawarma: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Wrap outer */}
      <ellipse cx="50" cy="75" rx="28" ry="12" fill="#E8940F"/>
      <rect x="22" y="30" width="56" height="45" rx="8" fill="#FFF3E0"/>
      <rect x="22" y="30" width="56" height="45" rx="8" fill="#F5A623" opacity="0.3"/>
      {/* Filling layers */}
      <rect x="26" y="38" width="48" height="6" rx="2" fill="#4CAF50" opacity="0.8"/>
      <rect x="26" y="46" width="48" height="8" rx="2" fill="#8D6E63"/>
      <rect x="26" y="56" width="48" height="5" rx="2" fill="#E53935" opacity="0.7"/>
      <rect x="26" y="63" width="48" height="5" rx="2" fill="#FFF9C4"/>
      {/* Wrap fold top */}
      <path d="M22 30 Q50 20 78 30 L78 38 Q50 28 22 38 Z" fill="#E8940F"/>
      {/* Sauce drip */}
      <path d="M55 75 Q57 82 55 88" stroke="#FFF9C4" strokeWidth="3" strokeLinecap="round" fill="none"/>
    </svg>
  ),

  fries: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Box */}
      <path d="M25 55 L30 90 L70 90 L75 55 Z" fill="#E53935"/>
      <path d="M25 55 L75 55 L72 48 L28 48 Z" fill="#C62828"/>
      {/* HFC text on box */}
      <text x="50" y="75" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">HFC</text>
      {/* Fries */}
      <rect x="32" y="15" width="6" height="42" rx="3" fill="#FFC107"/>
      <rect x="40" y="10" width="6" height="47" rx="3" fill="#FFD54F"/>
      <rect x="48" y="13" width="6" height="44" rx="3" fill="#FFC107"/>
      <rect x="56" y="8" width="6" height="49" rx="3" fill="#FFD54F"/>
      <rect x="64" y="14" width="5" height="43" rx="2.5" fill="#FFC107"/>
      {/* Salt dots */}
      <circle cx="35" cy="25" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="50" cy="20" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="62" cy="28" r="1.5" fill="white" opacity="0.7"/>
    </svg>
  ),

  wings: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Wing 1 */}
      <path d="M20 60 Q10 30 35 20 Q50 15 55 35 Q45 40 40 55 Z" fill="#BF360C"/>
      <path d="M20 60 Q12 32 35 22 Q48 18 52 36 Q43 41 38 55 Z" fill="#E64A19"/>
      {/* Wing 2 */}
      <path d="M80 60 Q90 30 65 20 Q50 15 45 35 Q55 40 60 55 Z" fill="#BF360C"/>
      <path d="M80 60 Q88 32 65 22 Q52 18 48 36 Q57 41 62 55 Z" fill="#E64A19"/>
      {/* Sauce glaze */}
      <path d="M22 55 Q15 35 36 24 Q49 19 53 37" stroke="#FF8F00" strokeWidth="2" fill="none" opacity="0.6"/>
      <path d="M78 55 Q85 35 64 24 Q51 19 47 37" stroke="#FF8F00" strokeWidth="2" fill="none" opacity="0.6"/>
      {/* Bone */}
      <rect x="44" y="55" width="12" height="30" rx="6" fill="#F5F5F5"/>
      <circle cx="50" cy="55" r="7" fill="#EEEEEE"/>
      <circle cx="50" cy="85" r="7" fill="#EEEEEE"/>
    </svg>
  ),

  shake: (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Cup */}
      <path d="M28 35 L32 88 L68 88 L72 35 Z" fill="#4A148C"/>
      <path d="M28 35 L32 88 L68 88 L72 35 Z" fill="#7B1FA2" opacity="0.5"/>
      {/* Chocolate fill */}
      <path d="M30 45 L33 88 L67 88 L70 45 Z" fill="#4E342E"/>
      {/* Whipped cream */}
      <ellipse cx="50" cy="35" rx="22" ry="10" fill="white"/>
      <path d="M28 35 Q35 22 50 20 Q65 22 72 35" fill="white"/>
      <path d="M35 28 Q42 18 50 16 Q58 18 65 28" fill="#F5F5F5"/>
      {/* Cherry on top */}
      <circle cx="50" cy="14" r="6" fill="#E53935"/>
      <path d="M50 8 Q54 2 58 5" stroke="#4CAF50" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Straw */}
      <rect x="60" y="10" width="4" height="50" rx="2" fill="#F48FB1"/>
      {/* Chocolate drips */}
      <path d="M35 35 Q33 42 35 48" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M62 35 Q64 43 62 50" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </svg>
  ),
}

export default function FoodImage({ type = 'burger', size = 100, className = '' }) {
  const svg = illustrations[type] || illustrations.burger
  return (
    <div
      className={className}
      style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {svg}
    </div>
  )
}

export { illustrations }
