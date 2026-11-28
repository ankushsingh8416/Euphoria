// Seeds a demo catalog with Unsplash photography.
// Run: npm run seed   (idempotent: inserts by title, never overwrites existing products)
import mongoose from "mongoose";
import Product from "../models/Product.js";

const img = (id) =>
  `https://images.unsplash.com/photo-${id}?w=800&h=1000&fit=crop&crop=faces,entropy&q=80&auto=format`;

const U = {
  poncho: "1434389677669-e08b4cac3105", burgundyCoat: "1483985988355-763728e1935b",
  plaidCoat: "1485968579580-b6d095142e6e", leather1: "1487222477894-8943e31ef7b2",
  floralDress: "1496747611176-843222e1e57c", tee1: "1507003211169-0a1dd7228f2d",
  kraftGift: "1512909006721-3d6018887383", redGift: "1513885535751-8b9238bd345a",
  whiteDress: "1515372039744-b8f02a3ae446", pearls: "1515562141207-7a88fb7ce338",
  pinkSweater: "1516826957135-700dedea698c", leather2: "1520975954732-35dd22299614",
  blueEarrings: "1535632066927-ab7c9ab60908", blueCoat: "1539109136881-3be0616acf4b",
  heels: "1543163521-1bf539c55dd2", goldRings: "1543294001-f7cd5d7fb516",
  chinos: "1544441893-675973e31985", pinkGift: "1549465220-1a8b9238cd48",
  camelBlazer: "1552374196-1ab2a1c593e8", backpack: "1553062407-98eeb64c6a62",
  knitRack: "1558769132-cb1aea458c5e", oxfords: "1560343090-f0409e92791a",
  tees: "1562157873-818bc0726f68", greyTee: "1564584217132-2271feaeb3c5",
  plumGown: "1566174053879-31528523f8ae", redFloral: "1572804013309-59a88b7e92f1",
  tennisBracelet: "1573408301185-9146fe634ad0", ruffleDress: "1581044777550-4cfa60707c03",
  orangeBag: "1584917865442-de89df76afd3", wickerBag: "1590874103328-eac38a683ce7",
  floralBag: "1591561954557-26941169b49e", menFlatlay: "1593030761757-71fae45fa0e7",
  jumpsuit: "1594633312681-425c7b97ccd1", blueSuit: "1594938298603-c8148c4dae35",
  redGown: "1595777457583-95e059d581b8", dotShirt: "1596755094514-f87e34085b2c",
  whiteShirt: "1598033129183-c4f50c736f10", pendant: "1599643478518-a784e5dc4c8f",
  tuxedo: "1600091166971-7f9faad6c1e2", chainBracelet: "1602173574767-37ac01994b2a",
  shirts: "1602810318383-e386cc2a3ccf", solitaire: "1605100804763-247f67b3557e",
  goldBows: "1607344645866-009c320b63e0", greenGown: "1609357605129-26f69add5d6e",
  purpleSaree: "1610030469983-98e550d6193c", roseBangle: "1611591437281-460bfbe1220a",
  layerNecklace: "1611652022419-a9419f74343d", redTrain: "1612336307429-8a898d10e223",
  shirtDress: "1617019114583-affb34d1b3cd", hoops: "1617038220319-276d3cfab638",
  navySuit: "1617137968427-85924c800a22", bridalSaree: "1617627143750-d86bc21e42bb",
  camelCoat: "1618244972963-dbee1a7edc95", denimJacket: "1621184455862-c163dfb30e0f",
  teeCap: "1622445275463-afa2ab738c34", heartDrops: "1630019852942-f89202989a59",
};

const APPAREL = ["XS", "S", "M", "L", "XL"];
const SHOES = ["6", "7", "8", "9", "10"];
const ONE = ["Free Size"];

// [title, page, category, price, color, brand, sizes, [defaultImg, hoverImg], description, newArrival]
const rows = [
  ["Aubergine Banarasi Silk Saree", "Women", "Sarees & Blouses", 18999, "Purple", "Biba", ONE, ["purpleSaree", "plumGown"], "Hand-woven Banarasi silk in deep aubergine with a gilded zari border and a matching unstitched blouse piece.", true],
  ["Rose Tiered Ruffle Dress", "Women", "Dresses & Jumpsuits", 6499, "Pink", "W for Women", APPAREL, ["ruffleDress", "jumpsuit"], "Airy tiers of soft rose georgette with puffed sleeves — made for garden afternoons."],
  ["Scarlet Floral Midi Dress", "Women", "Dresses & Jumpsuits", 4999, "Red", "FabIndia", APPAREL, ["redFloral", "floralDress"], "A cinched-waist midi in a crisp scarlet floral print with a full, swishy skirt.", true],
  ["Wildflower Wrap Sundress", "Women", "Dresses & Jumpsuits", 3999, "White", "FabIndia", APPAREL, ["floralDress", "redFloral"], "Breezy wrap silhouette in a wildflower print on featherlight cotton voile."],
  ["Plum Off-Shoulder Evening Gown", "Women", "Gowns", 32999, "Purple", "Manish Malhotra", APPAREL, ["plumGown", "purpleSaree"], "Sculpted off-shoulder neckline in liquid plum satin that pools elegantly at the floor."],
  ["Emerald Flowing Maxi Gown", "Women", "Gowns", 14999, "Green", "Biba", APPAREL, ["greenGown", "redGown"], "Emerald chiffon with a wrap bodice and a sweeping, movement-loving skirt.", true],
  ["Blush Utility Jumpsuit", "Women", "Dresses & Jumpsuits", 5499, "Pink", "W for Women", APPAREL, ["jumpsuit", "ruffleDress"], "Relaxed blush jumpsuit with tapered cuffs and a tie waist — polished but easy."],
  ["Ivory Knit Fringe Poncho", "Women", "Kaftans", 2999, "Beige", "FabIndia", ONE, ["poncho", "knitRack"], "Open-knit ivory poncho finished with hand-knotted fringe; layers over everything."],
  ["Linen Shirt Dress", "Women", "Co-Ord Sets", 3499, "White", "FabIndia", APPAREL, ["shirtDress", "whiteDress"], "Washed linen shirt dress with a self-tie belt and roll-up sleeves."],

  ["Crimson Kanjeevaram Bridal Saree", "Wedding", "Sarees & Blouses", 89999, "Red", "Manish Malhotra", ONE, ["bridalSaree", "purpleSaree"], "Pure Kanjeevaram silk in bridal crimson with temple-motif zari, woven to be an heirloom.", true],
  ["Ruby Cascade Reception Gown", "Wedding", "Gowns", 64999, "Red", "Manish Malhotra", APPAREL, ["redGown", "redTrain"], "Yards of ruby chiffon cascading into a dramatic sweep — reception-ready."],
  ["Scarlet Trail Cocktail Gown", "Wedding", "Gowns", 38999, "Red", "Biba", APPAREL, ["redTrain", "redGown"], "A fitted scarlet gown with a sculpted long train for the sangeet spotlight."],
  ["Midnight Velvet Tuxedo", "Wedding", "For Groom", 54999, "Black", "Manish Malhotra", APPAREL, ["tuxedo", "navySuit"], "Midnight velvet dinner jacket with satin lapels, paired with tailored trousers."],
  ["Royal Blue Three-Piece Suit", "Wedding", "For Groom", 42999, "Blue", "Manish Malhotra", APPAREL, ["blueSuit", "navySuit"], "Windowpane royal blue three-piece with a structured waistcoat for the groom's party.", true],

  ["Navy Slim-Fit Suit", "Men", "Blazers & Suits", 24999, "Blue", "Manish Malhotra", APPAREL, ["navySuit", "blueSuit"], "Sharp navy two-piece cut slim through the shoulder from Italian wool blend."],
  ["Camel Unstructured Blazer", "Men", "Blazers & Suits", 12999, "Beige", "FabIndia", APPAREL, ["camelBlazer", "menFlatlay"], "Soft-shouldered camel blazer that dresses up denim or relaxes a suit."],
  ["Classic White Formal Shirt", "Men", "Kurtas & Shirts", 2499, "White", "FabIndia", APPAREL, ["whiteShirt", "shirts"], "Crisp cotton poplin with a spread collar — the shirt every wardrobe starts with."],
  ["Chambray Dot Print Shirt", "Men", "Kurtas & Shirts", 1999, "Blue", "FabIndia", APPAREL, ["dotShirt", "shirts"], "Soft chambray with a micro-dot print and a relaxed, untucked fit.", true],
  ["Tan Biker Leather Jacket", "Men", "Casual Wear", 15999, "Brown", "Biba", APPAREL, ["leather1", "leather2"], "Buttery tan leather with an asymmetric zip and quilted shoulders."],
  ["Black Moto Leather Jacket", "Men", "Casual Wear", 14999, "Black", "Biba", APPAREL, ["leather2", "leather1"], "Classic black moto jacket in full-grain leather that only gets better with wear."],
  ["Essential Cotton Crew Tee", "Men", "Casual Wear", 1299, "White", "FabIndia", APPAREL, ["teeCap", "tee1"], "Heavyweight organic cotton crew neck with a clean, boxy drape."],
  ["Heather Grey Tee", "Men", "Casual Wear", 999, "Grey", "FabIndia", APPAREL, ["greyTee", "tees"], "Everyday heather grey tee in a soft slub jersey."],
  ["Rose Knit Crew Sweater", "Men", "Casual Wear", 3499, "Pink", "W for Women", APPAREL, ["pinkSweater", "chinos"], "Dusty rose merino-blend crew neck for cool evenings.", true],
  ["Smart Stretch Chinos", "Men", "Bottoms", 2799, "Grey", "FabIndia", APPAREL, ["chinos", "menFlatlay"], "Tapered chinos with a touch of stretch — office to weekend without a change."],

  ["Akoya Pearl Strand Necklace", "Jewelry", "Necklaces", 45999, "White", "Manish Malhotra", ONE, ["pearls", "layerNecklace"], "Lustrous hand-matched Akoya pearls on silk with a pavé clasp."],
  ["Sapphire Drop Earrings", "Jewelry", "Earrings", 28999, "Blue", "Manish Malhotra", ONE, ["blueEarrings", "heartDrops"], "Cushion-cut sapphire drops framed by a halo of sparkling stones.", true],
  ["Stacked Gold Pavé Rings", "Jewelry", "Rings & Haathphools", 34999, "Yellow", "Biba", ONE, ["goldRings", "solitaire"], "A trio of 18k gold bands with pavé detailing, made to be stacked."],
  ["Diamond Tennis Bracelet", "Jewelry", "Bangles & Bracelets", 89999, "White", "Manish Malhotra", ONE, ["tennisBracelet", "roseBangle"], "An unbroken line of brilliant-cut diamonds in a flexible white-gold setting."],
  ["Crescent Gold Pendant", "Jewelry", "Necklaces", 18999, "Yellow", "Biba", ONE, ["pendant", "layerNecklace"], "Layered gold chains anchored by a celestial crescent pendant."],
  ["Gold Curb Chain Bracelet", "Jewelry", "Bangles & Bracelets", 15999, "Yellow", "W for Women", ONE, ["chainBracelet", "roseBangle"], "Bold polished curb links in 22k gold vermeil."],
  ["Solitaire Halo Ring", "Jewelry", "Rings & Haathphools", 129999, "White", "Manish Malhotra", ONE, ["solitaire", "goldRings"], "A round solitaire lifted by a double halo on a split pavé shank.", true],
  ["Rose Gold Filigree Bangle", "Jewelry", "Bangles & Bracelets", 21999, "Pink", "Biba", ONE, ["roseBangle", "chainBracelet"], "Delicate rose-gold filigree set with tiny crystals."],
  ["Dainty Gold Layering Necklace", "Jewelry", "Necklaces", 9999, "Yellow", "W for Women", ONE, ["layerNecklace", "pendant"], "A whisper-fine gold chain designed for everyday layering."],
  ["Chunky Gold Hoops", "Jewelry", "Earrings", 12999, "Yellow", "W for Women", ONE, ["hoops", "heartDrops"], "Sculptural twisted gold hoops — lightweight despite the drama."],
  ["Cobalt Heart Drops", "Jewelry", "Earrings", 4999, "Blue", "FabIndia", ONE, ["heartDrops", "blueEarrings"], "Faceted cobalt crystal hearts on gold-tone hooks."],

  ["Floral Stiletto Pumps", "Accessories", "Shoes", 5999, "Blue", "W for Women", SHOES, ["heels", "oxfords"], "Pointed-toe stilettos in a vivid botanical print satin.", true],
  ["Sage Suede Oxfords", "Accessories", "Shoes", 6999, "Green", "FabIndia", SHOES, ["oxfords", "heels"], "Hand-lasted sage suede oxfords with a cushioned leather footbed."],
  ["Tangerine Top-Handle Bag", "Accessories", "Bags", 11999, "Red", "Manish Malhotra", ONE, ["orangeBag", "wickerBag"], "Structured tangerine leather with a polished turn-lock — a statement in hand."],
  ["Wicker Weave Tote", "Accessories", "Bags", 4999, "Brown", "FabIndia", ONE, ["wickerBag", "orangeBag"], "Handwoven wicker tote with a leather trim — the holiday essential."],
  ["Botanical Print Satchel", "Accessories", "Bags", 8999, "Pink", "Biba", ONE, ["floralBag", "orangeBag"], "Soft satchel printed with blush botanicals, lined in cotton twill."],
  ["Navy Everyday Backpack", "Accessories", "Bags", 3999, "Blue", "FabIndia", ONE, ["backpack", "wickerBag"], "Water-resistant navy backpack with a padded laptop sleeve."],

  ["Signature Gift Hamper", "Gifting", "Gifts for Her", 7999, "Red", "Biba", ONE, ["redGift", "pinkGift"], "A curated hamper wrapped in signature scarlet — ready to give."],
  ["Kraft Keepsake Box", "Gifting", "Gifts for Him", 4999, "Brown", "FabIndia", ONE, ["kraftGift", "goldBows"], "Rustic kraft keepsake box with handpicked grooming essentials."],
  ["Fuchsia Celebration Box", "Gifting", "Gifts for Her", 5999, "Pink", "W for Women", ONE, ["pinkGift", "redGift"], "A joyful fuchsia gift box finished with a gold satin bow.", true],
  ["Gilded Bow Gift Set", "Gifting", "Gifts for Him", 9999, "Black", "Manish Malhotra", ONE, ["goldBows", "kraftGift"], "Matte black gift set tied with gilded bows for milestone moments."],

  ["Camel Longline Wool Coat", "Sale", "Tops & Jackets", 7999, "Beige", "W for Women", APPAREL, ["camelCoat", "burgundyCoat"], "Longline camel coat in a wool blend with a softly notched lapel."],
  ["Highland Plaid Coat", "Sale", "Tops & Jackets", 6999, "Green", "Biba", APPAREL, ["plaidCoat", "blueCoat"], "Tartan check overcoat with a relaxed shoulder and deep pockets."],
  ["Powder Blue Trench", "Sale", "Tops & Jackets", 5999, "Blue", "W for Women", APPAREL, ["blueCoat", "plaidCoat"], "A belted trench in a soft powder blue gabardine."],
  ["Cropped Denim Jacket", "Sale", "Tops & Jackets", 2999, "Blue", "FabIndia", APPAREL, ["denimJacket", "camelCoat"], "Light-wash cropped denim jacket with a lived-in feel."],
  ["White Eyelet Mini Dress", "Sale", "Dresses & Jumpsuits", 2499, "White", "W for Women", APPAREL, ["whiteDress", "shirtDress"], "Off-shoulder white mini with delicate eyelet detailing."],
  ["Burgundy Tailored Coat", "Sale", "Tops & Jackets", 6499, "Red", "Biba", APPAREL, ["burgundyCoat", "camelCoat"], "Clean-lined burgundy coat with a sharp collar."],
];

const products = rows.map(([title, page, category, price, color, brand, size, [a, b], description, newArrivals = false]) => {
  if (!U[a] || !U[b]) throw new Error(`Unknown image key for "${title}"`);
  return {
  title, page, category, price, color, brand, size, description,
  newArrivals,
  readyToShip: !newArrivals,
  images: [
    { defaultImage: img(U[a]), hoverImage: img(U[b]) },
    { defaultImage: img(U[b]), hoverImage: img(U[b]) },
  ],
  };
});

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set (see .env.example)");
await mongoose.connect(process.env.MONGODB_URI);
const res = await Product.bulkWrite(
  products.map((p) => ({ updateOne: { filter: { title: p.title }, update: { $setOnInsert: p }, upsert: true } }))
);
console.log(`Seed done: ${res.upsertedCount} inserted, ${products.length - res.upsertedCount} already existed.`);
await mongoose.disconnect();
