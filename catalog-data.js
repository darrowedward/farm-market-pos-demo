// Shared demo catalog seed for MarketTill.
// Loaded by till.html, app/index.html (Electron), and MarketTill-Sample-Register.html.
// Bump MARKET_CATALOG_VERSION whenever this list changes so returning browsers
// pick up the new items instead of keeping an old cached catalog.
(function () {
  window.MARKET_CATALOG_VERSION = 2;

  window.MARKET_CATALOG = [
    // --- Willow Wild (crafts: knitwear) ---
    { vendor: "Willow_Wild", name: "Socks", code: "WW6", price: 6 },
    { vendor: "Willow_Wild", name: "Mittens", code: "WW12", price: 12 },
    { vendor: "Willow_Wild", name: "Hat", code: "WW20", price: 20 },
    { vendor: "Willow_Wild", name: "Gloves", code: "WW10", price: 10 },
    { vendor: "Willow_Wild", name: "Toque", code: "WW14", price: 14 },
    { vendor: "Willow_Wild", name: "Scarf", code: "WW15", price: 15 },

    // --- Homegrown (bakery / eggs / dairy) ---
    { vendor: "Homegrown", name: "Sourdough loaf - whole", code: "HG001", price: 10 },
    { vendor: "Homegrown", name: "Sourdough loaf - half", code: "HG002", price: 6 },
    { vendor: "Homegrown", name: "Sourdough loaf - quarter", code: "HG003", price: 4 },
    { vendor: "Homegrown", name: "Cinnamon buns - 4pk", code: "HG004", price: 8 },
    { vendor: "Homegrown", name: "Butter - 250g", code: "HG005", price: 6 },
    { vendor: "Homegrown", name: "Whipped tallow cream", code: "HG008", price: 18 },
    { vendor: "Homegrown", name: "Chicken eggs - doz", code: "HG009", price: 7 },
    { vendor: "Homegrown", name: "Whole milk - 1L", code: "HG010", price: 5 },

    // --- Whalen Apiaries (honey / apiary) ---
    { vendor: "Whalen_Apiaries", name: "Honey $9", code: "WAH9", price: 9 },
    { vendor: "Whalen_Apiaries", name: "Honey $18", code: "WAH18", price: 18 },
    { vendor: "Whalen_Apiaries", name: "Honey $25", code: "WAH25", price: 25 },
    { vendor: "Whalen_Apiaries", name: "Candles $10", code: "WAC10", price: 10 },
    { vendor: "Whalen_Apiaries", name: "Bee Pollen", code: "WABP", price: 15 },
    { vendor: "Whalen_Apiaries", name: "Beeswax Wrap - 3pk", code: "WABW", price: 16 },
    { vendor: "Whalen_Apiaries", name: "Propolis Tincture", code: "WAPT", price: 14 },

    // --- Cedar Springs (pantry / preserves) ---
    { vendor: "Cedar_Springs", name: "Oatmeal - 910g", code: "CS026", price: 8.55 },
    { vendor: "Cedar_Springs", name: "Navy Beans - 910g", code: "CS012", price: 6.75 },
    { vendor: "Cedar_Springs", name: "Apple Cider Vinegar", code: "CS005", price: 7.95 },
    { vendor: "Cedar_Springs", name: "Dried Lentils - 500g", code: "CS033", price: 5.5 },
    { vendor: "Cedar_Springs", name: "Maple Syrup - 250ml", code: "CS040", price: 12 },
    { vendor: "Cedar_Springs", name: "Granola - 400g", code: "CS045", price: 9 },

    // --- Rich Wine (beverages) ---
    { vendor: "Rich_Wine", name: "River Mist", code: "RW1", price: 15 },
    { vendor: "Rich_Wine", name: "Serenity", code: "RW2", price: 16 },
    { vendor: "Rich_Wine", name: "Sunset Blush", code: "RW3", price: 15 },
    { vendor: "Rich_Wine", name: "Winter Warmer", code: "RW4", price: 17 },

    // --- Amy Chomyn (prepared food / personal care) ---
    { vendor: "Amy_Chomyn", name: "Cheesecake-$5", code: "AC5", price: 5 },
    { vendor: "Amy_Chomyn", name: "Cheesecake - slice", code: "AC3", price: 3 },
    { vendor: "Amy_Chomyn", name: "Bath Bomb Sm", code: "ACB1", price: 4 },
    { vendor: "Amy_Chomyn", name: "Bath Bomb Lg", code: "ACB2", price: 7 },
    { vendor: "Amy_Chomyn", name: "Lip Balm", code: "ACL1", price: 4 },

    // --- Back Acre (produce) ---
    { vendor: "Back_Acre", name: "Carrots", code: "BAC4", price: 4.25 },
    { vendor: "Back_Acre", name: "Salad Mix", code: "BASM", price: 6 },
    { vendor: "Back_Acre", name: "Beets - bunch", code: "BAB1", price: 3.5 },
    { vendor: "Back_Acre", name: "Potatoes - 5lb", code: "BAP5", price: 6 },
    { vendor: "Back_Acre", name: "Zucchini", code: "BAZ1", price: 3 },

    // --- Old Stone (produce) ---
    { vendor: "Old_Stone", name: "Head Lettuce", code: "OS3", price: 3.5 },
    { vendor: "Old_Stone", name: "Tomatoes - lb", code: "OS5", price: 4 },
    { vendor: "Old_Stone", name: "Cucumbers", code: "OS7", price: 2.5 },
    { vendor: "Old_Stone", name: "Peppers", code: "OS9", price: 3.75 },

    // --- Radicle Root (herbal / preserves) ---
    { vendor: "Radicle_Root", name: "Tea Blends", code: "RRH1", price: 8 },
    { vendor: "Radicle_Root", name: "Herbal Tincture", code: "RR2", price: 14 },
    { vendor: "Radicle_Root", name: "Dried Herbs", code: "RR4", price: 6 },
    { vendor: "Radicle_Root", name: "Infused Honey", code: "RR6", price: 12 },

    // --- Maple Ridge (personal care) ---
    { vendor: "Maple_Ridge", name: "Day Cream", code: "MR3", price: 15 },
    { vendor: "Maple_Ridge", name: "Night Cream", code: "MR5", price: 16 },
    { vendor: "Maple_Ridge", name: "Lip Balm", code: "MR7", price: 5 },
    { vendor: "Maple_Ridge", name: "Body Butter", code: "MR9", price: 14 },

    // --- Hammer (crafts: jewelry) ---
    { vendor: "Hammer", name: "Bracelet-Mystery", code: "HTC002", price: 16 },
    { vendor: "Hammer", name: "Necklace", code: "HTC004", price: 22 },
    { vendor: "Hammer", name: "Earrings", code: "HTC006", price: 18 },
    { vendor: "Hammer", name: "Keychain", code: "HTC008", price: 9 },

    // --- Market (house / supplies) ---
    { vendor: "Market", name: "Bags-Biodegradable", code: "BAGS", price: 0.35 },
    { vendor: "Market", name: "Pop", code: "POP", price: 2 },
    { vendor: "Market", name: "Water Bottle", code: "WATER", price: 2.5 },
    { vendor: "Market", name: "Chips", code: "CHIPS", price: 3 },
    { vendor: "Market", name: "Ice Cream Bar", code: "ICE1", price: 3.5 },

    // --- Sunny Acres (produce) ---
    { vendor: "Sunny_Acres", name: "Sweet Corn - dozen", code: "SA01", price: 6 },
    { vendor: "Sunny_Acres", name: "Green Beans - lb", code: "SA02", price: 4 },
    { vendor: "Sunny_Acres", name: "Snap Peas - pint", code: "SA03", price: 5 },
    { vendor: "Sunny_Acres", name: "Zucchini", code: "SA04", price: 3 },
    { vendor: "Sunny_Acres", name: "Yellow Squash", code: "SA05", price: 3.25 },
    { vendor: "Sunny_Acres", name: "Cucumbers", code: "SA06", price: 2.75 },
    { vendor: "Sunny_Acres", name: "Heirloom Tomatoes", code: "SA07", price: 5 },

    // --- Old Barn Bakery (bakery) ---
    { vendor: "Old_Barn_Bakery", name: "Baguette", code: "OBB01", price: 5 },
    { vendor: "Old_Barn_Bakery", name: "Rye Loaf", code: "OBB02", price: 7 },
    { vendor: "Old_Barn_Bakery", name: "Cinnamon Rolls - 4pk", code: "OBB03", price: 9 },
    { vendor: "Old_Barn_Bakery", name: "Croissant", code: "OBB04", price: 4 },
    { vendor: "Old_Barn_Bakery", name: "Multigrain Loaf", code: "OBB05", price: 8 },
    { vendor: "Old_Barn_Bakery", name: "Dinner Rolls - 6pk", code: "OBB06", price: 6 },
    { vendor: "Old_Barn_Bakery", name: "Banana Bread", code: "OBB07", price: 7.5 },

    // --- Pasture Prime (eggs / dairy) ---
    { vendor: "Pasture_Prime", name: "Duck Eggs - doz", code: "PP01", price: 9 },
    { vendor: "Pasture_Prime", name: "Goat Cheese - log", code: "PP02", price: 11 },
    { vendor: "Pasture_Prime", name: "Farmhouse Cheddar", code: "PP03", price: 10 },
    { vendor: "Pasture_Prime", name: "Plain Yogurt - 500g", code: "PP04", price: 6 },
    { vendor: "Pasture_Prime", name: "Butter - 250g", code: "PP05", price: 6.5 },
    { vendor: "Pasture_Prime", name: "Whole Milk - 1L", code: "PP06", price: 5 },
    { vendor: "Pasture_Prime", name: "Cream Cheese", code: "PP07", price: 5.5 },

    // --- Golden Hive (honey / apiary) ---
    { vendor: "Golden_Hive", name: "Creamed Honey", code: "GH01", price: 11 },
    { vendor: "Golden_Hive", name: "Honeycomb", code: "GH02", price: 14 },
    { vendor: "Golden_Hive", name: "Beeswax Candles - pair", code: "GH03", price: 12 },
    { vendor: "Golden_Hive", name: "Mead - bottle", code: "GH04", price: 22 },
    { vendor: "Golden_Hive", name: "Honey Sticks - 10pk", code: "GH05", price: 5 },
    { vendor: "Golden_Hive", name: "Propolis Spray", code: "GH06", price: 13 },
    { vendor: "Golden_Hive", name: "Bee Pollen Granules", code: "GH07", price: 15 },

    // --- Preserve Pantry (preserves) ---
    { vendor: "Preserve_Pantry", name: "Strawberry Jam", code: "PPJ01", price: 7 },
    { vendor: "Preserve_Pantry", name: "Dill Pickles", code: "PPJ02", price: 8 },
    { vendor: "Preserve_Pantry", name: "Salsa - mild", code: "PPJ03", price: 7.5 },
    { vendor: "Preserve_Pantry", name: "Applesauce", code: "PPJ04", price: 6 },
    { vendor: "Preserve_Pantry", name: "Peach Preserves", code: "PPJ05", price: 8 },
    { vendor: "Preserve_Pantry", name: "Pickled Beets", code: "PPJ06", price: 7 },
    { vendor: "Preserve_Pantry", name: "Relish", code: "PPJ07", price: 6.5 },

    // --- Fiber Folk (crafts: wool) ---
    { vendor: "Fiber_Folk", name: "Wool Blanket", code: "FF01", price: 55 },
    { vendor: "Fiber_Folk", name: "Knit Scarf", code: "FF02", price: 18 },
    { vendor: "Fiber_Folk", name: "Felted Slippers", code: "FF03", price: 28 },
    { vendor: "Fiber_Folk", name: "Yarn Skein", code: "FF04", price: 9 },
    { vendor: "Fiber_Folk", name: "Wool Toque", code: "FF05", price: 16 },
    { vendor: "Fiber_Folk", name: "Mitten Set", code: "FF06", price: 14 },
    { vendor: "Fiber_Folk", name: "Knit Dishcloths - 3pk", code: "FF07", price: 8 },

    // --- Kettle Corner (prepared food) ---
    { vendor: "Kettle_Corner", name: "Kettle Corn - bag", code: "KC01", price: 5 },
    { vendor: "Kettle_Corner", name: "Fudge - slice", code: "KC02", price: 4 },
    { vendor: "Kettle_Corner", name: "Maple Taffy", code: "KC03", price: 3.5 },
    { vendor: "Kettle_Corner", name: "Roasted Almonds", code: "KC04", price: 7 },
    { vendor: "Kettle_Corner", name: "Caramel Popcorn", code: "KC05", price: 5.5 },
    { vendor: "Kettle_Corner", name: "Cotton Candy", code: "KC06", price: 3 },
    { vendor: "Kettle_Corner", name: "Chocolate Bark", code: "KC07", price: 6 },

    // --- Bloom and Bramble (personal care) ---
    { vendor: "Bloom_and_Bramble", name: "Soap Bar", code: "BB01", price: 7 },
    { vendor: "Bloom_and_Bramble", name: "Body Lotion", code: "BB02", price: 12 },
    { vendor: "Bloom_and_Bramble", name: "Bath Salts", code: "BB03", price: 9 },
    { vendor: "Bloom_and_Bramble", name: "Essential Oil Roller", code: "BB04", price: 11 },
    { vendor: "Bloom_and_Bramble", name: "Lip Scrub", code: "BB05", price: 6 },
    { vendor: "Bloom_and_Bramble", name: "Hand Salve", code: "BB06", price: 8 },
    { vendor: "Bloom_and_Bramble", name: "Room Spray", code: "BB07", price: 10 },

    // --- Riverbend Orchards (produce) ---
    { vendor: "Riverbend_Orchards", name: "Apples - bag", code: "RO01", price: 6 },
    { vendor: "Riverbend_Orchards", name: "Pears", code: "RO02", price: 5 },
    { vendor: "Riverbend_Orchards", name: "Cider - jug", code: "RO03", price: 9 },
    { vendor: "Riverbend_Orchards", name: "Apple Butter", code: "RO04", price: 7 },
    { vendor: "Riverbend_Orchards", name: "Apple Pie", code: "RO05", price: 14 },
    { vendor: "Riverbend_Orchards", name: "Dried Apple Rings", code: "RO06", price: 6 },
    { vendor: "Riverbend_Orchards", name: "Apple Crisp Kit", code: "RO07", price: 8 },

    // --- Woodland Mushrooms (produce) ---
    { vendor: "Woodland_Mushrooms", name: "Oyster Mushrooms", code: "WM01", price: 6 },
    { vendor: "Woodland_Mushrooms", name: "Shiitake Mushrooms", code: "WM02", price: 7 },
    { vendor: "Woodland_Mushrooms", name: "Mushroom Broth Mix", code: "WM03", price: 8 },
    { vendor: "Woodland_Mushrooms", name: "Dried Porcini", code: "WM04", price: 12 },
    { vendor: "Woodland_Mushrooms", name: "Lion's Mane", code: "WM05", price: 9 },
    { vendor: "Woodland_Mushrooms", name: "Mushroom Jerky", code: "WM06", price: 7 },
    { vendor: "Woodland_Mushrooms", name: "Grow Kit", code: "WM07", price: 20 },

    // --- Stonecrop Herbs (herbal / preserves) ---
    { vendor: "Stonecrop_Herbs", name: "Basil Pesto", code: "SH01", price: 8 },
    { vendor: "Stonecrop_Herbs", name: "Dried Oregano", code: "SH02", price: 4 },
    { vendor: "Stonecrop_Herbs", name: "Herb-Infused Oil", code: "SH03", price: 10 },
    { vendor: "Stonecrop_Herbs", name: "Seed Packets - 3pk", code: "SH04", price: 5 },
    { vendor: "Stonecrop_Herbs", name: "Herbal Tea Sachets", code: "SH05", price: 6 },
    { vendor: "Stonecrop_Herbs", name: "Garlic Braid", code: "SH06", price: 7 },
    { vendor: "Stonecrop_Herbs", name: "Chili Flakes", code: "SH07", price: 5 },

    // --- Thistle and Thyme (prepared food) ---
    { vendor: "Thistle_and_Thyme", name: "Meat Pie", code: "TT01", price: 9 },
    { vendor: "Thistle_and_Thyme", name: "Quiche Slice", code: "TT02", price: 6 },
    { vendor: "Thistle_and_Thyme", name: "Soup - jar", code: "TT03", price: 8 },
    { vendor: "Thistle_and_Thyme", name: "Chicken Pot Pie", code: "TT04", price: 10 },
    { vendor: "Thistle_and_Thyme", name: "Beef Stew - jar", code: "TT05", price: 11 },
    { vendor: "Thistle_and_Thyme", name: "Sausage Rolls - 4pk", code: "TT06", price: 9 },
    { vendor: "Thistle_and_Thyme", name: "Butter Tarts - 4pk", code: "TT07", price: 8 },

    // --- Northwind Leather (crafts: leather goods) ---
    { vendor: "Northwind_Leather", name: "Leather Wallet", code: "NL01", price: 32 },
    { vendor: "Northwind_Leather", name: "Leather Belt", code: "NL02", price: 28 },
    { vendor: "Northwind_Leather", name: "Keyfob", code: "NL03", price: 10 },
    { vendor: "Northwind_Leather", name: "Coin Purse", code: "NL04", price: 15 },
    { vendor: "Northwind_Leather", name: "Leather Journal", code: "NL05", price: 24 },
    { vendor: "Northwind_Leather", name: "Card Holder", code: "NL06", price: 18 },
    { vendor: "Northwind_Leather", name: "Leather Coasters - 4pk", code: "NL07", price: 20 },

    // --- Copper Kettle Ciders (beverages) ---
    { vendor: "Copper_Kettle_Ciders", name: "Spiced Apple Cider", code: "CK01", price: 6 },
    { vendor: "Copper_Kettle_Ciders", name: "Ginger Switchel", code: "CK02", price: 5 },
    { vendor: "Copper_Kettle_Ciders", name: "Rhubarb Cordial", code: "CK03", price: 7 },
    { vendor: "Copper_Kettle_Ciders", name: "Elderberry Syrup", code: "CK04", price: 12 },
    { vendor: "Copper_Kettle_Ciders", name: "Herbal Iced Tea", code: "CK05", price: 4 },
    { vendor: "Copper_Kettle_Ciders", name: "Kombucha - bottle", code: "CK06", price: 5.5 },
    { vendor: "Copper_Kettle_Ciders", name: "Root Beer - bottle", code: "CK07", price: 3.5 },
  ];
})();
