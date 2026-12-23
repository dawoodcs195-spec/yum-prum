const items=[
 ['Teddy Bear Cake',2,'bear','A pink bow, little paws and a coat of piped buttercream roses.'],
 ['Bento Cake',1,0,'A small cake with a personal message, packed in our gingham box.'],
 ['Vintage Heart Cake',2,1,'A heart-shaped cake with ruffles and piped borders. Choose a colour for the icing.'],
 ['Chocolate Malt Cake',2,2,'A chocolate celebration cake with malt frosting.'],
 ['Rose Cake',2,'real0','Red buttercream roses around a pink cake.'],
 ['Birthday Cake',2,3,'A custom birthday design with your choice of colour and message.'],
 ['Anniversary Cake',2,'real3','Mark a special date with a heart cake and a calendar design.'],
 ['Illustrated Cakes',2,'real1','Personalised cake portraits and piped illustrations. Send a reference in the chat.'],
 ['Graduation Cake',2,4,'Celebrate a new graduate with a cap and a message in their school colours.'],
 ['Eid Bento',1,5,'A seasonal crescent design for Eid. Enquire about the next collection.'],
 ['Farewell Bento',1,15,'A little farewell cake with a note for the next adventure.'],
 ['Heart Bento',1,'real2','A red mini cake with tiny hearts and a message in white icing.'],
 ['Buttercream Cake',2,'real4','Classic piping with a short inscription. Choose your icing colour.'],
 ['Cupcakes',3,6,'Piped cupcakes for a party or a small gift. Ask about box sizes.'],
 ['Éclairs',3,10,'Chocolate-topped choux pastries. Ask about fillings.'],
 ['Cookies',3,11,'Ask for the cookie flavours available this week.'],
 ['Brownies',3,12,'Chocolate brownies to share or give as a gift.'],
 ['Banana Bread',3,13,'Ask when the next batch of banana bread will be ready.'],
 ['Treat Box',4,14,'A mix of baked treats. Tell us your preferences and budget.'],
 ['Rustic Basket',4,8,'A gift basket with a personal touch. Ask about flowers, treats and seasonal Eid baskets.'],
 ['Bento Gift Box',4,18,'Several little cakes in one box, each with a different design.'],
 ['Coffee',5,7,'Pair a cake with coffee. Ask about hot and iced options for pickup.']
]
// Gallery IDs match the design references used in the builder and the bag.
// The storefront has no orderable product.
const gallery=[
 {id:'YP-01',title:'Rose cake',group:'Celebration cakes',note:'Red buttercream roses on pink icing. Tell us the colours you’d like for the petals and the cake.'},
 {id:'YP-02',title:'Illustrated cakes',group:'Celebration cakes',note:'Turn a favourite photo into a piped portrait. You can preview your reference in the cake builder and attach it in WhatsApp.'},
 {id:'YP-03',title:'Heart bento',group:'Bento cakes',note:'A tiny heart with room for a few words. Choose a short message for the icing.'},
 {id:'YP-04',title:'Calendar cake',group:'Celebration cakes',note:'Mark a special date with a little heart. Choose the date for the cake first, then set your pickup or delivery date in the bag.'},
 {id:'YP-05',title:'Buttercream cake',group:'Celebration cakes',note:'Deep burgundy icing with a piped border. Choose your own colour and add a message.'},
 {id:'YP-06',title:'Bento boxes',group:'Bento cakes',note:'Little cakes in orange gingham boxes. For different messages or designs, add each cake to your bag separately.'},
 {id:'YP-07',title:'Teddy cake',group:'Celebration cakes',note:'A teddy made of buttercream rosettes, finished with a pink bow. Add your preferred colours in the design notes.'},
 {id:'storefront',title:'Our bakery',group:'Visit us',note:'Look for the gold Yum Prum sign at 26 N Commercial, DHA Phase 1, Lahore. Check pickup times before visiting.'}
]

// Media type and approval state belong to each individual source.
const productMedia={
  "0": {
    "name": "Bento Cake",
    "key": 0,
    "slug": "bento",
    "alt": "Mini pink cake with red hearts in a gingham box",
    "code": "D-01",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "1": {
    "name": "Vintage Heart Cake",
    "key": 1,
    "slug": "vintage",
    "alt": "Vintage pink heart cake with cherries and piped swags",
    "code": "D-02",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "2": {
    "name": "Chocolate Malt Cake",
    "key": 2,
    "slug": "malt",
    "alt": "Chocolate malt cake with dripping ganache and chocolate curls",
    "code": "D-03",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "3": {
    "name": "Birthday Cake",
    "key": 3,
    "slug": "birthday",
    "alt": "Pink birthday cake with three gold candles and piped flowers",
    "code": "D-04",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "4": {
    "name": "Graduation Cake",
    "key": 4,
    "slug": "graduation",
    "alt": "Ivory cake with a black graduation cap",
    "code": "D-05",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "5": {
    "name": "Eid Bento",
    "key": 5,
    "slug": "eid",
    "alt": "Green bento with a gold crescent and stars",
    "code": "D-06",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "6": {
    "name": "Cupcakes",
    "key": 6,
    "slug": "cupcakes",
    "alt": "Three cupcakes with peach, pink and cream icing",
    "code": "D-09",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "7": {
    "name": "Coffee",
    "key": 7,
    "slug": "coffee",
    "alt": "Iced latte in a clear takeaway cup",
    "code": "D-16",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "8": {
    "name": "Rustic Basket",
    "key": 8,
    "slug": "basket",
    "alt": "Rose and dessert hamper with a red bow",
    "code": "D-15",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "10": {
    "name": "Éclairs",
    "key": 10,
    "slug": "eclairs",
    "alt": "Chocolate éclairs on an ivory plate",
    "code": "D-10",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "11": {
    "name": "Cookies",
    "key": 11,
    "slug": "cookies",
    "alt": "Stack of chocolate chunk cookies",
    "code": "D-11",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "12": {
    "name": "Brownies",
    "key": 12,
    "slug": "brownies",
    "alt": "Chocolate brownies with crackled tops",
    "code": "D-12",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "13": {
    "name": "Banana Bread",
    "key": 13,
    "slug": "banana",
    "alt": "Banana loaf with three slices",
    "code": "D-13",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "14": {
    "name": "Treat Box",
    "key": 14,
    "slug": "treats",
    "alt": "Gingham treat box with cookies, brownies and cupcakes",
    "code": "D-14",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "15": {
    "name": "Farewell Bento",
    "key": 15,
    "slug": "farewell",
    "alt": "Lavender bento with small white daisies",
    "code": "D-07",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "18": {
    "name": "Bento Gift Box",
    "key": 18,
    "slug": "bento-box",
    "alt": "Four colourful bento cakes in an orange gingham gift box",
    "code": "D-08",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  },
  "real0": {
    "name": "Rose Cake",
    "key": "real0",
    "slug": "rose",
    "alt": "Pink cake with red buttercream roses",
    "code": "YP-01",
    "source": "Jashn · Yum Prum vendor listing",
    "kind": "photo",
    "permission": "Owner reuse permission pending"
  },
  "real1": {
    "name": "Illustrated Cakes",
    "key": "real1",
    "slug": "illustrated",
    "alt": "Custom cake set with illustrated figures",
    "code": "YP-02",
    "source": "Jashn · Yum Prum vendor listing",
    "kind": "photo",
    "permission": "Owner reuse permission pending"
  },
  "real2": {
    "name": "Heart Bento",
    "key": "real2",
    "slug": "heart",
    "alt": "Red heart cake with a white piped inscription",
    "code": "YP-03",
    "source": "Jashn · Yum Prum vendor listing",
    "kind": "photo",
    "permission": "Owner reuse permission pending"
  },
  "real3": {
    "name": "Anniversary Cake",
    "key": "real3",
    "slug": "anniversary",
    "alt": "Personalised anniversary calendar cake with a pink heart",
    "code": "YP-04",
    "source": "Jashn · Yum Prum vendor listing",
    "kind": "photo",
    "permission": "Owner reuse permission pending"
  },
  "real4": {
    "name": "Buttercream Cake",
    "key": "real4",
    "slug": "buttercream",
    "alt": "Burgundy buttercream cake with piped edges",
    "code": "YP-05",
    "source": "Jashn · Yum Prum vendor listing",
    "kind": "photo",
    "permission": "Owner reuse permission pending"
  },
  "bear": {
    "name": "Teddy Bear Cake",
    "key": "bear",
    "slug": "teddy",
    "alt": "Rosette teddy cake with a pink bow and buttercream paws",
    "code": "D-17",
    "source": "Design inspiration",
    "kind": "concept",
    "permission": "For review, design pending approval"
  }
}

// Collections are suggestions. A cover without product IDs is a request only.
const occasions=[
 {name:'Birthday',cover:'birthday',products:['birthday','teddy','bento','illustrated','malt','cupcakes','bento-box','vintage']},
 {name:'Anniversary',cover:'vintage',products:['anniversary','vintage','rose','heart','buttercream','basket']},
 {name:'Graduation',cover:'graduation',products:['graduation','illustrated','bento-box','farewell','cupcakes']},
 {name:'Eid',cover:'eid',products:['eid','basket','treats','bento-box']},
 {name:'Just Because',cover:'bento-box',products:['bento-box','bento','heart','cookies','brownies','treats','coffee']},
 {name:'Engagement',cover:'rose'},
 {name:'Wedding',cover:'buttercream'},
 {name:'Baby Shower',cover:'teddy'}
]

// Proposed demo references for the two Instagram crops in the album.
const galleryExtras=[
 {key:'boxes',name:'Gingham bento boxes',slug:'bento',code:'YP-06'},
 {key:'profile',name:'Original teddy cake',slug:'teddy',code:'YP-07'}
]
