/* =========================================================
   CONFIG.JS  -  THIS IS THE ONLY FILE YOU NEED TO EDIT
   Change the words, numbers, colors and photos below.
   Keep the quotation marks "" and commas , exactly as they are.
   ========================================================= */
const CONFIG = {

  /* ---------- 1. YOUR RESTAURANT ---------- */
  name: "Mama Ama's Kitchen",
  eyebrow: "Ghanaian kitchen, Osu, Accra",
  tagline: "Home-style Ghanaian cooking. Dine in, take away, or order for delivery.",

  /* ---------- 2. CONTACT ---------- */
  // WhatsApp: country code + number. NO plus, NO spaces, NO leading 0.
  // Example: 024 412 3456  becomes  233244123456
  whatsapp: "233240000000",
  phone: "+233 24 000 0000",
  address: "12 Oxford Street, Osu, Accra",
  deliveryNote: "Delivery across Accra. Pickup available.",
  mapLink: "https://maps.google.com/?q=Oxford+Street+Osu+Accra",
  instagram: "https://instagram.com/yourrestaurant",

  // Optional: paste a Google Maps "Embed a map" link here to show a map.
  // Google Maps > Share > Embed a map > copy ONLY the address inside src="..."
  mapEmbed: "",

  /* ---------- 3. LOOK ---------- */
  currency: "GH₵",
  defaultTheme: "light",       // "light" or "dark" (visitors can switch)
  accent: "#B4492D",           // main brand color. Any hex color, e.g. "#1F7A4D" green
  fontStyle: "classic",        // "classic" (serif headings) or "modern" (clean sans-serif)

  /* ---------- 4. YOUR PHOTOS (all optional) ----------
     1. Put your photo files in the SAME folder as index.html
     2. Type the file name below, e.g. "hero.jpg"
     Leave "" if you have no photo. The site still looks good without one.
     Tip: keep each photo under 300 KB so the site loads fast on phones. */
  heroImage: "",               // wide photo at the top (landscape, about 1600 px wide)
  aboutImage: "",              // photo next to your story (any shape)
  gallery: [                   // extra photos, as many as you like
    // "gallery1.jpg",
    // "gallery2.jpg",
    // "gallery3.jpg",
  ],

  /* ---------- 5. ABOUT ---------- */
  aboutTitle: "Cooked the way it is at home",
  about:
    "Mama Ama's started with one big pot of jollof and a handful of regulars. Ten years later we still cook the same way: fresh ingredients bought each morning, recipes from the family, and nothing rushed. Come and sit down, or send us a message and we will bring it to you.",

  // Up to 3 short facts. Delete the whole list ( stats: [] ) to hide it.
  stats: [
    { value: "10 yrs", label: "In Osu" },
    { value: "30+", label: "Dishes" },
    { value: "7 days", label: "A week" }
  ],

  /* ---------- 6. OPENING HOURS ---------- */
  hours: [
    { day: "Monday to Friday", time: "8:00 am to 9:00 pm" },
    { day: "Saturday", time: "9:00 am to 10:00 pm" },
    { day: "Sunday", time: "12:00 pm to 8:00 pm" }
  ],

  /* ---------- 7. CUSTOMER REVIEWS (optional) ----------
     Use real comments from your customers. Delete the list ( testimonials: [] ) to hide it. */
  testimonials: [
    { quote: "The waakye is exactly how my grandmother made it. We order every Friday.", name: "Efua A." },
    { quote: "Order came ten minutes early and still hot. The tilapia is worth the trip alone.", name: "Kwame O." },
    { quote: "Used them for my office lunch, 20 people, no complaints. Very organised.", name: "Naa D." }
  ],

  /* ---------- 8. MENU ----------
     name:     dish name
     desc:     one short line
     price:    number only, no currency sign
     category: any word. Filter tabs are created automatically.
     image:    photo file name, e.g. "jollof.jpg"  ( "" = no photo )
     popular:  true shows a small "Popular" label
     To add a dish: copy one line, paste it below, change the words.
     To remove a dish: delete its line. */
  items: [
    { name: "Jollof rice with chicken", desc: "Smoky party jollof, grilled chicken, shito and slaw.", price: 60, category: "Rice", image: "", popular: true },
    { name: "Fried rice with chicken", desc: "Vegetable fried rice, crispy chicken, pepper sauce.", price: 60, category: "Rice", image: "" },
    { name: "Waakye special", desc: "Waakye with egg, gari, spaghetti, plantain and stew.", price: 45, category: "Rice", image: "", popular: true },

    { name: "Banku with grilled tilapia", desc: "Whole tilapia, hot banku, pepper and onions.", price: 85, category: "Local dishes", image: "", popular: true },
    { name: "Fufu with light soup", desc: "Pounded fufu with goat meat light soup.", price: 70, category: "Local dishes", image: "" },
    { name: "Red red with plantain", desc: "Black-eyed pea stew, fried ripe plantain, gari.", price: 40, category: "Local dishes", image: "" },

    { name: "Kelewele", desc: "Ginger and pepper spiced plantain with groundnuts.", price: 20, category: "Sides and snacks", image: "" },
    { name: "Meat pie", desc: "Baked daily. Spiced beef in flaky pastry.", price: 15, category: "Sides and snacks", image: "" },

    { name: "Sobolo", desc: "Chilled hibiscus with ginger and cloves.", price: 12, category: "Drinks", image: "" },
    { name: "Fresh pineapple juice", desc: "Pressed to order. No added sugar.", price: 15, category: "Drinks", image: "" }
  ]
};
