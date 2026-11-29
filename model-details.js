'use strict';
/* Feature copy and capacities checked against the model URLs in catalogue.json.
   Product and promotion availability still require agent confirmation. */
window.COWAY_MODEL_DETAILS = {
  'iconice': {
    colours:'Ice White, Ice Gray, Ice Blue or Ice Pink', total:'0.75 L cold + 1.1 kg ice', fit:'Countertops needing ready ice in a compact 240 mm-wide design.',
    headline:'Everyday ice. Made iconic.', intro:'Icon Ice combines a compact countertop form with two ice sizes, adjustable pours and one-touch ice-and-water dispensing.',
    benefits:[
      {label:'1.1 kg',title:'Ice ready in two sizes.',text:'Choose large ice for lasting coolness or small ice for quick refreshment.'},
      {label:'4 + 4 presets',title:'Dial in your pour.',text:'Select one of four hot temperatures and four volume presets for different cups, drinks and routines.'},
      {label:'UV care',title:'Care around key touchpoints.',text:'Timed UV care supports the ice tray, tank, outlet and dispensing faucet.'}
    ], capacities:[['Cold','0.75 L'],['Ice','1.1 kg']],
    capacityNoteOverrides:{Hot:'Instant', Ambient:'Direct flow'},
    dispensingSpecs:[['Hot water','Direct flow (instant heating)'],['Warm water (45 °C preset)','Direct flow']],
    question:'Will the 240 × 488 × 465 mm body fit your counter with enough ventilation and access?',
    storyImage:{src:'assets/water-purifiers/iconice/ice-white-side.jpg',alt:'Side profile of the Ice White Icon Ice beside a bowl of ice',fit:'cover',ratio:[4152,3150]},
    cardImages:[
      {src:'assets/water-purifiers/iconice/ice-pink-lifestyle.webp',alt:'Ice Pink Icon Ice on a counter beside a floral arrangement'},
      {src:'assets/water-purifiers/iconice/ice-gray-lifestyle.jpg',alt:'Ice Gray Icon Ice on a counter, with the tagline Curated for your inner icon'}
    ],
    gallery:[
      {src:'assets/water-purifiers/iconice/icon-ice-card.png',caption:'Product view',alt:'Coway Icon Ice tabletop purifier in Ice Blue'},
      {src:'assets/water-purifiers/iconice/ice-blue.jpg',caption:'Ice Blue controls',alt:'Angled close-up of the Ice Blue touch panel'},
      {src:'assets/water-purifiers/iconice/ice-gray.jpg',caption:'Ice Gray',alt:'Front view of the dark gray Icon Ice and its touch panel'},
      {src:'assets/water-purifiers/iconice/ice-pink.jpg',caption:'Ice Pink controls',alt:'Ice Pink touch panel displaying the 90-degree hot setting'},
      {src:'assets/water-purifiers/iconice/ice-white.jpg',caption:'Ice White dispensing',alt:'Ice White dispensing ice and water into a glass'},
      {src:'assets/water-purifiers/iconice/ice-white-side.jpg',caption:'Ice White side view',alt:'Side profile of Ice White beside a bowl of ice'},
      {src:'assets/water-purifiers/iconice/ice-pink-filters.jpg',caption:'Ice Pink filter compartment',alt:'Ice Pink with the front filter compartment open'},
      {src:'assets/water-purifiers/iconice/icon-ice-hero.jpg',caption:'At home',alt:'Pink Coway Icon Ice in a floral home setting'}
    ]
  },
  'villaem3': {
    colours:'Pebble Gray or Porcelain White', total:'11.4 L', fit:'Families, shared kitchens and busier daily routines.',
    headline:'More choices. Less guesswork.', intro:'One-touch dispensing and generous storage make everyday drinks easier for a busy household.',
    storyImage:{src:'assets/water-purifiers/villaem3/routine-lifestyle.webp',alt:'White Villaem III in a family kitchen and gray Villaem III in an office pantry',fit:'cover'},
    cardImages:[
      {src:'assets/water-purifiers/villaem3/feature-controls.webp',alt:'Villaem III touch panel showing hot, warm, ambient and cold settings, the hot and warm lock, and the amount control'},
      {src:'assets/water-purifiers/villaem3/feature-lineup.webp',alt:'Pebble Gray and Porcelain White Villaem III displayed alongside other Coway water purifiers'}
    ],
    benefits:[
      {label:'48 choices',title:'Set it your way.',text:'Choose from 48 temperature and volume combinations for different cups and routines.'},
      {label:'One touch',title:'Simple dispensing.',text:'Select your setting and dispense without working through complicated controls.'},
      {label:'Eco + lock',title:'Thoughtful control.',text:'Eco Mode responds to ambient light, while two lock options manage dispensing access.'}
    ], capacities:[['Ambient','6.1 L'],['Cold','2.6 L'],['Hot','2.7 L']],
    question:'Do you need more capacity for family use or a shared pantry?',
    gallery:[
      {src:'assets/villaem3.png',caption:'Product view',alt:'Coway Villaem III water purifier'},
      {src:'assets/water-purifiers/villaem3/detail-01.jpg',caption:'Dispensing',alt:'Porcelain White Villaem III pouring water into a glass'},
      {src:'assets/water-purifiers/villaem3/detail-02.jpg',caption:'Pebble Gray finish',alt:'Close-up of the Pebble Gray finish and display'},
      {src:'assets/water-purifiers/villaem3/detail-03.jpg',caption:'Porcelain White angle',alt:'Angled view of the Porcelain White controls and drip tray'},
      {src:'assets/water-purifiers/villaem3/detail-04.jpg',caption:'Drip tray',alt:'Villaem III drip tray with its depth and height marked'},
      {src:'assets/water-purifiers/villaem3/detail-05.jpg',caption:'Side profile',alt:'Porcelain White Villaem III in profile beside a glass'},
      {src:'assets/water-purifiers/villaem3/detail-06.jpg',caption:'Touch controls',alt:'Pebble Gray touch panel with temperature and volume controls'},
      {src:'assets/water-purifiers/villaem3/uv-care.jpg',caption:'UV care illustration',alt:'Illustration showing the UV light inside the Villaem III tank'},
      {src:'assets/water-purifiers/villaem3/installation-01.jpg',caption:'Gray installation by the sink',alt:'Pebble Gray Villaem III beside a kitchen sink under cabinets'},
      {src:'assets/water-purifiers/villaem3/installation-02.jpg',caption:'Gray installation by a window',alt:'Pebble Gray Villaem III on a counter beside a window'},
      {src:'assets/water-purifiers/villaem3/installation-03.jpg',caption:'White installation',alt:'Porcelain White Villaem III on a kitchen counter below cabinets'},
      {src:'assets/water-purifiers/villaem3/installation-04.jpg',caption:'White installation close-up',alt:'Closer front view of the installed Porcelain White Villaem III'},
      {src:'assets/water-purifiers/villaem3/installation-05.jpg',caption:'Gray corner installation',alt:'Pebble Gray Villaem III on a corner counter by a tiled backsplash'}
    ]
  },
  'neon': {
    colours:'Five colour options', total:'2.5 L', fit:'Compact counters, smaller households and style-conscious kitchens.',
    headline:'Compact outside. Capable inside.', intro:'A narrow body, intuitive controls and five colours make NeoN easy to place and easy to live with.',
    storyImage:{src:'assets/water-purifiers/neon/routine-filters.webp',alt:'Pink NeoN with its filter compartment open during a filter change',fit:'cover',ratio:[4,3],focus:'left'},
    cardImages:[
      {src:'assets/water-purifiers/neon/feature-reliable-flow.webp',alt:'Cutaway illustration of NeoN showing the hot and cold tanks'},
      {src:'assets/water-purifiers/neon/feature-colour-lineup.webp',alt:'Five NeoN water purifiers in white, green, pink, blue and black'},
    ],
    benefits:[
      {label:'One tap',title:'Your drink, quickly.',text:'Get hot, cold or ambient water using a straightforward touch control.'},
      {label:'Eco Mode',title:'Use less energy.',text:'Activate Eco Mode when you want more energy-conscious everyday operation.'},
      {label:'Extended faucet',title:'Direct the flow.',text:'The extended faucet helps guide water into your container with less mess.'}
    ], capacities:[['Ambient','Direct flow'],['Cold','1.5 L'],['Hot','1.0 L']],
    question:'Would you prefer doorstep Heart Service or a self-service filter plan?',
    gallery:[
      {src:'assets/neon.png',caption:'Product view',alt:'Coway NeoN water purifier'},
      {src:'assets/water-purifiers/neon/gallery-01.jpg',caption:'Gray by the sink',alt:'Gray NeoN on a counter next to a kitchen sink'},
      {src:'assets/water-purifiers/neon/gallery-02.jpg',caption:'White and dark finishes',alt:'White and dark NeoN units displayed side by side'},
      {src:'assets/water-purifiers/neon/gallery-03.jpg',caption:'Pastel showroom display',alt:'Green, light blue and pink NeoN units on display'},
      {src:'assets/water-purifiers/neon/gallery-04.jpg',caption:'Pink front view',alt:'Pink NeoN shown from the front against blue tiles'},
      {src:'assets/water-purifiers/neon/gallery-05.jpg',caption:'Five-colour showroom lineup',alt:'Five NeoN colour options on a showroom counter'},
      {src:'assets/water-purifiers/neon/gallery-06.jpg',caption:'Gray on a dark counter',alt:'Gray NeoN against a dark tiled backsplash'},
      {src:'assets/water-purifiers/neon/gallery-07.jpg',caption:'Green with a mug',alt:'Green NeoN with a mug on its drip tray'},
      {src:'assets/water-purifiers/neon/gallery-08.jpg',caption:'Pink kitchen installation',alt:'Pink NeoN on a dark counter beside a pink rice cooker'},
      {src:'assets/water-purifiers/neon/gallery-09.jpg',caption:'Green by the window',alt:'Green NeoN on a kitchen counter near a window'},
      {src:'assets/water-purifiers/neon/gallery-10.jpg',caption:'White corner installation',alt:'White NeoN in the corner of a kitchen counter beside a sink'}
    ]
  },
  'dazzie': {
    colours:'Five colour options', total:'Direct flow', fit:'Small counters and households wanting more temperature control.',
    headline:'Small footprint. More possibilities.', intro:'Dazzie combines a slim design with preset temperatures and volumes for drinks, bottles and cooking.',
    storyImage:{src:'assets/water-purifiers/dazzie/routine-dimensions.webp',alt:'Side and front views of Dazzie showing 180 mm width, 340 mm depth and 385 mm height',fit:'cover',ratio:[1483,863]},
    cardImages:[
      {src:'assets/water-purifiers/dazzie/feature-direct-flow.webp',alt:'Dark Dazzie casting a long shadow against blue and white walls',focus:'bottom'},
      {src:'assets/water-purifiers/dazzie/feature-kitchen.webp',alt:'White Dazzie on a kitchen counter against blue patterned tiles',fit:'cover'},
    ],
    benefits:[
      {label:'4 temperatures',title:'Ready for the recipe.',text:'Select preset hot temperatures for formula, tea, coffee and hotter food preparation.'},
      {label:'4 volumes',title:'Fill what you need.',text:'Choose 250 ml, 500 ml, 1,000 ml or continuous flow for different containers.'},
      {label:'Automatic care',title:'A cleaner faucet.',text:'The faucet runs an automatic UV care cycle after an extended period of inactivity.'}
    ], capacities:[['Ambient','Direct flow'],['Cold','1.0 L'],['Hot','Instant']],
    question:'Do the 180 mm width and available colours suit your intended counter?',
    gallery:[
      {src:'assets/dazzie.png',caption:'Product view',alt:'Coway Dazzie water purifier'},
      {src:'assets/water-purifiers/dazzie/gallery-01.jpg',caption:'White on marble',alt:'White Dazzie on a marble-patterned counter with 250 ml selected'},
      {src:'assets/water-purifiers/dazzie/gallery-02.jpg',caption:'Green by the cooktop',alt:'Green Dazzie beside a glass and lemons on a kitchen counter'},
      {src:'assets/water-purifiers/dazzie/gallery-03.jpg',caption:'Dark finish with bottle',alt:'Dark Dazzie with a baby bottle on its drip tray'},
      {src:'assets/water-purifiers/dazzie/gallery-04.jpg',caption:'Dark front view',alt:'Front view of a dark Dazzie on a black countertop'},
      {src:'assets/water-purifiers/dazzie/gallery-05.jpg',caption:'White control panel',alt:'White Dazzie with illuminated cold-water controls'},
      {src:'assets/water-purifiers/dazzie/gallery-06.jpg',caption:'Gray by the window',alt:'Gray Dazzie beside a kitchen window and sink'},
      {src:'assets/water-purifiers/dazzie/gallery-07.jpg',caption:'Dark side view',alt:'Side view of a dark Dazzie on a kitchen counter'},
      {src:'assets/water-purifiers/dazzie/gallery-08.jpg',caption:'Gray corner installation',alt:'Gray Dazzie on a mat under kitchen cabinet lighting'},
      {src:'assets/water-purifiers/dazzie/gallery-09.jpg',caption:'White size demonstration',alt:'Hands showing the compact size of a white Dazzie'},
      {src:'assets/water-purifiers/dazzie/gallery-10.jpg',caption:'White corner installation',alt:'White Dazzie on a counter below a wooden cabinet'}
    ]
  },
  'ais': {
    colours:'Pebble Gray or Porcelain White', total:'5.1 L + ice', fit:'Homes wanting a countertop purifier and automatic ice in one unit.',
    headline:'Iced drinks, straight from the counter.', intro:'Make iced coffee or fill a jug for the table from one countertop unit, with automatic bullet ice and hot, cold or ambient water.',
    storyImage:{src:'assets/water-purifiers/ais/routine-bullet-ice.jpg',alt:'A glass of clear bullet ice on the dark AIS drip tray',fit:'cover',ratio:[1,1]},
    cardImages:[
      {src:'assets/water-purifiers/ais/gallery-02.webp',alt:'Pebble Gray and Porcelain White AIS units on stepped plinths with a glass of ice',focus:'bottom'},
      {src:'assets/water-purifiers/ais/feature-harmony.webp',alt:'Porcelain White AIS on a kitchen counter between two people with food and iced drinks',fit:'cover'},
    ],
    benefits:[
      {label:'Automatic bullet ice',title:'Skip the freezer trays.',text:'AIS makes bullet ice automatically and stores up to 0.7 kg in an enclosed, UV-treated ice tank.'},
      {label:'24 cm dispensing clearance',title:'Room for your jug.',text:'The tall dispensing area gives you space to fill taller glasses, jugs and pots.'},
      {label:'My Cup',title:'Save your usual pour.',text:'Set a preferred serving volume from 120 to 800 mL for the cup or bottle you reach for most.'}
    ], capacities:[['Ambient','1.8 L'],['Cold','1.8 L'],['Hot','1.5 L'],['Ice','0.7 kg']],
    question:'Do you have the counter depth and installation clearance needed for an ice-making unit?',
    extraFaqs:[
      {question:'How long does it take to refill the ice tank when it is empty?',answer:'If you use all the ice, allow about 90 minutes for a full refill. Actual refill time may vary.'},
    ],
    gallery:[
      {src:'assets/ais.png',caption:'Product view',alt:'Coway AIS ice-making water purifier'},
      {src:'assets/water-purifiers/ais/gallery-01.webp',caption:'Both finishes',alt:'Pebble Gray and Porcelain White AIS units on stepped counters'},
      {src:'assets/water-purifiers/ais/gallery-02.webp',caption:'Studio dispensing',alt:'Two AIS finishes on display with a glass of ice under the white unit'},
      {src:'assets/water-purifiers/ais/gallery-03.webp',caption:'Gray by the window',alt:'Pebble Gray AIS on a kitchen counter beside a window'},
      {src:'assets/water-purifiers/ais/gallery-04.webp',caption:'Showroom front view',alt:'Front view of Pebble Gray AIS with the display illuminated'},
      {src:'assets/water-purifiers/ais/gallery-05.webp',caption:'Gray against blue tiles',alt:'Pebble Gray AIS on a dark countertop against blue tiles'},
      {src:'assets/water-purifiers/ais/gallery-06.webp',caption:'White front view',alt:'Porcelain White AIS with illuminated ice and water controls'},
      {src:'assets/water-purifiers/ais/gallery-07.webp',caption:'Gray side angle',alt:'Angled view of Pebble Gray AIS on a kitchen counter'},
      {src:'assets/water-purifiers/ais/gallery-08.webp',caption:'White kitchen installation',alt:'Porcelain White AIS under a cabinet beside a window'},
      {src:'assets/water-purifiers/ais/gallery-09.webp',caption:'Gray controls close-up',alt:'Close view of Pebble Gray AIS showing the display and drip tray'}
    ]
  },
  'cinnamon': {
    colours:'Beige', total:'5.0 L', fit:'Ambient-water users, lower-pressure locations and smaller kitchens.',
    headline:'The essentials, kept simple.', intro:'Cinnamon focuses on ambient water with a steady internal booster and easy volume controls.',
    storyImage:{src:'assets/water-purifiers/cinnamon/routine-cutaway.webp',alt:'Cinnamon purifier cutaway with the internal water path highlighted in blue',fit:'cover',ratio:[16,9]},
    cardImages:[
      {src:'assets/water-purifiers/cinnamon/feature-usp-19.webp',alt:'Cinnamon purifier on a kitchen island near a window'},
      {src:'assets/water-purifiers/cinnamon/feature-usp-16.webp',alt:'Cinnamon purifier on a countertop with a glass of water and a hand reaching for the controls'},
    ],
    benefits:[
      {label:'Booster',title:'A steadier flow.',text:'The internal booster supports consistent dispensing when incoming pressure is compromised.'},
      {label:'One touch',title:'Choose your volume.',text:'Use the illuminated touch panel to select the amount you want.'},
      {label:'Easy care',title:'Clean the faucet.',text:'The faucet detaches to make routine cleaning more convenient.'}
    ], capacities:[['Ambient','5.0 L']],
    question:'Is ambient-only water enough for your routine, or do you need hot and cold too?',
    gallery:[
      {src:'assets/cinnamon.png',caption:'Product view',alt:'Coway Cinnamon water purifier'},
      {src:'assets/water-purifiers/cinnamon/gallery-01.jpg',caption:'Touch controls',alt:'A hand reaching toward the Cinnamon touch panel with a glass below the faucet'},
      {src:'assets/water-purifiers/cinnamon/gallery-02.jpg',caption:'Kitchen island',alt:'Cinnamon water purifier on a kitchen island near a window'},
      {src:'assets/water-purifiers/cinnamon/gallery-03.jpg',caption:'By the sink',alt:'Cinnamon water purifier beside a black kitchen faucet'},
      {src:'assets/water-purifiers/cinnamon/gallery-04.jpg',caption:'Selecting a pour',alt:'A person selecting a water volume while holding a glass under the Cinnamon faucet'}
    ]
  },
  'glaze': {
    colours:'White', total:'6.0 L', fit:'Households that use plenty of chilled water and mixed container sizes.',
    headline:'Keep the cold water flowing.', intro:'Glaze prioritises chilled-water capacity with touch controls and settings for temperature and volume.',
    storyImage:{src:'assets/water-purifiers/glaze/gallery-02.webp',alt:'A glass of lemon water surrounded by ice beside the Cold+ symbol',fit:'cover',ratio:[800,591]},
    cardImages:[
      {src:'assets/water-purifiers/glaze/gallery-03.webp',alt:'Glaze dispensing volume settings: 120, 250 and 500 mL'},
      {src:'assets/water-purifiers/glaze/feature-digital-touch-panel.webp',alt:'Front view of the white Glaze touch panel on a counter with blue dishes and fruit'},
    ],
    benefits:[
      {label:'Cold Water+',title:'More chilled water.',text:'Separate ambient and cold tanks support a more abundant supply of cold water.'},
      {label:'One touch',title:'Pour continuously.',text:'Tap to dispense or press and hold when you need a continuous flow.'},
      {label:'Eco + safety',title:'Helpful safeguards.',text:'Eco Mode reduces operation in darkness, and the child lock manages hot-water access.'}
    ], capacities:[['Ambient','2.5 L'],['Cold','2.5 L'],['Hot','1.0 L']],
    question:'Is chilled-water capacity more important than the smallest possible countertop footprint?',
    gallery:[
      {src:'assets/glaze.png',caption:'Product view',alt:'Coway Glaze water purifier'},
      {src:'assets/water-purifiers/glaze/gallery-01.webp',caption:'On the counter',alt:'White Glaze beside a glass of water on a counter'},
      {src:'assets/water-purifiers/glaze/gallery-02.webp',caption:'Cold Water+',alt:'A glass of lemon water surrounded by ice beside the Cold+ symbol'},
      {src:'assets/water-purifiers/glaze/gallery-03.webp',caption:'Volume settings',alt:'Three drinks illustrating the 120, 250 and 500 mL settings'},
      {src:'assets/water-purifiers/glaze/gallery-04.webp',caption:'Kitchen side angle',alt:'Angled view of an installed Glaze on a kitchen counter'},
      {src:'assets/water-purifiers/glaze/gallery-05.webp',caption:'Kitchen front view',alt:'Front view of a white Glaze on a speckled countertop'},
      {src:'assets/water-purifiers/glaze/gallery-06.webp',caption:'Showroom controls',alt:'Close-up of the Glaze touch controls and drip tray in a showroom'}
    ]
  },
  'ombak': {
    colours:'White', total:'13.5 L', fit:'Larger households that use water for drinking, cooking and hot beverages.',
    headline:'Made for more than a glass.', intro:'High capacity and customisable controls help Ombak serve drinking, cooking and household routines.',
    storyImage:{src:'assets/water-purifiers/ombak/routine-waves.webp',alt:'White Coway Ombak water purifier against turquoise ocean waves',fit:'cover',ratio:[1,1],focus:'left'},
    cardImages:[
      {src:'assets/water-purifiers/ombak/feature-water-temperatures.webp',alt:'Water temperature examples: coffee at 80°C, tea at 70°C, honey lemon at 60°C and baking at 50°C'},
      {src:'assets/water-purifiers/ombak/feature-countertop.webp',alt:'White Coway Ombak on a kitchen counter beneath ocean-wave artwork'},
    ],
    benefits:[
      {label:'Volume variety',title:'Preset the pour.',text:'Choose a preferred water amount with a simple touch.'},
      {label:'3.4 L hot',title:'More hot water.',text:'The large hot-water tank supports cooking and frequent hot drinks.'},
      {label:'Backup outlet',title:'Dispense in a blackout.',text:'An additional outlet can provide water when the power is unavailable.'}
    ], capacities:[['Ambient','7.8 L'],['Cold','2.3 L'],['Hot','3.4 L']],
    question:'Will you use the larger capacity mainly for drinking, cooking or a shared household?',
    gallery:[
      {src:'assets/ombak.png',caption:'Product view',alt:'Coway Ombak water purifier'},
      {src:'assets/water-purifiers/ombak/gallery-01.jpg',caption:'Corner installation',alt:'Ombak on a tiled corner counter with purple lighting beneath the dispenser'},
      {src:'assets/water-purifiers/ombak/gallery-02.jpg',caption:'By the sink',alt:'Angled view of Ombak on a counter next to a sink'},
      {src:'assets/water-purifiers/ombak/gallery-03.jpg',caption:'With a mug',alt:'Front view of Ombak with a white mug on the drip tray'},
      {src:'assets/water-purifiers/ombak/gallery-04.jpg',caption:'On a wood counter',alt:'Ombak on a wood-look counter with flowers above it'},
      {src:'assets/water-purifiers/ombak/gallery-05.jpg',caption:'Under a cabinet',alt:'Ombak beneath a dark cabinet next to a small sink'},
      {src:'assets/water-purifiers/ombak/gallery-06.jpg',caption:'Beside a stand mixer',alt:'Ombak next to a red stand mixer on a kitchen counter'}
    ]
  },
  'coreslim': {
    colours:'Porcelain White or Pebble Gray', total:'12.0 L', fit:'Homes and shared spaces needing floor-standing capacity in a slimmer footprint.',
    headline:'Full-size function. Slimmer form.', intro:'Core Slim places three temperatures and generous capacity into a refined floor-standing design.',
    storyImage:{src:'assets/water-purifiers/coreslim/routine-kitchen.webp',alt:'Pebble Gray Core Slim standing between kitchen cabinets beneath a row of colourful mugs',fit:'cover',ratio:[4,3]},
    cardImages:[
      {src:'assets/water-purifiers/coreslim/feature-tank-animation.webp',alt:'Animated cutaway showing the water tanks inside Core Slim',focus:'upper'},
      {src:'assets/water-purifiers/coreslim/feature-office-pantry.webp',alt:'White Core Slim fitted beside the counter in an office pantry'},
    ],
    benefits:[
      {label:'12 L',title:'Ready for daily demand.',text:'Separate ambient, cold and hot tanks support family or shared-space use.'},
      {label:'Dual UV care',title:'Added hygiene care.',text:'Built-in UV functions support hygiene inside the unit and around dispensing.'},
      {label:'Extendable tray',title:'Support larger containers.',text:'Pull out the tray to steady jugs, bottles and smaller vessels during dispensing.'}
    ], capacities:[['Ambient','5.5 L'],['Cold','3.5 L'],['Hot','3.0 L']],
    question:'Do you need floor-standing capacity but want to preserve more room around the unit?',
    gallery:[
      {src:'assets/coreslim.png',caption:'Product view',alt:'Coway Core Slim water purifier'},
      {src:'assets/water-purifiers/coreslim/gallery-01.gif',caption:'Extendable tray in action',alt:'Animated demonstration of the Core Slim tray supporting a tall jug beneath the dispenser'},
      {src:'assets/water-purifiers/coreslim/gallery-02.jpg',caption:'Touch controls',alt:'Close-up of the Core Slim control panel and two water outlets'},
      {src:'assets/water-purifiers/coreslim/gallery-03.jpg',caption:'Removable drip tray',alt:'A hand lifting the drip tray cover on a white Core Slim'},
      {src:'assets/water-purifiers/coreslim/gallery-04.jpg',caption:'Pebble Gray in a lounge',alt:'Pebble Gray Core Slim beside lounge seating and a wood-panelled wall'},
      {src:'assets/water-purifiers/coreslim/gallery-05.jpg',caption:'Both finishes',alt:'Porcelain White and Pebble Gray Core Slim units standing side by side'},
      {src:'assets/water-purifiers/coreslim/gallery-06.jpg',caption:'Porcelain White beside a sofa',alt:'Porcelain White Core Slim between a sofa and a potted plant'}
    ]
  },
  'coreplus': {
    colours:'Oatmeal Beige', total:'21.1 L', fit:'Large households, offices, schools and other higher-demand spaces.',
    headline:'Capacity for a crowd.', intro:'Core Plus pairs Coway’s largest listed tank capacity with touch controls and an ergonomic dispenser height.',
    storyImage:{src:'assets/water-purifiers/coreplus/routine-capacity-full.webp',alt:'Core Plus tank cutaway showing 21.1 litres of capacity and a UV sterilisation callout',fit:'cover',ratio:[1300,667],focus:'left'},
    cardImages:[
      {src:'assets/water-purifiers/coreplus/feature-airport.webp',alt:'Oatmeal Beige Core Plus standing beside a pillar in an airport terminal',fit:'cover'},
      {src:'assets/water-purifiers/coreplus/feature-window.webp',alt:'Oatmeal Beige Core Plus beside a sunlit window and a table with cups',fit:'cover'},
    ],
    benefits:[
      {label:'21.1 L',title:'Built for higher demand.',text:'Large ambient, cold and hot tanks help serve busy households and shared environments.'},
      {label:'Smart touch',title:'Temperature and volume.',text:'Choose a temperature and dispensing amount from the touch panel.'},
      {label:'Hidden wheels',title:'Easier to reposition.',text:'Wheels mounted underneath help move the unit when the space needs to change.'}
    ], capacities:[['Ambient','10.4 L'],['Cold','7.1 L'],['Hot','3.6 L']],
    question:'How many people will use the purifier during your busiest period?',
    gallery:[
      {src:'assets/coreplus.png',caption:'Product view',alt:'Coway Core Plus water purifier'},
      {src:'assets/water-purifiers/coreplus/gallery-01.jpg',caption:'Airport water station',alt:'Core Plus in front of a blue Coway Pure Zone sign'},
      {src:'assets/water-purifiers/coreplus/gallery-02.jpg',caption:'Front view',alt:'Full-height front view of Core Plus against a plain wall'},
      {src:'assets/water-purifiers/coreplus/gallery-03.jpg',caption:'Airport concourse',alt:'Side view of Core Plus on a blue platform in an airport concourse'},
      {src:'assets/water-purifiers/coreplus/gallery-04.jpg',caption:'Kitchen side angle',alt:'Angled view of Core Plus beside a kitchen sink cabinet'},
      {src:'assets/water-purifiers/coreplus/gallery-05.jpg',caption:'Side-by-side units',alt:'Two Core Plus units on blue platforms against a purple wall'},
      {src:'assets/water-purifiers/coreplus/gallery-06.jpg',caption:'Beside the sink',alt:'Core Plus standing next to a counter with a dish rack'},
      {src:'assets/water-purifiers/coreplus/gallery-07.jpg',caption:'Beside the fridge',alt:'Core Plus between a refrigerator and open shelving'}
    ]
  },
  'lucyplus': {
    colours:'Oatmeal Beige', total:'7.5 L + ice', fit:'Homes and workplaces wanting a floor-standing ice and water station.',
    headline:'Ice and water, ready to serve.', intro:'Lucy Plus combines automatic ice dispensing with three water temperatures in one floor-standing design.',
    storyImage:{src:'assets/water-purifiers/lucyplus/gallery-05.webp',alt:'Lucy Plus dispensing clear ice into a glass beneath its illuminated outlet',fit:'cover',ratio:[16,9]},
    cardImages:[
      {src:'assets/water-purifiers/lucyplus/gallery-04.webp',alt:'Lucy Plus controls and dispensers framing a blue splash with ice',fit:'cover'},
      {src:'assets/water-purifiers/lucyplus/gallery-03.webp',alt:'Lucy Plus beside white arches with snowy mountains in the background',fit:'cover',focus:'bottom'}
    ],
    benefits:[
      {label:'Contactless ice',title:'Ice into your glass.',text:'Purified ice dispenses directly into your container without handling an ice tray.'},
      {label:'Four choices',title:'Ice, cold, hot or ambient.',text:'Prepare different drinks from a single dispensing station.'},
      {label:'Soft light',title:'Clearer after dark.',text:'A dispenser light and wider tray help guide and steady containers.'}
    ], capacities:[['Ambient','3.5 L'],['Cold','2.5 L'],['Hot','1.5 L'],['Ice','1.0 kg']],
    question:'Will the 1.29 m unit height and 500 mm depth fit your intended location?',
    gallery:[
      {src:'assets/lucyplus.png',caption:'Product view',alt:'Coway Lucy Plus ice-making water purifier'},
      {src:'assets/water-purifiers/lucyplus/gallery-01.webp',caption:'Ice maker close-up',alt:'Clear ice forming beneath the metal ice maker'},
      {src:'assets/water-purifiers/lucyplus/gallery-02.webp',caption:'Lucy Plus against snowy peaks',alt:'Oatmeal Beige Lucy Plus framed by snowy mountains and blue ice'},
      {src:'assets/water-purifiers/lucyplus/gallery-03.webp',caption:'Angled product view',alt:'Angled view of Lucy Plus beside white arches and a mountain backdrop'},
      {src:'assets/water-purifiers/lucyplus/gallery-04.webp',caption:'Controls and ice',alt:'Lucy Plus controls and dispensers framing a blue splash with ice'},
      {src:'assets/water-purifiers/lucyplus/gallery-05.webp',caption:'Dispensing ice',alt:'A hand holding a glass under the illuminated Lucy Plus ice dispenser'},
      {src:'assets/water-purifiers/lucyplus/gallery-06.webp',caption:'Pouring water',alt:'Water flowing from the illuminated Lucy Plus outlet into a clear glass'},
      {src:'assets/water-purifiers/lucyplus/gallery-07.webp',caption:'Ice and water splash',alt:'Clear ice pieces suspended in a splash against a deep blue background'}
    ]
  }
};
