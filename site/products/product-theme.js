/* Yum Prum Bakery — Ripe-Style Animated Category & Product Switcher */
(function () {
  const PRODUCTS = [{"slug": "teddy", "name": "Teddy Bear Cake", "code": "D-17", "kind": "Design idea", "category": "Celebration Cakes", "desc": "A pink bow, little paws and a coat of piped buttercream roses.", "marquee": "TEDDY", "craftTitle": "Hand-Piped, Made to Order", "craftCopy": "Velvety buttercream rosettes piped by hand in our DHA Phase 1 kitchen. Custom bow colours & flavours.", "accentStyle": "petals", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #B85B78 0%, #7C324B 42%, #4A1B2C 100%)", "deep": "#4A1B2C", "mid": "#8E3E5B", "accent": "#D66B8B", "canvas": "#F2E6E2", "canvasLight": "#FAF3F0", "typeColor": "#7B2F4B", "ink": "#33141F", "inkSoft": "rgba(51, 20, 31, 0.74)", "crumb1": "#E2839F", "crumb2": "#8C583C", "crumb3": "#D46486", "p1Bg": "#6B422D", "p1Fg": "#FAF1EA", "p2Bg": "#D46486", "p2Fg": "#FFF6F8", "p3Bg": "#D8B9A6", "p3Fg": "#3A1F14", "p4Bg": "#7B2F4B", "p4Fg": "#FCEFF3"}, "pills": [{"key": "fur", "label": "piped rose coat", "badge": "Texture", "title": "Buttercream Rose Coat", "desc": "Hundreds of mini rosette swirls piped by hand to give the teddy its plush, velvety texture.", "m1": ["Piping detail", 96], "m2": ["Sweetness", 72], "note": "Made to order in Lahore"}, {"key": "bow", "label": "blush pink bow", "badge": "Finish", "title": "Hand-Sculpted Pink Bow", "desc": "A soft pastel fondant ribbon bow perched neatly beneath the chin — colour customisable on request.", "m1": ["Customisable", 100], "m2": ["Visual pop", 92], "note": "Any ribbon colour"}, {"key": "sponge", "label": "soft sponge core", "badge": "Base", "title": "Moist Celebration Sponge", "desc": "Baked fresh per order in your preferred flavour — vanilla bean, Belgian chocolate, or red velvet.", "m1": ["Fluffiness", 90], "m2": ["Richness", 80], "note": "Freshly baked"}, {"key": "paws", "label": "fondant paws", "badge": "Detail", "title": "Little Paws & Ears", "desc": "Delicate hand-shaped ears, snout, and paws that turn the cake into a keepsake centerpiece.", "m1": ["Craftsmanship", 95], "m2": ["Kid favourite", 98], "note": "Baby showers & 1st birthdays"}]}, {"slug": "bento", "name": "Bento Cake", "code": "D-01", "kind": "Design idea", "category": "Bento Cakes", "desc": "A small cake with a personal message, packed in our gingham box.", "marquee": "BENTO", "craftTitle": "Petite Cake, Personal Note", "craftCopy": "Packed fresh in our signature orange-gingham box. Share your message and tint on WhatsApp.", "accentStyle": "hearts", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #C95B6B 0%, #8E2F40 42%, #521823 100%)", "deep": "#521823", "mid": "#983547", "accent": "#D86A7A", "canvas": "#F4EAE2", "canvasLight": "#FCF7F2", "typeColor": "#8C2D3E", "ink": "#34141A", "inkSoft": "rgba(52, 20, 26, 0.74)", "crumb1": "#E47A88", "crumb2": "#C9A57C", "crumb3": "#983547", "p1Bg": "#8C2D3E", "p1Fg": "#FFF4F5", "p2Bg": "#D86A7A", "p2Fg": "#FFF8F9", "p3Bg": "#D9C3A9", "p3Fg": "#382214", "p4Bg": "#521823", "p4Fg": "#FBF1F2"}, "pills": [{"key": "size", "label": "4-inch mini", "badge": "Portion", "title": "Just-Right Bento Size", "desc": "A charming 4-inch cake designed for one or two people — ideal for spontaneous celebrations.", "m1": ["Portability", 98], "m2": ["Serves 1-2", 100], "note": "Compact lunchbox size"}, {"key": "note", "label": "custom script", "badge": "Personal", "title": "Hand-Piped Message", "desc": "Share your short note, inside joke, or name in WhatsApp and we pipe it neatly across the top.", "m1": ["Personalisation", 100], "m2": ["Clarity", 94], "note": "English or Urdu notes"}, {"key": "box", "label": "gingham wrap", "badge": "Packaging", "title": "Signature Gingham Box", "desc": "Tucked into a crisp bakery box lined with gingham parchment and ready to hand straight over.", "m1": ["Gift appeal", 96], "m2": ["Protection", 92], "note": "Pickup in DHA Phase 1"}, {"key": "icing", "label": "buttercream", "badge": "Finish", "title": "Smooth Whipped Frosting", "desc": "Light, silky buttercream tinted to match your chosen pastel or bold palette.", "m1": ["Creaminess", 91], "m2": ["Sweetness", 74], "note": "Custom tint available"}]}, {"slug": "vintage", "name": "Vintage Heart Cake", "code": "D-02", "kind": "Design idea", "category": "Celebration Cakes", "desc": "A heart-shaped cake with ruffles and piped borders. Choose a colour for the icing.", "marquee": "VINTAGE", "craftTitle": "Classic Lambeth Piping", "craftCopy": "Ornate buttercream ruffles, pearls, and sculpted heart tiers — tinted in any shade you love.", "accentStyle": "pearls", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #B94869 0%, #7E2240 42%, #480E22 100%)", "deep": "#480E22", "mid": "#8C294A", "accent": "#D45D81", "canvas": "#F3E7E8", "canvasLight": "#FBF4F5", "typeColor": "#7B2140", "ink": "#310E1A", "inkSoft": "rgba(49, 14, 26, 0.74)", "crumb1": "#DF7194", "crumb2": "#C59E9A", "crumb3": "#8C294A", "p1Bg": "#6B1B36", "p1Fg": "#FCEFF3", "p2Bg": "#D45D81", "p2Fg": "#FFF7F9", "p3Bg": "#DFC2C7", "p3Fg": "#381220", "p4Bg": "#480E22", "p4Fg": "#FAF0F3"}, "pills": [{"key": "ruffles", "label": "lambeth frills", "badge": "Piping", "title": "Layered Vintage Ruffles", "desc": "Classic Lambeth-style swags, drop strings, and shell borders piped around every curve of the heart.", "m1": ["Ornate detail", 98], "m2": ["Texture", 90], "note": "Hand-piped to order"}, {"key": "shape", "label": "heart silhouette", "badge": "Form", "title": "Sculpted Heart Tier", "desc": "Crisp heart geometry that frames inscriptions beautifully from overhead photos.", "m1": ["Photogenic", 99], "m2": ["Elegance", 95], "note": "Multiple sizes"}, {"key": "colour", "label": "custom icing", "badge": "Palette", "title": "Your Choice of Tint", "desc": "Available in blush pink, antique cream, pistachio, cherry red, or soft lavender.", "m1": ["Colour range", 100], "m2": ["Finish", 93], "note": "Send a swatch on WhatsApp"}, {"key": "pearls", "label": "sugar pearls", "badge": "Accent", "title": "Edible Pearl Trim", "desc": "Subtle satin sugar pearls tucked along the piping crests for a classic bakery finish.", "m1": ["Delicacy", 92], "m2": ["Sparkle", 84], "note": "Optional bows or cherries"}]}, {"slug": "malt", "name": "Chocolate Malt Cake", "code": "D-03", "kind": "Design idea", "category": "Celebration Cakes", "desc": "A chocolate celebration cake with malt frosting.", "marquee": "MALT", "craftTitle": "Rich Cocoa, Whipped Malt", "craftCopy": "Deep chocolate layers wrapped in silky toasted-malt frosting. Small-batch baked in Lahore.", "accentStyle": "cocoa", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #6E4128 0%, #442415 42%, #241109 100%)", "deep": "#241109", "mid": "#562F1B", "accent": "#A66A3E", "canvas": "#EFE5D8", "canvasLight": "#F8F2EA", "typeColor": "#472515", "ink": "#24120A", "inkSoft": "rgba(36, 18, 10, 0.74)", "crumb1": "#A66A3E", "crumb2": "#3B1F12", "crumb3": "#C49161", "p1Bg": "#3B1F12", "p1Fg": "#F8EFE5", "p2Bg": "#965B33", "p2Fg": "#FFF7F0", "p3Bg": "#CEB08E", "p3Fg": "#2C160B", "p4Bg": "#5A331E", "p4Fg": "#FAF1E8"}, "pills": [{"key": "malt", "label": "roasted malt", "badge": "Signature", "title": "Whipped Malt Frosting", "desc": "Silky chocolate-malt buttercream infused with toasted malted barley for nostalgic depth.", "m1": ["Malt warmth", 95], "m2": ["Creaminess", 94], "note": "House favourite"}, {"key": "cocoa", "label": "dark cocoa", "badge": "Sponge", "title": "Fudgy Cocoa Layers", "desc": "Deep Dutch-processed chocolate sponge that stays tender and rich from first slice to last.", "m1": ["Cocoa intensity", 92], "m2": ["Moisture", 94], "note": "Small-batch baked"}, {"key": "crunch", "label": "malt crunch", "badge": "Finish", "title": "Crisp Malt Accents", "desc": "Finished with chocolate curls and malted crisp touches that balance the soft frosting.", "m1": ["Crunch contrast", 88], "m2": ["Indulgence", 95], "note": "Customisable topping"}, {"key": "drip", "label": "silk ganache", "badge": "Glaze", "title": "Glossy Cocoa Finish", "desc": "Smooth chocolate ganache accents that hold clean slices for birthdays and dinner parties.", "m1": ["Gloss", 90], "m2": ["Richness", 93], "note": "Serve slightly chilled"}]}, {"slug": "rose", "name": "Rose Cake", "code": "YP-01", "kind": "Bakery photo", "category": "Celebration Cakes", "desc": "Red buttercream roses around a pink cake.", "marquee": "ROSE", "craftTitle": "Crimson Petals, Blush Coat", "craftCopy": "Hand-piped red buttercream roses crowning a smooth pastel pink cake. Real Yum Prum bake.", "accentStyle": "petals", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #B51B3A 0%, #7C0F26 42%, #470715 100%)", "deep": "#470715", "mid": "#8D132C", "accent": "#D62D4F", "canvas": "#F4E5E7", "canvasLight": "#FCF4F5", "typeColor": "#7E1027", "ink": "#2F0A12", "inkSoft": "rgba(47, 10, 18, 0.74)", "crumb1": "#D62D4F", "crumb2": "#466B3F", "crumb3": "#E58B9D", "p1Bg": "#9E1632", "p1Fg": "#FFF5F7", "p2Bg": "#DF8297", "p2Fg": "#380A16", "p3Bg": "#496B42", "p3Fg": "#F3FAF1", "p4Bg": "#5A0D1E", "p4Fg": "#FCEFF2"}, "pills": [{"key": "roses", "label": "red roses", "badge": "Floral", "title": "Hand-Piped Red Roses", "desc": "Each crimson rose is piped petal by petal in rich buttercream and arranged in a lush crown.", "m1": ["Floral craft", 98], "m2": ["Bold colour", 96], "note": "Real Yum Prum bake"}, {"key": "blush", "label": "pink coat", "badge": "Base", "title": "Soft Blush Frosting", "desc": "A smooth pastel pink buttercream canvas that lets the deep red petals pop.", "m1": ["Smoothness", 94], "m2": ["Contrast", 95], "note": "Custom pastel tones"}, {"key": "leaves", "label": "botanical trim", "badge": "Detail", "title": "Piped Foliage Accents", "desc": "Delicate sage-green buttercream leaves tucked between blooms for a garden-fresh look.", "m1": ["Detail", 90], "m2": ["Balance", 92], "note": "Hand-tinted buttercream"}, {"key": "occasion", "label": "bakery photo", "badge": "Signature", "title": "Proven Studio Design", "desc": "Photographed straight from our DHA Phase 1 kitchen — ready to recreate for anniversaries or birthdays.", "m1": ["Gift impact", 97], "m2": ["Custom note", 100], "note": "Code YP-01"}]}, {"slug": "birthday", "name": "Birthday Cake", "code": "D-04", "kind": "Design idea", "category": "Celebration Cakes", "desc": "A custom birthday design with your choice of colour and message.", "marquee": "BIRTHDAY", "craftTitle": "Built for Your Celebration", "craftCopy": "Custom colours, milestone ages, and your choice of sponge — baked fresh for pickup or delivery.", "accentStyle": "confetti", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #D46A56 0%, #983F32 42%, #5A211A 100%)", "deep": "#5A211A", "mid": "#A44638", "accent": "#E6826A", "canvas": "#F5EBE1", "canvasLight": "#FCF6F0", "typeColor": "#963E31", "ink": "#351712", "inkSoft": "rgba(53, 23, 18, 0.74)", "crumb1": "#E6826A", "crumb2": "#E0B354", "crumb3": "#739E82", "p1Bg": "#A44638", "p1Fg": "#FFF6F4", "p2Bg": "#DF9B3B", "p2Fg": "#2F1D06", "p3Bg": "#6B967A", "p3Fg": "#F5FBF7", "p4Bg": "#5A211A", "p4Fg": "#FAF0EC"}, "pills": [{"key": "palette", "label": "custom colours", "badge": "Theme", "title": "Tailored Colour Palette", "desc": "Match the birthday vibe — warm sunset corals, pastel confetti, or bold monochrome.", "m1": ["Flexibility", 100], "m2": ["Festive look", 95], "note": "Share your moodboard"}, {"key": "script", "label": "name & age", "badge": "Personal", "title": "Clean Piped Inscription", "desc": "Sharp, legible lettering for names, milestone ages, or playful birthday wishes.", "m1": ["Legibility", 96], "m2": ["Custom fit", 100], "note": "Any short message"}, {"key": "flavours", "label": "choice of sponge", "badge": "Inside", "title": "Pick Your Inside Flavour", "desc": "Pair the exterior design with chocolate fudge, vanilla berry, lotus, or coffee walnut.", "m1": ["Variety", 96], "m2": ["Freshness", 98], "note": "Baked to order"}, {"key": "sizes", "label": "party sizes", "badge": "Servings", "title": "Scaled for Your Table", "desc": "From intimate family dinners to bigger gatherings — tell us your guest count on WhatsApp.", "m1": ["Scalability", 95], "m2": ["Ease", 94], "note": "Quote on request"}]}, {"slug": "anniversary", "name": "Anniversary Cake", "code": "YP-04", "kind": "Bakery photo", "category": "Celebration Cakes", "desc": "Mark a special date with a heart cake and a calendar design.", "marquee": "CALENDAR", "craftTitle": "Your Date, Circled in Love", "craftCopy": "A hand-piped calendar grid marking your exact anniversary day on a soft heart cake.", "accentStyle": "hearts", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #A62B47 0%, #6F182D 42%, #3E0B18 100%)", "deep": "#3E0B18", "mid": "#7D1D34", "accent": "#C94462", "canvas": "#F4E9E6", "canvasLight": "#FCF6F4", "typeColor": "#721A2F", "ink": "#2C0D15", "inkSoft": "rgba(44, 13, 21, 0.74)", "crumb1": "#C94462", "crumb2": "#C9A17A", "crumb3": "#7D1D34", "p1Bg": "#7D1D34", "p1Fg": "#FFF4F6", "p2Bg": "#C94462", "p2Fg": "#FFF7F8", "p3Bg": "#D9C3B4", "p3Fg": "#33161C", "p4Bg": "#3E0B18", "p4Fg": "#FAF0F2"}, "pills": [{"key": "calendar", "label": "month grid", "badge": "Feature", "title": "Hand-Piped Calendar Grid", "desc": "The exact month of your milestone piped cleanly across the top with your special day circled in a heart.", "m1": ["Precision", 97], "m2": ["Sentiment", 100], "note": "Any month & date"}, {"key": "heart", "label": "heart cake", "badge": "Form", "title": "Soft Heart Silhouette", "desc": "Framed with delicate piping along the rim so the calendar grid reads clearly from above.", "m1": ["Elegance", 96], "m2": ["Photo ready", 99], "note": "Real Yum Prum bake"}, {"key": "initials", "label": "couple initials", "badge": "Custom", "title": "Initials or Year", "desc": "Add couple initials, anniversary year, or a subtle side note to personalise it further.", "m1": ["Personal touch", 100], "m2": ["Clarity", 94], "note": "Code YP-04"}, {"key": "flavour", "label": "signature sponge", "badge": "Taste", "title": "Rich Celebration Filling", "desc": "Paired with your favourite Yum Prum sponge and creamy buttercream or chocolate ganache.", "m1": ["Richness", 91], "m2": ["Softness", 93], "note": "Made fresh in Lahore"}]}, {"slug": "illustrated", "name": "Illustrated Cakes", "code": "YP-02", "kind": "Bakery photo", "category": "Celebration Cakes", "desc": "Personalised cake portraits and piped illustrations. Send a reference in the chat.", "marquee": "PORTRAIT", "craftTitle": "Edible Buttercream Art", "craftCopy": "Send a photo or sketch on WhatsApp and we hand-pipe your personalised portrait onto the cake.", "accentStyle": "stars", "theme": {"bgRadial": "radial-gradient(circle at 46% 36%, #FFF9E8 0%, #F4E4BE 48%, #D9BE8A 100%)", "deep": "#4A3018", "mid": "#7A542E", "accent": "#C99652", "canvas": "#FAF3E4", "canvasLight": "#FFFBF2", "typeColor": "#4A3018", "ink": "#3B2412", "inkSoft": "rgba(59, 36, 18, 0.78)", "crumb1": "#E5C687", "crumb2": "#D98A6C", "crumb3": "#F6E8C8", "p1Bg": "#4A3018", "p1Fg": "#FFF8EC", "p2Bg": "#C98552", "p2Fg": "#FFF9F2", "p3Bg": "#E6D2A8", "p3Fg": "#3B2412", "p4Bg": "#6B4522", "p4Fg": "#FFF8EC"}, "pills": [{"key": "art", "label": "piped artwork", "badge": "Craft", "title": "Freehand Buttercream Art", "desc": "Characters, pets, couple portraits, or comic doodles piped directly onto a smooth buttercream canvas.", "m1": ["Artistry", 99], "m2": ["Uniqueness", 100], "note": "Send a photo reference"}, {"key": "line", "label": "fine linework", "badge": "Detail", "title": "Crisp Outline Piping", "desc": "Fine-tip chocolate or tinted icing outlines give every illustration storybook charm.", "m1": ["Precision", 96], "m2": ["Charm", 98], "note": "Real Yum Prum bake"}, {"key": "palette", "label": "artist palette", "badge": "Colour", "title": "Custom-Mixed Shades", "desc": "Every tint is hand-mixed in small bowls to match your reference illustration.", "m1": ["Colour match", 94], "m2": ["Vibrancy", 92], "note": "Code YP-02"}, {"key": "notice", "label": "advance order", "badge": "Planning", "title": "Book Early for Portraits", "desc": "Illustrated pieces take extra studio time — message us on WhatsApp a few days ahead.", "m1": ["Care time", 98], "m2": ["Wow factor", 100], "note": "Quote via WhatsApp"}]}, {"slug": "graduation", "name": "Graduation Cake", "code": "D-05", "kind": "Design idea", "category": "Celebration Cakes", "desc": "Celebrate a new graduate with a cap and a message in their school colours.", "marquee": "GRADUATE", "craftTitle": "Class Colours & Cap Topper", "craftCopy": "Handmade mortarboard cap, gold tassel, and custom degree script in your school palette.", "accentStyle": "stars", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #29466E 0%, #192E4D 42%, #0E1B30 100%)", "deep": "#0E1B30", "mid": "#1F395E", "accent": "#C99A3B", "canvas": "#EFECE4", "canvasLight": "#F9F7F2", "typeColor": "#1A3254", "ink": "#131F30", "inkSoft": "rgba(19, 31, 48, 0.74)", "crumb1": "#C99A3B", "crumb2": "#29466E", "crumb3": "#9B7B32", "p1Bg": "#1A3254", "p1Fg": "#F4F7FC", "p2Bg": "#C99A3B", "p2Fg": "#241905", "p3Bg": "#C9C2B3", "p3Fg": "#1C2430", "p4Bg": "#0E1B30", "p4Fg": "#F2F5FA"}, "pills": [{"key": "cap", "label": "grad cap topper", "badge": "Centerpiece", "title": "Sculpted Mortarboard & Tassel", "desc": "A crisp handmade graduation cap with a draped gold tassel crowning the cake.", "m1": ["Presence", 97], "m2": ["Detail", 95], "note": "Custom tassel colour"}, {"key": "colours", "label": "school colours", "badge": "Theme", "title": "University & School Palette", "desc": "Tailor the piping, stripes, and accents to match their university or degree colours.", "m1": ["Customisation", 100], "m2": ["Polish", 94], "note": "Share your crest/colours"}, {"key": "scroll", "label": "diploma accent", "badge": "Finish", "title": "Degree & Name Script", "desc": "Include their name, degree title, and graduation year cleanly piped across the front or top.", "m1": ["Personalisation", 100], "m2": ["Clarity", 96], "note": "Code D-05"}, {"key": "table", "label": "family-sized", "badge": "Servings", "title": "Built for Grad Dinners", "desc": "Sized for intimate family toasts or full celebration tables with your choice of sponge.", "m1": ["Shareability", 95], "m2": ["Taste", 94], "note": "Pickup in DHA Phase 1"}]}, {"slug": "eid", "name": "Eid Bento", "code": "D-06", "kind": "Design idea", "category": "Bento Cakes", "desc": "A seasonal crescent design for Eid. Enquire about the next collection.", "marquee": "EID", "craftTitle": "Gilded Crescent Collection", "craftCopy": "Seasonal Eid bento styled with crescent moon & stars. Reserve early ahead of Eid.", "accentStyle": "stars", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #246853 0%, #154537 42%, #0B2820 100%)", "deep": "#0B2820", "mid": "#1A5241", "accent": "#C9A14A", "canvas": "#EFECE2", "canvasLight": "#F9F7F0", "typeColor": "#144435", "ink": "#102820", "inkSoft": "rgba(16, 40, 32, 0.74)", "crumb1": "#C9A14A", "crumb2": "#246853", "crumb3": "#DEC07B", "p1Bg": "#144435", "p1Fg": "#F2FAF7", "p2Bg": "#C9A14A", "p2Fg": "#241B07", "p3Bg": "#D6CEB8", "p3Fg": "#1B2E26", "p4Bg": "#0B2820", "p4Fg": "#EFF7F4"}, "pills": [{"key": "moon", "label": "crescent motif", "badge": "Seasonal", "title": "Gilded Crescent & Stars", "desc": "Delicate piped crescent moon and star accents inspired by festive Eid nights.", "m1": ["Festive charm", 98], "m2": ["Elegance", 96], "note": "Seasonal collection"}, {"key": "greeting", "label": "eid mubarak", "badge": "Script", "title": "Calligraphy Greeting", "desc": "Clean Eid Mubarak lettering in gold-tinted or ivory buttercream.", "m1": ["Clarity", 96], "m2": ["Gift appeal", 99], "note": "Custom family name option"}, {"key": "gift", "label": "eidi gift box", "badge": "Packaging", "title": "Ready for Eid Visits", "desc": "Neatly boxed as a thoughtful sweet gift for hosts, friends, and neighbours.", "m1": ["Portability", 98], "m2": ["Presentation", 97], "note": "Pre-order recommended"}, {"key": "collection", "label": "limited drops", "badge": "Notice", "title": "Next Eid Collection", "desc": "Message us on WhatsApp to reserve slots ahead of Eid-ul-Fitr or Eid-ul-Adha.", "m1": ["Exclusivity", 94], "m2": ["Freshness", 98], "note": "Code D-06"}]}, {"slug": "farewell", "name": "Farewell Bento", "code": "D-07", "kind": "Design idea", "category": "Bento Cakes", "desc": "A little farewell cake with a note for the next adventure.", "marquee": "FAREWELL", "craftTitle": "Sweet Send-Off in a Box", "craftCopy": "A thoughtful mini cake with your parting note and travel doodles — easy to carry anywhere.", "accentStyle": "stars", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #48799B 0%, #2D5370 42%, #193246 100%)", "deep": "#193246", "mid": "#356080", "accent": "#D49354", "canvas": "#F0ECE4", "canvasLight": "#FAF7F2", "typeColor": "#2A506D", "ink": "#162836", "inkSoft": "rgba(22, 40, 54, 0.74)", "crumb1": "#6FA2C4", "crumb2": "#D49354", "crumb3": "#356080", "p1Bg": "#2A506D", "p1Fg": "#F3F8FC", "p2Bg": "#D49354", "p2Fg": "#2A1808", "p3Bg": "#C9D4DC", "p3Fg": "#1B2E3D", "p4Bg": "#193246", "p4Fg": "#EFF5FA"}, "pills": [{"key": "note", "label": "send-off note", "badge": "Personal", "title": "Your Parting Message", "desc": "Write a cheeky office goodbye, safe-travels wish, or destination city right on top.", "m1": ["Sentiment", 99], "m2": ["Custom text", 100], "note": "Code D-07"}, {"key": "motif", "label": "travel accents", "badge": "Design", "title": "Mini Flight & Cloud Doodles", "desc": "Subtle paper-plane, clouds, or tiny heart doodles piped in soft sky tones.", "m1": ["Charm", 96], "m2": ["Detail", 92], "note": "Customisable doodle"}, {"key": "desk", "label": "office-friendly", "badge": "Size", "title": "Easy Desk-Side Surprise", "desc": "Compact bento box size that travels smoothly to team lunches or airport farewells.", "m1": ["Portability", 98], "m2": ["Surprise factor", 95], "note": "Gingham box included"}, {"key": "flavour", "label": "comfort sponge", "badge": "Taste", "title": "Freshly Baked Comfort", "desc": "Soft vanilla, chocolate, or coffee sponge layered with light buttercream.", "m1": ["Softness", 93], "m2": ["Balance", 91], "note": "Made to order"}]}, {"slug": "heart", "name": "Heart Bento", "code": "YP-03", "kind": "Bakery photo", "category": "Bento Cakes", "desc": "A red mini cake with tiny hearts and a message in white icing.", "marquee": "HEART", "craftTitle": "Bold Red, Crisp White Script", "craftCopy": "Saturated crimson buttercream dotted with tiny hearts and your message in clean white icing.", "accentStyle": "hearts", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #C91D35 0%, #8E1124 42%, #520813 100%)", "deep": "#520813", "mid": "#9E1429", "accent": "#E6374F", "canvas": "#F4E8E6", "canvasLight": "#FCF5F4", "typeColor": "#8C1124", "ink": "#310910", "inkSoft": "rgba(49, 9, 16, 0.74)", "crumb1": "#E6374F", "crumb2": "#FAF0EE", "crumb3": "#9E1429", "p1Bg": "#9E1429", "p1Fg": "#FFF5F6", "p2Bg": "#E6374F", "p2Fg": "#FFF8F9", "p3Bg": "#E6C7C9", "p3Fg": "#3A0C14", "p4Bg": "#520813", "p4Fg": "#FCEFF1"}, "pills": [{"key": "red", "label": "rich red coat", "badge": "Colour", "title": "Vibrant Crimson Icing", "desc": "Deep, saturated red buttercream smoothed cleanly over a petite bento cake.", "m1": ["Colour pop", 99], "m2": ["Smoothness", 94], "note": "Real Yum Prum bake"}, {"key": "hearts", "label": "tiny hearts", "badge": "Detail", "title": "Scattered Mini Hearts", "desc": "Playful white and blush mini hearts piped neatly around your centre message.", "m1": ["Cuteness", 98], "m2": ["Precision", 95], "note": "Code YP-03"}, {"key": "script", "label": "white script", "badge": "Message", "title": "Crisp White Lettering", "desc": "High-contrast white icing inscription that stands out cleanly against the red base.", "m1": ["Readability", 98], "m2": ["Custom note", 100], "note": "Any short phrase"}, {"key": "gift", "label": "date-night mini", "badge": "Portion", "title": "Made for Sharing", "desc": "Two forks, one box — ideal for date nights, Valentine's, or just-because surprises.", "m1": ["Romance", 97], "m2": ["Convenience", 96], "note": "DHA Phase 1 pickup"}]}, {"slug": "buttercream", "name": "Buttercream Cake", "code": "YP-05", "kind": "Bakery photo", "category": "Celebration Cakes", "desc": "Classic piping with a short inscription. Choose your icing colour.", "marquee": "CLASSIC", "craftTitle": "Timeless Bakery Piping", "craftCopy": "Airy whipped buttercream with clean shell borders and a short custom inscription.", "accentStyle": "pearls", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #B58552 0%, #7D552E 42%, #472E16 100%)", "deep": "#472E16", "mid": "#8C6136", "accent": "#D4A36A", "canvas": "#F4EDE2", "canvasLight": "#FCF8F2", "typeColor": "#7A522B", "ink": "#2E1E0F", "inkSoft": "rgba(46, 30, 15, 0.74)", "crumb1": "#D4A36A", "crumb2": "#8C6136", "crumb3": "#E2C39A", "p1Bg": "#6E4925", "p1Fg": "#FAF4EC", "p2Bg": "#C9965B", "p2Fg": "#2B1B0A", "p3Bg": "#DFCEB6", "p3Fg": "#332210", "p4Bg": "#472E16", "p4Fg": "#F8F1E7"}, "pills": [{"key": "piping", "label": "classic border", "badge": "Craft", "title": "Timeless Shell Piping", "desc": "Balanced top and base buttercream borders that never go out of style.", "m1": ["Clean finish", 96], "m2": ["Elegance", 94], "note": "Real Yum Prum bake"}, {"key": "frosting", "label": "whipped butter", "badge": "Texture", "title": "Silky Bakery Buttercream", "desc": "Whipped until airy and smooth with a balanced sweetness that lets the sponge shine.", "m1": ["Airiness", 94], "m2": ["Sweetness", 72], "note": "Code YP-05"}, {"key": "tint", "label": "any shade", "badge": "Custom", "title": "Pick Your Icing Colour", "desc": "Keep it warm ivory or tint to sage, butter yellow, dusty blue, or blush.", "m1": ["Versatility", 100], "m2": ["Subtlety", 92], "note": "Custom colour match"}, {"key": "script", "label": "short note", "badge": "Personal", "title": "Minimal Centre Script", "desc": "Generous breathing room around a concise, neatly piped celebration message.", "m1": ["Minimalism", 97], "m2": ["Clarity", 96], "note": "Made to order"}]}, {"slug": "cupcakes", "name": "Cupcakes", "code": "D-09", "kind": "Design idea", "category": "Desserts", "desc": "Piped cupcakes for a party or a small gift. Ask about box sizes.", "marquee": "CUPCAKES", "craftTitle": "Tall Swirls, Party Boxes", "craftCopy": "Cloud-soft buttercream peaks over moist small-batch sponge. Ask about boxes of 6 or 12.", "accentStyle": "confetti", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #C96582 0%, #8E3752 42%, #521B2D 100%)", "deep": "#521B2D", "mid": "#9C3F5C", "accent": "#E0849E", "canvas": "#F4EAE8", "canvasLight": "#FCF6F5", "typeColor": "#87334E", "ink": "#33121D", "inkSoft": "rgba(51, 18, 29, 0.74)", "crumb1": "#E0849E", "crumb2": "#E0BA74", "crumb3": "#9C3F5C", "p1Bg": "#87334E", "p1Fg": "#FFF5F7", "p2Bg": "#DF829C", "p2Fg": "#38111E", "p3Bg": "#E4CFAF", "p3Fg": "#362510", "p4Bg": "#521B2D", "p4Fg": "#FCEFF3"}, "pills": [{"key": "swirl", "label": "tall swirl", "badge": "Frosting", "title": "Signature Buttercream Swirl", "desc": "Generous, cloud-soft frosting peaks piped high over every single cupcake.", "m1": ["Frosting ratio", 92], "m2": ["Visual pop", 95], "note": "Custom swirl colours"}, {"key": "crumb", "label": "tender crumb", "badge": "Bake", "title": "Fresh Small-Batch Sponge", "desc": "Soft vanilla, double chocolate, or red velvet bases baked fresh before pickup.", "m1": ["Fluffiness", 96], "m2": ["Moisture", 94], "note": "Zero preservatives"}, {"key": "boxes", "label": "box of 6 or 12", "badge": "Sizing", "title": "Flexible Party Boxes", "desc": "Available in neat gift boxes of 6, 12, or larger event assortments on request.", "m1": ["Shareability", 99], "m2": ["Gift ready", 96], "note": "Code D-09"}, {"key": "toppings", "label": "sprinkle finish", "badge": "Detail", "title": "Themed Toppers & Pearls", "desc": "Dress them up with edible pearls, floral piping, or matching party colours.", "m1": ["Customisation", 98], "m2": ["Fun factor", 96], "note": "Ask on WhatsApp"}]}, {"slug": "eclairs", "name": "Éclairs", "code": "D-10", "kind": "Design idea", "category": "Desserts", "desc": "Chocolate-topped choux pastries. Ask about fillings.", "marquee": "ECLAIRS", "craftTitle": "Crisp Choux, Silky Cream", "craftCopy": "Golden choux pastry filled with velvety pastry cream and dipped in glossy dark chocolate.", "accentStyle": "cocoa", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #6B3D24 0%, #422212 42%, #231007 100%)", "deep": "#231007", "mid": "#542C17", "accent": "#C98B4B", "canvas": "#F2E9DC", "canvasLight": "#FAF5EC", "typeColor": "#452312", "ink": "#241208", "inkSoft": "rgba(36, 18, 8, 0.74)", "crumb1": "#C98B4B", "crumb2": "#3A1C0E", "crumb3": "#E2BC84", "p1Bg": "#3A1C0E", "p1Fg": "#FAF2E8", "p2Bg": "#C98B4B", "p2Fg": "#291605", "p3Bg": "#E6D2B2", "p3Fg": "#301E0A", "p4Bg": "#5A301A", "p4Fg": "#FAF3EA"}, "pills": [{"key": "choux", "label": "pâte à choux", "badge": "Pastry", "title": "Light Golden Choux Shell", "desc": "Baked until hollow, golden, and delicately crisp on the outside with a tender interior.", "m1": ["Airiness", 95], "m2": ["Crisp edge", 90], "note": "Baked fresh per batch"}, {"key": "filling", "label": "pastry cream", "badge": "Core", "title": "Velvety Crème Pâtissière", "desc": "Piped generously to the edges — ask about vanilla bean, chocolate, or coffee cream fillings.", "m1": ["Creaminess", 98], "m2": ["Richness", 90], "note": "Ask for weekly fillings"}, {"key": "glaze", "label": "dark glaze", "badge": "Finish", "title": "Mirror Chocolate Dip", "desc": "Dipped by hand in glossy dark chocolate glaze that sets with a clean satin sheen.", "m1": ["Gloss", 96], "m2": ["Cocoa depth", 92], "note": "Code D-10"}, {"key": "serve", "label": "serve chilled", "badge": "Tip", "title": "Best Enjoyed Cool", "desc": "Keep refrigerated until tea time for the cleanest bite between crisp glaze and cool cream.", "m1": ["Tea pairing", 97], "m2": ["Elegance", 95], "note": "Boxed to order"}]}, {"slug": "cookies", "name": "Cookies", "code": "D-11", "kind": "Design idea", "category": "Desserts", "desc": "Ask for the cookie flavours available this week.", "marquee": "COOKIES", "craftTitle": "Golden Edge, Gooey Centre", "craftCopy": "Small-batch brown-butter cookies loaded with melting chunks. Ask for this week's flavours.", "accentStyle": "cocoa", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #A66534 0%, #6E3E1C 42%, #3D200C 100%)", "deep": "#3D200C", "mid": "#7D4922", "accent": "#D4924E", "canvas": "#F3EADF", "canvasLight": "#FBF6EE", "typeColor": "#6B3C1B", "ink": "#2C1709", "inkSoft": "rgba(44, 23, 9, 0.74)", "crumb1": "#D4924E", "crumb2": "#4A2711", "crumb3": "#B87A42", "p1Bg": "#4A2711", "p1Fg": "#FAF2E8", "p2Bg": "#C98542", "p2Fg": "#291605", "p3Bg": "#DEC4A4", "p3Fg": "#331D0B", "p4Bg": "#7D4922", "p4Fg": "#FAF3EA"}, "pills": [{"key": "chunks", "label": "chocolate chunks", "badge": "Inside", "title": "Generous Chocolate Pools", "desc": "Chopped chocolate chunks that melt into glossy pockets across every cookie.", "m1": ["Gooey factor", 97], "m2": ["Richness", 91], "note": "Warm 10s before eating"}, {"key": "butter", "label": "brown butter", "badge": "Flavour", "title": "Toasted Butter Notes", "desc": "Caramelised brown-sugar and butter dough with a crisp golden rim and chewy centre.", "m1": ["Chewiness", 96], "m2": ["Aroma", 95], "note": "Small-batch dough"}, {"key": "weekly", "label": "weekly line-up", "badge": "Menu", "title": "Rotating Weekly Flavours", "desc": "Message us on WhatsApp to see which flavours are coming out of the oven this week.", "m1": ["Variety", 94], "m2": ["Freshness", 99], "note": "Code D-11"}, {"key": "gift", "label": "share boxes", "badge": "Packing", "title": "Neat Cookie Boxes", "desc": "Packed warm-safe for coffee mornings, office treats, or weekend gifting.", "m1": ["Gift appeal", 93], "m2": ["Coffee match", 98], "note": "DHA Phase 1 pickup"}]}, {"slug": "brownies", "name": "Brownies", "code": "D-12", "kind": "Design idea", "category": "Desserts", "desc": "Chocolate brownies to share or give as a gift.", "marquee": "BROWNIES", "craftTitle": "Crinkle Top, Deep Fudge", "craftCopy": "Rich dark-chocolate brownies cut into generous squares for gifting or sharing.", "accentStyle": "cocoa", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #592C1D 0%, #381910 42%, #1E0C07 100%)", "deep": "#1E0C07", "mid": "#4A2317", "accent": "#9C5538", "canvas": "#EFE6DD", "canvasLight": "#F8F3EC", "typeColor": "#3C1B11", "ink": "#210E09", "inkSoft": "rgba(33, 14, 9, 0.74)", "crumb1": "#9C5538", "crumb2": "#2E130B", "crumb3": "#C48A69", "p1Bg": "#2E130B", "p1Fg": "#FAF1E9", "p2Bg": "#8C4A30", "p2Fg": "#FFF6F0", "p3Bg": "#CFB29E", "p3Fg": "#2B140C", "p4Bg": "#4A2317", "p4Fg": "#FAF2EB"}, "pills": [{"key": "crinkle", "label": "paper crinkle", "badge": "Top", "title": "Glossy Crinkle Crust", "desc": "That unmistakable papery, crackly top layer that shatters gently into rich fudge beneath.", "m1": ["Crinkle sheen", 97], "m2": ["Texture", 96], "note": "Baked in small trays"}, {"key": "fudge", "label": "dense fudge", "badge": "Core", "title": "Melt-in-Mouth Centre", "desc": "Deep dark-chocolate batter with zero cakey dryness — pure, silky brownie density.", "m1": ["Fudginess", 99], "m2": ["Cocoa depth", 96], "note": "Code D-12"}, {"key": "share", "label": "gift squares", "badge": "Portion", "title": "Clean-Cut Sharing Boxes", "desc": "Trimmed into generous squares and boxed neatly for dinner hosts or dessert tables.", "m1": ["Gift ready", 95], "m2": ["Crowd pleaser", 99], "note": "Ask about box counts"}, {"key": "pair", "label": "warm or chilled", "badge": "Serving", "title": "Great Two Ways", "desc": "Enjoy chilled for truffle-like bite, or warm slightly alongside vanilla ice cream or coffee.", "m1": ["Versatility", 95], "m2": ["Indulgence", 98], "note": "DHA Phase 1 pickup"}]}, {"slug": "banana", "name": "Banana Bread", "code": "D-13", "kind": "Design idea", "category": "Desserts", "desc": "Ask when the next batch of banana bread will be ready.", "marquee": "BANANA", "craftTitle": "Fragrant Homestyle Loaf", "craftCopy": "Caramelised ripe-banana loaf with a tender crumb. Message us for the next oven batch.", "accentStyle": "cocoa", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #A67332 0%, #6E4A1C 42%, #3D270D 100%)", "deep": "#3D270D", "mid": "#7D5521", "accent": "#D4A14E", "canvas": "#F4EDE0", "canvasLight": "#FCF7EE", "typeColor": "#6B471A", "ink": "#2C1C09", "inkSoft": "rgba(44, 28, 9, 0.74)", "crumb1": "#D4A14E", "crumb2": "#6E4A1C", "crumb3": "#DEC082", "p1Bg": "#5A3B15", "p1Fg": "#FAF4E8", "p2Bg": "#C99442", "p2Fg": "#291A06", "p3Bg": "#DFCBA4", "p3Fg": "#30200B", "p4Bg": "#3D270D", "p4Fg": "#F8F2E6"}, "pills": [{"key": "ripe", "label": "ripe bananas", "badge": "Flavour", "title": "Naturally Sweet Ripe Bananas", "desc": "Baked with spotty, caramelized bananas for deep aroma and an irresistibly moist crumb.", "m1": ["Moisture", 97], "m2": ["Natural sweet", 86], "note": "Small-batch loaves"}, {"key": "crust", "label": "golden dome", "badge": "Bake", "title": "Caramelised Bakery Crust", "desc": "Tall, split-top loaf with toasted edges that slice cleanly for morning tea or coffee.", "m1": ["Aroma", 96], "m2": ["Sliceability", 94], "note": "Code D-13"}, {"key": "addons", "label": "walnut or choco", "badge": "Options", "title": "Optional Mix-Ins", "desc": "Ask about toasted walnuts or dark chocolate chunks in the upcoming batch.", "m1": ["Customisable", 90], "m2": ["Comfort", 98], "note": "Check weekly schedule"}, {"key": "batch", "label": "fresh batches", "badge": "Schedule", "title": "Reserve Next Oven Drop", "desc": "Message us on WhatsApp to find out when the next warm batch is scheduled.", "m1": ["Freshness", 99], "m2": ["Tea pairing", 98], "note": "Pickup in DHA Phase 1"}]}, {"slug": "treats", "name": "Treat Box", "code": "D-14", "kind": "Design idea", "category": "Gifts", "desc": "A mix of baked treats. Tell us your preferences and budget.", "marquee": "TREATS", "craftTitle": "Curated to Your Budget", "craftCopy": "A ribboned gift box mixing brownies, cookies, cupcakes, and pastries tailored to your picks.", "accentStyle": "confetti", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #B55464 0%, #7C2F3E 42%, #471721 100%)", "deep": "#471721", "mid": "#8C3848", "accent": "#D67A6E", "canvas": "#F4EAE2", "canvasLight": "#FCF6F0", "typeColor": "#7A2D3C", "ink": "#311218", "inkSoft": "rgba(49, 18, 24, 0.74)", "crumb1": "#D67A6E", "crumb2": "#C99A5B", "crumb3": "#8C3848", "p1Bg": "#7A2D3C", "p1Fg": "#FFF5F6", "p2Bg": "#D67A6E", "p2Fg": "#2E120F", "p3Bg": "#DFC6AC", "p3Fg": "#332011", "p4Bg": "#471721", "p4Fg": "#FAF0F2"}, "pills": [{"key": "mix", "label": "curated mix", "badge": "Assortment", "title": "Best of the Oven", "desc": "Combine brownies, cookies, cupcakes, or mini pastries in one abundant presentation box.", "m1": ["Variety", 99], "m2": ["Crowd appeal", 98], "note": "Tailored to your picks"}, {"key": "budget", "label": "your budget", "badge": "Flexible", "title": "Built Around Your Budget", "desc": "Tell us who it is for and your target spend on WhatsApp — we curate the balance.", "m1": ["Flexibility", 100], "m2": ["Value", 95], "note": "Code D-14"}, {"key": "wrap", "label": "ribbon finish", "badge": "Gift", "title": "Ribboned Bakery Box", "desc": "Lined neatly with parchment and finished with a satin ribbon and optional gift note.", "m1": ["Presentation", 97], "m2": ["Gift ready", 99], "note": "Handwritten card option"}, {"key": "events", "label": "corporate & home", "badge": "Occasions", "title": "Great for Hosting & Offices", "desc": "Works seamlessly for thank-you gifts, bridal favors, team milestones, or tea parties.", "m1": ["Versatility", 98], "m2": ["Ease", 96], "note": "DHA Phase 1 pickup"}]}, {"slug": "basket", "name": "Rustic Basket", "code": "D-15", "kind": "Design idea", "category": "Gifts", "desc": "A gift basket with a personal touch. Ask about flowers, treats and seasonal Eid baskets.", "marquee": "BASKET", "craftTitle": "Woven Hamper & Florals", "craftCopy": "A rustic keepsake basket packed with fresh bakes, seasonal blooms, and a personal card.", "accentStyle": "petals", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #5C784E 0%, #3B5232 42%, #202E1B 100%)", "deep": "#202E1B", "mid": "#46613B", "accent": "#C98D54", "canvas": "#F2EDE3", "canvasLight": "#FAF7F0", "typeColor": "#395030", "ink": "#1C2618", "inkSoft": "rgba(28, 38, 24, 0.74)", "crumb1": "#C98D54", "crumb2": "#5C784E", "crumb3": "#D4A876", "p1Bg": "#395030", "p1Fg": "#F4FAF1", "p2Bg": "#C98D54", "p2Fg": "#2B1A08", "p3Bg": "#DDD0B8", "p3Fg": "#2C2314", "p4Bg": "#202E1B", "p4Fg": "#F1F6EE"}, "pills": [{"key": "weave", "label": "woven hamper", "badge": "Vessel", "title": "Keepsake Rustic Basket", "desc": "A charming hand-woven wicker hamper lined with warm cloth or tissue that lasts beyond the treats.", "m1": ["Keepsake value", 98], "m2": ["Warmth", 97], "note": "Code D-15"}, {"key": "florals", "label": "fresh florals", "badge": "Accent", "title": "Floral & Foliage Touches", "desc": "Optional seasonal blooms tucked alongside baked goods for a lush, boutique finish.", "m1": ["Visual wow", 99], "m2": ["Elegance", 96], "note": "Ask about flower pairing"}, {"key": "treats", "label": "baked selection", "badge": "Contents", "title": "Custom Bakery Filling", "desc": "Fill it with banana bread, brownies, cookies, or a mini cake tailored to the recipient.", "m1": ["Customisation", 100], "m2": ["Abundance", 95], "note": "Made fresh to order"}, {"key": "eid", "label": "seasonal eid", "badge": "Holiday", "title": "Festive & Eid Editions", "desc": "Popular for Eid gifting, housewarmings, and family visits — reserve early for holidays.", "m1": ["Gift impact", 99], "m2": ["Seasonal", 96], "note": "Quote on WhatsApp"}]}, {"slug": "bento-box", "name": "Bento Gift Box", "code": "D-08", "kind": "Design idea", "category": "Gifts", "desc": "Several little cakes in one box, each with a different design.", "marquee": "GIFT BOX", "craftTitle": "Mini Cakes, Each Unique", "craftCopy": "Several petite bento cakes in one presentation box — every cake styled with its own design.", "accentStyle": "hearts", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #9B5C8E 0%, #683860 42%, #3B1D36 100%)", "deep": "#3B1D36", "mid": "#75406B", "accent": "#D682A8", "canvas": "#F3EAEF", "canvasLight": "#FBF5F8", "typeColor": "#63355B", "ink": "#291426", "inkSoft": "rgba(41, 20, 38, 0.74)", "crumb1": "#D682A8", "crumb2": "#E0B66B", "crumb3": "#75406B", "p1Bg": "#63355B", "p1Fg": "#FCF4FA", "p2Bg": "#D682A8", "p2Fg": "#331223", "p3Bg": "#E2CEBF", "p3Fg": "#301E16", "p4Bg": "#3B1D36", "p4Fg": "#F8EFF6"}, "pills": [{"key": "set", "label": "multi-cake set", "badge": "Format", "title": "Mini Cakes in One Box", "desc": "Several bite-sized bento cakes nestled together, each styled with its own tiny artwork.", "m1": ["Wow factor", 99], "m2": ["Variety", 98], "note": "Code D-08"}, {"key": "themes", "label": "each unique", "badge": "Design", "title": "Coordinated Mini Themes", "desc": "Mix florals, tiny hearts, vintage piping, and short messages across a single colour story.", "m1": ["Creativity", 99], "m2": ["Cohesion", 96], "note": "Share your palette"}, {"key": "share", "label": "no slicing needed", "badge": "Serving", "title": "Everyone Gets Their Own", "desc": "Effortless for bridal showers, girls' nights, or family celebrations — just lift and enjoy.", "m1": ["Convenience", 98], "m2": ["Fun factor", 97], "note": "Ready to serve"}, {"key": "pack", "label": "window box", "badge": "Gift", "title": "Presentation Gift Box", "desc": "Packed neatly so every miniature design stays crisp and camera-ready on arrival.", "m1": ["Presentation", 98], "m2": ["Protection", 94], "note": "DHA Phase 1 pickup"}]}, {"slug": "coffee", "name": "Coffee", "code": "D-16", "kind": "Design idea", "category": "Coffee", "desc": "Pair a cake with coffee. Ask about hot and iced options for pickup.", "marquee": "COFFEE", "craftTitle": "Brewed Fresh, Poured Cold", "craftCopy": "Hot and iced espresso pours crafted to pair with your cake pickup at 26 N Commercial, DHA 1.", "accentStyle": "beans", "theme": {"bgRadial": "radial-gradient(circle at 18% 12%, #7D5333 0%, #4E311C 42%, #29180C 100%)", "deep": "#29180C", "mid": "#5E3C23", "accent": "#C98F52", "canvas": "#F2EAE0", "canvasLight": "#FAF5EE", "typeColor": "#4D301B", "ink": "#24150A", "inkSoft": "rgba(36, 21, 10, 0.74)", "crumb1": "#C98F52", "crumb2": "#402614", "crumb3": "#DFBA88", "p1Bg": "#3D2413", "p1Fg": "#FAF3EA", "p2Bg": "#C98F52", "p2Fg": "#261505", "p3Bg": "#DECBB2", "p3Fg": "#2E1C0D", "p4Bg": "#5E3C23", "p4Fg": "#FAF3EB"}, "pills": [{"key": "espresso", "label": "fresh espresso", "badge": "Brew", "title": "Rich Espresso Pulls", "desc": "Bold, balanced espresso brewed fresh to cut cleanly through buttercream and chocolate.", "m1": ["Roast depth", 95], "m2": ["Smoothness", 93], "note": "Code D-16"}, {"key": "iced", "label": "iced & hot", "badge": "Menu", "title": "Hot or Iced Classics", "desc": "Order iced lattes for warm Lahore afternoons or velvety hot pours for evening tea.", "m1": ["Refreshment", 96], "m2": ["Comfort", 95], "note": "Ask today's pours"}, {"key": "pairing", "label": "cake pairing", "badge": "Combo", "title": "Add to Your Cake Pickup", "desc": "Grab freshly brewed cups right alongside your cake or treat box at 26 N Commercial.", "m1": ["Convenience", 98], "m2": ["Pairing", 99], "note": "DHA Phase 1 pickup"}, {"key": "milk", "label": "silky milk", "badge": "Finish", "title": "Velvety Microfoam & Swirl", "desc": "Layered cold milk swirls or steamed microfoam sweetened just the way you like it.", "m1": ["Creaminess", 94], "m2": ["Custom sweet", 100], "note": "Message on WhatsApp"}]}];
  const CATEGORIES = ["Bento Cakes", "Celebration Cakes", "Desserts", "Gifts", "Coffee"];
  const WHATSAPP_NUMBER = "923359867786";

  // 6 floating single-object studio cutouts per product (anchored around the center product)
  const PRODUCT_INGREDIENTS = {
    bento:       ["heart-sprinkle", "frosting-swirl", "sponge-crumb", "pink-bow", "heart-sprinkle", "gold-pearl"],
    eid:         ["gold-crescent", "gold-star", "pistachio", "gold-pearl", "gold-star", "gold-crescent"],
    farewell:    ["gold-star", "frosting-swirl", "sponge-crumb", "gold-pearl", "gold-star", "frosting-swirl"],
    heart:       ["heart-sprinkle", "petal", "red-swirl", "pink-bow", "heart-sprinkle", "petal"],
    rose:        ["rosebud", "petal", "red-swirl", "pistachio", "petal", "rosebud"],
    teddy:       ["pink-bow", "frosting-swirl", "sponge-crumb", "gold-pearl", "frosting-swirl", "pink-bow"],
    vintage:     ["cherry", "frosting-swirl", "gold-pearl", "pink-bow", "cherry", "gold-pearl"],
    malt:        ["choc-chunk", "cake-slice", "choc-chip", "choc-curl", "gold-pearl", "choc-chip"],
    birthday:    ["gold-candle", "gold-star", "cupcake", "frosting-swirl", "gold-pearl", "gold-candle"],
    anniversary: ["petal", "heart-sprinkle", "red-swirl", "rosebud", "petal", "gold-pearl"],
    illustrated: ["frosting-swirl", "petal", "gold-pearl", "sponge-crumb", "frosting-swirl", "petal"],
    graduation:  ["grad-cap", "gold-star", "gold-pearl", "cake-slice", "gold-star", "grad-cap"],
    buttercream: ["red-swirl", "cake-slice", "gold-pearl", "petal", "red-swirl", "gold-pearl"],
    cupcakes:    ["cupcake", "frosting-swirl", "cherry", "gold-pearl", "cupcake", "sponge-crumb"],
    eclairs:     ["eclair", "choc-curl", "pastry", "choc-chip", "eclair", "gold-pearl"],
    cookies:     ["cookie", "choc-chip", "walnut", "choc-chunk", "cookie", "choc-chip"],
    brownies:    ["choc-chunk", "choc-chip", "walnut", "choc-curl", "gold-pearl", "choc-chip"],
    banana:      ["banana-slice", "walnut", "choc-chip", "sponge-crumb", "banana-slice", "walnut"],
    treats:      ["cookie", "cupcake", "pastry", "eclair", "choc-chip", "pink-bow"],
    basket:      ["rosebud", "cookie", "pastry", "pink-bow", "petal", "gold-pearl"],
    "bento-box": ["pink-bow", "cupcake", "heart-sprinkle", "frosting-swirl", "heart-sprinkle", "gold-pearl"],
    coffee:      ["coffee-bean", "ice-cube", "pastry", "cookie", "coffee-bean", "ice-cube"]
  };

  const body = document.body;
  if (!body.dataset.slug) return;

  let current = PRODUCTS.find((p) => p.slug === body.dataset.slug) || PRODUCTS[0];
  let isAnimating = false;
  let activeNoteIdx = -1;

  // DOM References
  const bgLayer = document.getElementById("bgLayer");
  const bgLayerNext = document.getElementById("bgLayerNext");
  const marqueeWord = document.getElementById("marqueeWord");
  const particlesLayer = document.getElementById("particlesLayer");
  const heroStage = document.getElementById("heroProductStage");
  const heroImg = document.getElementById("heroProductImg");
  const colLeft = document.getElementById("colLeft");
  const colRightCopy = document.getElementById("colRightCopy");

  const elCategory = document.getElementById("elCategory");
  const elCode = document.getElementById("elCode");
  const elTitle = document.getElementById("elTitle");
  const elDesc = document.getElementById("elDesc");
  const elCraftTitle = document.getElementById("elCraftTitle");
  const elCraftCopy = document.getElementById("elCraftCopy");
  const relatedStrip = document.getElementById("relatedStrip");
  const relatedTitle = document.getElementById("relatedTitle");
  const relatedCount = document.getElementById("relatedCount");
  const notesPills = document.getElementById("notesPills");
  const notePopover = document.getElementById("notePopover");
  const catPills = document.getElementById("catPills");
  const pagerCount = document.getElementById("pagerCount");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // Drawer DOM
  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("sideDrawer");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerProdSummary = document.getElementById("drawerProdSummary");
  const drawerClose = document.getElementById("drawerClose");
  const quoteForm = document.getElementById("quoteForm");

  function getCategoryProducts(catName) {
    return PRODUCTS.filter((p) => p.category === catName);
  }

  // Build anchored ingredient orbit inside heroProductStage
  let ingOrbit = null;
  let ingPieces = [];
  if (heroStage) {
    ingOrbit = document.createElement("div");
    ingOrbit.className = "ing-orbit";
    ingOrbit.setAttribute("aria-hidden", "true");
    for (let i = 1; i <= 6; i++) {
      const img = document.createElement("img");
      img.className = `ing-piece slot-${i}`;
      img.alt = "";
      img.decoding = "async";
      ingOrbit.appendChild(img);
      ingPieces.push(img);
    }
    heroStage.insertBefore(ingOrbit, heroStage.firstChild);
  }

  function renderIngredients(p) {
    if (!ingPieces.length) return;
    const list = PRODUCT_INGREDIENTS[p.slug] || PRODUCT_INGREDIENTS.rose;
    ingPieces.forEach((img, i) => {
      const name = list[i % list.length];
      img.src = `../assets/ingredients/${name}.png`;
    });
  }

  function applyThemeVars(p) {
    const r = document.documentElement.style;
    r.setProperty("--theme-deep", p.theme.deep);
    r.setProperty("--theme-mid", p.theme.mid);
    r.setProperty("--theme-accent", p.theme.accent);
    r.setProperty("--crumb-1", p.theme.crumb1);
    r.setProperty("--crumb-2", p.theme.crumb2);
    r.setProperty("--crumb-3", p.theme.crumb3);
  }

  function renderNotes(p) {
    activeNoteIdx = -1;
    if (notePopover) {
      notePopover.classList.remove("open");
      notePopover.innerHTML = "";
    }
    if (!notesPills) return;
    notesPills.innerHTML = "";
    p.pills.forEach((pill, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "note-pill";
      btn.textContent = pill.label;
      btn.addEventListener("click", () => {
        if (activeNoteIdx === i) {
          activeNoteIdx = -1;
          btn.classList.remove("active");
          notePopover.classList.remove("open");
          return;
        }
        activeNoteIdx = i;
        notesPills.querySelectorAll(".note-pill").forEach((b, idx) => b.classList.toggle("active", idx === i));
        notePopover.innerHTML = `<strong>${pill.title}</strong>${pill.desc}`;
        notePopover.classList.add("open");
      });
      notesPills.appendChild(btn);
    });
  }

  function renderRelatedStrip(p) {
    const siblings = getCategoryProducts(p.category);
    const list = siblings.length > 1 ? siblings : PRODUCTS.slice(0, 6);
    if (relatedTitle) {
      relatedTitle.textContent = siblings.length > 1 ? `More in ${p.category}` : "Pair with popular cakes";
    }
    if (relatedCount) {
      const idx = list.findIndex((x) => x.slug === p.slug);
      relatedCount.textContent = idx >= 0 ? `${idx + 1} / ${list.length}` : `${list.length} items`;
    }
    if (!relatedStrip) return;
    relatedStrip.innerHTML = "";
    list.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-card" + (item.slug === p.slug ? " active" : "");
      btn.title = `${item.name} (${item.code})`;
      btn.innerHTML =
        `<img src="../assets/products-hero/${item.slug}.png" alt="${item.name}" loading="lazy" />` +
        `<span class="thumb-label">${item.marquee.toLowerCase()}</span>`;
      btn.addEventListener("click", () => {
        if (item.slug === current.slug) return;
        const curIdx = list.findIndex((x) => x.slug === current.slug);
        const nxtIdx = list.findIndex((x) => x.slug === item.slug);
        switchToProduct(item, nxtIdx >= curIdx ? 1 : -1);
      });
      relatedStrip.appendChild(btn);
    });
  }

  const CATEGORY_CUTOUTS = {
    "Bento Cakes": "../assets/products-hero/bento.png",
    "Celebration Cakes": "../assets/products-hero/heart.png",
    "Desserts": "../assets/products-hero/brownies.png",
    "Gifts": "../assets/products-hero/basket.png",
    "Coffee": "../assets/products-hero/coffee.png",
  };

  // Inject Categories Icon + Dropdown at very right of navbar
  let catsDropdownMenu = null;
  let catsToggleBtn = null;
  const topbarTools = document.querySelector(".topbar-tools");
  if (topbarTools) {
    const wrap = document.createElement("div");
    wrap.className = "topbar-cats-wrap";
    wrap.innerHTML = `
      <button type="button" class="topbar-cats-btn" aria-label="Browse categories" aria-expanded="false" aria-haspopup="menu" title="Categories">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/>
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/>
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/>
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>
        </svg>
      </button>
      <div class="topbar-cats-menu" role="menu" aria-label="Product categories"></div>
    `;
    topbarTools.appendChild(wrap);
    catsToggleBtn = wrap.querySelector(".topbar-cats-btn");
    catsDropdownMenu = wrap.querySelector(".topbar-cats-menu");

    const closeCatsMenu = () => {
      catsDropdownMenu.classList.remove("open");
      catsToggleBtn.setAttribute("aria-expanded", "false");
    };

    catsToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !catsDropdownMenu.classList.contains("open");
      catsDropdownMenu.classList.toggle("open", willOpen);
      catsToggleBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) closeCatsMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCatsMenu();
    });
  }

  function renderCategoryPills(activeCat) {
    if (catsDropdownMenu) {
      catsDropdownMenu.innerHTML = "";
      CATEGORIES.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("role", "menuitem");
        btn.className = "topbar-cat-item" + (cat === activeCat ? " active" : "");
        const imgSrc = CATEGORY_CUTOUTS[cat] || "../assets/products-hero/bento.png";
        btn.innerHTML = `<img src="${imgSrc}" alt="" width="36" height="36" /><span>${cat}</span>`;
        btn.addEventListener("click", () => {
          catsDropdownMenu.classList.remove("open");
          if (catsToggleBtn) catsToggleBtn.setAttribute("aria-expanded", "false");
          if (cat === current.category) return;
          const targetList = getCategoryProducts(cat);
          if (targetList.length) switchToProduct(targetList[0], 1);
        });
        catsDropdownMenu.appendChild(btn);
      });
    }
    if (!catPills) return;
    catPills.innerHTML = "";
  }

  function updatePagerCount(p) {
    const idx = PRODUCTS.findIndex((x) => x.slug === p.slug);
    if (pagerCount) pagerCount.textContent = `${String(idx + 1).padStart(2, "0")} / ${PRODUCTS.length}`;
  }

  function updateTextFields(p) {
    elCategory.textContent = p.category;
    elCode.textContent = p.code;
    elTitle.textContent = p.name;
    elDesc.textContent = p.desc;
    elCraftTitle.textContent = p.craftTitle;
    elCraftCopy.textContent = p.craftCopy;
    document.title = `${p.name} (${p.code}) — Yum Prum Bakery`;
    body.dataset.slug = p.slug;
    if (drawerTitle) drawerTitle.textContent = `Order ${p.name}`;
    if (drawerProdSummary) {
      drawerProdSummary.innerHTML = `Share your date and notes to open a pre-filled WhatsApp message for <strong>${p.name} (${p.code})</strong>.`;
    }
  }

  function switchToProduct(nextProd, dir = 1) {
    if (isAnimating || !nextProd || nextProd.slug === current.slug) return;
    isAnimating = true;

    // 1. Trigger exit animations (vertical elevator up + marquee slide + ingredient burst + bg crossfade)
    heroImg.classList.add("exit-up");
    colLeft.classList.add("switching");
    colRightCopy.classList.add("switching");
    particlesLayer.classList.add("burst");
    if (ingOrbit) ingOrbit.classList.add("burst");
    marqueeWord.classList.add(dir >= 0 ? "exit-left" : "exit-right");

    bgLayerNext.style.background = nextProd.theme.bgRadial;
    bgLayerNext.classList.add("active");
    applyThemeVars(nextProd);

    // Preload next hero + ingredient images cleanly
    const preload = new Image();
    preload.src = `../assets/products-hero/${nextProd.slug}.png`;
    (PRODUCT_INGREDIENTS[nextProd.slug] || []).forEach((n) => {
      const pi = new Image();
      pi.src = `../assets/ingredients/${n}.png`;
    });

    setTimeout(() => {
      current = nextProd;
      updateTextFields(current);
      renderRelatedStrip(current);
      renderCategoryPills(current.category);
      renderNotes(current);
      renderIngredients(current);
      updatePagerCount(current);

      // Update URL cleanly without full page reload
      try {
        history.replaceState({ slug: current.slug }, "", `${current.slug}.html`);
      } catch (_) {}

      // Prepare incoming positions
      heroImg.src = `../assets/products-hero/${current.slug}.png`;
      heroImg.alt = `${current.name} — Yum Prum Bakery`;
      heroImg.classList.remove("exit-up");
      heroImg.classList.add("enter-bottom");

      marqueeWord.textContent = current.marquee;
      marqueeWord.classList.remove("exit-left", "exit-right");
      marqueeWord.classList.add(dir >= 0 ? "enter-right" : "enter-left");

      // Force reflow then animate into center
      void heroImg.offsetWidth;
      requestAnimationFrame(() => {
        heroImg.classList.remove("enter-bottom");
        marqueeWord.classList.remove("enter-right", "enter-left");
        colLeft.classList.remove("switching");
        colRightCopy.classList.remove("switching");
        particlesLayer.classList.remove("burst");
        if (ingOrbit) ingOrbit.classList.remove("burst");
      });

      setTimeout(() => {
        bgLayer.style.background = current.theme.bgRadial;
        bgLayerNext.classList.remove("active");
        isAnimating = false;
      }, 520);
    }, 300);
  }

  // Prev / Next within current category (or across all 22 if single-item category)
  function stepProduct(delta) {
    const siblings = getCategoryProducts(current.category);
    const pool = siblings.length > 1 ? siblings : PRODUCTS;
    const idx = pool.findIndex((x) => x.slug === current.slug);
    const next = pool[(idx + delta + pool.length) % pool.length];
    switchToProduct(next, delta);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => stepProduct(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepProduct(1));

  // Pointer parallax on desktop
  if (heroStage && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      heroStage.style.transform = `translate3d(${(nx * 18).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0)`;
      if (!marqueeWord.classList.contains("exit-left") && !marqueeWord.classList.contains("exit-right")) {
        marqueeWord.style.transform = `translate3d(${(nx * -22).toFixed(1)}px, ${(ny * -10).toFixed(1)}px, 0)`;
      }
    });
  }

  // Quote Drawer
  function openDrawer() {
    backdrop.classList.add("open");
    drawer.classList.add("open");
  }
  function closeDrawer() {
    backdrop.classList.remove("open");
    drawer.classList.remove("open");
  }

  document.querySelectorAll("[data-open-quote]").forEach((b) => b.addEventListener("click", openDrawer));
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const date = (document.getElementById("qDate")?.value || "").trim();
      const size = (document.getElementById("qSize")?.value || "").trim();
      const notes = (document.getElementById("qNotes")?.value || "").trim();
      const lines = [
        "Hi Yum Prum Bakery! I'd like a quote for:",
        `• Design: ${current.name} (${current.code})`,
        date ? `• Needed by: ${date}` : "",
        size ? `• Size / Box: ${size}` : "",
        notes ? `• Notes / Message: ${notes}` : "",
      ].filter(Boolean);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
    });
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
    if (drawer.classList.contains("open")) return;
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    if (e.key === "ArrowLeft") stepProduct(-1);
    if (e.key === "ArrowRight") stepProduct(1);
  });

  // Mobile navigation drawer (matches homepage hero navbar on phone)
  const mobileToggle = document.getElementById("mobileNavToggle");
  if (mobileToggle) {
    const navBackdrop = document.createElement("div");
    navBackdrop.className = "mobile-nav-backdrop";
    const navDrawer = document.createElement("aside");
    navDrawer.className = "mobile-nav-drawer";
    navDrawer.setAttribute("aria-label", "Mobile navigation");
    navDrawer.innerHTML = `
      <div class="mobile-nav-head">
        <span>yum prum.</span>
        <button type="button" class="drawer-close" aria-label="Close menu">&times;</button>
      </div>
      <nav class="mobile-nav-links">
        <a href="../index.html">home</a>
        <a href="../index.html#menu">menu</a>
        <a href="../index.html#book">cake book</a>
        <a href="../index.html#occasions">occasions</a>
        <a href="../index.html#visit">bakery</a>
        <a href="../index.html#faq">faq</a>
        <button type="button" data-mobile-quote>order bag / quote</button>
      </nav>
    `;
    document.body.appendChild(navBackdrop);
    document.body.appendChild(navDrawer);

    const openMobileNav = () => {
      navDrawer.classList.add("open");
      navBackdrop.classList.add("open");
      mobileToggle.setAttribute("aria-expanded", "true");
    };
    const closeMobileNav = () => {
      navDrawer.classList.remove("open");
      navBackdrop.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    };

    mobileToggle.addEventListener("click", openMobileNav);
    navBackdrop.addEventListener("click", closeMobileNav);
    navDrawer.querySelector(".drawer-close")?.addEventListener("click", closeMobileNav);
    navDrawer.querySelector("[data-mobile-quote]")?.addEventListener("click", () => {
      closeMobileNav();
      openDrawer();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileNav();
    });
  }

  // Initial render
  bgLayer.style.background = current.theme.bgRadial;
  applyThemeVars(current);
  updateTextFields(current);
  renderRelatedStrip(current);
  renderCategoryPills(current.category);
  renderNotes(current);
  renderIngredients(current);
  updatePagerCount(current);
})();
