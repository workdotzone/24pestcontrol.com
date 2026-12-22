import type { ServiceContent } from "./types";
import { PEST_SERVICES } from "./services-pests";
import { PLACE_SERVICES } from "./services-places";

/**
 * Curated, long-form default content for the core services.
 *
 * How it is used:
 * - Service documents in MongoDB are the source of truth for WHICH services exist,
 *   their title, slug, image and order (managed in /admin).
 * - When a database service matches one of these slugs (or aliases), any SEO field left empty in the
 *   admin (or still holding the old copied text, see retired-text.ts) is filled from here.
 * - If the database is unreachable, these services are shown instead so the site never goes blank.
 * - Admin → Services → "Import default content" copies these into the database for editing.
 *
 * Writing rules followed here (keep them when editing):
 * - Headings are phrased as real questions → featured snippets, AI answers, voice search.
 * - First sentence of every answer answers the question directly; detail comes after.
 * - No invented statistics, prices or absolute guarantees. Warranty terms are stated per plan.
 */
export const SERVICE_CONTENT: ServiceContent[] = [
  // ---------------------------------------------------------------- COCKROACH
  {
    slug: "cockroach-control",
    aliases: ["cockroach-pest-control", "cockroaches-control", "cockroach"],
    title: "Cockroach Control",
    h1: "Cockroach Control in Mumbai",
    metaTitle: "Cockroach Control in Mumbai | 24 Pest Control",
    metaDescription:
      "Small roaches in the kitchen or big ones from the drain? See how 24 Pest Control treats each type in Mumbai, how to prepare and what happens after.",
    shortDescription:
      "Gel bait for the small kitchen cockroach, drain treatment for the large sewer cockroach. We identify which one you have before treating.",
    quickAnswer:
      "Cockroach control in Mumbai starts with identifying the insect. Small tan cockroaches living inside kitchen units are treated with gel bait, while large red-brown ones usually climb up from drains and need treatment there. Expect fewer sightings within one to two weeks, and a second check for newly hatched young.",
    image: "/services/cockroaches.webp",
    imageAlt: "Technician placing cockroach gel bait inside a kitchen cabinet hinge",
    keywords: ["cockroach control Mumbai", "cockroach gel treatment", "kitchen cockroach treatment", "drain cockroach control", "cockroach control near me"],
    pest: "Cockroaches",
    facts: [
      { label: "Treatment time", value: "45–90 minutes for a 1–3 BHK flat" },
      { label: "Need to vacate?", value: "Not for gel; keep clear of any sprayed drain or duct until dry" },
      { label: "Visits", value: "First treatment plus a follow-up, depending on the plan" },
      { label: "When you notice it", value: "Usually within 1–2 weeks" },
      { label: "Where we work", value: "Kitchens, bathrooms, pantries, shops, canteens" },
    ],
    signs: [
      "Small tan insects with two dark stripes behind the head, seen around the hob or mixer",
      "One or two very large cockroaches in the bathroom, mostly after dark",
      "Specks like ground coffee along the top edge of cabinet doors",
      "Empty egg cases, shaped like a tiny purse, behind the fridge or gas pipe",
      "A stale smell when you open a cupboard that has been shut for a day",
    ],
    sections: [
      {
        heading: "Which cockroach do you have?",
        body:
          "The answer decides the treatment, so it is the first thing we check.\n\n- **Small and tan, about the length of a fingernail:** the German cockroach. It lives indoors all its life, close to warmth and moisture: under the hob, inside the mixer base, around the fridge motor.\n- **Large and red-brown, up to 4 cm or so:** the American cockroach. It lives in drains, chambers and garbage rooms and wanders into flats through floor traps and pipe gaps.\n\nIf you can, take a phone photo before we come. It saves guesswork.",
      },
      {
        heading: "What happens to the small kitchen cockroach",
        body:
          "We place pin-head dots of gel bait where the insects already rest: hinge cups, drawer channels, the lip under the sink and the gap behind the switch plate. They feed, go back into hiding and die there. Others pick up the bait from their droppings and bodies.\n\nBait works only if it is the easiest meal in the kitchen. **A clean hob and a dry sink at night do as much for the result as the gel itself.**",
      },
      {
        heading: "What happens to the large drain cockroach",
        body:
          "Gel in a kitchen cabinet does little for an insect that lives in the building's drainage. Here we look at floor traps, the washing machine outlet, the duct behind the bathroom and, on the ground floor, the inspection chambers outside.\n\nThe drain edges and duct are treated, and we point out loose or missing trap covers. A fitted cover costs very little and stops the next one from walking in.",
      },
      {
        heading: "Why one flat keeps getting them when the next one doesn't",
        body:
          "In most cases we find one of three reasons: a pipe hole behind the kitchen unit that was never filled, a slow leak that keeps the cabinet base damp, or a shared duct that nobody treats. Older buildings with common shafts have more of these routes than newer ones.\n\nIf several neighbours have the same trouble, ask the society to treat the ducts and garbage area on the same day as the flats.",
      },
      {
        heading: "What decides the price of cockroach control",
        body:
          "The quote depends on the number of kitchens and bathrooms, how many places are active, whether drains or ducts are included, and whether you want a single treatment or cover through the year. We look first, then give you the price in writing. For shops and restaurants, visit frequency matters more than floor area.",
      },
    ],
    process: [
      { name: "Look and identify", text: "We open the kitchen units, check behind appliances and lift the drain covers to see which cockroach is present and where." },
      { name: "Agree the plan", text: "You hear what we found, which areas need treatment and what it will cost before any product is opened." },
      { name: "Bait the resting places", text: "Dots of gel go into hinges, channels and gaps, away from food surfaces and small hands." },
      { name: "Treat drains and ducts", text: "Where large cockroaches are entering, the drain edges and duct openings are treated as well." },
      { name: "Check again", text: "On the follow-up included in your plan, we look for young that hatched later and replace bait that has been eaten." },
    ],
    preparation: [
      "Stop using sprays and chalk for a few days before we come, because the smell puts cockroaches off the bait.",
      "Clear the cabinet under the sink and pull out anything stored behind the gas cylinder.",
      "Wipe grease from around the hob the night before, so the bait has no competition.",
      "Tell us about any asthma, pregnancy, infant or pet at home when you book.",
    ],
    aftercare: [
      "Leave the gel dots alone when you clean. Wipe around them, not over them.",
      "Sightings can rise for a few days as affected insects come into the open. Do not spray them.",
      "Dry the sink and cover the dustbin each night for the first two weeks.",
      "Send us a photo if you still see live cockroaches after two weeks.",
    ],
    prevention: [
      "Fill the hole where the sink pipe enters the wall. It is the most common route between flats.",
      "Fit covers on every floor trap, including the balcony and washing area.",
      "Unpack grocery cartons near the door and take the cardboard out the same day.",
      "Clean under the fridge and microwave once a month.",
    ],
    faqs: [
      { question: "Do I have to empty my kitchen for cockroach treatment?", answer: "No, not for gel bait. We only need the cabinet under the sink cleared and access to hinges and appliances. If we find that drains or ducts need spraying too, we tell you before starting." },
      { question: "Can we stay home and cook the same day?", answer: "Yes, if only gel is used. It sits inside gaps, not on worktops. Wipe the counter before cooking as you normally would. A sprayed drain or duct should be left until it is dry." },
      { question: "I saw more cockroaches the day after treatment. Has it failed?", answer: "Usually not. Insects that have eaten the bait lose coordination and wander out in daylight. This settles within several days. If live, active cockroaches are still around after two weeks, call us." },
      { question: "Why is a second visit needed for cockroaches?", answer: "Egg cases protect the young inside, and bait cannot reach them there. They hatch after the first treatment, so a later check deals with those before they breed." },
      { question: "Do large bathroom cockroaches mean my house is dirty?", answer: "No. They live in the drainage and come up through floor traps and pipe gaps, even in very clean homes. Fitted drain covers and treatment at the drain help far more than extra cleaning." },
      { question: "Is cockroach gel safe around children and pets?", answer: "The amounts are tiny and placed inside hinges and gaps, but no pesticide should be touched or eaten. Keep children and pets away while we work, and tell us beforehand if your pet can get into the cabinets." },
      { question: "Will cockroaches come back from the neighbouring flat?", answer: "They can if there is an open route. We show you the pipe gaps and duct openings we find so that they can be sealed. Treating shared ducts along with the flats gives a longer result." },
      { question: "How much does cockroach control cost in Mumbai?", answer: "It depends on the number of kitchens and bathrooms, how active the problem is and whether drains are included. We inspect first and give you a written quote, so you know the price before work starts." },
      { question: "What does the warranty on cockroach treatment cover?", answer: "The period and what it covers depend on the plan you choose. Both are written on your service paper. Read them before you confirm, and ask us about anything unclear." },
    ],
    related: ["bed-bugs-control", "rodent-control", "mosquito-control"],
  },

  // ---------------------------------------------------------------- TERMITE
  {
    slug: "termite-control",
    aliases: ["termite-pest-control", "anti-termite-treatment", "termite"],
    title: "Termite Control",
    h1: "Anti-Termite Treatment in Mumbai",
    metaTitle: "Anti-Termite Treatment in Mumbai | 24 Pest Control",
    metaDescription:
      "Found mud lines or a hollow door frame? How termite treatment works in a Mumbai flat, how long it takes and what to ask before you book.",
    shortDescription:
      "Treatment for termites in walls, door frames and wardrobes, with drilling along the wall edge where they enter. You see the findings before we quote.",
    quickAnswer:
      "Anti-termite treatment in Mumbai flats means treating two places: the wall and floor joint where termites enter, and the wood they are already eating. Holes are drilled along the joint, filled with a registered termite product and closed. A 2 BHK flat usually takes four to six hours.",
    image: "/services/termite.webp",
    imageAlt: "Termite damage on a wooden door frame beside a wall being treated",
    keywords: ["anti termite treatment Mumbai", "termite control Mumbai", "termite treatment for flat", "termite in door frame", "pre construction termite treatment"],
    pest: "Termites",
    facts: [
      { label: "Method", value: "Drilling along the wall joint, plus wood treatment" },
      { label: "Treatment time", value: "4–6 hours for a typical 2 BHK" },
      { label: "Need to vacate?", value: "Usually no; stay out of each room while it is treated and aired" },
      { label: "Warranty", value: "Written; the period depends on the plan" },
      { label: "Where we work", value: "Flats, bungalows, shops, offices, building sites" },
    ],
    signs: [
      "A thin brown line of dried mud running up a wall or behind a wardrobe",
      "A door frame that sounds empty when you knock on it",
      "Paint that looks blistered near the skirting, with soil behind it",
      "A heap of identical wings on the window sill after the first monsoon showers",
      "Books or files stuck together on a low shelf, with mud between the pages",
    ],
    sections: [
      {
        heading: "Before you call anyone: a five-minute termite check",
        body:
          "1. Knock along each door frame from the floor up. Listen for a change from solid to papery.\n2. Pull the lowest wardrobe drawer out and shine a torch at the back panel.\n3. Look where pipes enter the wall under the kitchen sink and washbasin.\n4. Break a small piece of any mud line you find and look again after two days. **If it has been repaired, the termites are active.**\n\nLeave the rest of the mud line in place. It shows the technician where they are getting in.",
      },
      {
        heading: "Why treating only the cupboard doesn't work",
        body:
          "Most termites found in Mumbai homes nest in soil and travel to the wood. The cupboard is where they eat, not where they live. Spraying it kills the ones on the surface, and the rest reroute to the next frame.\n\nThat is why the wall and floor joint is drilled and filled. Termites crossing the treated strip are exposed to the product. The damaged wood is then injected separately.\n\nSome termites do live entirely inside dry timber, without mud lines. They leave gritty, seed-like pellets instead, and the wood itself has to be treated or replaced.",
      },
      {
        heading: "What drilling actually looks like in a lived-in flat",
        body:
          "It is noisy and a little dusty, but tidier than people fear. The holes are narrow and spaced along the edge of the room, then closed with filler after the liquid has gone in. **Matching the filler to coloured tiles or marble is not always exact**, so tell us about expensive flooring before the day.\n\nWe also need to know where concealed pipes and wiring run. A plumbing drawing or old renovation photo is very useful.",
      },
      {
        heading: "Building or renovating? Treat before the floor goes down",
        body:
          "Soil under a new building can be treated in stages, before the foundation, plinth and floor are closed. It is much harder to reach later. India has a published standard for this work, **IS 6313**, and it is reasonable to ask any contractor whether they follow it.\n\nDuring a flat renovation, the right moment is after old skirting and frames come off and before new woodwork is fixed.",
      },
      {
        heading: "How a termite quote is worked out",
        body:
          "The main factors are the running length of wall to be drilled, the amount of affected woodwork, the type of flooring and the warranty period you choose. When comparing quotes, check that each one lists the rooms covered. A cheaper price for two rooms is not the same job as a price for the whole flat.",
      },
    ],
    process: [
      { name: "Trace the activity", text: "We tap frames, open low cabinets and follow mud lines back towards the point of entry." },
      { name: "Mark the drill line", text: "Hole positions are marked along the wall edge, keeping clear of the pipes and wiring you tell us about." },
      { name: "Drill and fill", text: "Each hole receives a measured amount of a registered termite product." },
      { name: "Treat the wood", text: "Frames and cabinets with live termites are injected or brushed." },
      { name: "Close and hand over", text: "Holes are closed, dust is cleared, and you get a paper listing the areas treated and the warranty terms." },
    ],
    preparation: [
      "Move beds and light furniture about two feet from the walls.",
      "Empty the lowest shelves and drawers of wardrobes and kitchen units.",
      "Find out where concealed pipes and wires run, especially in the bathroom wall.",
      "Leave mud lines as they are, so that we can follow them.",
    ],
    aftercare: [
      "Air each treated room and keep children and pets out for three to four hours.",
      "Skip wet mopping along the wall edge for a day.",
      "Do not remove or regrout the closed holes.",
      "Check the old mud line after two weeks and call if a fresh one appears.",
    ],
    prevention: [
      "Repair seepage first. Damp plaster gives termites the moisture they need.",
      "Keep cartons, newspapers and spare plywood off the floor and out of the loft.",
      "Leave a finger's gap between wardrobes and any outside wall.",
      "Look behind low furniture twice a year, once just before the rains.",
    ],
    faqs: [
      { question: "Are flying termites in June a sign of infestation?", answer: "Not always. Winged termites fly towards light after the first rain and may come from outside. If you find wings in a room whose windows were shut, or beside a door frame, have it checked." },
      { question: "Will the drill holes spoil my tiles?", answer: "They are small and run along the wall edge, often where the skirting meets the floor. We close them with filler. On marble or dark tiles the patches may be faintly visible, so talk to us about this first." },
      { question: "Can we stay in the flat during termite treatment?", answer: "Usually yes. We go room by room, and you stay out of the one being treated until it has been aired. Someone with asthma, a newborn or an elderly person may be more comfortable away for the day." },
      { question: "How long does anti-termite treatment last?", answer: "It varies with the product, the soil, seepage and any later drilling or plumbing. Go by the period written in your warranty, and look for fresh mud lines once or twice a year." },
      { question: "Can termites reach a high floor?", answer: "Yes. They move up through ducts, joints and conduits, and may also arrive in infested furniture. A high floor lowers the chance but does not rule them out." },
      { question: "Should I throw away furniture that has termites?", answer: "Only if it has lost its strength. Pieces that are still solid can often be treated. We tell you which ones we think are worth saving during the inspection." },
      { question: "What does termite treatment cost in Mumbai?", answer: "The price follows the length of wall to be drilled, the woodwork affected and the warranty period. Because those differ from flat to flat, we quote in writing after seeing the property." },
      { question: "Should my society be told about termites in my flat?", answer: "It helps. Termites use shared walls and ducts, so nearby flats may have them without knowing. The society can also deal with seepage and common areas, which one flat owner cannot." },
      { question: "What should I check in a termite warranty?", answer: "Check the end date, the rooms it covers, whether the wood is included, and what could cancel it, such as new drilling or unrepaired seepage. Keep the paper with your flat documents." },
    ],
    related: ["wood-borer-control", "cockroach-control", "rodent-control"],
  },

  // ---------------------------------------------------------------- BED BUGS
  {
    slug: "bed-bugs-control",
    aliases: ["bed-bugs-pest-control", "bed-bug-control", "bedbug-control", "bed-bugs"],
    title: "Bed Bugs Control",
    h1: "Bed Bug Control in Mumbai",
    metaTitle: "Bed Bug Control in Mumbai | 24 Pest Control",
    metaDescription:
      "Waking up with bites? How to confirm bed bugs, why one spray rarely ends it, and how our two-visit treatment works in Mumbai homes, PGs and hotels.",
    shortDescription:
      "Room-by-room treatment of beds, sofas and cracks in two stages, so that bugs hatching after the first visit are dealt with too.",
    quickAnswer:
      "Bed bug control in Mumbai homes is planned as two visits, roughly 10 to 15 days apart, because eggs can survive the first treatment. Beds, sofas and nearby cracks are treated each time. Between visits, hot-wash the bedding and keep sleeping in the same room so the bugs do not spread.",
    image: "/services/bedbug.webp",
    imageAlt: "Bed bugs along a mattress seam during an inspection",
    keywords: ["bed bug control Mumbai", "bed bug treatment", "khatmal treatment Mumbai", "mattress bed bug treatment", "bed bugs in PG"],
    pest: "Bed bugs",
    facts: [
      { label: "Visits", value: "Two, about 10–15 days apart" },
      { label: "Treatment time", value: "1–2 hours a visit for a typical flat" },
      { label: "Re-entry", value: "After 3–4 hours, once surfaces are dry and the room is aired" },
      { label: "When you notice it", value: "Bites ease after visit one; judge the result after visit two" },
      { label: "Where we work", value: "Homes, PGs, hostels, guest houses, hotels" },
    ],
    signs: [
      "Dots like a black pen mark along the mattress piping or on the bed slats",
      "Smears of dried blood on the sheet near where you sleep",
      "Papery, see-through skins in the screw holes and joints of the cot",
      "Flat, oval, reddish-brown insects about the size of an apple seed",
      "Bites that stop when you travel and begin again when you return",
    ],
    sections: [
      {
        heading: "Is it really bed bugs? Check before you pay for treatment",
        body:
          "Bites alone prove nothing. Mosquitoes, mites and allergies can leave similar marks. Look for the insect or its traces instead.\n\nTake a torch and an old plastic card. Run the card along the mattress piping, then the bed joints, the back of the headboard and the sofa seams. **Dark dots that smudge when wiped with a wet tissue are a strong sign.** If you catch one, press it under clear tape and show it to us.\n\nIf we find no evidence, we would rather tell you that than spray a room that doesn't need it.",
      },
      {
        heading: "Why a single spray so often disappoints",
        body:
          "Bed bugs spend most of the day squeezed into gaps as thin as a card. A quick spray over the mattress misses the screw holes, the plug point and the picture frame. Eggs, glued deep inside those gaps, are harder to kill than the adults.\n\nIn our climate the eggs hatch in about one to two weeks. The second visit is timed for that window: **the young have come out, but have not yet grown up and laid eggs of their own.**",
      },
      {
        heading: "What you do between the two visits matters",
        body:
          "- Sleep in your usual bed. If you move to the sofa, they follow.\n- Wash sheets and nightclothes at 60°C, or tumble-dry them on high heat.\n- Tie clean laundry in a bag instead of leaving it on a chair.\n- Don't add your own spray. It can push the bugs into the next room.\n- Note the date of any new bite. It helps us find what is left.",
      },
      {
        heading: "Bed bugs in a PG, hostel or hotel room",
        body:
          "Close the room and leave the furniture inside it. Moving a cot down the corridor is how one room becomes five. The rooms on both sides, and those directly above and below, should be inspected too.\n\nWe can plan the work around checkouts and note which rooms were inspected and treated. Tell residents plainly what is happening, because early reports are your best protection.",
      },
      {
        heading: "What the quote covers",
        body:
          "We count rooms, beds and upholstered pieces, and look at how far the bugs have spread. Your quote states the price and the number of visits it includes. If someone offers a very low price for one visit, ask what happens when the eggs hatch.",
      },
    ],
    process: [
      { name: "Confirm it", text: "We search seams, joints and cracks with a torch until we find live bugs or clear traces." },
      { name: "Ready the room", text: "Bedding goes for a hot wash, drawers are emptied and the bed is pulled away from the wall." },
      { name: "First visit", text: "The bed frame, mattress seams, sofa, skirting and nearby gaps are treated with a registered product." },
      { name: "Second visit", text: "About 10 to 15 days later, we repeat the work to reach bugs that have hatched since." },
      { name: "Final look", text: "We check the original hiding places and tell you what to watch for over the next few weeks." },
    ],
    preparation: [
      "Bag the bedding inside the room before carrying it to the washing machine.",
      "Empty bedside drawers and the storage box under the bed.",
      "Clear space so the bed can be pulled out from the wall on all sides.",
      "Arrange to be away from the treated room for three to four hours, longer with a baby or asthma.",
    ],
    aftercare: [
      "Open the windows and let every surface dry before making the bed.",
      "Avoid washing or vacuuming the treated seams until the second visit.",
      "Keep the bed slightly away from the wall, with no sheet touching the floor.",
      "Do not skip visit two, even if the bites have stopped.",
    ],
    prevention: [
      "After a trip, open your suitcase in the bathroom or balcony and not on the bed.",
      "Check the joints of any second-hand cot or sofa before it enters your home.",
      "Use a zipped mattress cover, which leaves bugs fewer places to hide.",
      "In a PG, look over the mattress on your first day, before you unpack.",
    ],
    faqs: [
      { question: "How many visits does bed bug control need?", answer: "We plan for two, around 10 to 15 days apart. A badly affected home, or one with bugs in several rooms, may need another. We tell you if we think that is likely when we inspect." },
      { question: "Can I sleep in my bedroom on the night of the treatment?", answer: "Normally yes, once everything is dry and the room has been aired for three to four hours. Use fresh, hot-washed bedding. For babies, or anyone with breathing trouble, ask us about waiting longer." },
      { question: "Must I throw out my mattress?", answer: "Usually not. A mattress in good condition can be treated and then put in a zipped cover. Badly torn ones are harder to treat. If you do discard it, wrap it first so bugs don't drop off on the stairs." },
      { question: "I still have bites after the first visit. What now?", answer: "Some bites are expected, because eggs left behind can hatch before visit two. Keep to the same bed, continue the hot washes and note the dates. If the bites are not reducing at all, call us." },
      { question: "Do bed bugs spread disease?", answer: "They are not known to pass diseases to people. The harm comes from itching, broken sleep and infected scratches. See a doctor if a bite swells badly or shows signs of infection." },
      { question: "Can bed bugs come from the flat next door?", answer: "Yes. They can walk through wiring points and gaps in a shared wall, though luggage and used furniture are common routes as well. It is worth asking your neighbours, however awkward it feels." },
      { question: "Will kerosene, sunlight or home sprays get rid of them?", answer: "Never use kerosene, because it is a serious fire risk. Sunlight rarely heats a mattress all the way through. Hot washing does help with fabrics, but it does not reach bugs inside the bed frame." },
      { question: "How is the price for bed bug treatment decided?", answer: "By the number of rooms, beds and sofas, and how far the bugs have spread. We put the price and the number of visits in writing after the inspection." },
      { question: "Is bed bug treatment covered by a warranty?", answer: "Cover depends on the plan and is written on your service paper. Bed bugs can be carried in again by a guest or a suitcase, so ask how a new infestation is handled before you book." },
    ],
    related: ["cockroach-control", "mosquito-control", "rodent-control"],
  },

  // ---------------------------------------------------------------- RODENT
  {
    slug: "rodent-control",
    aliases: ["rat-control", "rodent-pest-control", "rats-control", "mice-control"],
    title: "Rodent & Rat Control",
    h1: "Rat and Rodent Control in Mumbai",
    metaTitle: "Rat & Rodent Control in Mumbai | 24 Pest Control",
    metaDescription:
      "Scratching in the ceiling or droppings in the kitchen? How we find rats, trap or bait them, and close the gaps in Mumbai homes, shops and godowns.",
    shortDescription:
      "We find how rats and mice are getting in, reduce them with traps or locked bait boxes, and show you which gaps to close.",
    quickAnswer:
      "Rat control in Mumbai works when three things happen together: the entry gaps are found, the rats inside are trapped or baited, and the gaps are closed. Traps suit flats, while locked bait boxes suit compounds and godowns. Allow two to four weeks, with follow-up visits to check progress.",
    image: "/services/rodent.webp",
    imageAlt: "Locked rodent bait box placed along a warehouse wall",
    keywords: ["rat control Mumbai", "rodent control Mumbai", "rat in false ceiling", "mice control", "warehouse rodent control"],
    pest: "Rats and mice",
    facts: [
      { label: "Methods", value: "Traps, locked bait boxes and closing of gaps" },
      { label: "Visits", value: "First visit plus 2–3 checks" },
      { label: "Need to vacate?", value: "No" },
      { label: "When you notice it", value: "Activity usually falls over 2–4 weeks" },
      { label: "Where we work", value: "Flats, compounds, shops, kitchens, godowns" },
    ],
    signs: [
      "Running or scratching above the false ceiling late at night",
      "Dark, rice-shaped droppings under the sink or behind the gas cylinder",
      "Fresh tooth marks on a soap bar, potato sack or plastic bin lid",
      "A greasy smudge along the bottom of a wall where rats brush past",
      "Newly dug holes beside the compound wall, planter or drain chamber",
    ],
    sections: [
      {
        heading: "Rat, mouse or bandicoot: why it matters",
        body:
          "- **Roof rat:** slim, with a long tail. A good climber that uses cables, pipes and trees to reach upper floors and false ceilings.\n- **House mouse:** tiny, and able to live inside one kitchen unit. It can pass through a gap no wider than a pencil.\n- **Bandicoot:** heavy and ground-dwelling. It digs beside drains, gardens and compound walls.\n\nA trap set in the kitchen won't solve bandicoots in the garden, and a bait box in the compound won't solve a mouse behind your oven. Droppings, holes and marks tell us which one it is.",
      },
      {
        heading: "Trap or bait? How we choose",
        body:
          "Inside a home we **prefer traps**, because a caught rat can be removed. A poisoned one may die behind a wall or ceiling, where it cannot be reached and will smell.\n\nBait has its place outdoors, in basements and around godowns. There it goes in a locked box that is fixed in position, so that children, dogs and birds cannot get at it. Loose bait should never be left in the open.",
      },
      {
        heading: "The gaps we look for first",
        body:
          "- The hole around the AC pipe or cable bundle\n- The space beneath the kitchen or main door\n- A broken grille on the bathroom duct\n- The chimney or exhaust outlet without mesh\n- A missing cover on a floor drain or outside chamber\n\nFoam alone does not stop rats, because they chew through it. Steel mesh, cement or a metal door strip lasts much longer. We show you each gap, and the quote states which ones we will close and which need your plumber or carpenter.",
      },
      {
        heading: "Rats and the monsoon",
        body:
          "Heavy rain floods burrows and drains, and rats move into dry buildings. Their urine can also contaminate flood water with the bacteria that cause **leptospirosis**. Avoid wading with cuts on your feet. If you get a fever after contact with flood water, see a doctor quickly and mention it.\n\nMay is a good month to close gaps, before the rush indoors begins.",
      },
      {
        heading: "For shops, restaurants and godowns",
        body:
          "Rats follow food and shelter, so the back door, the loading area and the bin store matter most. We number the bait boxes and traps, mark them on a simple plan and note what each check finds. That record shows whether activity is falling, and gives you something to show an auditor.",
      },
    ],
    process: [
      { name: "Read the signs", text: "We follow droppings, smudges and gnaw marks to learn which rodent it is and how it travels." },
      { name: "Set traps or boxes", text: "Traps go indoors on active routes. Locked bait boxes go outside or in service areas when they are needed." },
      { name: "Close the gaps", text: "We mark every opening found and agree with you who will seal each one." },
      { name: "Come back and check", text: "Catches are removed, untouched traps are moved and fresh signs are noted." },
      { name: "Confirm it's quiet", text: "The work ends when checks show no new droppings or damage. Businesses can continue with regular visits." },
    ],
    preparation: [
      "Note where and at what time you hear or see the rats.",
      "Move food, including pet food and birdseed, into tins or thick containers.",
      "Clear a path along the walls in the store room, loft and balcony.",
      "Leave droppings in place until we have seen them, then clean up wearing gloves.",
    ],
    aftercare: [
      "Do not shift traps or bait boxes, even by a few feet.",
      "Keep children and pets away from every trap and box.",
      "Wet droppings with disinfectant before wiping. Dry sweeping raises dust you should not breathe.",
      "Call us if you notice a strong smell, so we can help look for the source.",
    ],
    prevention: [
      "Fix a metal strip or brush under any door with daylight showing beneath it.",
      "Trim branches and tie up loose cables that touch the building.",
      "Put kitchen waste out in a lidded bin, not in a bag on the landing.",
      "Ask the society to repair broken duct grilles and drain covers.",
    ],
    faqs: [
      { question: "How do rats get to the fifth or tenth floor?", answer: "They climb. Drain pipes, cable bundles, duct walls and nearby trees all help, and lifts and service shafts connect floors. An unsealed AC pipe hole or duct grille is then enough to enter a flat." },
      { question: "How long does it take to get rid of rats?", answer: "Often two to four weeks. Rats are wary of new objects and may ignore a trap for several days. It takes longer if food is easy to find or the entry gaps stay open." },
      { question: "Will a rat die in my ceiling and smell?", answer: "It is possible with poison, which is why we prefer traps inside homes. If it does happen, the smell can last for a week or more. Call us and we will help to locate it if it can be reached." },
      { question: "Are bait boxes safe with a dog or cat at home?", answer: "A locked, fixed box greatly lowers the risk but does not remove it. Tell us about your pets first. For most homes with animals, traps placed out of their reach are the better choice." },
      { question: "Which diseases are linked to rats in Mumbai?", answer: "Leptospirosis is the main concern, particularly in the monsoon, when rat urine mixes with flood water. Rats can also contaminate food. Speak to a doctor about any illness after contact." },
      { question: "Do ultrasonic rat repellers work?", answer: "We would not rely on them. Rodents tend to get used to the sound, and it does not pass through walls or furniture. Closing gaps and removing food give a far more dependable result." },
      { question: "Will you seal the holes as well?", answer: "Your quote lists the gaps we will close, which are usually the smaller ones. Bigger repairs such as a broken wall, drain or door may need a mason, plumber or carpenter." },
      { question: "What affects the price of rat control?", answer: "The size of the place, the number of traps or boxes, how many checks are needed and how much sealing is included. You receive the figure in writing after we inspect." },
      { question: "How often should a restaurant or godown be checked?", answer: "Monthly suits many sites, and busy kitchens or grain stores may need more. We suggest a frequency after the first few checks, based on what the traps and boxes actually show." },
    ],
    related: ["cockroach-control", "termite-control", "mosquito-control"],
  },

  // ---------------------------------------------------------------- MOSQUITO
  {
    slug: "mosquito-control",
    aliases: ["mosquito-pest-control", "mosquitoes-control", "mosquito-fogging", "mosquito"],
    title: "Mosquito Control",
    h1: "Mosquito Control and Fogging in Mumbai",
    metaTitle: "Mosquito Control & Fogging in Mumbai | 24 Pest Control",
    metaDescription:
      "Fogging alone won't keep mosquitoes away. How we find breeding water, treat it and time fogging for Mumbai societies, bungalows, schools and offices.",
    shortDescription:
      "We look for the water where mosquitoes breed, treat what cannot be drained, and use fogging for the adults already flying.",
    quickAnswer:
      "Mosquito control in Mumbai should begin with standing water, not with smoke. Mosquitoes can grow from egg to adult in about a week, so tanks, trays and drains are checked and treated first. Fogging then brings down the adults already flying. Repeat visits matter most from June to October.",
    image: "/services/mosquito.webp",
    imageAlt: "Technician fogging the garden of a housing society",
    keywords: ["mosquito control Mumbai", "mosquito fogging Mumbai", "society fogging service", "dengue mosquito control", "larvicide treatment"],
    pest: "Mosquitoes",
    facts: [
      { label: "Methods", value: "Breeding water treatment, resting-place spray, fogging" },
      { label: "Treatment time", value: "1–3 hours, depending on the area" },
      { label: "Re-entry", value: "About an hour after fogging, once the air has cleared" },
      { label: "How often", value: "Monthly; every two weeks in the rains if needed" },
      { label: "Where we work", value: "Societies, bungalows, schools, offices, sites" },
    ],
    signs: [
      "Tiny wriggling larvae in a bucket, plant tray or uncovered tank",
      "Bites on the ankles during the day, which often means a breeding spot nearby",
      "Clouds of mosquitoes rising from a gutter or stairwell when disturbed",
      "Water still standing on the terrace two or three days after rain",
      "Several people in the building reporting dengue or malaria",
    ],
    sections: [
      {
        heading: "What fogging can and cannot do",
        body:
          "Fogging kills adult mosquitoes that are flying at that moment. It does not touch larvae in water, and it leaves very little behind. **If the breeding water stays, new adults can appear within days.**\n\nIt is still useful: before a society function, during an outbreak nearby, or as the last step after breeding spots have been treated. If you are buying fogging alone, expect short relief.",
      },
      {
        heading: "Three mosquitoes, three kinds of water",
        body:
          "- **Aedes**, which spreads dengue and chikungunya, bites mostly by day and breeds in clean water: plant trays, buckets, fridge trays.\n- **Anopheles**, which spreads malaria, bites at night. In cities it often uses overhead tanks, wells and water on building sites.\n- **Culex**, the usual night-time nuisance, likes dirty water in drains and septic tanks.\n\nKnowing when people are bitten gives us a good idea of where to look.",
      },
      {
        heading: "A weekly round for your society",
        body:
          "Pick one day a week and give one person the list:\n\n1. Tank lids shut, with mesh on overflow pipes\n2. Terrace and podium drains flowing\n3. Plant trays emptied and scrubbed, not just refilled\n4. Lift pit and pump room checked for water\n5. Old tyres, paint tins and tarpaulins removed\n\nWeekly is the right gap because it is **shorter than the time larvae need to grow up**. This round costs nothing and makes every paid treatment work better.",
      },
      {
        heading: "Inside flats and bungalows",
        body:
          "Indoors, we look at the utility balcony, unused bathrooms, plants kept in water and the tray under the fridge. Dark resting places, such as behind curtains and under beds, may be sprayed where it is suitable.\n\nWindow mesh is the best long-term purchase for most homes. Use a net or repellent as well when dengue or malaria is being reported.",
      },
      {
        heading: "Planning visits and cost",
        body:
          "A bungalow, a two-wing society and a school ground need very different amounts of work. Our quote is based on the area, the number of water points and how often you want us to come. Many societies book regular visits from June and reduce them once the rains end.",
      },
    ],
    process: [
      { name: "Walk the property", text: "We go from terrace to basement looking for standing water, and note each place with larvae." },
      { name: "Remove what we can", text: "Small containers are emptied, and we list the blocked drains and open tanks that your staff should fix." },
      { name: "Treat remaining water", text: "Drains and pits that must hold water are treated with a product meant for larvae." },
      { name: "Deal with the adults", text: "Shaded resting places are sprayed, and outdoor areas are fogged at a suitable hour." },
      { name: "Repeat and compare", text: "On the next visit we return to the noted spots first, to see whether larvae have come back." },
    ],
    preparation: [
      "Tell residents the time in advance so windows can be shut and washing brought in.",
      "Cover fish tanks, bird cages, drinking water and food.",
      "Keep keys ready for the terrace, pump room and basement.",
      "Ask anyone with asthma or another breathing problem to stay well away during fogging.",
    ],
    aftercare: [
      "Keep children, pets and joggers out of the fogged area until the air clears, about an hour.",
      "Then open the windows to air the rooms.",
      "Do not wash sprayed walls for a few days.",
      "Continue the weekly water round. Treatment does not replace it.",
    ],
    prevention: [
      "Scrub the sides of buckets and trays, because Aedes eggs stick to them and survive drying.",
      "Fill hollow bamboo, fence posts and tree holes that collect rain.",
      "Fit mesh on windows, and close them around sunset.",
      "Report stagnant water on a neighbouring plot or road to the municipal ward office.",
    ],
    faqs: [
      { question: "Is fogging enough to control mosquitoes?", answer: "No. It kills the adults flying at the time, but larvae in water carry on growing. Finding and treating the water comes first, and fogging works as an addition to that." },
      { question: "How long will mosquito treatment last?", answer: "Fogging gives relief for a few days. Treated water and resting places stay protected for longer, depending on the product and the rain. That is why visits are repeated through the season." },
      { question: "Is the smoke from fogging harmful?", answer: "Do not stand in it. Close windows, stay indoors or away, and return after about an hour. People with asthma, infants and pet birds need extra distance, so tell us about them beforehand." },
      { question: "When should a society start mosquito control?", answer: "Late May is a good time, before the first heavy rain. Clearing drains and terraces then removes many of the places where the season's first mosquitoes would grow." },
      { question: "Can you guarantee nobody will get dengue?", answer: "No one honestly can. Mosquitoes fly in from other places, and people are bitten at work and school too. Treatment lowers the number around your building. Repellent, nets and prompt medical advice still matter." },
      { question: "Which is better, thermal fogging or cold fogging?", answer: "Thermal fogging makes visible smoke and suits open outdoor areas. Cold fogging makes a fine mist with no smoke and is often preferred near buildings. We choose after seeing the site." },
      { question: "I live on a high floor. Why do I have mosquitoes?", answer: "Lifts and ducts carry them up, and they may be breeding in your own balcony or on the terrace above. Check plant trays, the AC drip and unused bathroom drains." },
      { question: "How is mosquito control priced for a society?", answer: "By the size of the compound, the number of water points and how often we visit. We walk the site with your manager and then send a written quote." },
      { question: "Can fogging be done before an event?", answer: "Yes. Fogging the same day, a few hours before guests arrive, gives the most benefit. Dealing with standing water a few days earlier will improve the result." },
    ],
    related: ["cockroach-control", "rodent-control", "bed-bugs-control"],
  },

  // ---------------------------------------------------------------- WOOD BORER
  {
    slug: "wood-borer-control",
    aliases: ["wood-borer-pest-control", "woodborer-control", "wood-borer", "powder-post-beetle-control"],
    title: "Wood Borer Treatment",
    h1: "Wood Borer Treatment in Mumbai",
    metaTitle: "Wood Borer Treatment in Mumbai | 24 Pest Control",
    metaDescription:
      "Fine powder under your furniture? Tell wood borers from termites, see how holes are injected, and learn which pieces are worth saving in Mumbai.",
    shortDescription:
      "Treatment for furniture, doors and panels with pin holes and fine powder. Holes are injected and bare wood is coated.",
    quickAnswer:
      "Wood borer treatment in Mumbai homes targets beetle grubs feeding inside furniture, doors and panels. Product is injected through the pin holes, and unpolished surfaces are coated. Fine, flour-like powder below fresh holes is the usual sign. Grubs can stay hidden for months, so the piece is checked again later.",
    image: "/services/woodborer.webp",
    imageAlt: "Pin holes and fine powder on wooden furniture caused by wood borers",
    keywords: ["wood borer treatment Mumbai", "wood powder from furniture", "furniture borer treatment", "powder post beetle", "wood borer in plywood"],
    pest: "Wood borers",
    facts: [
      { label: "Method", value: "Injection into holes, plus coating of bare wood" },
      { label: "Treatment time", value: "2–4 hours for a typical home" },
      { label: "Need to vacate?", value: "Usually no; keep the room aired until surfaces dry" },
      { label: "Visits", value: "One treatment and a later check" },
      { label: "Where we work", value: "Furniture, doors, frames, panels, wooden floors" },
    ],
    signs: [
      "Powder as fine as talc or flour that returns after you wipe it away",
      "Round holes about the width of a pin, with clean, sharp edges",
      "Small brown beetles near a window in the warm months",
      "A bed slat or drawer base that crumbles when pressed",
      "Fresh holes in furniture bought or made within the last few years",
    ],
    sections: [
      {
        heading: "Borers or termites? Three quick differences",
        body:
          "- **Powder or mud:** borers leave clean, dry powder. Termites leave mud.\n- **Holes or none:** borers make neat round holes as they come out. Termites stay hidden and leave the surface looking whole.\n- **One piece or many:** borers are usually limited to particular items. Termites travel through walls from one item to the next.\n\nThe treatments are quite different, so if you are unsure, send us a photo of the powder and the holes.",
      },
      {
        heading: "Are the holes old or active?",
        body:
          "Holes are made by adult beetles **leaving** the wood, so an old piece may be full of holes and have no living borers at all.\n\nTo find out, clean the piece, slide dark paper under it and mark the existing holes with a pencil. Look again after two or three weeks. New powder or an unmarked hole means they are active. If nothing changes, you may not need treatment yet, just another check in the next warm season.",
      },
      {
        heading: "How the grubs get into new furniture",
        body:
          "Beetles lay eggs in bare wood, often before the piece is even made. The pale outer part of the timber, called sapwood, is what common powder-post beetles feed on. The grubs may eat quietly for months or even years, so holes can appear long after you bring the furniture home.\n\nThat is also why **polish does not cure the problem**. It can discourage new egg-laying, but does nothing to grubs already inside.",
      },
      {
        heading: "What can be saved and what can't",
        body:
          "Solid pieces with scattered holes usually respond well. Plywood and block-board are harder, because the grubs run between layers and the injected liquid may not reach every tunnel. A bed frame, step or loft support that has gone soft should be repaired or replaced, whatever treatment is done.\n\nFor antiques, tell us about the finish. We test a hidden corner first, because some old polishes can stain.",
      },
      {
        heading: "Working out the cost",
        body:
          "We count the items, look at how many holes each has and check how easily we can reach the back and underside. One infested chair is a small job, while a fitted wardrobe wall is not. You get the price in writing, and we say so if a piece is not worth the money.",
      },
    ],
    process: [
      { name: "Find active pieces", text: "We look for fresh powder and sharp-edged holes, and check the furniture standing nearby." },
      { name: "Test the finish", text: "Polished or antique surfaces get a small trial on a hidden spot." },
      { name: "Inject the holes", text: "A registered product is put into the holes with a fine nozzle so that it runs along the tunnels." },
      { name: "Coat bare wood", text: "Backs, undersides and drawer bottoms are brushed, since beetles prefer unfinished wood." },
      { name: "Check later", text: "We look for new powder after some weeks. Once it stays clean, the holes can be filled and polished." },
    ],
    preparation: [
      "Empty the cupboards, drawers and shelves that need treatment.",
      "Leave some powder in place, so we can see which holes are active.",
      "Pull furniture away from the wall so that the back can be reached.",
      "Tell us if a piece is antique, freshly polished or made of plywood.",
    ],
    aftercare: [
      "Keep windows open and leave the piece empty until it is fully dry.",
      "Wait for the check visit before filling or polishing the holes.",
      "Line the drawers before putting back clothes, and keep food off treated wood.",
      "Wipe off old powder, then watch for new powder on a sheet of dark paper.",
    ],
    prevention: [
      "Before buying wooden furniture, look at the back and underside for pin holes.",
      "Ask your carpenter for treated, seasoned wood and have hidden faces sealed too.",
      "Keep a new second-hand piece apart from your other furniture for a few weeks.",
      "Control damp with airflow and by repairing seepage near fitted wardrobes.",
    ],
    faqs: [
      { question: "What is the white powder falling from my furniture?", answer: "Fine powder under small round holes usually comes from wood borers. Gritty pellets may point to drywood termites, and mud to soil termites. Take a close photo and we can help you tell them apart." },
      { question: "Can wood borers spread from one piece to another?", answer: "Yes, slowly. Adult beetles that come out can lay eggs in other bare or unpolished wood. Moving the affected piece away from the rest is sensible while you wait for treatment." },
      { question: "Powder is still falling after treatment. Is that normal?", answer: "A little can be. Old powder shakes loose from the tunnels when furniture is moved or used. Clean it up and place dark paper below. If fresh piles keep forming under the same holes, call us." },
      { question: "Can borers be treated in plywood wardrobes?", answer: "They can be treated, but results are less certain than in solid wood, because the grubs move between glued layers. A badly affected panel may be better replaced. We tell you this before you spend money." },
      { question: "Will treatment repair the holes?", answer: "No, it deals with the insects only. A carpenter or polisher can fill and finish the holes. Wait until the check visit shows no fresh powder, so new holes are easy to spot." },
      { question: "Do we have to leave the house for wood borer treatment?", answer: "Usually not. Stay out of the room while we work and keep it aired until the wood dries. There can be a smell for some hours, so choose another room to sleep in that night." },
      { question: "Can a wooden bed be treated?", answer: "Yes. We treat the frame, slats and underside with the mattress removed. Let the wood dry completely and air the room before you use it again. Any slat that has gone soft should be replaced." },
      { question: "How much does wood borer treatment cost?", answer: "It depends on how many items are affected, how large they are and how easy they are to reach. We quote in writing after seeing the furniture." },
      { question: "Can wood borers come back?", answer: "Hidden grubs may emerge later, and beetles can enter with new furniture. The check visit is meant to catch the first. For the second, inspect wood before it comes home and seal bare surfaces." },
    ],
    related: ["termite-control", "cockroach-control", "bed-bugs-control"],
  },
];

const bySlug = new Map<string, ServiceContent>();
// SERVICE_CONTENT stays limited to the six core pests, because the area and guide pages build on that list.
for (const content of [...SERVICE_CONTENT, ...PEST_SERVICES, ...PLACE_SERVICES]) {
  bySlug.set(content.slug, content);
  for (const alias of content.aliases ?? []) bySlug.set(alias, content);
}

export function findServiceContent(slug: string | undefined | null): ServiceContent | undefined {
  if (!slug) return undefined;
  return bySlug.get(slug.toLowerCase());
}
