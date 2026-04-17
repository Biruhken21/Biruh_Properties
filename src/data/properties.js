export const realStates = [
  {
    id: 'enyi',
    name: 'Enyi Real State',
    description: 'An established real state developer in Ethiopia known for quality and community-focused projects.',
    about: 'Enyi General business PLC is a flourishing company engaged in Real state, construction, materials, and agriculture. Established in 2001, the company has grown into a major multi-business firm. Enyi Real State, established in 2005 with technical support from Enyi Construction and 3F, specializes in building luxury homes and apartments with peculiar designs. Our mission is to provide quality housing while creating safe, favorable, and attractive environments. Currently, we develop luxury homes at Jimma Road and both luxury and moderately priced apartments at Bole Bulbula, satisfying the high demand for residential quality on a timely basis.',
    sisterCompany: 'Enyi Construction',
    historicalProjects: ['Bole Palm Compound', 'Bole Bulbula Site 1', 'Gemo 1 Residential Village'],
    projects: ['Bole Bulbula Apartments', 'Stella Village (Gemo 2)']
  },
  {
    id: 'get-as',
    name: 'Get-As Real State',
    description: 'A division of Get-As International Plc., developing luxury villas and apartments built to international standards.',
    about: 'Get-As Real State is the property development arm of Get-As International Plc. We specialize in luxury multi-tower complexes and premium villa settlements, setting new standards for urban living in Addis Ababa.',
    sisterCompany: 'Get-As International Plc',
    historicalProjects: ['Get-As Head Office', 'City Center Apartments', 'Bole Luxury Villas'],
    projects: ['Summit 72', 'City Gate Apartment (Kasanchis)']
  },
  {
    id: 'jambo',
    name: 'Jambo Real State',
    description: 'A leader in mixed-use residential and commercial buildings, part of Jambo Investment Group.',
    about: 'Part of the Jambo Investment Group, Jambo Real State leverages 29 years of construction experience from Jambo Construction PLC. We have delivered over 16 major projects and 700+ apartment units, known for reliability and quality.',
    sisterCompany: 'Jambo Construction PLC',
    historicalProjects: ['Jambo Apartment 1-15', 'ARO Mixed Use Building', 'Bole High-Rise'],
    projects: ['Jambo ARO Plaza (Kasanchis)', 'Olympia-2 Apartment']
  },
  {
    id: 'metro',
    name: 'Metro Real State',
    description: 'Focused on gated communities and premium locations in Addis Ababa.',
    about: 'Metro Real State is a subsidiary of the legendary Kangaroo Industrial Group, which has more than 58 years of industrial excellence in Ethiopia. We bring that legacy of trust to the real state sector.',
    sisterCompany: 'Kangaroo Industrial Group S.C.',
    historicalProjects: ['Bole Palm Phase 1', 'Kangaroo Industrial Parks', 'Luxury Gated Community A'],
    projects: ['Bole Palm Gated Community']
  }
];

export const properties = [
  {
    id: 'enyi-bulbula',
    realState: 'enyi',
    title: 'Bole Bulbula Apartment',
    location: 'Bole Bulbula',
    type: 'Apartment',
    specs: '2B + G + 10',
    image: '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-building.png',
    images: [
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-building.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula floor-plan.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-201.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-202.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-203.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-204.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-205.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-206.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-207.png',
      '/src/assets/properties/enyi/enyi-apartment-bulbula/bulbula-208.png'
    ],
    details: 'A premier residential building featuring 2 basement floors, a ground floor, and 10 residential floors. Each floor hosts 8 meticulously designed 3-bedroom apartments, some featuring additional maid rooms.',
    features: ['2 Basements', '10 Residential Floors', '8 Units per Floor', '3 Bedroom Specialist'],
    unitTypes: [
      { name: 'Largest (Units 201, 204)', area: '178.6 m²', specs: '3 Bed + Maid Room + Bath', netArea: '149 m²' },
      { name: 'Medium (Units 202, 203)', area: '165.6 m²', specs: '3 Bed Only', netArea: '136 m²' },
      { name: 'Medium+Maid (Units 205, 208)', area: '159.2 m²', specs: '3 Bed + Maid Room + Bath', netArea: '129.6 m²' },
      { name: 'Compact (Units 206, 207)', area: '136.2 m²', specs: '3 Bed Only', netArea: '106 m²' }
    ],
    paymentPlan: {
      title: 'Flexible Investment Options',
      options: [
        { percentage: '25% Down', description: 'Rest paid in installments over 24 months.' },
        { percentage: '50% Down', description: 'Discounted total price, installments over 24 months.' },
        { percentage: '100% Down', description: 'Maximum discount for full upfront payment.' }
      ],
      example: 'Largest Unit: 17,860,000 ETB (25% Down) vs 14,288,000 ETB (100% Down)'
    }
  },
  {
    id: 'enyi-stella',
    realState: 'enyi',
    title: 'Stella Village',
    location: 'Kara Kore (Gemo 2)',
    type: 'Villa & Apartment',
    image: '/src/assets/properties/enyi/enyi-villa-gemo2/stella-village-gemo 2-main.png',
    images: [
      '/src/assets/properties/enyi/enyi-villa-gemo2/stella-village-gemo 2-main.png',
      '/src/assets/properties/enyi/enyi-villa-gemo2/villa-abay.png',
      '/src/assets/properties/enyi/enyi-villa-gemo2/villa-awash.png',
      '/src/assets/properties/enyi/enyi-villa-gemo2/villa-omo2.png',
      '/src/assets/properties/enyi/enyi-villa-gemo2/villa-omo2-g+2.png',
      '/src/assets/properties/enyi/enyi-villa-gemo2/villa-shebele.png'
    ],
    details: 'A modern gated community introducing semi-finished villas and apartments alongside comprehensive common facilities including schools, hotels, and parks.',
    features: ['Gated Community', 'Integrated Schools', 'Parks & Recreation', 'Diverse Villa Models'],
    unitTypes: [
      { name: 'Omo G+1', area: '120 m²', specs: '3 Bedrooms', price: '15,715,293 ETB' },
      { name: 'Omo G+2 / Awash G+2', area: '120-127 m²', specs: '4 Bedrooms', price: '20,774,338 ETB' },
      { name: 'Shebelle G+2', area: '250 m²', specs: '6 Bedrooms', price: '34,421,957 ETB' }
    ],
    paymentPlan: {
      title: 'Structural Payment Schedule',
      options: [
        { percentage: '30% Advance', description: 'Initial down payment to secure the property.' },
        { percentage: 'Installments', description: 'Payments at 6, 12, 18, and 24 months.' }
      ]
    }
  },
  {
    id: 'get-as-city-gate',
    realState: 'get-as',
    title: 'City Gate Apartment',
    location: 'Kazanchis',
    type: 'Apartment',
    image: '/src/assets/properties/get us/get us-kasanchis/get-as-main.png',
    images: [
      '/src/assets/properties/get us/get us-kasanchis/get-as-main.png',
      '/src/assets/properties/get us/get us-kasanchis/w1-type1.png',
      '/src/assets/properties/get us/get us-kasanchis/w1-t4.png',
      '/src/assets/properties/get us/get us-kasanchis/w1-t5.png',
      '/src/assets/properties/get us/get us-kasanchis/w1-t6.png',
      '/src/assets/properties/get us/get us-kasanchis/w2-t1.png',
      '/src/assets/properties/get us/get us-kasanchis/w2-t6.png',
      '/src/assets/properties/get us/get us-kasanchis/w3-t1.png',
      '/src/assets/properties/get us/get us-kasanchis/w3-t2.png',
      '/src/assets/properties/get us/get us-kasanchis/w3-t3.png',
      '/src/assets/properties/get us/get us-kasanchis/w3-t4.png'
    ],
    details: 'City Gate Apartment is a premier architectural landmark in the Kazanchis business district. Delivered semi-finished within 30 months, it offers modern urban living with sophisticated amenities.',
    features: ['Equipped Gym', 'EV Charging', 'Daycare Facility', '24/7 Security', 'Backup Generator'],
    unitTypes: [
      { name: 'Wing 1 - Type 1', area: '115 m²', specs: '2 Bedrooms' },
      { name: 'Wing 1 - Type 4', area: '137 m²', specs: '3 Bedrooms' },
      { name: 'Wing 2 & 3', area: 'Up to 159 m²', specs: '3 Bedrooms' }
    ],
    paymentPlan: {
      title: 'Discounted Advance Tiers',
      options: [
        { percentage: '100% Payment', description: '10% Platinum Discount.' },
        { percentage: '10% Advance', description: 'Minimum down payment for 30-month delivery.' }
      ]
    }
  },
  {
    id: 'get-as-summit',
    realState: 'get-as',
    title: 'Summit 72',
    location: 'Summit (Semit-72)',
    type: 'Complex',
    image: '/src/assets/properties/get us/get us-summit/block-overview.png',
    images: [
      '/src/assets/properties/get us/get us-summit/block-overview.png',
      '/src/assets/properties/get us/get us-summit/summit-master-plan.jpg',
      '/src/assets/properties/get us/get us-summit/block-6.png',
      '/src/assets/properties/get us/get us-summit/block-7.png',
      '/src/assets/properties/get us/get us-summit/block-8.png',
      '/src/assets/properties/get us/get us-summit/block-9.png'
    ],
    details: 'A massive 40,000 m² compound featuring six residential towers (G+16) and 32 luxury G+1 villas. Supported by top-tier construction partners including Dugda and Habesha Cement.',
    features: ['40,000 m² Compound', '1,000+ Apartments', '32 Luxury Villas', '90% Complete Towers'],
    unitTypes: [
      { name: 'Block 1', area: '121 - 150 m²', specs: '3 Bed + Maid + Laundry' },
      { name: 'Block 3', area: '70 - 165 m²', specs: '1, 2, or 3 Bedrooms' },
      { name: 'Block 6/7', area: '61 - 151 m²', specs: 'Modern Configurations' }
    ],
    paymentPlan: {
      title: 'Holiday Discount Structure',
      options: [
        { percentage: '100% Down', description: '10% Discount' },
        { percentage: '20% Down', description: '2% Discount' }
      ]
    }
  },
  {
    id: 'jambo-aro-plaza',
    realState: 'jambo',
    title: 'Jambo ARO Plaza',
    location: 'Kazanchis (Near UN ECA)',
    type: 'Mixed-Use',
    image: '/src/assets/properties/jambo/jambo-kasanchis/general overview.png',
    images: [
      '/src/assets/properties/jambo/jambo-kasanchis/general overview.png',
      '/src/assets/properties/jambo/jambo-kasanchis/apartment-floor.png',
      '/src/assets/properties/jambo/jambo-kasanchis/entrance-floor.png',
      '/src/assets/properties/jambo/jambo-kasanchis/locations.png'
    ],
    details: 'A stunning 3B+G+16 mixed-use development steps away from the UN ECA. Combines luxury residential, executive offices, and premium retail in one prestigious address.',
    features: ['3B + G + 16 Floors', 'Luxury Retail (G-5)', 'Apartment Block (6-16)', 'Office Block (6-14)', 'Garbage Chutes', 'CCTV System'],
    unitTypes: [
      { name: 'Apartment Suite', area: 'Varies', specs: '1, 2, or 3 Bedrooms' }
    ],
    paymentPlan: {
      title: 'High Investment Yield',
      options: [{ percentage: 'Inquire', description: 'Tailored payment plans for investors and families.' }]
    }
  },
  {
    id: 'jambo-olympia',
    realState: 'jambo',
    title: 'Olympia-2 Apartment',
    location: 'Bole (Behind Getu Center)',
    type: 'Apartment',
    image: '/src/assets/properties/jambo/jambo-olompia/general-overview.png',
    images: [
      '/src/assets/properties/jambo/jambo-olompia/general-overview.png',
      '/src/assets/properties/jambo/jambo-olompia/olompia-2-overview.png',
      '/src/assets/properties/jambo/jambo-olompia/ground-floor.png',
      '/src/assets/properties/jambo/jambo-olompia/1st-2nd floor.png',
      '/src/assets/properties/jambo/jambo-olompia/3rd-floorplan.png',
      '/src/assets/properties/jambo/jambo-olompia/4th-12th floor.png',
      '/src/assets/properties/jambo/jambo-olompia/basement.png',
      '/src/assets/properties/jambo/jambo-olompia/olompia-floorplan.png',
      '/src/assets/properties/jambo/jambo-olompia/olompia-map.png'
    ],
    details: 'A modern 1B+G+12 residence with its own deep borehole water supply. Located in the heart of Bole, providing immediate access to the city\'s best lifestyle amenities.',
    features: ['Deep Borehole Water', 'Backup Generator', '37 Parking Spaces', 'Emergency Exit'],
    unitTypes: [
      { name: 'Type A (3 Bed)', area: '121 m²', specs: '9 Total Units' },
      { name: 'Type B/D (2 Bed)', area: '182 m²', specs: '10 Total Units' },
      { name: 'Type C (2 Bed)', area: '128 m²', specs: '10 Total Units' },
      { name: 'Type E (1 Bed)', area: '83 m²', specs: '1 Exclusive Unit' }
    ]
  },
  {
    id: 'metro-palm',
    realState: 'metro',
    title: 'Bole Palm (Bulbula)',
    location: 'Bole Bulbula',
    type: 'Gated Community',
    image: '/src/assets/properties/metro/metro-main.png',
    images: [
      '/src/assets/properties/metro/metro-main.png',
      '/src/assets/properties/metro/2-bd.png',
      '/src/assets/properties/metro/3-bd.png'
    ],
    details: 'Part of the 60,000 m² Bole Palm compound, Metro Real State offers exclusive privacy with only one apartment per floor. A gated community by Kangaroo Industrial Group.',
    features: ['60,000 m² Compound', 'One Apartment per Floor', 'Townhouses & Villas', 'Trusted Kangaroo Group Brand'],
    unitTypes: [
      { name: '3-Bedroom', area: '123.1 m²', specs: 'Living (31m²), Kitchen (9m²)' },
      { name: '2-Bedroom', area: '105.8 m²', specs: 'Living (31m²), Kitchen (9m²)' }
    ],
    paymentPlan: {
      title: 'Competitive Housing',
      options: [{ percentage: 'Affordable', description: 'Modern design at competitive pricing tiers.' }]
    }
  }
];
