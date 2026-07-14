export interface MenuItem {
    id: string;
    name: string;
    description: string;
    longDescription: string;
    price: number;
    country: 'Nigeria' | 'Ghana' | 'Cameroon' | 'Congo' | 'Jamaica';
    image: string;
}

export const menuItems: MenuItem[] = [
    // NIGERIA
    {
        id: "nig-01",
        name: "A5 Wagyu Beef Suya",
        description: "Wagyu beef crusted with traditional Yaji spices, roasted over charcoal and served with pickled red onions.",
        longDescription: "Elevating the iconic street food to unprecedented heights, our Wagyu Suya utilizes premium A5 cuts that melt on the tongue. It is heavily crusted in a robust, smoky Yaji peanut-spice blend sourced directly from Kano, then quickly seared over open white-hot charcoal. It arrives with a delicate red onion and cucumber pickle to balance the intense heat and richness.",
        price: 38,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-02",
        name: "Lobster Pepper Soup",
        description: "Scottish lobster tail steeped in a fiery, aromatic broth of native Nigerian herbs and spices.",
        longDescription: "A luxurious take on the beloved West African restorative broth. We poach whole Scottish lobster tails in a vibrantly spicy, deeply complex liquor made from authentic grains of selim, uda pods, and calabash nutmeg. It is light, violently flavorful, and incredibly warming.",
        price: 45,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1548943487-a2e4142f5bf3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-03",
        name: "Fine Jollof Arancini",
        description: "Classic smoky party Jollof rice prepared as elegant arancini bites, with a rich roasted red pepper coulis.",
        longDescription: "Capturing the intense smokiness of traditional firewood 'party' Jollof, these crisp risotto-style bites are stuffed with a core of spiced plantain puree, breaded, and fried until golden. Delivered on a pool of heavily reduced, sweet-and-spicy red bell pepper coulis.",
        price: 18,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1626200419189-39c89bdf1146?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-04",
        name: "Efo Riro & Herb Crusted Halibut",
        description: "Pan-seared halibut fillet resting on a bed of rich spinach efo riro with locust bean reduction.",
        longDescription: "A stunning fish dish that marries the delicate, flaky texture of fresh Halibut with the earthy, umami-dense complexity of traditional Efo Riro. The spinach is slowly cooked down with assorted capsicums and fermented locust beans (Iru) to create a phenomenal depth of flavor.",
        price: 35,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-05",
        name: "Asun Goat Cutlets",
        description: "Spicy roasted goat meat cutlets sautéed in a blazing habanero and onion jam.",
        longDescription: "An upscale rendition of the classic Yoruba party meat. Frenched goat cutlets are slowly roasted until tender, then aggressively sautéed in a sticky, blisteringly hot reduction of habanero, sweet onions, and bell peppers. Strictly for those who appreciate intense spice.",
        price: 32,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-06",
        name: "Pounded Yam & Egusi Elegance",
        description: "Velvety pounded yam served natively alongside a premium seafood-infused melon seed stew.",
        longDescription: "The absolute pinnacle of Nigerian culinary tradition, presented with fine-dining finesse. The Egusi (melon seed) stew is laced with crab meat, prawns, and dried fish, thickened to a gorgeous texture, and served alongside flawlessly smooth, cloud-like pounded yam spheres.",
        price: 30,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1605522507856-749e7b2f9f83?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-07",
        name: "Ayamase Designer Stew",
        description: "Spiced green bell pepper and fermented locust bean stew, served with Ofada rice.",
        longDescription: "Known natively as Designer Stew, this rich, deeply savory, dark-green sauce is created by bleaching palm oil and frying a highly spiced mix of green peppers, assorted meats, and boiled eggs. Served over distinctively nutty, unpolished Ofada rice.",
        price: 28,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1540507204918-090c8a6c8e31?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-08",
        name: "Nkwobi Bone Marrow",
        description: "Cow foot delicacies served elegantly in the bone marrow, enriched with spicy palm oil sauce.",
        longDescription: "An Igbo cultural staple reimagined. Tenderized cow foot is tossed in a rich, alkaline palm oil emulsion thickened with potash, flavored heavily with Utazi leaves and spicy pepper, presented strikingly within roasted bone marrow canoes.",
        price: 24,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-09",
        name: "Golden Puff-Puff with Palm Wine Drizzle",
        description: "Airy, lightly sweet dough balls infused with nutmeg, drizzled with a rich palm wine syrup.",
        longDescription: "Nigeria’s favorite street-side sweet. The batter is fermented to achieve a distinctively soft, brioche-like interior, fried to a golden crisp, and served with an exceptionally unique dipping syrup crafted by reducing fresh palm wine and cane sugar.",
        price: 12,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1602030638412-bb8d20c51344?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "nig-10",
        name: "Zobo Hibiscus Sorbet",
        description: "A palate-cleansing sorbet made from spiced hibiscus, cloves, and ginger.",
        longDescription: "A highly refreshing end to a spicy meal. We steep dried Roselle plant leaves with fresh ginger, pineapple rind, and cloves to create a deeply scarlet, tart, and fragrant base that is spun into an elegant, icy sorbet.",
        price: 10,
        country: "Nigeria",
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop"
    },

    // GHANA
    {
        id: "gha-01",
        name: "Opulent Waakye Platter",
        description: "Rice and beans cooked in dried sorghum leaves, served with premium shito, spaghetti, and wagyu wele.",
        longDescription: "A love letter to the bustling streets of Accra. This distinctly crimson rice and beans dish derives its color from indigenous sorghum leaves. Plated ornately with slow-cooked Wagyu beef skin (Wele), a perfectly boiled egg, rich tomato stew, and an intensely umami, dark-roasted Shito pepper sauce.",
        price: 28,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-02",
        name: "Red Red with Scallop Kelewele",
        description: "Creamy black-eyed pea stew accompanied by spiced, incredibly tender plantain and seared scallops.",
        longDescription: "A brilliantly colorful Ghanaian classic. The black-eyed peas are simmered gently in ethically sourced, flavorful red palm oil with onions and tomatoes. We pair it with Kelewele (peppery, ginger-spiced fried plantains) and elevate the dish with massive, butter-basted sea scallops.",
        price: 34,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-03",
        name: "Premium Groundnut Soup with Omo Tuo",
        description: "Velvety peanut butter soup loaded with smoked guinea fowl, served with soft rice balls.",
        longDescription: "Nkatenkwan (Groundnut Soup) represents the soul of Ghanaian comfort food. Our rendition uses freshly roasted, crushed peanuts simmered into an incredibly rich and savory broth. We submerge tender smoked guinea fowl within it and serve accompanied by flawless Omo Tuo (rice balls) for dipping.",
        price: 26,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1548943487-a2e4142f5bf3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-04",
        name: "Tilapia Banku Parcel",
        description: "Fermented corn and cassava dough paired with sharply spiced grilled whole Tilapia.",
        longDescription: "A coastal masterpiece. The Banku offers a delightful, slightly sour tang that cuts through the heat of the freshly made green chili and tomato sambal. The centerpiece is a whole, expertly grilled Tilapia fish, scored, marinated in ginger and garlic, and blistered to perfection.",
        price: 32,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-05",
        name: "Fufu and Light Soup",
        description: "Silky pounded cassava and plantain drenched in a fiery, tomato-based goat light soup.",
        longDescription: "A ceremonial staple requiring great skill. The soup is broth-like but deceptively fiery, building a heat that lingers pleasantly on the palate. Succulent cuts of slow-cooked goat meat fall entirely off the bone. Paired with freshly pounded, impeccably smooth Fufu.",
        price: 30,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1605522507856-749e7b2f9f83?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-06",
        name: "Kelewele & Peanuts",
        description: "Spicy, ginger-infused fried plantains tossed delicately with roasted peanuts.",
        longDescription: "A beloved Ghanaian evening snack brought squarely into the dining room. Ripe plantains are cubed, marinated entirely in freshly ground ginger, cloves, and chili, then fried until they develop a deeply caramelized, chewy exterior. Tossed with lightly salted roasted peanuts.",
        price: 14,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1626200419189-39c89bdf1146?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-07",
        name: "Kenkey with Fried Fish & Shito",
        description: "Sourdough corn dumpling wrapped in corn husks, served with crispy red snapper and hot black pepper sauce.",
        longDescription: "A testament to the diverse fermentation practices across West Africa. The sour, dense Ga Kenkey is the perfect vessel for taking directly to the deep-fried, crisp Red Snapper and our house-made artisanal Shito—a spectacularly dark, fish-infused chili sauce.",
        price: 25,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-08",
        name: "Kontomire Stew with Boiled Yam",
        description: "Savory cocoyam leaves stewed with palm oil, melon seeds, and smoked salmon.",
        longDescription: "Also known affectionately as 'Palava Sauce', this highly nutritious, emerald-green stew relies on the unique flavor of tender cocoyam (taro) leaves. We fold in roasted melon seeds and premium flakes of Scottish smoked salmon, pairing it with precisely boiled, floury white yam.",
        price: 24,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1540507204918-090c8a6c8e31?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-09",
        name: "Chichinga Suya Skewers",
        description: "Tenderized lamb fillets coated heavily in spiced peanut rub, grilled over open coals.",
        longDescription: "Ghana's magnificent iteration of the West African kebab. The lamb is marinated for 24 hours, guaranteeing exceptional tenderness, then rolled tightly in our proprietary blend of roasted peanut flour and warm spices. Smoked gently over coal and served on miniature charcoal grills.",
        price: 22,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "gha-10",
        name: "Bofrot & Sobolo Infusion",
        description: "Golden fried dough bites served alongside a hibiscus and ginger nectar.",
        longDescription: "Taking inspiration from the vibrant morning markets. The Bofrot (puff-puff) is crisp on the outside and airy within. We pair it natively with a stunningly presented shot of chilled Sobolo—a ginger and spiced hibiscus infusion.",
        price: 15,
        country: "Ghana",
        image: "https://images.unsplash.com/photo-1602030638412-bb8d20c51344?q=80&w=800&auto=format&fit=crop"
    },

    // CAMEROON
    {
        id: "cam-01",
        name: "Traditional Ndole with Black Tiger Prawns",
        description: "Slow-braised bitterleaf stew enriched with ground peanuts, topped with giant prawns and plantain.",
        longDescription: "The absolute crown jewel of Cameroonian cuisine. Ndole is an incredibly creamy, complex stew utilizing freshly washed bitterleaf (vernonia), pureed peanuts, and a deeply aromatic base. We crown the stew with monstrous, butter-seared Black Tiger prawns and serve it beside sweet, caramelized plantain.",
        price: 36,
        country: "Cameroon",
        image: "/assets/dish_ndole.png"
    },
    {
        id: "cam-02",
        name: "Signature Grilled Ntaba",
        description: "Authentic Douala goat meat cutlets, slow-grilled and served with spiced chimichurri.",
        longDescription: "A sophisticated elevation of Douala’s legendary street barbecue. Premium goat cutlets are marinated in a pungent, fragrant mix of njansa, white pepper, and country onion over 48 hours, then charred forcefully over an open flame. A dish of intense, smoky celebration.",
        price: 34,
        country: "Cameroon",
        image: "/assets/dish_ntaba.png"
    },
    {
        id: "cam-03",
        name: "Poulet DG (Directeur Général)",
        description: "An executive platter of free-range chicken cooked in a rich tomato, ginger, and plantain stew.",
        longDescription: "Historically designed to be served only to the 'General Manager', indicating its premium status. We utilize organic, free-range chicken, pan-fried and braised heavily in a tangy, richly spiced tomato, ginger sauce alongside perfectly fried chunks of ripe sweet plantain.",
        price: 29,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1548943487-a2e4142f5bf3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "cam-04",
        name: "Eru with Waterfufu",
        description: "Wild-foraged Eru leaves prepared with smoked fish and prime beef, accompanied by fermented cassava.",
        longDescription: "Hailing natively from the Manyu region, this stew features fibrous Okok (Eru) leaves intertwined with waterleaf. It is stewed decadently in rich palm oil and loaded meticulously with premium chunks of beef and smoked crayfish. The accompanying Waterfufu requires immense skill to prepare properly into a stretchy, smooth mash.",
        price: 28,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "cam-05",
        name: "Koki Corn (Gateau au Mais)",
        description: "Steamed fresh corn pudding wrapped in plantain leaves, served tender and fragrant.",
        longDescription: "A beautiful, delicate appetizer. Freshly harvested corn is pureed with tender spinach leaves and a hint of warm red palm oil, carefully wrapped entirely in fresh, fire-softened green plantain leaves, and steamed. It emerges as a brilliantly sweet, fragrant corn cake.",
        price: 16,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1626200419189-39c89bdf1146?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "cam-06",
        name: "Mbongo Tchobi",
        description: "A striking, deeply aromatic black soup made with burnt spices, served with fresh catfish.",
        longDescription: "Visually shocking but gastronomically brilliant. This legendary dish derives its profound, dark velvet color from burnt Mbongo spices. It possesses an intensely earthy, herbal, and warming flavor profile, beautifully complementing the tender, fatty cuts of fresh river catfish within.",
        price: 32,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1540507204918-090c8a6c8e31?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "cam-07",
        name: "Achu Soup (Yellow Soup)",
        description: "A highly spiced, vibrantly yellow soup served elegantly over pounded cocoyam.",
        longDescription: "A ceremonial pinnacle of the Northwest Region. Traditional Achu is characterized fiercely by its vibrant yellow color—derived explicitly from the intricate mixture of red palm oil, limestone (kanwa), and distinctive native spices. We serve it alongside phenomenally smooth pounded taro.",
        price: 30,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1605522507856-749e7b2f9f83?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "cam-08",
        name: "Soya Beef Skewers",
        description: "Cameroon's answer to the beef skewer, lightly seasoned with Maggi, onions, and white pepper.",
        longDescription: "A minimalist approach focusing cleanly on the extreme quality of the meat. Grass-fed beef is sliced thinly, tossed in a straightforward seasoning of crushed bouillon, intense white penja pepper, and grilled rapidly over high flames.",
        price: 20,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "cam-09",
        name: "Biteku-Teku (Amaranth Stew)",
        description: "Rich amaranth and spinach stew simmered with smoked oysters and crayfish.",
        longDescription: "A highly nutritious native green stew heavily utilizing biteku-teku (amaranth) cooked down gently. We luxuriously uplift the dish using smoked oysters and freshly ground jumbo crayfish for an oceanic, savory umami depth.",
        price: 24,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "cam-10",
        name: "Beignets Haricots",
        description: "Soft, golden dough puffs served intimately alongside creamy, savory red beans.",
        longDescription: "The definitive Cameroonian breakfast transitioned perfectly to an elegant appetizer. Hand-whipped yeast dough is fried to a puffy, delicate lightness and paired masterfully with heavily seasoned, slow-cooked savory black-eyed peas.",
        price: 18,
        country: "Cameroon",
        image: "https://images.unsplash.com/photo-1602030638412-bb8d20c51344?q=80&w=800&auto=format&fit=crop"
    },

    // CONGO
    {
        id: "con-01",
        name: "Liboke de Poisson",
        description: "Wild-caught tilapia marinated in lemongrass and ginger, steamed to perfection in fresh banana leaves.",
        longDescription: "A masterclass in gentle, aromatic cooking. Fresh tilapia is heavily massaged with a paste of lemongrass, fresh garlic, and young ginger, entirely enclosed securely within fire-wilted banana leaves, and steamed. The fish absorbs the botanical aroma of the leaf, flaking apart beautifully at the touch of a fork.",
        price: 34,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-02",
        name: "Filet de Bœuf à la Moambé",
        description: "Prime beef fillet drenched in a luxurious, silky palm-nut (Moambé) sauce with an accompaniment of Saka-Saka.",
        longDescription: "Moambé represents the opulent, rich heart of Congolese cuisine. We take premium filet mignon and slow-braise it securely inside a concentrated, deeply nutty, and remarkably silky extract of palm nuts. Served beside a portion of heavily seasoned Saka-Saka (cassava leaves).",
        price: 42,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-03",
        name: "Pondu (Saka-Saka) & Smoked Guinea Fowl",
        description: "Classic cassava leaves slowly simmered, paired with tender, intensely smoked guinea fowl.",
        longDescription: "Cassava leaves form the absolute bedrock of Congolese nutritional heritage. The leaves are mashed thoroughly and stewed slowly over hours with eggplant, leeks, and palm oil to eliminate any bitterness. Served draped over robust, deeply woody smoked guinea fowl pieces.",
        price: 30,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1540507204918-090c8a6c8e31?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-04",
        name: "Makayabu Fritters",
        description: "Salted cod fritters lightly accented with Congolese chili oil and a citrus aioli dip.",
        longDescription: "A testament to historical coastal trading. Hearty flakes of salted and rehydrated cod (Makayabu) are whipped cleanly into a delicate potato and herb batter, gently flash-fried to a startling golden crunch, and served precisely alongside an aioli spiked with native Pili-Pili chilies.",
        price: 18,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1626200419189-39c89bdf1146?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-05",
        name: "Capitaine Fumé",
        description: "Smoked Nile perch served over a fiery tomato and onion compote.",
        longDescription: "A remarkable offering from the Congo River. Huge, meaty steaks of Nile Perch (Capitaine) are dry-smoked over hardwood, imparting a profoundly dense flavor. It is presented resting atop an aggressively seasoned, reduced bed of sweet red onions and ripe tomatoes.",
        price: 36,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-06",
        name: "Poulet Mayo",
        description: "Grilled chicken skewers luxuriously tossed in a signature smoky mayonnaise reduction.",
        longDescription: "A rapidly modernizing classic of Kinshasa's vibrant nightlife. Tender chicken thighs are highly seasoned and grilled, perfectly chopped, and heavily folded into a uniquely savory, warm mayonnaise blend spiked rigorously with chili and onions before being flashed under a broiler.",
        price: 24,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-07",
        name: "Fumbwa Stew with Groundnuts",
        description: "Wild-foraged Gnetum africanum leaves heavily stewed in rich, savory peanut butter.",
        longDescription: "Very similar in ingredient to Cameroonian Eru, the Congolese Fumbwa leans aggressively into the richness of peanuts. The tough, wiry leaves are boiled into complete submission, then flooded with a silky peanut paste and smoked barbel fish.",
        price: 26,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1605522507856-749e7b2f9f83?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-08",
        name: "Maboke de Boeuf",
        description: "Succulent beef heavily spiced with native spices, steamed exclusively inside leaf parcels.",
        longDescription: "The cousin of Liboke de Poisson, substituting fish for remarkably tender, fat-marbled cuts of beef. The sealed leaf parcels act effectively as a pressure cooker, marrying the intense aromatics, juices, and native spices completely into the meat.",
        price: 35,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1548943487-a2e4142f5bf3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-09",
        name: "Manioc & Pili-Pili Relish",
        description: "Fermented cassava bread chunks served intimately alongside an intense Pili-Pili pepper jelly.",
        longDescription: "Chikwangue (fermented cassava) requires an arduous, days-long preparation process yielding a very distinct, sour, rubbery bread. It is paired here effectively with an intensely sharp, slightly sweet Pili-Pili chili jelly offering a sophisticated palate teaser.",
        price: 15,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1602030638412-bb8d20c51344?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "con-10",
        name: "Lituma & Dabo",
        description: "Mashed plantain spheres accompanied dynamically by slow-cooked honey-glazed pork.",
        longDescription: "Lituma is the fine art of violently mashing boiled plantain until it reaches an entirely smooth, elastic consistency. We serve it molded beautifully alongside deeply rich, slow-braised pork shoulder glazed elegantly in wild forest honey.",
        price: 30,
        country: "Congo",
        image: "https://images.unsplash.com/photo-1626200419189-39c89bdf1146?q=80&w=800&auto=format&fit=crop"
    },

    // JAMAICA
    {
        id: "jam-01",
        name: "Oak-Smoked Jerk Pork Belly",
        description: "48-hour marinated pork belly smoked over genuine pimento wood, served with vibrant mango salsa.",
        longDescription: "An absolute homage strictly to the fiery pits of Boston Bay. Our pork belly is scored aggressively and drowned in a tremendously fierce marinade consisting of scotch bonnets, allspice (pimento), scallions, and thyme. Subjected to slow, rhythmic smoking over imported pimento logs. It shatters crisply on the outside and melts perfectly internally.",
        price: 28,
        country: "Jamaica",
        image: "/assets/dish_jerk.png"
    },
    {
        id: "jam-02",
        name: "Ackee & Saltfish Timbales",
        description: "Jamaica’s national dish reimagined into elegant timbales with scotch bonnet oil and fried dumpling crisp.",
        longDescription: "A sophisticated reinvention of the classic morning dish. The intensely savory, rehydrated salt cod is meticulously folded into the silky, buttery lobes of imported Ackee fruit. We assemble it beautifully within a cylinder, topping it expertly with micro-greens and a razor-thin fried dumpling crisp.",
        price: 24,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1540507204918-090c8a6c8e31?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-03",
        name: "Curry Goat Medallions",
        description: "Boneless goat medallions slow-cooked in artisanal Jamaican curry, with thyme and coconut rice & peas.",
        longDescription: "Curry goat demands deep, unforgiving patience. By utilizing highly tender boneless medallions instead of rough cuts, we allow the rich, turmeric-heavy West Indian curry powder to thoroughly penetrate the meat over an 8-hour low braise. Served traditionally with aromatic coconut-infused rice & peas.",
        price: 32,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-04",
        name: "Oxtail & Butter Bean Ragout",
        description: "Slow-braised oxtail pulled from the bone, formed expertly into a rich ragout with creamy butter beans and spinners.",
        longDescription: "The deeply gelatinous, collagen-rich nature of oxtail creates a sauce of unparalleled thickness. Browned forcefully in sugar and braised until collapsing, we shred the meat cleanly from the bone, tossing it heavily with creamy butter beans and traditional 'spinner' dumplings.",
        price: 29,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1548943487-a2e4142f5bf3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-05",
        name: "Escovitch Snapper",
        description: "Crispy whole snapper deeply crowned with a fiercely acidic and spicy pickled vegetable medley.",
        longDescription: "A spectacularly vibrant dish showcasing indigenous Caribbean techniques. The fresh Snapper is fried completely whole to ensure a heavily blistered, crisp skin. It is then smothered dramatically under a sharp, vinegar-based escovitch pickle of carrots, chayote, and aggressive scotch bonnet peppers.",
        price: 34,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-06",
        name: "Jerk Chicken Roulade",
        description: "De-boned chicken thoroughly stuffed with callaloo, smoked heavily and sliced beautifully.",
        longDescription: "A highly technical approach to the classic. We carefully debone a whole chicken, pack it tightly with steamed local callaloo greens, and roll it effectively into a tight cylinder. It gets the full jerk treatment—marinated intensely, smoked heavily, and sliced thinly to reveal a gorgeous spiral of flavors.",
        price: 28,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1605522507856-749e7b2f9f83?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-07",
        name: "Brown Stew Snapper Fillet",
        description: "Skillet-browned fish fillet allowed to simmer gracefully in a deeply savory, slightly sweet brown sauce.",
        longDescription: "A wildly comforting masterpiece. The fish is gently seared entirely off before returning immediately into a thick, heavily aromatic gravy constructed precisely from caramelized brown sugar, fresh thyme, tomatoes, and bright bell peppers.",
        price: 30,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-08",
        name: "Callaloo & Roasted Breadfruit",
        description: "Earthy, nutrient-dense callaloo greens sautéed directly beside charred, buttery slices of breadfruit.",
        longDescription: "A totally vegan plate packing incredible depth. Native callaloo is shredded finely and quickly steamed with onions and garlic. Breadfruit—an absolute tropical marvel—is fire-roasted until the interior mimics the spectacular texture of warm, high-quality bread.",
        price: 20,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1626200419189-39c89bdf1146?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-09",
        name: "Peppered Shrimp Brochette",
        description: "Head-on shrimp extensively coated in fiercely hot scotch bonnet and garlic paste, skewered and flamed.",
        longDescription: "Paying immense respect explicitly to the street vendors of Middle Quarters. We heavily coat massive, fresh head-on shrimp in an alarmingly vibrant red pepper and garlic blend, before charring them ferociously on open steel grates.",
        price: 25,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "jam-10",
        name: "Jamaican Rum Cake (Toto)",
        description: "A spectacularly dense spiced coconut cake, soaked deliberately in premium aged Jamaican rum.",
        longDescription: "A historically significant cake. Built robustly with freshly grated coconut, nutmeg, and allspice. We intentionally drench the finished sponge thoroughly in a rich syrup composed distinctively of high-proof aged dark rum and brown sugar, serving it slightly warmed.",
        price: 15,
        country: "Jamaica",
        image: "https://images.unsplash.com/photo-1602030638412-bb8d20c51344?q=80&w=800&auto=format&fit=crop"
    }
];
