import type { FaqItem, ServiceSection } from "@/lib/content/types";

/**
 * Hand-written content for priority area pages, keyed by area slug (as in /pest-control-<slug>).
 * It replaces the shared template text on that page, so each page here is genuinely about its area.
 * Topics come from real Search Console queries (East/West searches, "price list", "bed bug … chembur").
 * Only write what is true: describe the area and how treatment is done. Never invent jobs, prices or reviews.
 */
export type AreaContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  quickAnswer: string;
  intro: string[];
  localHeading: string;
  localParagraphs: string[];
  signsHeading: string;
  signs: string[];
  sections: ServiceSection[];
  preventionHeading: string;
  prevention: string[];
  costHeading: string;
  cost: string[];
  /** Shown before the general FAQs. */
  faqs: FaqItem[];
  /** Date (YYYY-MM-DD) this page's text was last really changed. Defaults to AREA_CONTENT_UPDATED. */
  updated?: string;
};

/** The day the hand-written area pages went live. Change an area's own `updated` when you edit its text. */
export const AREA_CONTENT_UPDATED = "2026-12-21";

/**
 * Written for 24 Pest Control from publicly known facts about each place (roads, rivers, building types).
 * There are no real jobs in here yet. Add them when the owner supplies them, and never invent any.
 */
export const AREA_CONTENT: Record<string, AreaContent> = {
  andheri: {
    metaTitle: "Pest Control in Andheri East & West | 24 Pest Control",
    metaDescription: "Our office is in Andheri West. What to check for in Lokhandwala, Versova, Marol and MIDC, for flats, PGs and offices, and how to book an inspection.",
    h1: "Pest Control in Andheri East and West",
    quickAnswer: "24 Pest Control is based in Andheri West, so this is our home area. We treat flats, PGs, shops and offices on both sides of the railway line. Tell us the pest, your building and your floor, and we will inspect before giving you a written price.",
    intro: [
      "Andheri is really two places. The west side is mostly homes, from Versova village to the towers of Lokhandwala and Oshiwara. The east side has Marol, Chakala, SEEPZ and the MIDC estate, where homes sit beside offices, hotels and workshops.",
      "The right treatment depends on which of these you live or work in, so this page is split the same way.",
    ],
    localHeading: "Andheri West and Andheri East have different problems",
    localParagraphs: [
      "**West:** Lokhandwala and Versova are close to mangroves and the creek. Mosquitoes from there cannot be removed by treating one building, but the ones breeding on your own terrace, podium and balconies can. Around Four Bungalows, Seven Bungalows and DN Nagar, many older societies are being rebuilt, and digging next door can push rats into the buildings that remain.",
      "**East:** in Marol, Saki Naka and MIDC, a canteen, a godown and a housing society may share one lane. If rats or cockroaches keep returning, look at the shared wall, the garbage point and the drain line, and not only inside your own unit.",
      "**Both sides:** low spots, including the Andheri subway, are known for flooding in heavy rain. After water enters a ground floor, check for rats within days and for termites over the following months.",
    ],
    signsHeading: "Four checks for an Andheri flat or office",
    signs: [
      "Mosquito larvae in the podium planters or the tray under the AC outdoor unit",
      "Droppings near the office pantry bin on Monday morning",
      "A mud line behind a wardrobe on a wall that got damp in the rains",
      "Bites in a PG room after a new roommate or mattress arrived",
    ],
    sections: [
      { heading: "Offices in MIDC, SEEPZ and Chakala", body: "Office cockroaches usually trace back to three spots: the pantry sink, the vending machine and desk drawers with snacks. Gel suits all three, and staff can keep working.\n\nTell us about building entry passes, basement access and any rule on chemical paperwork **before** the visit. Getting these cleared often takes longer than the treatment." },
      { heading: "Shared flats and PGs near the metro", body: "People move in and out of shared flats often, and luggage is an easy ride for bed bugs. If one room has them, inspect every room in the flat on the same day. Treating only the room that complained usually moves the problem down the passage." },
    ],
    preventionHeading: "Worth doing before the monsoon in Andheri",
    prevention: [
      "Clear podium and terrace drains by the end of May.",
      "Fix grilles on ground-floor ducts if there is demolition or digging next door.",
      "Move cartons and files off the floor in ground-floor offices.",
    ],
    costHeading: "What affects the price in Andheri",
    cost: ["A one-bedroom flat in DN Nagar and a two-floor office in MIDC are quoted in completely different ways. For homes, we look at rooms and the pest. For offices, we look at pantries, floors, working hours and how often you need us. You get the price in writing after we see the place."],
    faqs: [
      { question: "Where is your office in Andheri?", answer: "At 301, Regency Tower, Linking Road, Andheri West, Mumbai 400053. We work every day from 9 am to 9 pm. Please call before coming, as our team may be out on visits." },
      { question: "Do you cover both Andheri East and West?", answer: "Yes, both. Share your nearest landmark when you call, because travel across the railway line at busy hours affects the time slot we can offer." },
      { question: "Can an office in Andheri East be treated on a Sunday?", answer: "We work on Sundays between 9 am and 9 pm, so it can be planned. You would need to arrange building entry and someone to open the premises." },
      { question: "Building work next door has brought rats. What should we do?", answer: "Ask the society to close duct grilles, drain covers and gaps below gates first. Then place traps or locked bait boxes along the shared wall. It helps to do this before demolition starts." },
    ],
    updated: "2026-12-22",
  },
  juhu: {
    metaTitle: "Pest Control in Juhu | 24 Pest Control",
    metaDescription: "Sea air, gardens and homes that stay shut for weeks: what causes pests in Juhu bungalows, flats and beachside restaurants, and how we treat them.",
    h1: "Pest Control in Juhu",
    quickAnswer: "In Juhu, the usual starting points are damp walls, gardens and homes that are kept closed. We inspect bungalows, flats and restaurants, find what the pest is feeding on and where it enters, and then give you a written quote before any treatment.",
    intro: [
      "Juhu has something most of Mumbai does not: bungalows with their own soil around them, especially in the JVPD Scheme. That brings trees and space, and also termites and ants that never bother a tenth-floor flat.",
      "Add salty, humid air from the beach and a row of hotels and eateries, and one standard package makes little sense here.",
    ],
    localHeading: "What the sea, the soil and the shut windows do",
    localParagraphs: [
      "**Humidity:** sea-facing rooms dry slowly. Wardrobes on an outside wall can stay slightly damp for months, which suits silverfish and termites. Leave a small gap behind them.",
      "**Garden soil:** termites living in the ground can reach a door frame through a crack in the plinth. In a bungalow, the outer wall line matters as much as the rooms inside.",
      "**Closed homes:** some houses are used only for part of the year. Water in unused floor traps dries up, and drain cockroaches then walk in. A bucket of water poured into each trap once a week prevents this.",
    ],
    signsHeading: "Signs worth acting on in a Juhu home",
    signs: [
      "Mud lines on the outer plinth, behind plants or a water meter",
      "Silver, fish-shaped insects between books or framed photos",
      "Large cockroaches in a bathroom that is rarely used",
      "Ant trails coming in from a tree branch that touches the window",
    ],
    sections: [
      { heading: "Bungalows: inspect the outside first", body: "We walk the compound before entering the house. The things to look at are the plinth, the septic tank cover, tree branches touching the roof, the servant quarters and the garden store.\n\nIf termites are active, the treatment line has to follow the outer wall. Paving, marble and old plumbing affect where drilling is possible, so **keep any house plans ready**." },
      { heading: "Restaurants and hotels near the beach", body: "Doors that stay open to the street, sand in the drains and deliveries through the day all make control harder. The kitchen drain, dishwash area and dry store need separate checks. Fly control begins at the bin area, long before any machine on the wall." },
    ],
    preventionHeading: "If your Juhu house stays closed for weeks",
    prevention: [
      "Ask the caretaker to run every tap and flush once a week.",
      "Open wardrobes and let a fan run for an hour on each visit.",
      "Empty plant trays, bird baths and any unused pond or fountain.",
      "Cut branches back so that nothing touches the building.",
    ],
    costHeading: "How we quote a Juhu property",
    cost: ["For a flat, we count rooms and look at the pest. For a bungalow, the length of the outer wall, garden and outbuildings matter more than the bedrooms. That is why we would rather visit than guess on the phone."],
    faqs: [
      { question: "Can you treat a bungalow garden in Juhu for mosquitoes?", answer: "Yes. We look for standing water first, including plant trays, drains and ponds, and then treat shaded resting places. Tell us about fish, pets and beehives beforehand so we can plan around them." },
      { question: "Is termite treatment possible with marble flooring?", answer: "Often yes, but drilling through marble leaves small filled marks. We look at other lines first, such as the outer wall or along the skirting, and show you the options before you decide." },
      { question: "Can a caretaker let you in if we are travelling?", answer: "Yes, if you confirm the arrangement with us. We can discuss the findings and quote with you by phone, and the caretaker can be told about re-entry and cleaning." },
      { question: "Do you visit homes in the JVPD Scheme?", answer: "Yes, Juhu is a short distance from our Andheri West office. Share the road number and gate details when booking, since some lanes have parking limits." },
    ],
    updated: "2026-12-22",
  },
  "vile-parle": {
    metaTitle: "Pest Control in Vile Parle | 24 Pest Control",
    metaDescription: "Student rooms, old societies and family homes in Vile Parle: how to deal with bed bugs, cockroaches and borers, and what to ask your landlord.",
    h1: "Pest Control in Vile Parle East and West",
    quickAnswer: "Vile Parle has many student rentals near its colleges and many older housing societies, so bed bugs, cockroaches and wood insects all need checking. We inspect the rooms, tell you which pest it is, and quote in writing. Bed bug work is planned as two visits.",
    intro: [
      "On the west side, colleges bring a steady flow of students into rented rooms and hostels. On the east side, around Hanuman Road and Nehru Road, there are long-settled families in older cooperative societies.",
      "A student moving out next month and a family with a forty-year-old teak cupboard need different advice. Both are below.",
    ],
    localHeading: "Rented rooms on one side, old timber on the other",
    localParagraphs: [
      "**Rented rooms:** beds, mattresses and cupboards are often passed from one tenant to the next. Bed bugs travel with them. The best time to check is the first evening, before your bags are unpacked.",
      "**Older societies:** wooden windows, lofts and heavy cupboards are common in older flats. Fine dry powder points to borers, and mud points to termites. The two need different treatments.",
      "**Rebuilding:** several older buildings in Parle are going for redevelopment. If your society is about to move out, check furniture for borers and bed bugs **before** it goes to the temporary flat.",
    ],
    signsHeading: "Quick checks in a Vile Parle room or flat",
    signs: [
      "Black dots along the mattress piping in a furnished rental",
      "Flour-like powder on the floor below an old cupboard",
      "Small cockroaches inside a shared kitchen's mixer or microwave",
      "Rustling in the loft where suitcases and papers are stored",
    ],
    sections: [
      { heading: "Students: what to do if your room has bed bugs", body: "1. Take clear photos of the bugs or marks, with the date.\n2. Tell the owner or warden in writing the same day.\n3. Do not carry your mattress to a friend's room.\n4. Bag your clothes, then hot-wash or tumble-dry them.\n5. Ask for the neighbouring rooms to be inspected as well.\n\nWho pays depends on your rent agreement, so read it and settle this before the visit is booked." },
      { heading: "Families: old furniture you want to keep", body: "Solid teak with a few pin holes is often worth treating. Hidden, unpolished parts such as the back panel and drawer base matter most, because beetles lay eggs in bare wood.\n\nMark the current holes with a pencil today. If new ones appear next to your marks, the insects are still active." },
    ],
    preventionHeading: "Small habits that help in Parle homes",
    prevention: [
      "Check second-hand beds and study tables outdoors, in good light.",
      "Agree on one fixed day a week to clean a shared kitchen.",
      "Clear newspapers from the loft, and store papers in closed plastic boxes.",
    ],
    costHeading: "Price for a room, a flat or a hostel",
    cost: ["A single rented room is quoted separately from a whole flat or a hostel floor. If the owner is paying, we can address the written quote to them and list the rooms covered, so there is no argument later."],
    faqs: [
      { question: "Can you treat just one room in a shared flat?", answer: "We can, but we suggest inspecting the others on the same visit. Bed bugs and cockroaches move between rooms, and treating one alone may give only short relief." },
      { question: "My exams are on. Can the treatment wait?", answer: "Tell us your dates and we will suggest a slot. For bed bugs, both visits should stay about 10 to 15 days apart, so choose two dates that you can keep." },
      { question: "Do you work in Vile Parle East as well as West?", answer: "Yes, on both sides, every day from 9 am to 9 pm. Our office in Andheri West is one station away." },
      { question: "Should we treat furniture before shifting for redevelopment?", answer: "Inspect it first. If there is fresh powder, mud or bed bug marks, treat it before the move. If it is clean, wrapping it and keeping it dry is enough." },
    ],
    updated: "2026-12-22",
  },
  jogeshwari: {
    metaTitle: "Pest Control in Jogeshwari | 24 Pest Control",
    metaDescription: "Bought second-hand furniture or share walls with neighbours? Practical pest control advice for homes, shops and workshops in Jogeshwari East and West.",
    h1: "Pest Control in Jogeshwari East and West",
    quickAnswer: "Jogeshwari homes often sit close together, so pests cross shared walls, drains and roofs. We inspect your unit along with the points it shares with neighbours, then quote in writing. If you recently bought used furniture, tell us, because bed bugs and borers can arrive with it.",
    intro: [
      "Jogeshwari ranges from small homes near the caves and the railway to newer towers off the Link Road and JVLR. Next door, around Oshiwara, is one of the best-known markets in Mumbai for old and new furniture.",
      "Closely packed homes and moving furniture are the two things we would ask about first.",
    ],
    localHeading: "When the wall, the drain and the roof are shared",
    localParagraphs: [
      "In a row of ground-floor homes, a rat does not see separate addresses. It runs along the common wall and enters wherever there is food and a gap. **Three or four neighbours acting on the same day** will get further than one home treated three times.",
      "Open or broken drain covers in the lane matter as well. They let large cockroaches and rats reach the kitchen and bathroom. Take photos and report them to the municipal ward office.",
      "In the newer buildings, look at the garbage chute, the parking level and the ducts. These serve every flat but often belong to nobody's cleaning list.",
    ],
    signsHeading: "What to look for in Jogeshwari homes and shops",
    signs: [
      "Gnawed corners on a wooden door or plastic water tank lid",
      "Bed bug marks in the joints of a recently bought cot",
      "Fine powder below used wooden furniture",
      "Cockroaches coming up through the washing area drain at night",
    ],
    sections: [
      { heading: "Buying used furniture? Check it in five minutes", body: "- Turn drawers over and look for pin holes and powder.\n- Run an old card through the joints of beds and sofas.\n- Look under the cloth on the base of a sofa.\n- Knock on thick panels, and avoid any that sound hollow.\n- Keep the piece on a balcony for a few days if you have space.\n\nA cheap bed with bed bugs can cost more in treatment than a new one." },
      { heading: "Furniture shops and workshops", body: "Stock comes in from many homes, and one infested sofa can affect the rest. Keep new arrivals in a separate corner until they have been checked. For borers, treating bare wood before polishing is much easier than after it is sold." },
    ],
    preventionHeading: "Good for the whole lane",
    prevention: [
      "Agree on one garbage time so that bags don't sit out overnight.",
      "Close wall holes with cement, not cloth or foam.",
      "Cover water drums fully, and scrub them once a week.",
    ],
    costHeading: "Group visits and pricing in Jogeshwari",
    cost: ["If several neighbours or shops want the work done together, call us with the number of units. One planned visit can cover them all, and each unit can get its own written quote."],
    faqs: [
      { question: "Can neighbours book pest control together?", answer: "Yes. Choose one person to speak to us, count the units and note which pests each has. Treating them together works better for rats and cockroaches, which use the same walls and drains." },
      { question: "I found insects in a used sofa. Should I throw it away?", answer: "First find out what they are. Send a photo. Bed bugs in a sofa can often be treated, though badly damaged foam may not be worth it. Don't drag it through the house in the meantime." },
      { question: "Do you treat small homes with a loft?", answer: "Yes. Lofts should be cleared as much as possible before the visit, because rats and cockroaches use the space behind stored items." },
      { question: "Can food stay in a small kitchen during treatment?", answer: "For gel bait, closed containers can stay. If a spray is needed for drains or cracks, move food and utensils out of that area. We tell you which it will be before we begin." },
    ],
    updated: "2026-12-22",
  },
  goregaon: {
    metaTitle: "Pest Control in Goregaon East & West | 24 Pest Control",
    metaDescription: "Living near Aarey or in Motilal Nagar? How green edges, old colonies and offices in Goregaon lead to different pests, and what to do about each one.",
    h1: "Pest Control in Goregaon East and West",
    quickAnswer: "Homes on Goregaon's Aarey side should watch for termites, ants and mosquitoes, while older colonies in the west need checks at drains, roofs and shared walls. We inspect first, explain which applies to you, and give a written price for flats, row houses and offices.",
    intro: [
      "Few parts of Mumbai change as quickly as Goregaon. On the east, Gokuldham and the roads towards Film City end at the trees of Aarey. On the west, Motilal Nagar's low-rise homes stand a short distance from large towers and offices.",
      "Where you are on that map tells us a lot about which pest to expect.",
    ],
    localHeading: "The Aarey side, and the colony side",
    localParagraphs: [
      "**Near Aarey:** soil, dead leaves and tree roots support termites and ants. That is normal in a green area and nothing to fear. The aim is to stop them at the building line, so keep planters, stacked wood and leaf piles away from the walls.",
      "**In Motilal Nagar and similar colonies:** many homes have been extended over the years. Joints between the old and new parts are where rats, ants and rainwater get in. We check those joints before anything else.",
      "**Around the offices and exhibition halls:** long working hours mean food at desks and late garbage collection. The evening bin round matters more here than most managers expect.",
    ],
    signsHeading: "Clues that tell the pests apart in Goregaon",
    signs: [
      "Winged insects at the lights after the first rain, with wings left on the sill",
      "Ant trails from a balcony planter to the kitchen",
      "Rat holes beside a compound wall that backs onto open land",
      "Mosquito bites in the daytime on lower floors with dense planting",
    ],
    sections: [
      { heading: "Snakes or monkeys near Aarey: do not call pest control", body: "Wild animals are protected by law, and pest control companies must not trap or harm them. Keep people and pets away, close the door to that room and call the **Maharashtra Forest Department helpline on 1926**.\n\nWhat we can do is reduce rats, which are one reason snakes come close to buildings." },
      { heading: "Sets, stores and workshops", body: "Plywood, cloth and cardboard kept in godowns are attractive to termites, rats and silverfish. Raise stock on pallets, keep an aisle free along the wall and check the oldest stack first. That clear aisle is also where traps and inspections do their work." },
    ],
    preventionHeading: "For homes beside trees and open land",
    prevention: [
      "Keep a clear strip along the outer wall, with no wood or pots leaning on it.",
      "Use yellowish lights at entrances to draw fewer flying insects.",
      "Lift planters off the floor and empty the trays each week.",
      "Seal the joint where a home extension meets the old wall.",
    ],
    costHeading: "Pricing for flats, row houses and offices in Goregaon",
    cost: ["A flat is usually priced by rooms. A row house also has an outer wall, roof and drain to cover, and an office has floors and pantries. Our written quote names the areas included, so you can compare it fairly with others."],
    faqs: [
      { question: "Are flying insects after rain always termites?", answer: "No, winged ants look similar. Termites have a straight body and four wings of equal length. Ants have a narrow waist and longer front wings. Keep a few in a jar or take a photo for us." },
      { question: "We are on the edge of Aarey. Can termites be stopped for good?", answer: "Nobody can clear them from the soil around you. Treatment protects the building line for a period stated in your warranty. Yearly checks matter more here than in a fully built-up area." },
      { question: "Can Motilal Nagar homes be treated without moving out?", answer: "Usually yes. Gel, traps and most termite work are done in sections. We ask you to stay out of a treated area until it is dry and aired, so plan which room you will use." },
      { question: "Do you treat offices in Goregaon after working hours?", answer: "We work until 9 pm every day, including weekends, so evening and Sunday slots can be planned. Your building must allow entry at that time." },
    ],
    updated: "2026-12-22",
  },
  santacruz: {
    metaTitle: "Pest Control in Santacruz East & West | 24 Pest Control",
    metaDescription: "Ground-floor homes in Vakola and Kalina, older flats in the west: how to handle rats, cockroaches and termites in Santacruz, especially after flooding.",
    h1: "Pest Control in Santacruz East and West",
    quickAnswer: "Santacruz East has low-lying lanes where heavy rain can bring rats and drain cockroaches indoors, while the west has many older flats with wooden fittings. We inspect for the source, tell you what needs repair and what needs treatment, and give the price in writing.",
    intro: [
      "Santacruz East takes in Vakola, Kalina and the university campus, with the airport on its edge. The west has settled residential roads running down to Juhu, and busy shops along the way.",
      "Rainwater is the thread that links many of the complaints here, so this page starts with that.",
    ],
    localHeading: "What heavy rain does in Santacruz",
    localParagraphs: [
      "Low-lying roads, including the well-known Milan subway, can fill during a cloudburst. Water in the drains drives out whatever was living there. Rats and large cockroaches look for the nearest dry place, which is often a ground-floor kitchen.",
      "The second effect is slower. Walls that soaked up water stay damp for weeks, and termites follow moisture. **Check door frames about two to three months after a flood**, even if everything looks dry.",
      "Shops face a third problem: wet cartons. Cardboard that has been under water should be thrown out, not dried and reused.",
    ],
    signsHeading: "After water has entered your home, look for",
    signs: [
      "Fresh droppings behind the fridge or below the kitchen platform",
      "Swollen skirting or a door that begins to stick",
      "Drain covers that have shifted or gone missing",
      "Pin-size flies around a bathroom drain or damp wall",
    ],
    sections: [
      { heading: "The first week after flooding: a safe order of work", body: "1. Switch off power to wet sockets, and call an electrician if you are unsure.\n2. Wear gloves and closed shoes. Rat urine in flood water can spread leptospirosis.\n3. Throw out wet food, cardboard and soaked mattresses.\n4. Wash the floor with disinfectant and put back every drain cover.\n5. Air the rooms, then set traps or call us if you see droppings.\n\n**If you get a fever after wading, see a doctor and mention the flood water.**" },
      { heading: "Older flats in Santacruz West", body: "Wooden windows, false ceilings and old pipe ducts give pests places to hide. Before repainting or changing the kitchen, open up the platform and have the ducts checked. It is the one time when every hidden corner can be reached." },
    ],
    preventionHeading: "Before next June",
    prevention: [
      "Fit non-return covers on ground-floor drains if water has backed up before.",
      "Move food and papers to a shelf at least two feet above the floor.",
      "Repair the lower part of the main door, or add a metal strip.",
      "Ask the society to clean the storm drain and photograph it when done.",
    ],
    costHeading: "Repair, treat or both?",
    cost: ["Sometimes the right first expense is a plumber and not us. If a broken drain or gap is the main cause, we say so and quote only for the treatment that is still needed after it is fixed."],
    faqs: [
      { question: "How soon after flooding can you inspect?", answer: "Once the water has gone, the power is safe and the floor has been cleaned. We can look for rats and cockroaches then. A termite check is more useful a couple of months later." },
      { question: "What are the tiny flies in my bathroom?", answer: "They are usually drain flies, which breed in the slime inside a drain. Scrubbing the pipe with a brush removes the source. Spraying the adults gives only short relief." },
      { question: "Do you serve Vakola and Kalina?", answer: "Yes, along with the rest of Santacruz East and the west side. Tell us about lane width and parking, since some roads are narrow." },
      { question: "Should I treat the flat before or after renovation?", answer: "Inspect before, treat during. The best time for termite work is after old fittings are removed and before new woodwork goes in. Gel for cockroaches is best once the kitchen is back in use." },
    ],
    updated: "2026-12-22",
  },
  khar: {
    metaTitle: "Pest Control in Khar West & Danda | 24 Pest Control",
    metaDescription: "Homes above shops, flats under renovation and the lanes of Khar Danda: where pests start in Khar and what to fix before paying for treatment.",
    h1: "Pest Control in Khar",
    quickAnswer: "In Khar, many flats sit above shops and food outlets, so cockroaches and rats often start downstairs. We check the shared ducts and drains as well as your rooms, tell you whether the source is in your flat, and give you a written quote.",
    intro: [
      "Between the shops of Linking Road and the fishing village at Khar Danda, Khar packs a lot into a small area. Plenty of its buildings have business on the ground floor and families above.",
      "That mix explains why a spotless third-floor kitchen can still have cockroaches.",
    ],
    localHeading: "Living above a shop or restaurant",
    localParagraphs: [
      "Kitchen exhausts, water pipes and drains run up the same shaft that passes your flat. If a food outlet below is treated regularly and its shaft is sealed, you will hardly notice it. If not, **every flat above pays for the gap**.",
      "Before you complain, collect evidence: which rooms, what time and which side of the flat. If most sightings are close to one duct, the society has something concrete to raise with the shop.",
      "In Khar Danda, homes stand close together and fish is handled daily. Flies and rats follow the waste, so washing down and closing the bins on the same day does more than any spray.",
    ],
    signsHeading: "Signs that the source is outside your flat",
    signs: [
      "Sightings concentrated around one bathroom or kitchen duct",
      "More activity after the restaurant below shuts for the night",
      "Cockroaches returning within weeks although your kitchen is clean",
      "Neighbours on the same vertical line having the same trouble",
    ],
    sections: [
      { heading: "Renovating in Khar? Use the open walls", body: "Flats here are renovated often. While the kitchen is stripped out, ask your contractor to:\n\n- fill the space around every pipe with cement\n- fit mesh over the duct opening\n- keep offcuts of ply out of the space behind the new cabinets\n- leave the back of fitted wardrobes sealed, not raw\n\nThen have termite treatment done **before** the new woodwork is fixed." },
      { heading: "For boutiques, salons and cafés", body: "Cloth, hair and food each attract something different. Stock rooms need checks for silverfish and rats, salons for cockroaches near basins, and cafés for drains and the milk fridge. A short visit before opening time is usually enough to inspect all three." },
    ],
    preventionHeading: "What a Khar society can agree on",
    prevention: [
      "Ask every food outlet in the building for its latest pest control record.",
      "Mesh the shaft openings at each floor.",
      "Fix one place and one time for shop garbage.",
    ],
    costHeading: "One flat, one line of flats, or the whole building",
    cost: ["If only your flat is affected, we quote for that. If the pattern follows a shared shaft, treating the line of flats along with the shaft is better value over a year. We can put both options in writing for your society to compare."],
    faqs: [
      { question: "The restaurant below is the problem. Can you treat only my flat?", answer: "Yes, and gel inside your kitchen will help. Be ready for new arrivals until the shaft and the outlet are dealt with. Sealing your own pipe gaps is the best protection you control." },
      { question: "Can the society ask for the restaurant's pest control records?", answer: "It can certainly ask, and most food businesses should have them. If there is a serious problem and no response, the society can raise it with the municipal ward office." },
      { question: "Can you visit before a shop opens?", answer: "We start at 9 am, so a slot before a late-morning opening is possible. Tell us when staff can open the store and how long you can spare." },
      { question: "Do you cover both Khar West and Khar Danda?", answer: "Yes. For Khar Danda, please share a landmark and let us know if the lane is too narrow for a vehicle, so we can bring the equipment on foot." },
    ],
    updated: "2026-12-22",
  },
  bandra: {
    metaTitle: "Pest Control in Bandra & BKC | 24 Pest Control",
    metaDescription: "Old cottages with timber roofs, Pali Hill flats, cafés and BKC offices: a guide to pest checks and treatment in Bandra East and West.",
    h1: "Pest Control in Bandra East, West and BKC",
    quickAnswer: "Bandra's old cottages need wood and termite checks, its cafés need drain and kitchen control, and BKC offices need scheduled visits with records. We handle each one differently. We start with an inspection, then quote in writing so that you can see what is covered.",
    intro: [
      "Ranwar and Chapel Road still have cottages with timber beams and tiled roofs. A few minutes away are the high-rises of Pali Hill, and across the tracks are the glass offices of Bandra Kurla Complex.",
      "No single pest plan fits all of them. Find your type of building below.",
    ],
    localHeading: "Old village lanes, new towers, big offices",
    localParagraphs: [
      "**Cottages and older bungalows:** beams, stairs and window frames may be the original wood. Look for powder and pin holes on the unpainted side, and test beams near any roof leak. Wood that carries weight and feels soft needs a structural engineer, not just treatment.",
      "**Flats around Pali Hill, Carter Road and Reclamation:** sea-facing walls hold moisture, so silverfish and termites show up in wardrobes and bookcases. Planted terraces need a weekly water check for mosquitoes.",
      "**Bandra East and BKC:** the Mithi River and its mangroves are close by. Offices with planted plazas and basements should look for standing water there first.",
    ],
    signsHeading: "What to look for, by type of property",
    signs: [
      "Cottage: fine dust below a beam or on the stairs each morning",
      "Flat: tiny scrapes on book covers, wallpaper or photo albums",
      "Café: small cockroaches near the coffee machine, which stays warm all night",
      "Office: mosquitoes in the basement parking or lift lobby",
    ],
    sections: [
      { heading: "Caring for timber in a heritage home", body: "Go slowly. We look at the finish and try the product in a hidden corner before treating anything visible. Repair the roof leak first, since damp wood is likely to be attacked again.\n\nIf your house is listed as a heritage structure, check whether **permission is needed before drilling or replacing** any part of it." },
      { heading: "Cafés and restaurants in Bandra West", body: "Small kitchens leave no room for error. The warm spots are the coffee machine, the under-counter fridge and the dishwasher. We suggest a fixed visit day, a named staff member to walk with the technician, and one file holding every visit report. Auditors ask for that file first." },
      { heading: "Offices in BKC", body: "Most towers need entry passes, product safety sheets and work permits in advance. Share your facility team's list when you call. Pantries can be treated with gel during the day, while other work is planned for evenings or weekends." },
    ],
    preventionHeading: "Simple upkeep for Bandra homes",
    prevention: [
      "Check roof tiles and gutters before June if you live in a cottage.",
      "Leave air space behind bookcases on outer walls.",
      "Empty the trays under terrace plants each week.",
    ],
    costHeading: "Why Bandra quotes vary so much",
    cost: ["A two-room cottage with timber problems can need more hours than a large modern flat. Access, wood condition and working hours matter as much as size. Our quote lists the areas and the number of visits, so you know what you are paying for."],
    faqs: [
      { question: "Can you treat old wooden beams without removing them?", answer: "Often yes, by injecting holes and coating the exposed faces. If a beam sounds hollow or bends, have a structural engineer look at it before any treatment." },
      { question: "Will treatment harm old polish or paint?", answer: "It can on some finishes, which is why we test a hidden spot first and show you the result. Tell us if the piece has been restored or has family value." },
      { question: "Do you provide paperwork for BKC offices?", answer: "Tell us what your building asks for, such as product labels, safety sheets or staff details. We will confirm what we can provide before you book." },
      { question: "How often does a café need pest control?", answer: "Many small kitchens begin with monthly visits. After three or four, the records show whether you can reduce them or need to look at a particular spot more often." },
    ],
    updated: "2026-12-22",
  },
  malad: {
    metaTitle: "Pest Control in Malad East & West | 24 Pest Control",
    metaDescription: "Mosquitoes near the creek, offices that run all night and crowded lanes: pest control advice for Malad West, Malvani, Marve and Malad East.",
    h1: "Pest Control in Malad East and West",
    quickAnswer: "Malad's main concerns depend on the pocket: mosquitoes towards Marve and the creek, cockroaches in offices that run day and night, and rats where homes are closely packed. We inspect, tell you what is causing it, and give you a written price before starting.",
    intro: [
      "Malad West stretches from the station past Orlem and Mindspace to the creek at Marve. Malad East climbs from the highway towards Kurar and the hills. Few suburbs cover such different ground.",
      "So rather than one long list, here is what matters in each part.",
    ],
    localHeading: "Creek side, office side, hill side",
    localParagraphs: [
      "**Towards Marve, Malvani and the creek:** mosquitoes are a season-long issue. Mangroves are protected and must not be cut or sprayed by residents. Work on what is inside your boundary: drums, tarpaulins, tyres, tanks and blocked gutters.",
      "**Around Mindspace and the Link Road:** offices that work through the night never have a quiet hour. Food is always out and the lights are always on, so small cockroaches settle inside machines and drawers instead of on the floor.",
      "**Malad East:** homes on slopes get rainwater running past or under them. Rats use the same channels. Closing gaps on the uphill side usually helps most.",
    ],
    signsHeading: "Easy-to-miss signs in Malad",
    signs: [
      "Larvae in a blue water drum that looks clean",
      "Cockroaches inside a printer, server cabinet or vending machine",
      "Rat smudges along a rain channel beside the house",
      "Flies gathering near one manhole in the lane",
    ],
    sections: [
      { heading: "Offices that never close", body: "With staff on the floor all day and night, spraying is rarely the right choice. Gel and monitoring traps work without emptying the office. We suggest three things:\n\n1. Treat one zone at a time, starting with the pantry.\n2. Ask staff to clear food from drawers every Friday.\n3. Put sticky **insect monitors** under pantry units and note the count each month.\n\nThe count shows whether things are improving, instead of relying on complaints." },
      { heading: "Stored water without the mosquitoes", body: "Many homes keep water in drums because of supply timings. You do not have to stop. Use a tight lid or tie a cloth over the top, and once a week empty the drum and **scrub the inner wall**, where mosquito eggs stick. Rinsing alone leaves them there." },
    ],
    preventionHeading: "A monthly round for Malad societies",
    prevention: [
      "Look inside the pump room, lift pit and any unused tank.",
      "Check that manhole covers near the building are whole and in place.",
      "Walk the back boundary after the first heavy rain and note new holes.",
    ],
    costHeading: "Planning a budget in Malad",
    cost: ["Homes are quoted by size and pest. For an office or society, a plan with fixed visits is easier to budget than calling each time there is a complaint. We put the visits, the areas covered and the price on one page."],
    faqs: [
      { question: "Can you stop mosquitoes coming from the mangroves?", answer: "Not completely, and nobody should promise that. We reduce those breeding and resting on your property. Window mesh and repellent take care of much of what flies in." },
      { question: "Is gel safe to use in an office with people working?", answer: "Gel is placed in tiny amounts inside gaps, not in the air or on desks, so work can go on nearby. We ask people to step away from the exact spot while it is being applied." },
      { question: "Do you serve Malvani and Marve Road?", answer: "Yes. Share a clear landmark and tell us about vehicle access. For homes in narrow lanes, daylight slots are easier for a proper inspection." },
      { question: "Why do rats return every monsoon?", answer: "Rain fills their burrows, so they look for dry shelter at the same time each year. Close gaps and set traps in May. Waiting until they are inside makes the work slower." },
    ],
    updated: "2026-12-22",
  },
  kandivali: {
    metaTitle: "Pest Control in Kandivali East & West | 24 Pest Control",
    metaDescription: "Charkop, Mahavir Nagar, Thakur Village or Lokhandwala Township: how Kandivali societies and homes can plan pest control that lasts.",
    h1: "Pest Control in Kandivali East and West",
    quickAnswer: "Most Kandivali homes are in housing societies, so lasting results depend on treating shared drains, ducts and garbage areas along with the flats. We inspect one flat or the whole society, show you where the pest is coming from, and quote in writing.",
    intro: [
      "Kandivali is society country. Large complexes such as Thakur Village and Lokhandwala Township fill the east, while Charkop and Mahavir Nagar in the west mix small plotted homes, mid-size buildings and new towers.",
      "If you are on a managing committee, this page is written mainly for you. Flat owners will find their part below.",
    ],
    localHeading: "Why flat-by-flat treatment falls short in a society",
    localParagraphs: [
      "Think of a building with four flats on each floor. If only six families book cockroach treatment, the drain stack still connects all of them to the untreated ones. The six will be calling again soon.",
      "A better first step costs nothing: ask residents to report pest, flat number and room on one shared sheet for a week. **The pattern usually points to one stack, one duct or one bin area.**",
      "In Charkop's smaller plotted homes, the shared element is the back lane and its drain. The same idea applies, with a row of neighbours in place of a committee.",
    ],
    signsHeading: "Signs that it's a building problem",
    signs: [
      "Complaints from flats that sit one above the other",
      "Rats seen in the parking area or meter room by the watchman",
      "Mosquitoes in the lobby and lift, not just in flats",
      "Cockroaches near the garbage collection point during the day",
    ],
    sections: [
      { heading: "A one-page plan for the managing committee", body: "1. **Collect:** one week of complaints by flat and room.\n2. **Inspect:** pump room, terrace, ducts, parking, bin area and a few flats.\n3. **Repair:** drain covers, duct mesh and door gaps, before treatment.\n4. **Treat:** common areas and willing flats on the same day.\n5. **Record:** date, area, product and next visit on the notice board.\n\nPass this to the next committee, so that the work does not begin from zero every year." },
      { heading: "If you own just one flat", body: "Seal the pipe holes under your sink and basin, cover the floor traps and use gel in the kitchen. This holds the line while you persuade the society. Keep dated photos, because committees act faster on evidence than on arguments." },
    ],
    preventionHeading: "Jobs for housekeeping staff",
    prevention: [
      "Wash garbage bins and the floor below them daily, then leave them dry.",
      "Report broken manhole covers the same day.",
      "Check terrace tanks and plant trays each Saturday.",
      "Keep the meter room free of stored furniture and paint cans.",
    ],
    costHeading: "Quotes for a flat or a full society",
    cost: ["For societies, we walk the site with a committee member and quote for common areas separately from flats. That way, the general fund and individual owners each know their share. Single flats are quoted by size and pest."],
    faqs: [
      { question: "Can you present the plan to our managing committee?", answer: "Yes, ask when you book. It helps if we can inspect the common areas first, so that the discussion is about your building and not pest control in general." },
      { question: "What if some flat owners refuse treatment?", answer: "Go ahead with the common areas and the willing flats, and close the duct and pipe gaps around the others. Share the results sheet later. Many join in on the second round." },
      { question: "Can work be done while children are using the play area?", answer: "No, we ask you to close the play area for any outdoor treatment, and until it is dry or the air has cleared. Put up the timing on the notice board a day earlier." },
      { question: "Which parts of Kandivali do you serve?", answer: "Both sides, including Charkop, Mahavir Nagar, Thakur Village, Thakur Complex and Lokhandwala Township. Give us your society's name and gate number when you call." },
    ],
    updated: "2026-12-22",
  },
  borivali: {
    metaTitle: "Pest Control in Borivali East & West | 24 Pest Control",
    metaDescription: "From the National Park edge to IC Colony and Gorai: which insects and animals to expect in Borivali, which to leave alone, and when to call us.",
    h1: "Pest Control in Borivali East and West",
    quickAnswer: "Borivali East borders Sanjay Gandhi National Park, so not every creature near your home is a pest to be killed. We treat termites, cockroaches, rats, mosquitoes and similar pests, tell you when to call the Forest Department instead, and quote in writing after inspection.",
    intro: [
      "Not many cities have a national park beside a railway suburb. For Borivali East, that means trees, clean air and a few more visitors than most of Mumbai. In the west, IC Colony, Shimpoli, Eksar and Gorai have bungalows, older societies and creek-side stretches.",
      "Knowing what is a pest and what is wildlife is useful here.",
    ],
    localHeading: "Pest, helpful insect or wild animal?",
    localParagraphs: [
      "**Treat:** termites, cockroaches, bed bugs, rats, ticks on pets' bedding, and mosquitoes breeding in your compound.",
      "**Think first:** ants outdoors and most garden spiders do little harm. Bees are important pollinators. If a hive is out of reach, leave it alone, and ask about relocation if it is near a door or play area.",
      "**Call the Forest Department (1926):** snakes, monkeys, bats and any injured animal. They are protected by law. Never let anyone kill or trap them, even if they offer to do so cheaply.",
    ],
    signsHeading: "Worth checking in Borivali homes",
    signs: [
      "Mud lines on a compound wall or tree touching the house",
      "Ticks on a dog after a walk near the park",
      "Rat holes by the kitchen garden or compost heap",
      "Winged termites gathering at the porch light in June",
    ],
    sections: [
      { heading: "Dogs, ticks and the garden", body: "Spraying the garden alone will not solve a tick problem. Your vet needs to treat the dog, and its bedding must be hot-washed, on the same days that we treat the kennel, cracks and resting corners. Ticks climb walls, so check behind the skirting where the dog sleeps.\n\nTell us about cats, birds and fish too, because **some products that are fine near dogs are dangerous for cats and fish**." },
      { heading: "Bungalows and older homes in IC Colony", body: "Ground-level homes with gardens should have the outer wall line checked for termites once a year. Look at the wooden gate, window sills and store room first. These are damp, close to soil and rarely opened, which is just what termites like." },
    ],
    preventionHeading: "Living beside greenery without the trouble",
    prevention: [
      "Keep firewood and dry leaves well away from the house.",
      "Trim any branch that touches a wall, window or cable.",
      "Shut kitchen bins tightly, since food waste attracts rats and larger animals.",
      "Shake out shoes left on the porch in the monsoon.",
    ],
    costHeading: "Flats and bungalows are priced differently",
    cost: ["A flat near the station may need an hour's work. A bungalow with a garden, kennel and outhouse needs a longer inspection and often more than one method. We walk through all of it before writing the quote."],
    faqs: [
      { question: "There is a snake in my compound. Can you help?", answer: "Please don't go near it, and don't call pest control for it. Watch from a safe distance and ring the Forest Department on 1926. Once it is safely removed, we can help reduce rats that may have attracted it." },
      { question: "Can you remove a beehive in Borivali?", answer: "Call us with a photo and the location. If it isn't a danger, we may suggest leaving it. If it is close to people, ask about removal and relocation options. Never burn or smoke a hive yourself." },
      { question: "Will treatment harm garden plants or birds?", answer: "It can if done carelessly. We avoid flowering plants, cover or move bird baths and choose the method after seeing the garden. Point out any plants you eat from, such as curry leaf or tulsi." },
      { question: "Do you visit Gorai and IC Colony?", answer: "Yes, along with Shimpoli, Eksar and Borivali East. For homes across the creek at Gorai village, call first, because travel time decides which slots are possible." },
    ],
    updated: "2026-12-22",
  },
  dahisar: {
    metaTitle: "Pest Control in Dahisar East & West | 24 Pest Control",
    metaDescription: "Homes by the Dahisar river, small shops and goods arriving at the city's edge: what brings rats, termites and mosquitoes to Dahisar and how to stop it.",
    h1: "Pest Control in Dahisar East and West",
    quickAnswer: "In Dahisar, homes near the river and drains should prepare for rats and mosquitoes before the rains, and ground floors should be checked for termites after them. We serve both sides from our Andheri West office, inspect first and confirm the price in writing.",
    intro: [
      "Dahisar is Mumbai's northern gate. The river comes down from the national park and runs through the suburb to the creek, and a great deal of the city's goods traffic passes the check naka.",
      "A river and a goods route both bring pests, in different ways.",
    ],
    localHeading: "The river, the creek and the trucks",
    localParagraphs: [
      "**Along the river:** banks give rats soft soil to dig in, and floating waste gives them food. When the level rises, they move uphill into compounds. If your building backs onto the river or a nullah, that back wall is where money is best spent.",
      "**Towards the creek in the west:** mangroves and marshy land hold water for months. Expect mosquitoes after sunset and use window mesh as your first defence.",
      "**Near the highway:** shops and godowns receive goods from all over. Cockroach egg cases, stored-grain beetles and mice arrive inside cartons and sacks. Check deliveries at the door, not on the shelf.",
    ],
    signsHeading: "Early signs in Dahisar homes and shops",
    signs: [
      "New soil thrown up beside the back wall or drain",
      "Tiny brown beetles in rice, flour or rava",
      "Chewed corners on the lowest sacks in a stack",
      "Damp patches with mud lines on ground-floor walls after October",
    ],
    sections: [
      { heading: "Your year at a glance", body: "- **April–May:** close holes in the back wall, clear gutters, repair drain covers.\n- **June–September:** weekly check for standing water, and traps along the river side.\n- **October–November:** look for termites on walls that stayed damp.\n- **December–March:** the driest months, good for wood repairs, painting and sealing gaps.\n\nMost people call in July. The work done in May is what decides how July goes." },
      { heading: "Kirana shops and small godowns", body: "Sell old stock first, and keep sacks on racks a hand's width from the wall. Beetles in one bag of flour mean the bags next to it should be opened too. **Never spray insecticide on or near open food.** Remove the infested stock, vacuum the shelf and its cracks, and then call us about what remains." },
    ],
    preventionHeading: "For buildings that back onto water",
    prevention: [
      "Fit fine metal mesh on every ground-floor vent facing the river.",
      "Stop residents and shops from throwing food waste over the back wall.",
      "Keep the strip behind the building clear enough to walk and inspect.",
    ],
    costHeading: "What we need to know for a Dahisar quote",
    cost: ["Three details help most: which floor you are on, what is behind your building and whether water has entered before. With those and a few photos, we can plan the visit. The final price is written down after the inspection."],
    faqs: [
      { question: "Do you charge extra to come to Dahisar?", answer: "Ask us when you call, and we will tell you before booking. Any charge should be on your written quote, so there is nothing to discover on the day." },
      { question: "Rats dig up our back wall every year. What works?", answer: "Filling holes with soil does not last. Pack them with broken stone and cement, fix mesh on vents, remove the food source and keep locked bait boxes along that wall through the monsoon." },
      { question: "How do I get rid of beetles in rice and flour?", answer: "Throw out badly affected packets, freeze or sun lightly affected grain, and clean the shelf joints. Store new stock in airtight tins. If they are back within weeks, there is probably an old packet you have missed." },
      { question: "Which parts of Dahisar do you cover?", answer: "Both East and West, including Anand Nagar, Rawalpada, Ketkipada and Kandarpada. We work every day from 9 am to 9 pm, and morning slots are usually easier for travel." },
    ],
    updated: "2026-12-22",
  },
};
