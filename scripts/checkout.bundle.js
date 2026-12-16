(() => {
  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/data/cart.js
  var cart;
  loadFromStorage();
  function loadFromStorage() {
    cart = JSON.parse(localStorage.getItem("cart"));
    if (!cart) {
      cart = [{
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2,
        deliveryOptionId: "1"
      }, {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId: "2"
      }];
    }
  }
  function saveToStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  function removeFromCart(productId) {
    const newCart = [];
    cart.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);
      }
    });
    cart = newCart;
    saveToStorage();
  }
  function updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;
    cart.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });
    matchingItem.deliveryOptionId = deliveryOptionId;
    saveToStorage();
  }
  function loadCart(fun) {
    fun();
  }

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/scripts/utils/money.js
  function formatCurrency(priceCents) {
    return (Math.round(priceCents) / 100).toFixed(2);
  }

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/data/products.js
  function getProduct(productId) {
    let matchingProduct;
    products.forEach((product) => {
      if (product.id === productId) {
        matchingProduct = product;
      }
    });
    return matchingProduct;
  }
  var Product = class {
    id;
    image;
    name;
    rating;
    priceCents;
    constructor(productDetails) {
      this.id = productDetails.id;
      this.image = productDetails.image;
      this.name = productDetails.name;
      this.rating = productDetails.rating;
      this.priceCents = productDetails.priceCents;
    }
    getStarsUrl() {
      return `images/ratings/rating-${this.rating.stars * 10}.png`;
    }
    getPrice() {
      return `$${formatCurrency(this.priceCents)}`;
    }
    extraInfoHTML() {
      return "";
    }
  };
  var Clothing = class extends Product {
    sizeChartLink;
    constructor(productDetails) {
      super(productDetails);
      this.sizeChartLink = productDetails.sizeChartLink;
    }
    extraInfoHTML() {
      return `
      <a href="${this.sizeChartLink}" target="_blank">
        Size chart
      </a>
    `;
    }
  };
  var products = [];
  var productsData = [{ "id": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", "image": "images/products/athletic-cotton-socks-6-pairs.jpg", "name": "Black and Gray Athletic Cotton Socks - 6 Pairs", "rating": { "stars": 4.5, "count": 87 }, "priceCents": 1090, "keywords": ["socks", "sports", "apparel"] }, { "id": "15b6fc6f-327a-4ec4-896f-486349e85a3d", "image": "images/products/intermediate-composite-basketball.jpg", "name": "Intermediate Size Basketball", "rating": { "stars": 4, "count": 127 }, "priceCents": 2095, "keywords": ["sports", "basketballs"] }, { "id": "83d4ca15-0f35-48f5-b7a3-1ea210004f2e", "image": "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg", "name": "Adults Plain Cotton T-Shirt - 2 Pack", "rating": { "stars": 4.5, "count": 56 }, "priceCents": 799, "keywords": ["tshirts", "apparel", "mens"], "type": "clothing", "sizeChartLink": "images/clothing-size-chart.png" }, { "id": "54e0eccd-8f36-462b-b68a-8182611d9add", "image": "images/products/black-2-slot-toaster.jpg", "name": "2 Slot Toaster - Black", "rating": { "stars": 5, "count": 2197 }, "priceCents": 1899, "keywords": ["toaster", "kitchen", "appliances"] }, { "id": "3ebe75dc-64d2-4137-8860-1f5a963e534b", "image": "images/products/6-piece-white-dinner-plate-set.jpg", "name": "6 Piece White Dinner Plate Set", "rating": { "stars": 4, "count": 37 }, "priceCents": 2067, "keywords": ["plates", "kitchen", "dining"] }, { "id": "8c9c52b5-5a19-4bcb-a5d1-158a74287c53", "image": "images/products/6-piece-non-stick-baking-set.webp", "name": "6-Piece Nonstick, Carbon Steel Oven Bakeware Baking Set", "rating": { "stars": 4.5, "count": 175 }, "priceCents": 3499, "keywords": ["kitchen", "cookware"] }, { "id": "dd82ca78-a18b-4e2a-9250-31e67412f98d", "image": "images/products/plain-hooded-fleece-sweatshirt-yellow.jpg", "name": "Plain Hooded Fleece Sweatshirt", "rating": { "stars": 4.5, "count": 317 }, "priceCents": 2400, "keywords": ["hoodies", "sweaters", "apparel"] }, { "id": "77919bbe-0e56-475b-adde-4f24dfed3a04", "image": "images/products/luxury-tower-set-6-piece.jpg", "name": "Luxury Towel Set - Graphite Gray", "rating": { "stars": 4.5, "count": 144 }, "priceCents": 3599, "keywords": ["bathroom", "washroom", "restroom", "towels", "bath towels"] }, { "id": "3fdfe8d6-9a15-4979-b459-585b0d0545b9", "image": "images/products/liquid-laundry-detergent-plain.jpg", "name": "Liquid Laundry Detergent, 110 Loads, 82.5 Fl Oz", "rating": { "stars": 4.5, "count": 305 }, "priceCents": 2899, "keywords": ["bathroom", "cleaning"] }, { "id": "58b4fc92-e98c-42aa-8c55-b6b79996769a", "image": "images/products/knit-athletic-sneakers-gray.jpg", "name": "Waterproof Knit Athletic Sneakers - Gray", "rating": { "stars": 4, "count": 89 }, "priceCents": 3390, "keywords": ["shoes", "running shoes", "footwear"] }, { "id": "5968897c-4d27-4872-89f6-5bcb052746d7", "image": "images/products/women-chiffon-beachwear-coverup-black.jpg", "name": "Women's Chiffon Beachwear Cover Up - Black", "rating": { "stars": 4.5, "count": 235 }, "priceCents": 2070, "keywords": ["robe", "swimsuit", "swimming", "bathing", "apparel"], "type": "clothing", "sizeChartLink": "images/clothing-size-chart.png" }, { "id": "aad29d11-ea98-41ee-9285-b916638cac4a", "image": "images/products/round-sunglasses-black.jpg", "name": "Round Sunglasses", "rating": { "stars": 4.5, "count": 30 }, "priceCents": 1560, "keywords": ["accessories", "shades"] }, { "id": "04701903-bc79-49c6-bc11-1af7e3651358", "image": "images/products/women-beach-sandals.jpg", "name": "Women's Two Strap Buckle Sandals - Tan", "rating": { "stars": 4.5, "count": 562 }, "priceCents": 2499, "keywords": ["footwear", "sandals", "womens", "beach", "summer"] }, { "id": "901eb2ca-386d-432e-82f0-6fb1ee7bf969", "image": "images/products/blackout-curtain-set-beige.webp", "name": "Blackout Curtains Set 4-Pack - Beige", "rating": { "stars": 4.5, "count": 232 }, "priceCents": 4599, "keywords": ["bedroom", "curtains", "home"] }, { "id": "82bb68d7-ebc9-476a-989c-c78a40ee5cd9", "image": "images/products/men-slim-fit-summer-shorts-gray.jpg", "name": "Men's Slim-Fit Summer Shorts", "rating": { "stars": 4, "count": 160 }, "priceCents": 1699, "keywords": ["shorts", "apparel", "mens"] }, { "id": "c2a82c5e-aff4-435f-9975-517cfaba2ece", "image": "images/products/electric-glass-and-steel-hot-water-kettle.webp", "name": "Electric Glass and Steel Hot Tea Water Kettle - 1.7-Liter", "rating": { "stars": 5, "count": 846 }, "priceCents": 3074, "keywords": ["water boiler", "appliances", "kitchen"] }, { "id": "6b07d4e7-f540-454e-8a1e-363f25dbae7d", "image": "images/products/facial-tissue-2-ply-18-boxes.jpg", "name": "Ultra Soft Tissue 2-Ply - 18 Box", "rating": { "stars": 4, "count": 99 }, "priceCents": 2374, "keywords": ["kleenex", "tissues", "kitchen", "tissues box", "napkins"] }, { "id": "a82c6bac-3067-4e68-a5ba-d827ac0be010", "image": "images/products/straw-sunhat.webp", "name": "Straw Lifeguard Sun Hat", "rating": { "stars": 4, "count": 215 }, "priceCents": 2200, "keywords": ["hats", "straw hats", "summer", "apparel"] }, { "id": "e4f64a65-1377-42bc-89a5-e572d19252e2", "image": "images/products/sky-flower-stud-earrings.webp", "name": "Sterling Silver Sky Flower Stud Earrings", "rating": { "stars": 4.5, "count": 52 }, "priceCents": 1799, "keywords": ["jewelry", "accessories", "womens"] }, { "id": "b0f17cc5-8b40-4ca5-9142-b61fe3d98c85", "image": "images/products/women-stretch-popover-hoodie-black.jpg", "name": "Women's Stretch Popover Hoodie", "rating": { "stars": 4.5, "count": 2465 }, "priceCents": 1374, "keywords": ["hooded", "hoodies", "sweaters", "womens", "apparel"], "type": "clothing", "sizeChartLink": "images/clothing-size-chart.png" }, { "id": "a93a101d-79ef-4cf3-a6cf-6dbe532a1b4a", "image": "images/products/bathroom-rug.jpg", "name": "Bathroom Bath Rug Mat 20 x 31 Inch - Grey", "rating": { "stars": 4.5, "count": 119 }, "priceCents": 1250, "keywords": ["bathmat", "bathroom", "home"] }, { "id": "4f4fbcc2-4e72-45cc-935c-9e13d79cc57f", "image": "images/products/women-knit-ballet-flat-black.jpg", "name": "Women's Knit Ballet Flat", "rating": { "stars": 4, "count": 326 }, "priceCents": 2640, "keywords": ["shoes", "flats", "womens", "footwear"] }, { "id": "8b5a2ee1-6055-422a-a666-b34ba28b76d4", "image": "images/products/men-golf-polo-t-shirt-blue.jpg", "name": "Men's Regular-Fit Quick-Dry Golf Polo Shirt", "rating": { "stars": 4.5, "count": 2556 }, "priceCents": 1599, "keywords": ["tshirts", "shirts", "apparel", "mens"], "type": "clothing", "sizeChartLink": "images/clothing-size-chart.png" }, { "id": "b86ddc8b-3501-4b17-9889-a3bad6fb585f", "image": "images/products/trash-can-with-foot-pedal-50-liter.jpg", "name": "Trash Can with Foot Pedal - Brushed Stainless Steel", "rating": { "stars": 4.5, "count": 2286 }, "priceCents": 8300, "keywords": ["garbage", "bins", "cans", "kitchen"] }, { "id": "19c6a64a-5463-4d45-9af8-e41140a4100c", "image": "images/products/duvet-cover-set-blue-twin.jpg", "name": "Duvet Cover Set with Zipper Closure", "rating": { "stars": 4, "count": 456 }, "priceCents": 2399, "keywords": ["bedroom", "bed sheets", "sheets", "covers", "home"] }, { "id": "d2785924-743d-49b3-8f03-ec258e640503", "image": "images/products/women-chunky-beanie-gray.webp", "name": "Women's Chunky Cable Beanie - Gray", "rating": { "stars": 5, "count": 83 }, "priceCents": 1250, "keywords": ["hats", "winter hats", "beanies", "tuques", "apparel", "womens"] }, { "id": "ee1f7c56-f977-40a4-9642-12ba5072e2b0", "image": "images/products/men-chino-pants-beige.jpg", "name": "Men's Classic-fit Pleated Chino Pants", "rating": { "stars": 4.5, "count": 9017 }, "priceCents": 2290, "keywords": ["pants", "apparel", "mens"] }, { "id": "1c079479-8586-494f-ab53-219325432536", "image": "images/products/men-athletic-shoes-green.jpg", "name": "Men's Athletic Sneaker", "rating": { "stars": 4, "count": 229 }, "priceCents": 3890, "keywords": ["shoes", "running shoes", "footwear", "mens"] }, { "id": "4df68c27-fd59-4a6a-bbd1-e754ddb6d53c", "image": "images/products/men-navigator-sunglasses-brown.jpg", "name": "Men's Navigator Sunglasses Pilot", "rating": { "stars": 3.5, "count": 42 }, "priceCents": 1690, "keywords": ["sunglasses", "glasses", "accessories", "shades"] }, { "id": "4e37dd03-3b23-4bc6-9ff8-44e112a92c64", "image": "images/products/non-stick-cooking-set-15-pieces.webp", "name": "Non-Stick Cookware Set, Pots, Pans and Utensils - 15 Pieces", "rating": { "stars": 4.5, "count": 511 }, "priceCents": 6797, "keywords": ["cooking set", "kitchen"] }, { "id": "a434b69f-1bc1-482d-9ce7-cd7f4a66ce8d", "image": "images/products/vanity-mirror-silver.jpg", "name": "Vanity Mirror with Heavy Base - Chrome", "rating": { "stars": 4.5, "count": 130 }, "priceCents": 1649, "keywords": ["bathroom", "washroom", "mirrors", "home"] }, { "id": "a45cfa0a-66d6-4dc7-9475-e2b01595f7d7", "image": "images/products/women-french-terry-fleece-jogger-camo.jpg", "name": "Women's Fleece Jogger Sweatpant", "rating": { "stars": 4.5, "count": 248 }, "priceCents": 2400, "keywords": ["pants", "sweatpants", "jogging", "apparel", "womens"] }, { "id": "d339adf3-e004-4c20-a120-40e8874c66cb", "image": "images/products/double-elongated-twist-french-wire-earrings.webp", "name": "Double Oval Twist French Wire Earrings - Gold", "rating": { "stars": 4.5, "count": 117 }, "priceCents": 2400, "keywords": ["accessories", "womens"] }, { "id": "d37a651a-d501-483b-aae6-a9659b0757a0", "image": "images/products/round-airtight-food-storage-containers.jpg", "name": "Round Airtight Food Storage Containers - 5 Piece", "rating": { "stars": 4, "count": 126 }, "priceCents": 2899, "keywords": ["boxes", "food containers", "kitchen"] }, { "id": "0d7f9afa-2efe-4fd9-b0fd-ba5663e0a524", "image": "images/products/coffeemaker-with-glass-carafe-black.jpg", "name": "Coffeemaker with Glass Carafe and Reusable Filter - 25 Oz, Black", "rating": { "stars": 4.5, "count": 1211 }, "priceCents": 2250, "keywords": ["coffeemakers", "kitchen", "appliances"] }, { "id": "02e3a47e-dd68-467e-9f71-8bf6f723fdae", "image": "images/products/blackout-curtains-black.jpg", "name": "Blackout Curtains Set 42 x 84-Inch - Black, 2 Panels", "rating": { "stars": 4.5, "count": 363 }, "priceCents": 3099, "keywords": ["bedroom", "home"] }, { "id": "8a53b080-6d40-4a65-ab26-b24ecf700bce", "image": "images/products/cotton-bath-towels-teal.webp", "name": "100% Cotton Bath Towels - 2 Pack, Light Teal", "rating": { "stars": 4.5, "count": 93 }, "priceCents": 2110, "keywords": ["bathroom", "home", "towels"] }, { "id": "10ed8504-57db-433c-b0a3-fc71a35c88a1", "image": "images/products/knit-athletic-sneakers-pink.webp", "name": "Waterproof Knit Athletic Sneakers - Pink", "rating": { "stars": 4, "count": 89 }, "priceCents": 3390, "keywords": ["shoes", "running shoes", "footwear", "womens"] }, { "id": "77a845b1-16ed-4eac-bdf9-5b591882113d", "image": "images/products/countertop-blender-64-oz.jpg", "name": "Countertop Blender - 64oz, 1400 Watts", "rating": { "stars": 4, "count": 3 }, "priceCents": 10747, "keywords": ["food blenders", "kitchen", "appliances"] }, { "id": "36c64692-677f-4f58-b5ec-0dc2cf109e27", "image": "images/products/floral-mixing-bowl-set.jpg", "name": "10-Piece Mixing Bowl Set with Lids - Floral", "rating": { "stars": 5, "count": 679 }, "priceCents": 3899, "keywords": ["mixing bowls", "baking", "cookware", "kitchen"] }, { "id": "aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f", "image": "images/products/kitchen-paper-towels-30-pack.jpg", "name": "2-Ply Kitchen Paper Towels - 30 Pack", "rating": { "stars": 4.5, "count": 1045 }, "priceCents": 5799, "keywords": ["kitchen", "kitchen towels", "tissues"] }, { "id": "bc2847e9-5323-403f-b7cf-57fde044a955", "image": "images/products/men-cozy-fleece-zip-up-hoodie-red.jpg", "name": "Men's Full-Zip Hooded Fleece Sweatshirt", "rating": { "stars": 4.5, "count": 3157 }, "priceCents": 2400, "keywords": ["sweaters", "hoodies", "apparel", "mens"] }];
  function buildProducts() {
    products = productsData.map((p) => p.type === "clothing" ? new Clothing(p) : new Product(p));
  }
  function loadProductsFetch() {
    buildProducts();
    return Promise.resolve();
  }

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/npm/a/package/dayjs/esm/constant.js
  var SECONDS_A_MINUTE = 60;
  var SECONDS_A_HOUR = SECONDS_A_MINUTE * 60;
  var SECONDS_A_DAY = SECONDS_A_HOUR * 24;
  var SECONDS_A_WEEK = SECONDS_A_DAY * 7;
  var MILLISECONDS_A_SECOND = 1e3;
  var MILLISECONDS_A_MINUTE = SECONDS_A_MINUTE * MILLISECONDS_A_SECOND;
  var MILLISECONDS_A_HOUR = SECONDS_A_HOUR * MILLISECONDS_A_SECOND;
  var MILLISECONDS_A_DAY = SECONDS_A_DAY * MILLISECONDS_A_SECOND;
  var MILLISECONDS_A_WEEK = SECONDS_A_WEEK * MILLISECONDS_A_SECOND;
  var MS = "millisecond";
  var S = "second";
  var MIN = "minute";
  var H = "hour";
  var D = "day";
  var W = "week";
  var M = "month";
  var Q = "quarter";
  var Y = "year";
  var DATE = "date";
  var FORMAT_DEFAULT = "YYYY-MM-DDTHH:mm:ssZ";
  var INVALID_DATE_STRING = "Invalid Date";
  var REGEX_PARSE = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/;
  var REGEX_FORMAT = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g;

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/npm/a/package/dayjs/esm/locale/en.js
  var en_default = {
    name: "en",
    weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
    months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
    ordinal: function ordinal(n) {
      var s = ["th", "st", "nd", "rd"];
      var v = n % 100;
      return "[" + n + (s[(v - 20) % 10] || s[v] || s[0]) + "]";
    }
  };

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/npm/a/package/dayjs/esm/utils.js
  var padStart = function padStart2(string, length, pad) {
    var s = String(string);
    if (!s || s.length >= length) return string;
    return "" + Array(length + 1 - s.length).join(pad) + string;
  };
  var padZoneStr = function padZoneStr2(instance) {
    var negMinutes = -instance.utcOffset();
    var minutes = Math.abs(negMinutes);
    var hourOffset = Math.floor(minutes / 60);
    var minuteOffset = minutes % 60;
    return (negMinutes <= 0 ? "+" : "-") + padStart(hourOffset, 2, "0") + ":" + padStart(minuteOffset, 2, "0");
  };
  var monthDiff = function monthDiff2(a, b) {
    if (a.date() < b.date()) return -monthDiff2(b, a);
    var wholeMonthDiff = (b.year() - a.year()) * 12 + (b.month() - a.month());
    var anchor = a.clone().add(wholeMonthDiff, M);
    var c = b - anchor < 0;
    var anchor2 = a.clone().add(wholeMonthDiff + (c ? -1 : 1), M);
    return +(-(wholeMonthDiff + (b - anchor) / (c ? anchor - anchor2 : anchor2 - anchor)) || 0);
  };
  var absFloor = function absFloor2(n) {
    return n < 0 ? Math.ceil(n) || 0 : Math.floor(n);
  };
  var prettyUnit = function prettyUnit2(u) {
    var special = {
      M,
      y: Y,
      w: W,
      d: D,
      D: DATE,
      h: H,
      m: MIN,
      s: S,
      ms: MS,
      Q
    };
    return special[u] || String(u || "").toLowerCase().replace(/s$/, "");
  };
  var isUndefined = function isUndefined2(s) {
    return s === void 0;
  };
  var utils_default = {
    s: padStart,
    z: padZoneStr,
    m: monthDiff,
    a: absFloor,
    p: prettyUnit,
    u: isUndefined
  };

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/npm/a/package/dayjs/esm/index.js
  var L = "en";
  var Ls = {};
  Ls[L] = en_default;
  var IS_DAYJS = "$isDayjsObject";
  var isDayjs = function isDayjs2(d) {
    return d instanceof Dayjs || !!(d && d[IS_DAYJS]);
  };
  var parseLocale = function parseLocale2(preset, object, isLocal) {
    var l;
    if (!preset) return L;
    if (typeof preset === "string") {
      var presetLower = preset.toLowerCase();
      if (Ls[presetLower]) {
        l = presetLower;
      }
      if (object) {
        Ls[presetLower] = object;
        l = presetLower;
      }
      var presetSplit = preset.split("-");
      if (!l && presetSplit.length > 1) {
        return parseLocale2(presetSplit[0]);
      }
    } else {
      var name = preset.name;
      Ls[name] = preset;
      l = name;
    }
    if (!isLocal && l) L = l;
    return l || !isLocal && L;
  };
  var dayjs = function dayjs2(date, c) {
    if (isDayjs(date)) {
      return date.clone();
    }
    var cfg = typeof c === "object" ? c : {};
    cfg.date = date;
    cfg.args = arguments;
    return new Dayjs(cfg);
  };
  var wrapper = function wrapper2(date, instance) {
    return dayjs(date, {
      locale: instance.$L,
      utc: instance.$u,
      x: instance.$x,
      $offset: instance.$offset
      // todo: refactor; do not use this.$offset in you code
    });
  };
  var Utils = utils_default;
  Utils.l = parseLocale;
  Utils.i = isDayjs;
  Utils.w = wrapper;
  var parseDate = function parseDate2(cfg) {
    var date = cfg.date, utc = cfg.utc;
    if (date === null) return /* @__PURE__ */ new Date(NaN);
    if (Utils.u(date)) return /* @__PURE__ */ new Date();
    if (date instanceof Date) return new Date(date);
    if (typeof date === "string" && !/Z$/i.test(date)) {
      var d = date.match(REGEX_PARSE);
      if (d) {
        var m = d[2] - 1 || 0;
        var ms = (d[7] || "0").substring(0, 3);
        if (utc) {
          return new Date(Date.UTC(d[1], m, d[3] || 1, d[4] || 0, d[5] || 0, d[6] || 0, ms));
        }
        return new Date(d[1], m, d[3] || 1, d[4] || 0, d[5] || 0, d[6] || 0, ms);
      }
    }
    return new Date(date);
  };
  var Dayjs = /* @__PURE__ */ (function() {
    function Dayjs2(cfg) {
      this.$L = parseLocale(cfg.locale, null, true);
      this.parse(cfg);
      this.$x = this.$x || cfg.x || {};
      this[IS_DAYJS] = true;
    }
    var _proto = Dayjs2.prototype;
    _proto.parse = function parse(cfg) {
      this.$d = parseDate(cfg);
      this.init();
    };
    _proto.init = function init() {
      var $d = this.$d;
      this.$y = $d.getFullYear();
      this.$M = $d.getMonth();
      this.$D = $d.getDate();
      this.$W = $d.getDay();
      this.$H = $d.getHours();
      this.$m = $d.getMinutes();
      this.$s = $d.getSeconds();
      this.$ms = $d.getMilliseconds();
    };
    _proto.$utils = function $utils() {
      return Utils;
    };
    _proto.isValid = function isValid() {
      return !(this.$d.toString() === INVALID_DATE_STRING);
    };
    _proto.isSame = function isSame(that, units) {
      var other = dayjs(that);
      return this.startOf(units) <= other && other <= this.endOf(units);
    };
    _proto.isAfter = function isAfter(that, units) {
      return dayjs(that) < this.startOf(units);
    };
    _proto.isBefore = function isBefore(that, units) {
      return this.endOf(units) < dayjs(that);
    };
    _proto.$g = function $g(input, get, set) {
      if (Utils.u(input)) return this[get];
      return this.set(set, input);
    };
    _proto.unix = function unix() {
      return Math.floor(this.valueOf() / 1e3);
    };
    _proto.valueOf = function valueOf() {
      return this.$d.getTime();
    };
    _proto.startOf = function startOf(units, _startOf) {
      var _this = this;
      var isStartOf = !Utils.u(_startOf) ? _startOf : true;
      var unit = Utils.p(units);
      var instanceFactory = function instanceFactory2(d, m) {
        var ins = Utils.w(_this.$u ? Date.UTC(_this.$y, m, d) : new Date(_this.$y, m, d), _this);
        return isStartOf ? ins : ins.endOf(D);
      };
      var instanceFactorySet = function instanceFactorySet2(method, slice) {
        var argumentStart = [0, 0, 0, 0];
        var argumentEnd = [23, 59, 59, 999];
        return Utils.w(_this.toDate()[method].apply(
          // eslint-disable-line prefer-spread
          _this.toDate("s"),
          (isStartOf ? argumentStart : argumentEnd).slice(slice)
        ), _this);
      };
      var $W = this.$W, $M = this.$M, $D = this.$D;
      var utcPad = "set" + (this.$u ? "UTC" : "");
      switch (unit) {
        case Y:
          return isStartOf ? instanceFactory(1, 0) : instanceFactory(31, 11);
        case M:
          return isStartOf ? instanceFactory(1, $M) : instanceFactory(0, $M + 1);
        case W: {
          var weekStart = this.$locale().weekStart || 0;
          var gap = ($W < weekStart ? $W + 7 : $W) - weekStart;
          return instanceFactory(isStartOf ? $D - gap : $D + (6 - gap), $M);
        }
        case D:
        case DATE:
          return instanceFactorySet(utcPad + "Hours", 0);
        case H:
          return instanceFactorySet(utcPad + "Minutes", 1);
        case MIN:
          return instanceFactorySet(utcPad + "Seconds", 2);
        case S:
          return instanceFactorySet(utcPad + "Milliseconds", 3);
        default:
          return this.clone();
      }
    };
    _proto.endOf = function endOf(arg) {
      return this.startOf(arg, false);
    };
    _proto.$set = function $set(units, _int) {
      var _C$D$C$DATE$C$M$C$Y$C;
      var unit = Utils.p(units);
      var utcPad = "set" + (this.$u ? "UTC" : "");
      var name = (_C$D$C$DATE$C$M$C$Y$C = {}, _C$D$C$DATE$C$M$C$Y$C[D] = utcPad + "Date", _C$D$C$DATE$C$M$C$Y$C[DATE] = utcPad + "Date", _C$D$C$DATE$C$M$C$Y$C[M] = utcPad + "Month", _C$D$C$DATE$C$M$C$Y$C[Y] = utcPad + "FullYear", _C$D$C$DATE$C$M$C$Y$C[H] = utcPad + "Hours", _C$D$C$DATE$C$M$C$Y$C[MIN] = utcPad + "Minutes", _C$D$C$DATE$C$M$C$Y$C[S] = utcPad + "Seconds", _C$D$C$DATE$C$M$C$Y$C[MS] = utcPad + "Milliseconds", _C$D$C$DATE$C$M$C$Y$C)[unit];
      var arg = unit === D ? this.$D + (_int - this.$W) : _int;
      if (unit === M || unit === Y) {
        var date = this.clone().set(DATE, 1);
        date.$d[name](arg);
        date.init();
        this.$d = date.set(DATE, Math.min(this.$D, date.daysInMonth())).$d;
      } else if (name) this.$d[name](arg);
      this.init();
      return this;
    };
    _proto.set = function set(string, _int2) {
      return this.clone().$set(string, _int2);
    };
    _proto.get = function get(unit) {
      return this[Utils.p(unit)]();
    };
    _proto.add = function add(number, units) {
      var _this2 = this, _C$MIN$C$H$C$S$unit;
      number = Number(number);
      var unit = Utils.p(units);
      var instanceFactorySet = function instanceFactorySet2(n) {
        var d = dayjs(_this2);
        return Utils.w(d.date(d.date() + Math.round(n * number)), _this2);
      };
      if (unit === M) {
        return this.set(M, this.$M + number);
      }
      if (unit === Y) {
        return this.set(Y, this.$y + number);
      }
      if (unit === D) {
        return instanceFactorySet(1);
      }
      if (unit === W) {
        return instanceFactorySet(7);
      }
      var step = (_C$MIN$C$H$C$S$unit = {}, _C$MIN$C$H$C$S$unit[MIN] = MILLISECONDS_A_MINUTE, _C$MIN$C$H$C$S$unit[H] = MILLISECONDS_A_HOUR, _C$MIN$C$H$C$S$unit[S] = MILLISECONDS_A_SECOND, _C$MIN$C$H$C$S$unit)[unit] || 1;
      var nextTimeStamp = this.$d.getTime() + number * step;
      return Utils.w(nextTimeStamp, this);
    };
    _proto.subtract = function subtract(number, string) {
      return this.add(number * -1, string);
    };
    _proto.format = function format(formatStr) {
      var _this3 = this;
      var locale = this.$locale();
      if (!this.isValid()) return locale.invalidDate || INVALID_DATE_STRING;
      var str = formatStr || FORMAT_DEFAULT;
      var zoneStr = Utils.z(this);
      var $H = this.$H, $m = this.$m, $M = this.$M;
      var weekdays = locale.weekdays, months = locale.months, meridiem = locale.meridiem;
      var getShort = function getShort2(arr, index, full, length) {
        return arr && (arr[index] || arr(_this3, str)) || full[index].slice(0, length);
      };
      var get$H = function get$H2(num) {
        return Utils.s($H % 12 || 12, num, "0");
      };
      var meridiemFunc = meridiem || function(hour, minute, isLowercase) {
        var m = hour < 12 ? "AM" : "PM";
        return isLowercase ? m.toLowerCase() : m;
      };
      var matches = function matches2(match) {
        switch (match) {
          case "YY":
            return String(_this3.$y).slice(-2);
          case "YYYY":
            return Utils.s(_this3.$y, 4, "0");
          case "M":
            return $M + 1;
          case "MM":
            return Utils.s($M + 1, 2, "0");
          case "MMM":
            return getShort(locale.monthsShort, $M, months, 3);
          case "MMMM":
            return getShort(months, $M);
          case "D":
            return _this3.$D;
          case "DD":
            return Utils.s(_this3.$D, 2, "0");
          case "d":
            return String(_this3.$W);
          case "dd":
            return getShort(locale.weekdaysMin, _this3.$W, weekdays, 2);
          case "ddd":
            return getShort(locale.weekdaysShort, _this3.$W, weekdays, 3);
          case "dddd":
            return weekdays[_this3.$W];
          case "H":
            return String($H);
          case "HH":
            return Utils.s($H, 2, "0");
          case "h":
            return get$H(1);
          case "hh":
            return get$H(2);
          case "a":
            return meridiemFunc($H, $m, true);
          case "A":
            return meridiemFunc($H, $m, false);
          case "m":
            return String($m);
          case "mm":
            return Utils.s($m, 2, "0");
          case "s":
            return String(_this3.$s);
          case "ss":
            return Utils.s(_this3.$s, 2, "0");
          case "SSS":
            return Utils.s(_this3.$ms, 3, "0");
          case "Z":
            return zoneStr;
          // 'ZZ' logic below
          default:
            break;
        }
        return null;
      };
      return str.replace(REGEX_FORMAT, function(match, $1) {
        return $1 || matches(match) || zoneStr.replace(":", "");
      });
    };
    _proto.utcOffset = function utcOffset() {
      return -Math.round(this.$d.getTimezoneOffset() / 15) * 15;
    };
    _proto.diff = function diff(input, units, _float) {
      var _this4 = this;
      var unit = Utils.p(units);
      var that = dayjs(input);
      var zoneDelta = (that.utcOffset() - this.utcOffset()) * MILLISECONDS_A_MINUTE;
      var diff2 = this - that;
      var getMonth = function getMonth2() {
        return Utils.m(_this4, that);
      };
      var result;
      switch (unit) {
        case Y:
          result = getMonth() / 12;
          break;
        case M:
          result = getMonth();
          break;
        case Q:
          result = getMonth() / 3;
          break;
        case W:
          result = (diff2 - zoneDelta) / MILLISECONDS_A_WEEK;
          break;
        case D:
          result = (diff2 - zoneDelta) / MILLISECONDS_A_DAY;
          break;
        case H:
          result = diff2 / MILLISECONDS_A_HOUR;
          break;
        case MIN:
          result = diff2 / MILLISECONDS_A_MINUTE;
          break;
        case S:
          result = diff2 / MILLISECONDS_A_SECOND;
          break;
        default:
          result = diff2;
          break;
      }
      return _float ? result : Utils.a(result);
    };
    _proto.daysInMonth = function daysInMonth() {
      return this.endOf(M).$D;
    };
    _proto.$locale = function $locale() {
      return Ls[this.$L];
    };
    _proto.locale = function locale(preset, object) {
      if (!preset) return this.$L;
      var that = this.clone();
      var nextLocaleName = parseLocale(preset, object, true);
      if (nextLocaleName) that.$L = nextLocaleName;
      return that;
    };
    _proto.clone = function clone() {
      return Utils.w(this.$d, this);
    };
    _proto.toDate = function toDate() {
      return new Date(this.valueOf());
    };
    _proto.toJSON = function toJSON() {
      return this.isValid() ? this.toISOString() : null;
    };
    _proto.toISOString = function toISOString() {
      return this.$d.toISOString();
    };
    _proto.toString = function toString() {
      return this.$d.toUTCString();
    };
    return Dayjs2;
  })();
  var proto = Dayjs.prototype;
  dayjs.prototype = proto;
  [["$ms", MS], ["$s", S], ["$m", MIN], ["$H", H], ["$W", D], ["$M", M], ["$y", Y], ["$D", DATE]].forEach(function(g) {
    proto[g[1]] = function(input) {
      return this.$g(input, g[0], g[1]);
    };
  });
  dayjs.extend = function(plugin, option) {
    if (!plugin.$i) {
      plugin(option, Dayjs, dayjs);
      plugin.$i = true;
    }
    return dayjs;
  };
  dayjs.locale = parseLocale;
  dayjs.isDayjs = isDayjs;
  dayjs.unix = function(timestamp) {
    return dayjs(timestamp * 1e3);
  };
  dayjs.en = Ls[L];
  dayjs.Ls = Ls;
  dayjs.p = {};
  var esm_default = dayjs;

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/data/deliveryOptions.js
  var deliveryOptions = [{
    id: "1",
    deliveryDays: 7,
    priceCents: 0
  }, {
    id: "2",
    deliveryDays: 3,
    priceCents: 499
  }, {
    id: "3",
    deliveryDays: 1,
    priceCents: 999
  }];
  function getDeliveryOption(deliveryOptionId) {
    let deliveryOption;
    deliveryOptions.forEach((option) => {
      if (option.id === deliveryOptionId) {
        deliveryOption = option;
      }
    });
    return deliveryOption || deliveryOptions[0];
  }

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/data/orders.js
  var orders = JSON.parse(localStorage.getItem("orders")) || [];
  function addOrder(order) {
    orders.unshift(order);
    saveToStorage2();
  }
  function saveToStorage2() {
    localStorage.setItem("orders", JSON.stringify(orders));
  }

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/scripts/checkout/paymentSummary.js
  function renderPaymentSummary() {
    let productPriceCents = 0;
    let shippingPriceCents = 0;
    cart.forEach((cartItem) => {
      const product = getProduct(cartItem.productId);
      productPriceCents += product.priceCents * cartItem.quantity;
      const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
      shippingPriceCents += deliveryOption.priceCents;
    });
    const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
    const taxCents = totalBeforeTaxCents * 0.1;
    const totalCents = totalBeforeTaxCents + taxCents;
    const paymentSummaryHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (3):</div>
      <div class="payment-summary-money">
        $${formatCurrency(productPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">
        $${formatCurrency(shippingPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalBeforeTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">
        $${formatCurrency(taxCents)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">
        $${formatCurrency(totalCents)}
      </div>
    </div>

    <button class="place-order-button button-primary
      js-place-order">
      Place your order
    </button>
  `;
    document.querySelector(".js-payment-summary").innerHTML = paymentSummaryHTML;
    document.querySelector(".js-place-order").addEventListener("click", async () => {
      try {
        const response = await fetch("https://supersimplebackend.dev/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            cart
          })
        });
        const order = await response.json();
        addOrder(order);
      } catch (error) {
        console.log("Unexpected error. Try again later.");
      }
      window.location.href = "orders.html";
    });
  }

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/scripts/checkout/orderSummary.js
  function renderOrderSummary() {
    let cartSummaryHTML = "";
    cart.forEach((cartItem) => {
      const productId = cartItem.productId;
      const matchingProduct = getProduct(productId);
      const deliveryOptionId = cartItem.deliveryOptionId;
      const deliveryOption = getDeliveryOption(deliveryOptionId);
      const today = esm_default();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,
        "days"
      );
      const dateString = deliveryDate.format(
        "dddd, MMMM D"
      );
      cartSummaryHTML += `
      <div class="cart-item-container
        js-cart-item-container
        js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingProduct.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>
            <div class="product-price">
              ${matchingProduct.getPrice()}
            </div>
            <div class="product-quantity
              js-product-quantity-${matchingProduct.id}">
              <span>
                Quantity: <span class="quantity-label">${cartItem.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary">
                Update
              </span>
              <span class="delete-quantity-link link-primary js-delete-link
                js-delete-link-${matchingProduct.id}"
                data-product-id="${matchingProduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
    });
    function deliveryOptionsHTML(matchingProduct, cartItem) {
      let html = "";
      deliveryOptions.forEach((deliveryOption) => {
        const today = esm_default();
        const deliveryDate = today.add(
          deliveryOption.deliveryDays,
          "days"
        );
        const dateString = deliveryDate.format(
          "dddd, MMMM D"
        );
        const priceString = deliveryOption.priceCents === 0 ? "FREE" : `$${formatCurrency(deliveryOption.priceCents)} -`;
        const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
        html += `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
          <input type="radio"
            ${isChecked ? "checked" : ""}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `;
      });
      return html;
    }
    document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;
    document.querySelectorAll(".js-delete-link").forEach((link) => {
      link.addEventListener("click", () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);
        const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );
        container.remove();
        renderPaymentSummary();
      });
    });
    document.querySelectorAll(".js-delivery-option").forEach((element) => {
      element.addEventListener("click", () => {
        const { productId, deliveryOptionId } = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
        renderOrderSummary();
        renderPaymentSummary();
      });
    });
  }

  // ../../tmp/claude-0/-home-claude/960a21f0-9f14-5b29-800e-3a5f2f8d344a/scratchpad/build/src/scripts/checkout.js
  async function loadPage() {
    try {
      await loadProductsFetch();
      const value = await new Promise((resolve, reject) => {
        loadCart(() => {
          resolve("value3");
        });
      });
    } catch (error) {
      console.log("Unexpected error. Please try again later.");
    }
    renderOrderSummary();
    renderPaymentSummary();
  }
  loadPage();
})();
