
document.addEventListener('DOMContentLoaded', () => {
    // --- STATE MANAGEMENT ---
    const state = {
        lang: 'en',
        theme: localStorage.getItem('theme') || 'light',
        comparisonList: JSON.parse(localStorage.getItem('comparisonList')) || [],
    };

    // --- DATA & CONSTANTS ---
    const WHATSAPP_NUMBER = "+918885319118";
    const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/your_sheet_id/gviz/tq?'; //This is a placeholder and not used for submission.

    const projects = [{
        id: 'etor-city-1',
        isFeatured: true,
        name: { en: 'ETOR City 1', te: 'ETOR సిటీ 1' },
        type: { en: 'Investment Plots', te: 'పెట్టుబడి ప్లాట్లు' },
        location: { en: 'Sariyapalli Village, Vizianagaram', te: 'సరియపల్లి గ్రామం, విజయనగరం' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.836811210941!2d83.1849188148842!3d17.93922398774904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3a4d6b6b5b5b5b%3A0x1b1b1b1b1b1b1b1b!2sSariyapalli%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400000',
        images: [
            'images/etor-city-1-main.jpg', 'images/etor-city-1-gallery-1.jpg',
            'images/etor-city-1-gallery-2.jpg', 'images/etor-city-1-gallery-3.jpg',
            'images/etor-city-1-gallery-4.jpg'
        ],
        description: {
            en: 'Discover ETOR City 1, our premier project located closest to Visakhapatnam, offering a perfect blend of accessibility and serene nature. With a secure ₹10 Lakh investment for a 250 sq. yard plot, you gain registered land ownership and a guaranteed income of ₹10,000 every month for 100 months. This plan allows you to recover your initial investment through monthly payouts while your land appreciates and high-value crops like Sandalwood grow, building crores in long-term wealth for your future.',
            te: 'మన వైజాగ్‌కు అత్యంత సమీపంలో, ప్రకృతికి దగ్గరగా ఉన్న మా ETOR City 1 ప్రాజెక్ట్‌కు స్వాగతం. కేవలం ₹10 లక్షల పెట్టుబడితో 250 గజాల ప్లాట్‌ను మీ పేరు మీద రిజిస్ట్రేషన్ చేసుకోండి. దీని ద్వారా ప్రతీ నెలా గ్యారెంటీగా ₹10,000 చొప్పున 100 నెలల పాటు ఆదాయం పొందండి. అంటే, మీ పెట్టుబడి నెలవారీ ఆదాయం రూపంలో తిరిగి వస్తుంది. అదే సమయంలో, మీ భూమి విలువతో పాటు శ్రీగంధం వంటి పంటల ద్వారా భవిష్యత్తులో కోట్ల రూపాయల సంపద సృష్టించబడుతుంది.'
        },
        details: {
            projectArea: { en: '250 Acres', te: '250 ఎకరాలు' },
            propertyArea: { en: '250 sq. yards', te: '250 చ. గజాలు' },
            facing: { en: 'All Facings Available', te: 'అన్ని ఫేసింగ్‌లు ఉన్నాయి' },
            price: { en: '₹3,999 per sq. yard', te: 'గజం ₹3,999' },
            negotiable: true
        },
        amenities: [
            { name: { en: 'Modern Clubhouse', te: 'ఆధునిక క్లబ్‌హౌస్' }, icon: 'Clubhouse' },
            { name: { en: 'Swimming Pool', te: 'స్విమ్మింగ్ పూల్' }, icon: 'Pool' },
            { name: { en: 'Playing Ground', te: 'ఆట స్థలం' }, icon: 'Playground' },
            { name: { en: 'Battery-Operated Cars', te: 'బ్యాటరీ కార్లు' }, icon: 'Car' },
            { name: { en: 'Free Hotel Stay (10 days/yr)', te: 'ఉచిత హోటల్ బస (10 రోజులు/సం)' }, icon: 'Hotel' },
            { name: { en: 'Free EV Bike', te: 'ఉచిత EV బైక్' }, icon: 'Bike' }
        ],
        nearbyLocations: [
            { en: '9km from Araku-Vizag road', te: 'అరకు-వైజాగ్ రోడ్ నుండి 9కిమీ' },
            { en: '24km to S. Kota', te: 'ఎస్. కోట నుండి 24కిమీ' },
            { en: '46km to Kothavalasa', te: 'కొత్తవలస నుండి 46కిమీ' },
            { en: '76km to Vizag', te: 'వైజాగ్ నుండి 76కిమీ' }
        ],
        reviews: [
            { name: 'Ravi Teja', rating: 5, comment: { en: 'The monthly return plan is fantastic. I get income while my land value grows. The sandalwood plantation is a brilliant long-term bonus!', te: 'నెలవారీ రాబడి ప్రణాళిక అద్భుతంగా ఉంది. నా భూమి విలువ పెరుగుతున్నప్పుడు నాకు ఆదాయం వస్తుంది. శ్రీగంధం తోట ఒక అద్భుతమైన దీర్ఘకాలిక బోనస్!' } },
            { name: 'Priya Reddy', rating: 4, comment: { en: 'Good investment opportunity close to Vizag. The free EV bike was a nice touch. Staff is very helpful.', te: 'వైజాగ్‌కు దగ్గరగా మంచి పెట్టుబడి అవకాశం. ఉచిత EV బైక్ ఒక మంచి ఆఫర్. సిబ్బంది చాలా సహాయకారిగా ఉన్నారు.' } }
        ]
    }, {
        id: 'serene-apartments',
        isFeatured: true,
        name: { en: 'Serene Apartments', te: 'సెరీన్ అపార్ట్‌మెంట్స్' },
        type: { en: '2 & 3 BHK Flats', te: '2 & 3 BHK ఫ్లాట్లు' },
        location: { en: 'Madhurawada, Visakhapatnam', te: 'మధురవాడ, విశాఖపట్నం' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.927260588669!2d83.33708231488206!3d17.79491798783451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3959a5aaaaaaab%3A0x1e3a6a1e6a6a6a6a!2sMadhurawada%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400001',
        images: ['images/serene-apartments-main.jpg', 'images/serene-apartments-gallery-1.jpg'],
        description: {
            en: 'Luxury living in the heart of the IT hub. Serene Apartments offers modern amenities and spacious living with breathtaking views. Perfect for families and professionals looking for a blend of comfort and convenience.',
            te: 'IT హబ్ నడిబొడ్డున విలాసవంతమైన జీవితం. సెరీన్ అపార్ట్‌మెంట్స్ ఆధునిక సౌకర్యాలు మరియు అద్భుతమైన వీక్షణలతో విశాలమైన నివాసాన్ని అందిస్తుంది. సౌకర్యం మరియు సౌలభ్యం కలయిక కోసం చూస్తున్న కుటుంబాలు మరియు నిపుణులకు ఇది సరైనది.'
        },
        details: {
            propertyArea: { en: '1200 - 1800 sq. ft.', te: '1200 - 1800 చ. అడుగులు' },
            facing: { en: 'East & West', te: 'తూర్పు & పడమర' },
            price: { en: 'Starting from ₹60 Lakhs', te: '₹60 లక్షల నుండి ప్రారంభం' },
            negotiable: false
        },
        amenities: [
            { name: { en: 'Gymnasium', te: 'వ్యాయామశాల' }, icon: 'Gym' },
            { name: { en: 'Rooftop Garden', te: 'రూఫ్‌టాప్ గార్డెన్' }, icon: 'Garden' },
            { name: { en: '24/7 Security', te: '24/7 సెక్యూరిటీ' }, icon: 'Security' }
        ],
        nearbyLocations: [
            { en: 'Walkable to IT SEZ', te: 'IT SEZకు నడిచే దూరం' },
            { en: '5 mins to National Highway', te: 'జాతీయ రహదారికి 5 నిమిషాలు' },
            { en: '10 mins to Rushikonda Beach', te: 'రుషికొండ బీచ్‌కు 10 నిమిషాలు' }
        ],
        reviews: [
             { name: 'Anusha Chowdary', rating: 5, comment: { en: 'The quality of construction is excellent. The location in Madhurawada is perfect for anyone working in the IT sector.', te: 'నిర్మాణ నాణ్యత అద్భుతంగా ఉంది. మధురవాడలోని ఈ ప్రదేశం IT రంగంలో పనిచేసే ఎవరికైనా సరైనది.' } },
             { name: 'Vikram Singh', rating: 4, comment: { en: 'Love the rooftop garden. It provides a great escape from the city hustle. Very well-maintained.', te: 'రూఫ్‌టాప్ గార్డెన్ అంటే నాకు చాలా ఇష్టం. ఇది నగర సందడి నుండి గొప్ప ఉపశమనాన్ని అందిస్తుంది. చాలా చక్కగా నిర్వహిస్తున్నారు.' } },
             { name: 'Sunitha K.', rating: 5, comment: { en: 'A great place for my family. The apartment is spacious and gets a lot of natural light. Very happy with my purchase.', te: 'నా కుటుంబానికి గొప్ప ప్రదేశం. అపార్ట్‌మెంట్ విశాలంగా ఉంది మరియు చాలా సహజ కాంతిని పొందుతుంది. నా కొనుగోలుతో చాలా సంతోషంగా ఉన్నాను.' } }
        ]
    }, {
        id: 'green-valley-plots',
        isFeatured: false,
        name: { en: 'Green Valley', te: 'గ్రీన్ వ్యాలీ' },
        type: { en: 'Residential Plots', te: 'నివాస స్థలాలు' },
        location: { en: 'Anandapuram, Visakhapatnam', te: 'ఆనందపురం, విశాఖపట్నం' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.057390642878!2d83.3524673148826!3d17.83548998781014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395f5555555555%3A0x5e5e5e5e5e5e5e5e!2sAnandapuram%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400002',
        images: ['images/green-valley-main.jpg', 'images/green-valley-gallery-1.jpg'],
        description: {
            en: 'A VUDA approved layout with lush greenery and a peaceful environment. Green Valley is the perfect place to build your dream home, away from the city hustle yet well-connected.',
            te: 'పచ్చదనం మరియు ప్రశాంతమైన వాతావరణంతో కూడిన VUDA ఆమోదించిన లేఅవుట్. గ్రీన్ వ్యాలీ మీ కలల ఇంటిని నిర్మించుకోవడానికి సరైన ప్రదేశం, నగర సందడికి దూరంగా ఇంకా బాగా కనెక్ట్ చేయబడింది.'
        },
        details: {
            projectArea: { en: '50 Acres', te: '50 ఎకరాలు' },
            propertyArea: { en: '167 - 400 sq. yards', te: '167 - 400 చ. గజాలు' },
            facing: { en: 'All Facings', te: 'అన్ని ఫేసింగ్‌లు' },
            price: { en: '₹15,000 per sq. yard', te: 'గజం ₹15,000' },
            negotiable: true
        },
        amenities: [
            { name: { en: '40ft Blacktop Roads', te: '40 అడుగుల బ్లాక్‌టాప్ రోడ్లు' }, icon: 'Road' },
            { name: { en: 'Avenue Plantation', te: 'అవెన్యూ ప్లాంటేషన్' }, icon: 'Garden' },
            { name: { en: 'Gated Community', te: 'గేటెడ్ కమ్యూనిటీ' }, icon: 'Security' }
        ],
        nearbyLocations: [
            { en: 'Close to GMR Aero City', te: 'GMR ఏరో సిటీకి దగ్గరగా' },
            { en: 'Near IIM & other institutes', te: 'IIM & ఇతర సంస్థల దగ్గర' }
        ],
        reviews: []
    }, {
        id: 'coastal-paradise-villas',
        isFeatured: true,
        name: { en: 'Coastal Paradise Villas', te: 'కోస్టల్ ప్యారడైజ్ విల్లాస్' },
        type: { en: 'Luxury Villas', te: 'విలాసవంతమైన విల్లాలు' },
        location: { en: 'Bheemili, Visakhapatnam', te: 'భీమిలి, విశాఖపట్నం' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30368.17297926428!2d83.4351368!3d17.893152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39732155555555%3A0x36851b43969188f!2sBheemunipatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400003',
        images: ['images/coastal-villas-main.jpg', 'images/coastal-villas-gallery-1.jpg'],
        description: {
            en: 'Experience unparalleled luxury with sea-facing villas. Each villa comes with a private pool and garden, offering an exclusive and tranquil lifestyle right by the coast.',
            te: 'సముద్రానికి ఎదురుగా ఉన్న విల్లాలతో అసమానమైన లగ్జరీని అనుభవించండి. ప్రతి విల్లా ప్రైవేట్ పూల్ మరియు గార్డెన్‌తో వస్తుంది, ఇది తీరానికి సమీపంలో ఒక ప్రత్యేకమైన మరియు ప్రశాంతమైన జీవనశైలిని అందిస్తుంది.'
        },
        details: {
            propertyArea: { en: '3000 sq. ft. Villa', te: '3000 చ. అడుగుల విల్లా' },
            facing: { en: 'East (Sea-facing)', te: 'తూర్పు (సముద్రానికి ఎదురుగా)' },
            price: { en: '₹2.5 Crores onwards', te: '₹2.5 కోట్ల నుండి' },
            negotiable: false
        },
        amenities: [
            { name: { en: 'Private Pool', te: 'ప్రైవేట్ పూల్' }, icon: 'Pool' },
            { name: { en: 'Beach Access', te: 'బీచ్ యాక్సెస్' }, icon: 'Playground' },
            { name: { en: 'Italian Marble Flooring', te: 'ఇటాలియన్ మార్బుల్ ఫ్లోరింగ్' }, icon: 'Hotel' }
        ],
        nearbyLocations: [
            { en: '5 mins to Bheemili Beach', te: 'భీమిలి బీచ్‌కు 5 నిమిషాలు' },
            { en: '20 mins to Rushikonda IT Park', te: 'రుషికొండ ఐటీ పార్క్‌కు 20 నిమిషాలు' }
        ],
        reviews: [
            { name: 'Naveen Kumar', rating: 5, comment: { en: 'Waking up to the sea view is a dream come true. The villa is spacious and the private pool is just amazing.', te: 'సముద్రపు దృశ్యంతో మేల్కొనడం ఒక కల నిజమైనట్లే ఉంది. విల్లా విశాలంగా ఉంది మరియు ప్రైవేట్ పూల్ కేవలం అద్భుతంగా ఉంది.' } }
        ]
    }, {
        id: 'urban-heights-guntur',
        isFeatured: false,
        name: { en: 'Urban Heights', te: 'అర్బన్ హైట్స్' },
        type: { en: 'High-rise Apartments', te: 'ఎత్తైన అపార్ట్‌మెంట్లు' },
        location: { en: 'Amaravati Road, Guntur', te: 'అమరావతి రోడ్, గుంటూరు' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61247.23432791557!2d80.4005552!3d16.3262608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a755555555555%3A0x5555555555555555!2sGuntur%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400004',
        images: ['images/urban-heights-main.jpg', 'images/urban-heights-gallery-1.jpg'],
        description: {
            en: 'The tallest residential tower in Guntur, offering panoramic city views. Urban Heights brings premium living to the city center, with state-of-the-art facilities and smart home features.',
            te: 'గుంటూరులోని అత్యంత ఎత్తైన నివాస టవర్, నగరం యొక్క విశాల దృశ్యాలను అందిస్తుంది. అర్బన్ హైట్స్ అత్యాధునిక సౌకర్యాలు మరియు స్మార్ట్ హోమ్ ఫీచర్లతో నగర కేంద్రానికి ప్రీమియం జీవనాన్ని అందిస్తుంది.'
        },
        details: {
            propertyArea: { en: '1500 - 2500 sq. ft.', te: '1500 - 2500 చ. అడుగులు' },
            facing: { en: 'All Facings', te: 'అన్ని ఫేసింగ్‌లు' },
            price: { en: '₹75 Lakhs - ₹1.2 Cr', te: '₹75 లక్షలు - ₹1.2 కోట్లు' },
            negotiable: true
        },
        amenities: [
            { name: { en: 'Sky Lounge', te: 'స్కై లాంజ్' }, icon: 'Clubhouse' },
            { name: { en: 'Smart Home Automation', te: 'స్మార్ట్ హోమ్ ఆటోమేషన్' }, icon: 'Security' },
            { name: { en: 'Indoor Games Room', te: 'ఇండోర్ గేమ్స్ రూమ్' }, icon: 'Playground' }
        ],
        nearbyLocations: [
            { en: 'On Amaravati Main Road', te: 'అమరావతి మెయిన్ రోడ్‌లో' },
            { en: '10 mins to Guntur Railway Station', te: 'గుంటూరు రైల్వే స్టేషన్‌కు 10 నిమిషాలు' }
        ],
        reviews: []
    }, {
        id: 'future-tech-park',
        isFeatured: false,
        name: { en: 'Future Tech Park', te: 'ఫ్యూచర్ టెక్ పార్క్' },
        type: { en: 'Commercial Space', te: 'వాణిజ్య స్థలం' },
        location: { en: 'Financial District, Visakhapatnam', te: 'ఫైనాన్షియల్ డిస్ట్రిక్ట్, విశాఖపట్నం' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.049449835706!2d83.33703531488198!3d17.78899898783776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3959b3aaaaaaab%3A0x8e5e8e5e8e5e8e5e!2sFinancial%20District%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400005',
        images: ['images/future-tech-park-main.jpg', 'images/future-tech-park-gallery-1.jpg'],
        description: {
            en: 'State-of-the-art office spaces designed for modern businesses. Located in the rapidly growing Financial District, this is the ultimate address for your company to thrive.',
            te: 'ఆధునిక వ్యాపారాల కోసం రూపొందించబడిన అత్యాధునిక కార్యాలయ స్థలాలు. వేగంగా అభివృద్ధి చెందుతున్న ఫైనాన్షియల్ డిస్ట్రిక్ట్‌లో ఉంది, మీ కంపెనీ అభివృద్ధి చెందడానికి ఇది అంతిమ చిరునామా.'
        },
        details: {
            propertyArea: { en: '5,000 - 50,000 sq. ft.', te: '5,000 - 50,000 చ. అడుగులు' },
            facing: { en: 'North-East', te: 'ఈశాన్యం' },
            price: { en: 'Price on Request', te: 'ధర అభ్యర్థనపై' },
            negotiable: true
        },
        amenities: [
            { name: { en: 'LEED Certified Building', te: 'లీడ్ సర్టిఫైడ్ బిల్డింగ్' }, icon: 'Garden' },
            { name: { en: 'High-Speed Internet', te: 'హై-స్పీడ్ ఇంటర్నెట్' }, icon: 'Bike' },
            { name: { en: 'Ample Parking', te: 'పుష్కలమైన పార్కింగ్' }, icon: 'Car' }
        ],
        nearbyLocations: [
            { en: 'Next to major IT campuses', te: 'ప్రధాన IT క్యాంపస్‌ల పక్కన' },
            { en: '30 mins from Airport', te: 'విమానాశ్రయం నుండి 30 నిమిషాలు' }
        ],
        reviews: []
    }, {
        id: 'royal-greens-rajahmundry',
        isFeatured: true,
        name: { en: 'Royal Greens', te: 'రాయల్ గ్రీన్స్' },
        type: { en: 'Gated Community Plots', te: 'గేటెడ్ కమ్యూనిటీ ప్లాట్లు' },
        location: { en: 'Diwancheruvu, Rajahmundry', te: 'దివాన్‌చెరువు, రాజమండ్రి' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30607.4573715104!2d81.8219984!3d16.9939504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a33333333333%3A0x3333333333333333!2sDiwancheruvu%2C%20Rajahmundry%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400006',
        images: ['images/royal-greens-main.jpg', 'images/royal-greens-gallery-1.jpg'],
        description: {
            en: 'Invest in the future with VUDA approved plots in the rapidly developing corridor of Rajahmundry. Royal Greens offers a serene environment with all modern amenities for a comfortable lifestyle.',
            te: 'రాజమండ్రి వేగంగా అభివృద్ధి చెందుతున్న కారిడార్‌లో VUDA ఆమోదించిన ప్లాట్లతో భవిష్యత్తులో పెట్టుబడి పెట్టండి. రాయల్ గ్రీన్స్ సౌకర్యవంతమైన జీవనశైలి కోసం అన్ని ఆధునిక సౌకర్యాలతో ప్రశాంతమైన వాతావరణాన్ని అందిస్తుంది.'
        },
        details: {
            projectArea: { en: '100 Acres', te: '100 ఎకరాలు' },
            propertyArea: { en: '200 - 500 sq. yards', te: '200 - 500 చ. గజాలు' },
            facing: { en: 'All Facings', te: 'అన్ని ఫేసింగ్‌లు' },
            price: { en: '₹12,000 per sq. yard', te: 'గజం ₹12,000' },
            negotiable: true
        },
        amenities: [
            { name: { en: 'Children\'s Play Area', te: 'పిల్లల ఆట స్థలం' }, icon: 'Playground' },
            { name: { en: '24hr Water Supply', te: '24గం నీటి సరఫరా' }, icon: 'Pool' },
            { name: { en: 'Gated Entrance Arch', te: 'గేటెడ్ ప్రవేశ ద్వారం' }, icon: 'Security' }
        ],
        nearbyLocations: [
            { en: '5km from Rajahmundry Airport', te: 'రాజమండ్రి విమానాశ్రయం నుండి 5కిమీ' },
            { en: 'On NH-16, close to GIET College', te: 'NH-16లో, GIET కళాశాలకు దగ్గరగా' }
        ],
        reviews: [
            { name: 'Ganesh Varma', rating: 4, comment: { en: 'Peaceful location and the layout is well-planned. A good long-term investment near the airport.', te: 'ప్రశాంతమైన ప్రదేశం మరియు లేఅవుట్ బాగా ప్రణాళిక చేయబడింది. విమానాశ్రయానికి సమీపంలో మంచి దీర్ఘకాలిక పెట్టుబడి.' } }
        ]
    }, {
        id: 'godavari-estates',
        isFeatured: false,
        name: { en: 'Godavari Estates', te: 'గోదావరి ఎస్టేట్స్' },
        type: { en: 'Agricultural Land', te: 'వ్యవసాయ భూమి' },
        location: { en: 'Near Kakinada SEZ', te: 'కాకినాడ సెజ్ దగ్గర' },
        gmapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61129.98688469446!2d82.2519168!3d16.96864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37944444444445%3A0x4444444444444444!2sKakinada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678886400007',
        images: ['images/godavari-estates-main.jpg', 'images/godavari-estates-gallery-1.jpg'],
        description: {
            en: 'Highly fertile agricultural land ideal for oil palm, coconut, or aqua farming. Located strategically near the Kakinada SEZ, this land promises high returns on investment through agriculture and land appreciation.',
            te: 'ఆయిల్ పామ్, కొబ్బరి, లేదా ఆక్వా సాగుకు అనువైన అత్యంత సారవంతమైన వ్యవసాయ భూమి. కాకినాడ సెజ్ సమీపంలో వ్యూహాత్మకంగా ఉంది, ఈ భూమి వ్యవసాయం మరియు భూమి విలువ పెరుగుదల ద్వారా అధిక రాబడిని వాగ్దానం చేస్తుంది.'
        },
        details: {
            projectArea: { en: 'Customizable', te: 'అనుకూలీకరించదగినది' },
            propertyArea: { en: '1 - 10 Acres', te: '1 - 10 ఎకరాలు' },
            facing: { en: 'N/A', te: 'వర్తించదు' },
            price: { en: '₹40 Lakhs per Acre', te: 'ఎకరాకు ₹40 లక్షలు' },
            negotiable: true
        },
        amenities: [
            { name: { en: 'Natural Water Source', te: 'సహజ నీటి వనరు' }, icon: 'Pool' },
            { name: { en: 'Road Access', te: 'రహదారి సౌకర్యం' }, icon: 'Road' },
            { name: { en: 'Clear Title', te: 'స్పష్టమైన టైటిల్' }, icon: 'Security' }
        ],
        nearbyLocations: [
            { en: '10km from Kakinada Port', te: 'కాకినాడ పోర్ట్ నుండి 10కిమీ' },
            { en: 'Adjacent to Petrochemical Corridor', te: 'పెట్రోకెమికల్ కారిడార్‌కు ఆనుకుని' }
        ],
        reviews: []
    }];

    const blogs = [{
        id: 'real-estate-boom',
        title: { en: 'The Real Estate Boom in Visakhapatnam', te: 'విశాఖపట్నంలో రియల్ ఎస్టేట్ విజృంభణ' },
        summary: { en: 'An in-depth analysis of the factors driving the property market growth in the City of Destiny.', te: 'సిటీ ఆఫ్ డెస్టినీలో ఆస్తి మార్కెట్ వృద్ధిని నడిపించే కారకాలపై లోతైన విశ్లేషణ.' },
        date: '2023-10-15',
        imageUrl: 'images/blog-real-estate-boom.jpg',
        detailImageUrl: 'images/blog-visakhapatnam-detail.jpg',
        content: {
            en: `Visakhapatnam, the "City of Destiny," is currently witnessing an unprecedented real estate boom. This transformation from a serene coastal city to a dynamic economic hub is fueled by a combination of strategic government initiatives, rapid industrial growth, and an enhanced quality of life that is attracting investors and homebuyers from across the country.

One of the most significant catalysts has been the declaration of Visakhapatnam as the executive capital of Andhra Pradesh. This move has infused immense confidence in the market, leading to a surge in infrastructure projects. The upcoming Bhogapuram International Airport, the proposed Metro Rail network, and the development of the Adani Data Center are set to revolutionize connectivity and create thousands of jobs, directly impacting property demand.

The city's economic landscape is also diversifying. Beyond its traditional port and steel industries, Visakhapatnam is emerging as a major IT and pharmaceutical hub. The IT SEZ in Madhurawada is expanding, attracting multinational corporations and creating a high-income workforce with a strong appetite for quality housing. This has led to a boom in residential and commercial projects in areas like Madhurawada, Anandapuram, and along the Bheemili coastal corridor.

Finally, the unparalleled lifestyle offered by Visakhapatnam cannot be overlooked. The city's scenic beaches, lush green hills, and clean environment provide a quality of life that is hard to match. This natural appeal, combined with modern urban amenities, makes it an ideal destination for families and individuals looking to settle down. For investors, this translates to a stable and appreciating asset class. The current market scenario presents a golden opportunity to invest in Visakhapatnam's growth story and secure a prosperous future.`,
            te: `"సిటీ ఆఫ్ డెస్టినీ"గా పిలువబడే విశాఖపట్నం, ప్రస్తుతం అపూర్వమైన రియల్ ఎస్టేట్ విజృంభణను చూస్తోంది. ప్రశాంతమైన తీర నగరం నుండి ఒక శక్తివంతమైన ఆర్థిక కేంద్రంగా రూపాంతరం చెందడానికి వ్యూహాత్మక ప్రభుత్వ కార్యక్రమాలు, వేగవంతమైన పారిశ్రామిక వృద్ధి, మరియు దేశవ్యాప్తంగా పెట్టుబడిదారులను మరియు గృహ కొనుగోలుదారులను ఆకర్షిస్తున్న మెరుగైన జీవన నాణ్యత వంటి అంశాలు దోహదం చేస్తున్నాయి.

ఆంధ్రప్రదేశ్ కార్యనిర్వాహక రాజధానిగా విశాఖపట్నంను ప్రకటించడం అతిపెద్ద ఉత్ప్రేరకాలలో ఒకటి. ఈ నిర్ణయం మార్కెట్‌లో అపారమైన విశ్వాసాన్ని నింపింది, ఇది మౌలిక సదుపాయాల ప్రాజెక్టులలో పెరుగుదలకు దారితీసింది. రాబోయే భోగాపురం అంతర్జాతీయ విమానాశ్రయం, ప్రతిపాదిత మెట్రో రైలు నెట్‌వర్క్, మరియు అదానీ డేటా సెంటర్ అభివృద్ధి కనెక్టివిటీలో విప్లవాత్మక మార్పులు తీసుకురానున్నాయి మరియు వేలాది ఉద్యోగాలను సృష్టించనున్నాయి, ఇది నేరుగా ఆస్తి డిమాండ్‌పై ప్రభావం చూపుతుంది.

నగరం యొక్క ఆర్థిక దృశ్యం కూడా వైవిధ్యభరితంగా మారుతోంది. సాంప్రదాయ ఓడరేవు మరియు ఉక్కు పరిశ్రమలకు అతీతంగా, విశాఖపట్నం ఒక ప్రధాన IT మరియు ఫార్మాస్యూటికల్ హబ్‌గా ఎదుగుతోంది. మధురవాడలోని IT SEZ విస్తరిస్తోంది, బహుళజాతి సంస్థలను ఆకర్షిస్తోంది మరియు నాణ్యమైన గృహాల కోసం బలమైన ఆసక్తి ఉన్న అధిక-ఆదాయ శ్రామిక శక్తిని సృష్టిస్తోంది. ఇది మధురవాడ, ఆనందపురం, మరియు భీమిలి తీర కారిడార్ వెంబడి నివాస మరియు వాణిజ్య ప్రాజెక్టుల విజృంభణకు దారితీసింది.

చివరగా, విశాఖపట్నం అందించే అసమానమైన జీవనశైలిని విస్మరించలేము. నగరం యొక్క సుందరమైన బీచ్‌లు, పచ్చని కొండలు, మరియు పరిశుభ్రమైన వాతావరణం సాటిలేని జీవన నాణ్యతను అందిస్తాయి. ఈ సహజ ఆకర్షణ, ఆధునిక నగర సౌకర్యాలతో కలిసి, స్థిరపడాలని చూస్తున్న కుటుంబాలు మరియు వ్యక్తులకు ఇది ఒక ఆదర్శవంతమైన గమ్యస్థానంగా మారుస్తుంది. పెట్టుబడిదారులకు, ఇది స్థిరమైన మరియు విలువ పెరిగే ఆస్తి వర్గంగా అనువదిస్తుంది. ప్రస్తుత మార్కెట్ దృశ్యం విశాఖపట్నం అభివృద్ధి కథలో పెట్టుబడి పెట్టడానికి మరియు సుసంపన్నమైన భవిష్యత్తును సురక్షితం చేసుకోవడానికి ఒక సువర్ణావకాశాన్ని అందిస్తుంది.`
        }
    }, {
        id: 'investment-guide',
        title: { en: 'A Beginner\'s Guide to Investing in Plots', te: 'ప్లాట్లలో పెట్టుబడికి ప్రారంభ మార్గదర్శి' },
        summary: { en: 'Key factors to consider before you buy your first piece of land. A must-read for aspiring real estate investors.', te: 'మీరు మీ మొదటి భూమిని కొనుగోలు చేసే ముందు పరిగణించవలసిన ముఖ్య కారకాలు. ఔత్సాహిక రియల్ ఎస్టేట్ పెట్టుబడిదారులు తప్పక చదవాలి.' },
        date: '2023-09-28',
        imageUrl: 'images/blog-investment-guide.jpg',
        detailImageUrl: 'images/blog-investment-guide-detail.jpg',
        content: {
            en: `Investing in plots of land is often considered one of the safest and most lucrative long-term investments. Unlike other assets, land is a finite resource, and its value tends to appreciate over time. However, for a beginner, navigating the world of real estate can be daunting. Here’s a simple guide to help you make an informed decision.

1. **Location is Everything:** The single most important factor determining a plot's future value is its location. Look for areas with high growth potential. Proximity to developing infrastructure like highways, airports, industrial corridors, and educational institutions can significantly boost appreciation. A plot in a well-connected, emerging suburban area often yields better returns than one in a remote, undeveloped location.

2. **Legal Verification:** This is a non-negotiable step. Ensure the plot has a clear title and is free from any legal disputes. Verify all documents, including the title deed, encumbrance certificate, and land use permissions from local authorities (like VUDA or DTCP). It's always wise to hire a lawyer to perform due diligence.

3. **Check the Layout and Approvals:** If you are buying in a layout, ensure it has been approved by the relevant government body (e.g., Visakhapatnam Urban Development Authority - VUDA). Approved layouts guarantee basic amenities like proper roads, drainage, and electricity, which are crucial for future development and habitation.

4. **Future Development Plans:** Research the government's master plan for the area. Is a new SEZ, a university, or a major commercial project planned nearby? Such future developments can turn your investment into a goldmine.

5. **Site Visit:** Never buy a plot without visiting it in person. Assess the topography, soil quality, and accessibility. Understand the neighborhood and its social infrastructure. A personal visit gives you a real feel for the property that documents and maps cannot provide.

By keeping these key factors in mind, you can minimize risks and make a plot investment that not only secures your capital but also builds substantial wealth for your future.`,
            te: `భూమి ప్లాట్లలో పెట్టుబడి పెట్టడం అనేది సురక్షితమైన మరియు అత్యంత లాభదాయకమైన దీర్ఘకాలిక పెట్టుబడులలో ఒకటిగా పరిగణించబడుతుంది. ఇతర ఆస్తుల వలె కాకుండా, భూమి ఒక పరిమిత వనరు, మరియు దాని విలువ కాలక్రమేణా పెరుగుతుంది. అయినప్పటికీ, ఒక ప్రారంభకుడికి, రియల్ ఎస్టేట్ ప్రపంచంలో నావిగేట్ చేయడం చాలా కష్టంగా ఉంటుంది. సమాచారంతో కూడిన నిర్ణయం తీసుకోవడంలో మీకు సహాయపడటానికి ఇక్కడ ఒక సాధారణ మార్గదర్శి ఉంది.

1. **స్థానం ప్రతిదీ:** ఒక ప్లాట్ యొక్క భవిష్యత్తు విలువను నిర్ధారించే ఏకైక ముఖ్యమైన అంశం దాని స్థానం. అధిక వృద్ధి సామర్థ్యం ఉన్న ప్రాంతాల కోసం చూడండి. హైవేలు, విమానాశ్రయాలు, పారిశ్రామిక కారిడార్లు, మరియు విద్యా సంస్థల వంటి అభివృద్ధి చెందుతున్న మౌలిక సదుపాయాలకు సమీపంలో ఉండటం విలువను గణనీయంగా పెంచుతుంది. మారుమూల, అభివృద్ధి చెందని ప్రదేశంలోని ప్లాట్ కంటే, బాగా కనెక్ట్ చేయబడిన, అభివృద్ధి చెందుతున్న సబర్బన్ ప్రాంతంలోని ప్లాట్ తరచుగా మంచి రాబడిని ఇస్తుంది.

2. **చట్టపరమైన ధృవీకరణ:** ఇది చర్చించలేని దశ. ప్లాట్‌కు స్పష్టమైన టైటిల్ ఉందని మరియు ఎలాంటి చట్టపరమైన వివాదాల నుండి విముక్తి పొందిందని నిర్ధారించుకోండి. టైటిల్ డీడ్, ఎన్‌కంబరెన్స్ సర్టిఫికేట్, మరియు స్థానిక అధికారుల (VUDA లేదా DTCP వంటి) నుండి భూ వినియోగ అనుమతులతో సహా అన్ని పత్రాలను ధృవీకరించండి. తగిన శ్రద్ధ వహించడానికి ఒక న్యాయవాదిని నియమించుకోవడం ఎల్లప్పుడూ తెలివైన పని.

3. **లేఅవుట్ మరియు ఆమోదాలను తనిఖీ చేయండి:** మీరు ఒక లేఅవుట్‌లో కొనుగోలు చేస్తుంటే, అది సంబంధిత ప్రభుత్వ సంస్థ (ఉదాహరణకు, విశాఖపట్నం అర్బన్ డెవలప్‌మెంట్ అథారిటీ - VUDA) చే ఆమోదించబడిందని నిర్ధారించుకోండి. ఆమోదించబడిన లేఅవుట్‌లు సరైన రోడ్లు, డ్రైనేజీ, మరియు విద్యుత్ వంటి ప్రాథమిక సౌకర్యాలకు హామీ ఇస్తాయి, ఇవి భవిష్యత్తు అభివృద్ధి మరియు నివాసానికి కీలకమైనవి.

4. **భవిష్యత్తు అభివృద్ధి ప్రణాళికలు:** ఆ ప్రాంతం కోసం ప్రభుత్వం యొక్క మాస్టర్ ప్లాన్‌ను పరిశోధించండి. సమీపంలో కొత్త SEZ, ఒక విశ్వవిద్యాలయం, లేదా ఒక ప్రధాన వాణిజ్య ప్రాజెక్ట్ ప్రణాళిక చేయబడిందా? ఇటువంటి భవిష్యత్తు పరిణామాలు మీ పెట్టుబడిని బంగారు గనిగా మార్చగలవు.

5. **స్థల సందర్శన:** ప్లాట్‌ను వ్యక్తిగతంగా సందర్శించకుండా ఎప్పుడూ కొనుగోలు చేయవద్దు. స్థలాకృతి, నేల నాణ్యత, మరియు ప్రాప్యతను అంచనా వేయండి. పరిసరాలు మరియు దాని సామాజిక మౌలిక సదుపాయాలను అర్థం చేసుకోండి. వ్యక్తిగత సందర్శన మీకు పత్రాలు మరియు మ్యాప్‌లు అందించలేని ఆస్తి యొక్క నిజమైన అనుభూతిని ఇస్తుంది.

ఈ ముఖ్య కారకాలను దృష్టిలో ఉంచుకోవడం ద్వారా, మీరు నష్టాలను తగ్గించుకోవచ్చు మరియు మీ మూలధనాన్ని సురక్షితం చేయడమే కాకుండా, మీ భవిష్యత్తు కోసం గణనీయమైన సంపదను నిర్మించే ప్లాట్ పెట్టుబడిని చేయవచ్చు.`
        }
    }];

    const teamMembers = [
        { name: 'Mukesh Pediredla', role: {en: 'Founder & CEO', te: 'వ్యవస్థాపకుడు & CEO'}, image: 'images/team-mukesh.jpg', social: 'https://linkedin.com' },
        { name: 'Spandan Kumar', role: {en: 'Chief Architect', te: 'చీఫ్ ఆర్కిటెక్ట్'}, image: 'images/team-spandan.jpg', social: 'https://linkedin.com' },
        { name: 'Essam Ahmed', role: {en: 'Lead Sales Manager', te: 'లీడ్ సేల్స్ మేనేజర్'}, image: 'images/team-essam.jpg', social: 'https://linkedin.com' },
        { name: 'Sarthak K', role: {en: 'Marketing Head', te: 'మార్కెటింగ్ హెడ్'}, image: 'images/team-sarthak.jpg', social: 'https://linkedin.com' },
    ];
    
    const aboutContent = {
        mission: {
            title: {en: 'Our Mission', te: 'మా లక్ష్యం'},
            text: {en: 'To provide transparent, reliable, and value-driven real estate solutions that empower our clients to build lasting wealth and secure their future. We are committed to upholding the highest standards of integrity and customer service in every transaction.', te: 'మా ఖాతాదారులు శాశ్వత సంపదను నిర్మించుకోవడానికి మరియు వారి భవిష్యత్తును సురక్షితం చేసుకోవడానికి వీలుగా పారదర్శక, విశ్వసనీయ మరియు విలువ-ఆధారిత రియల్ ఎస్టేట్ పరిష్కారాలను అందించడం. మేము ప్రతి లావాదేవీలో అత్యున్నత ప్రమాణాల సమగ్రత మరియు కస్టమర్ సేవను నిలబెట్టడానికి కట్టుబడి ఉన్నాము.'},
            image: 'images/about-mission.jpg'
        },
        vision: {
            title: {en: 'Our Vision', te: 'మా దృష్టి'},
            text: {en: 'To become the most trusted and sought-after real estate partner in Andhra Pradesh, known for our innovative projects, sustainable development practices, and our unwavering dedication to turning our clients\' property dreams into reality.', te: 'ఆంధ్రప్రదేశ్‌లో అత్యంత విశ్వసనీయమైన మరియు కోరదగిన రియల్ ఎస్టేట్ భాగస్వామిగా మారడం. మా వినూత్న ప్రాజెక్టులు, స్థిరమైన అభివృద్ధి పద్ధతులు మరియు మా ఖాతాదారుల ఆస్తి కలలను వాస్తవంగా మార్చడంలో మా అచంచలమైన అంకితభావానికి ప్రసిద్ధి చెందడం.'},
            image: 'images/about-vision.jpg'
        }
    };

    const contactDetails = {
        phone: '+91-888-531-9118',
        email: 'info@estatemitra.com',
        address: '123 Real Estate Avenue, Madhurawada, Visakhapatnam, AP 530041'
    };

    const translations = {
        en: {
            "nav.home": "Home",
            "nav.projects": "Projects",
            "nav.about": "About",
            "nav.team": "Our Team",
            "nav.blog": "Blog",
            "nav.contact": "Contact",
            "hero.title": "Find Your Future. Build Your Fortune.",
            "hero.subtitle": "Discover premium plots, apartments, and real estate investment opportunities in Andhra Pradesh.",
            "hero.button": "Explore Projects",
            "featured": "Featured Projects",
            "allProjects": "All Projects",
            "filter.all": "All",
            "filter.plots": "Plots",
            "filter.flats": "Flats",
            "filter.villas": "Villas",
            "filter.commercial": "Commercial",
            "amenity": "Amenity",
            "location": "Location",
            "projectDetails": "Project Details",
            "price": "Price",
            "propertyArea": "Property Area",
            "projectArea": "Project Area",
            "facing": "Facing",
            "negotiable": "Negotiable",
            "yes": "Yes",
            "no": "No",
            "amenities": "Amenities",
            "locationHighlights": "Location & Nearby",
            "nearby": "Nearby Places",
            "interested": "Interested in this property?",
            "contactUs": "Contact Us",
            "form.subtitle": "Fill the form and our expert will connect with you.",
            "form.name": "Full Name",
            "form.phone": "Phone Number",
            "form.error.name": "Name is required.",
            "form.error.phone": "A valid 10-digit phone number is required.",
            "form.submit": "Submit Inquiry",
            "form.or": "OR",
            "form.whatsapp": "Chat on WhatsApp",
            "form.success": "Thank you! Your inquiry has been submitted successfully.",
            "compare.add": "Add to Compare",
            "compare.remove": "Remove from Compare",
            "compare.title": "Compare Properties",
            "compare.subtitle": "View a side-by-side comparison of your selected properties.",
            "compare.bar.title": "Compare List",
            "compare.bar.button": "Compare Now",
            "compare.bar.clear": "Clear All",
            "compare.max": "You can compare a maximum of 4 properties.",
            "compare.min": "Please select at least 2 properties to compare.",
            "about.title": "About Estate Mitra",
            "about.subtitle": "Your trusted partner in real estate, guiding you towards a prosperous future.",
            "team.title": "Meet Our Team",
            "team.subtitle": "The dedicated professionals behind our success.",
            "blog.title": "Real Estate Insights",
            "blog.subtitle": "Stay updated with the latest trends and news from the property market.",
            "blog.readMore": "Read More",
            "blog.back": "Back to Blog List",
            "contactPage.title": "Get in Touch",
            "contactPage.subtitle": "We are here to help you with your property needs. Reach out to us via the form or contact details below.",
            "contactPage.phone": "Phone",
            "contactPage.email": "Email",
            "contactPage.address": "Address",
            "contactPage.hours": "Operating Hours",
            "footer.quickLinks": "Quick Links",
            "footer.rights": "All rights reserved.",
            "reviews.title": "Customer Reviews",
            "reviews.none": "No reviews yet. Be the first to share your thoughts!",
            "reviews.form.title": "Leave a Review",
            "reviews.form.name": "Your Name",
            "reviews.form.rating": "Your Rating",
            "reviews.form.comment": "Your Comment",
            "reviews.form.submit": "Submit Review",
            "reviews.form.success": "Thank you! Your review has been submitted for approval.",
            "reviews.form.error.name": "Please enter your name.",
            "reviews.form.error.rating": "Please select a rating.",
            "reviews.form.error.comment": "Please write a comment."
        },
        te: {
            "nav.home": "హోమ్",
            "nav.projects": "ప్రాజెక్ట్‌లు",
            "nav.about": "మా గురించి",
            "nav.team": "మా బృందం",
            "nav.blog": "బ్లాగ్",
            "nav.contact": "సంప్రదించండి",
            "hero.title": "మీ భవిష్యత్తును కనుగొనండి. మీ అదృష్టాన్ని నిర్మించుకోండి.",
            "hero.subtitle": "ఆంధ్రప్రదేశ్‌లో ప్రీమియం ప్లాట్లు, అపార్ట్‌మెంట్‌లు మరియు రియల్ ఎస్టేట్ పెట్టుబడి అవకాశాలను కనుగొనండి.",
            "hero.button": "ప్రాజెక్ట్‌లను అన్వేషించండి",
            "featured": "ఫీచర్డ్ ప్రాజెక్ట్‌లు",
            "allProjects": "అన్ని ప్రాజెక్ట్‌లు",
            "filter.all": "అన్నీ",
            "filter.plots": "ప్లాట్లు",
            "filter.flats": "ఫ్లాట్లు",
            "filter.villas": "విల్లాలు",
            "filter.commercial": "వాణిజ్య",
            "amenity": "సౌకర్యం",
            "location": "స్థానం",
            "projectDetails": "ప్రాజెక్ట్ వివరాలు",
            "price": "ధర",
            "propertyArea": "ఆస్తి ప్రాంతం",
            "projectArea": "ప్రాజెక్ట్ ప్రాంతం",
            "facing": "ఫేసింగ్",
            "negotiable": "చర్చించుకోవచ్చు",
            "yes": "అవును",
            "no": "కాదు",
            "amenities": "సౌకర్యాలు",
            "locationHighlights": "స్థానం & సమీపంలోనివి",
            "nearby": "సమీప ప్రదేశాలు",
            "interested": "ఈ ఆస్తిపై ఆసక్తి ఉందా?",
            "contactUs": "మమ్మల్ని సంప్రదించండి",
            "form.subtitle": "ఫారమ్ నింపండి మరియు మా నిపుణుడు మిమ్మల్ని సంప్రదిస్తారు.",
            "form.name": "పూర్తి పేరు",
            "form.phone": "ఫోన్ నంబర్",
            "form.error.name": "పేరు అవసరం.",
            "form.error.phone": "చెల్లుబాటు అయ్యే 10-అంకెల ఫోన్ నంబర్ అవసరం.",
            "form.submit": "విచారణను సమర్పించండి",
            "form.or": "లేదా",
            "form.whatsapp": "వాట్సాప్‌లో చాట్ చేయండి",
            "form.success": "ధన్యవాదాలు! మీ విచారణ విజయవంతంగా సమర్పించబడింది.",
            "compare.add": "పోలికకు జోడించు",
            "compare.remove": "పోలిక నుండి తొలగించు",
            "compare.title": "లక్షణాలను పోల్చండి",
            "compare.subtitle": "మీరు ఎంచుకున్న లక్షణాల పక్కపక్కన పోలికను వీక్షించండి.",
            "compare.bar.title": "పోలిక జాబితా",
            "compare.bar.button": "ఇప్పుడే పోల్చండి",
            "compare.bar.clear": "అన్నీ తీసివెయ్యి",
            "compare.max": "మీరు గరిష్టంగా 4 లక్షణాలను పోల్చవచ్చు.",
            "compare.min": "దయచేసి పోల్చడానికి కనీసం 2 లక్షణాలను ఎంచుకోండి.",
            "about.title": "ఎస్టేట్ మిత్ర గురించి",
            "about.subtitle": "రియల్ ఎస్టేట్‌లో మీ విశ్వసనీయ భాగస్వామి, సుసంపన్నమైన భవిష్యత్తు వైపు మీకు మార్గనిర్దేశం చేస్తుంది.",
            "team.title": "మా బృందాన్ని కలవండి",
            "team.subtitle": "మా విజయానికి వెనుక ఉన్న అంకితభావం గల నిపుణులు.",
            "blog.title": "రియల్ ఎస్టేట్ అంతర్దృష్టులు",
            "blog.subtitle": "ఆస్తి మార్కెట్ నుండి తాజా పోకడలు మరియు వార్తలతో నవీకరించబడండి.",
            "blog.readMore": "ఇంకా చదవండి",
            "blog.back": "బ్లాగ్ జాబితాకు తిరిగి వెళ్ళు",
            "contactPage.title": "సంప్రదింపులు జరపండి",
            "contactPage.subtitle": "మీ ఆస్తి అవసరాలతో మీకు సహాయం చేయడానికి మేము ఇక్కడ ఉన్నాము. దిగువ ఫారమ్ లేదా సంప్రదింపు వివరాల ద్వారా మమ్మల్ని సంప్రదించండి.",
            "contactPage.phone": "ఫోన్",
            "contactPage.email": "ఇమెయిల్",
            "contactPage.address": "చిరునామా",
            "contactPage.hours": "పని గంటలు",
            "footer.quickLinks": "త్వరిత లింకులు",
            "footer.rights": "అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",
            "reviews.title": "వినియోగదారుల సమీక్షలు",
            "reviews.none": "ఇంకా సమీక్షలు లేవు. మీ అభిప్రాయాలను పంచుకున్న మొదటి వ్యక్తి అవ్వండి!",
            "reviews.form.title": "సమీక్షను ఇవ్వండి",
            "reviews.form.name": "మీ పేరు",
            "reviews.form.rating": "మీ రేటింగ్",
            "reviews.form.comment": "మీ వ్యాఖ్య",
            "reviews.form.submit": "సమీక్షను సమర్పించండి",
            "reviews.form.success": "ధన్యవాదాలు! మీ సమీక్ష ఆమోదం కోసం సమర్పించబడింది.",
            "reviews.form.error.name": "దయచేసి మీ పేరును నమోదు చేయండి.",
            "reviews.form.error.rating": "దయచేసి రేటింగ్ ఎంచుకోండి.",
            "reviews.form.error.comment": "దయచేసి ఒక వ్యాఖ్య రాయండి."
        }
    };
    
    // --- DOM SELECTORS ---
    const dom = {
        pages: document.querySelectorAll('.page'),
        navLinks: document.querySelectorAll('.nav-link'),
        mobileMenu: document.getElementById('mobile-menu'),
        mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
        featuredProjectsGrid: document.getElementById('featured-projects-grid'),
        allProjectsGrid: document.getElementById('all-projects-grid'),
        projectFiltersContainer: document.getElementById('project-filters'),
        projectDetailContainer: document.getElementById('page-project-detail'),
        langEnBtn: document.getElementById('lang-en'),
        langTeBtn: document.getElementById('lang-te'),
        themeSwitcher: document.getElementById('theme-switcher'),
        compareBar: document.getElementById('compare-bar'),
        teamGrid: document.getElementById('team-grid'),
        aboutPageContent: document.getElementById('about-page-content'),
        blogListContainer: document.getElementById('blog-list'),
        blogDetailContainer: document.getElementById('page-blog-detail'),
        contactPageContent: document.getElementById('contact-page-content'),
        compareContentContainer: document.getElementById('compare-content'),
        footerProjectsList: document.getElementById('footer-projects-list'),
        footerLinksList: document.getElementById('footer-links-list'),
        footerPhone: document.getElementById('footer-phone'),
        currentYearSpan: document.getElementById('current-year'),
        structuredDataScript: document.getElementById('structured-data')
    };

    // --- UTILITY FUNCTIONS ---
    const getTranslation = (key, lang = state.lang) => translations[lang][key] || key;
    const getLangValue = (obj, lang = state.lang) => obj[lang] || obj['en'];
    
    const iconMap = {
        'Clubhouse': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 20l4-4m0 0l4-4m-4 4v6m0-6H4m0 0L8 8m4 4l4 4m-4-4H8m4-4l-4-4m4 4V4m0 0L8 8"></path></svg>`,
        'Pool': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.8 15.2l.2-2.8m8.2 2.8l-.2-2.8m-4.2-3.4V4.6a2 2 0 012-2h0a2 2 0 012 2v4.6m-8.4 0V4.6a2 2 0 00-2-2h0a2 2 0 00-2 2v4.6"></path></svg>`,
        'Playground': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
        'Car': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4 2 2 0 000-4zm0 0a2 2 0 110 4 2 2 0 010-4zm0 0H6m6 0h6m-6 0v6m0-6V4m0 2a2 2 0 100 4 2 2 0 000-4zm0 0a2 2 0 110 4 2 2 0 010-4z"></path></svg>`,
        'Hotel': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 4h5m-5 4h5m2-16l-4-4-4 4"></path></svg>`,
        'Bike': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1.67a1 1 0 01.41-.814l1.67-1.08a1 1 0 011.1.06l1.73 1.04a1 1 0 01.44 1.25l-1.48 2.47a1 1 0 01-1.34.48L12 8z"></path></svg>`,
        'Gym': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7v10l8 4m0-14V3m0 18v-2"></path></svg>`,
        'Garden': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c2.236 1.118 4.674 1.118 6.91 0 2-1 2.657-2.343 2.657-2.343a8 8 0 012.09 11z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18a6 6 0 00-6-6h12a6 6 0 00-6 6z"></path></svg>`,
        'Security': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.917l9-4.5 9 4.5A12.02 12.02 0 0021.618 11z"></path></svg>`,
        'Road': `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-12l-8 8-8-8"></path></svg>`,
        'Check': `<svg class="check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>`,
        'XMark': `<svg class="x-mark-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`,
        'Whatsapp': `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.52 3.48 1.44 4.93l-1.52 5.58l5.71-1.49c1.39.84 3.02 1.33 4.78 1.33h.01c5.46 0 9.9-4.45 9.9-9.91c0-5.46-4.44-9.9-9.9-9.9zM12.04 21.09h-.01c-1.58 0-3.08-.48-4.34-1.34l-.31-.18l-3.23.84l.86-3.16l-.2-.32c-.93-1.49-1.42-3.22-1.42-5.04c0-4.54 3.7-8.24 8.24-8.24c4.54 0 8.24 3.7 8.24 8.24c0 4.54-3.7 8.24-8.23 8.24zm4.52-6.17c-.26-.13-1.55-.77-1.79-.85c-.24-.08-.42-.13-.59.13c-.17.26-.68.85-.83 1.02c-.15.17-.3.19-.56.06c-.26-.13-1.08-.4-2.06-1.27c-.76-.68-1.28-1.52-1.43-1.78c-.15-.26-.02-.4.12-.53c.12-.12.26-.3.39-.45c.13-.15.17-.26.26-.42c.08-.17.04-.31-.02-.44c-.06-.13-.59-1.42-.81-1.95c-.22-.52-.43-.45-.59-.46c-.15-.01-.33-.01-.5-.01c-.17 0-.45.06-.68.31c-.23.25-.87.85-1.07 2.07c-.21 1.22.89 2.4 1.02 2.56c.12.17 1.76 2.68 4.27 3.77c.59.26 1.05.41 1.41.53c.59.19 1.13.16 1.56.1c.48-.07 1.55-.63 1.76-1.23c.22-.6.22-1.11.15-1.23c-.07-.12-.26-.19-.52-.31z" /></svg>`,
    };

    const renderStars = (rating) => {
        let stars = '';
        const fullStar = `<svg class="star-icon" fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>`;
        const emptyStar = `<svg class="star-icon empty" fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" fill-opacity="0.3"/></svg>`;
        for (let i = 1; i <= 5; i++) {
            stars += i <= rating ? fullStar : emptyStar;
        }
        return `<div class="review-rating">${stars}</div>`;
    };

    // --- RENDER FUNCTIONS ---
    
    /**
     * Creates and returns a project card element.
     * @param {object} project - The project data object.
     * @returns {HTMLElement} The project card element.
     */
    function createProjectCard(project) {
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'project-card-wrapper';

        const card = document.createElement('a');
        card.className = 'project-card';
        card.href = `#/projects/${project.id}`;

        const amenitiesHtml = project.amenities.slice(0, 3).map(amenity => `
            <span class="amenity-badge">
                ${iconMap[amenity.icon] || ''}
                <span>${getLangValue(amenity.name)}</span>
            </span>
        `).join('');

        card.innerHTML = `
            <div class="project-card-image">
                <img src="${project.images[0]}" alt="${getLangValue(project.name)}">
                <div class="project-card-type">${getLangValue(project.type)}</div>
            </div>
            <div class="project-card-content">
                <h3>${getLangValue(project.name)}</h3>
                <p class="project-card-location">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    ${getLangValue(project.location)}
                </p>
                <p class="project-card-price">${getLangValue(project.details.price)}</p>
                <div class="project-card-amenities">${amenitiesHtml}</div>
            </div>
        `;

        const compareBtn = document.createElement('button');
        compareBtn.className = 'compare-btn';
        compareBtn.setAttribute('aria-label', getTranslation('compare.add'));
        compareBtn.innerHTML = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6"/></svg>`;
        if (state.comparisonList.includes(project.id)) {
            compareBtn.classList.add('active');
            compareBtn.setAttribute('aria-label', getTranslation('compare.remove'));
        }
        
        compareBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleCompare(project.id, compareBtn);
        });

        cardWrapper.appendChild(card);
        cardWrapper.appendChild(compareBtn);
        return cardWrapper;
    }
    
    /** Renders featured projects on the homepage. */
    function renderFeaturedProjects() {
        if (!dom.featuredProjectsGrid) return;
        dom.featuredProjectsGrid.innerHTML = '';
        const featured = projects.filter(p => p.isFeatured);
        featured.forEach(project => {
            dom.featuredProjectsGrid.appendChild(createProjectCard(project));
        });
    }
    
    /** Renders all projects on the projects page with filters. */
    function renderAllProjects(filter = 'all') {
        if (!dom.allProjectsGrid || !dom.projectFiltersContainer) return;
        
        const typeTranslations = {
            'all': 'filter.all',
            'plots': 'filter.plots',
            'flats': 'filter.flats',
            'villas': 'filter.villas',
            'commercial': 'filter.commercial',
        };

        dom.projectFiltersContainer.innerHTML = Object.keys(typeTranslations).map(typeKey => {
            const translationKey = typeTranslations[typeKey];
            return `<button class="filter-btn ${filter === typeKey ? 'active' : ''}" data-filter="${typeKey}">${getTranslation(translationKey)}</button>`;
        }).join('');

        dom.projectFiltersContainer.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', () => renderAllProjects(button.dataset.filter));
        });

        dom.allProjectsGrid.innerHTML = '';
        const filteredProjects = projects.filter(project => {
            if (filter === 'all') return true;
            const projectType = getLangValue(project.type, 'en').toLowerCase();
            if (filter === 'plots') return projectType.includes('plot') || projectType.includes('land');
            if (filter === 'flats') return projectType.includes('bhk') || projectType.includes('apartment');
            if (filter === 'villas') return projectType.includes('villa');
            if (filter === 'commercial') return projectType.includes('commercial');
            return false;
        });

        filteredProjects.forEach(project => {
            dom.allProjectsGrid.appendChild(createProjectCard(project));
        });
    }

    /**
     * Renders the detail page for a specific project.
     * @param {string} projectId - The ID of the project to render.
     */
    function renderProjectDetailPage(projectId) {
        const project = projects.find(p => p.id === projectId);
        if (!project) {
            showPage('404');
            return;
        }

        const amenitiesHtml = project.amenities.map(amenity => `
            <div class="amenity-item">
                ${iconMap[amenity.icon] || ''}
                <span>${getLangValue(amenity.name)}</span>
            </div>
        `).join('');

        const nearbyHtml = project.nearbyLocations.map(location => `
            <li>
                ${iconMap['Check']}
                <span>${getLangValue(location)}</span>
            </li>
        `).join('');
        
        const galleryThumbnailsHtml = project.images.map((img, index) => `
            <img src="${img}" alt="Thumbnail ${index + 1}" class="${index === 0 ? 'active' : ''}" data-index="${index}">
        `).join('');

        const reviewsSectionHtml = `
            <div class="project-section project-reviews">
                <h2>${getTranslation('reviews.title')}</h2>
                <div class="reviews-grid">
                    ${(project.reviews && project.reviews.length > 0)
                        ? project.reviews.map(review => `
                            <div class="review-card">
                                <div class="review-header">
                                    <h4 class="review-author">${review.name}</h4>
                                    ${renderStars(review.rating)}
                                </div>
                                <p class="review-text">${getLangValue(review.comment)}</p>
                            </div>
                        `).join('')
                        : `<p class="no-reviews">${getTranslation('reviews.none')}</p>`
                    }
                </div>
            </div>
        `;


        dom.projectDetailContainer.innerHTML = `
            <div class="container">
                <div class="project-detail-grid">
                    <div class="project-gallery">
                        <div class="project-gallery-main">
                            <img src="${project.images[0]}" alt="${getLangValue(project.name)}">
                        </div>
                        <div class="project-gallery-thumbnails">${galleryThumbnailsHtml}</div>
                    </div>
                    <div class="detail-sidebar">
                        <div class="detail-card">
                             <h2>${getTranslation('projectDetails')}</h2>
                             <div class="detail-list">
                                 <div class="detail-item"><span class="label">${getTranslation('price')}:</span> <span class="value">${getLangValue(project.details.price)}</span></div>
                                 <div class="detail-item"><span class="label">${getTranslation('propertyArea')}:</span> <span class="value">${getLangValue(project.details.propertyArea)}</span></div>
                                 ${project.details.projectArea ? `<div class="detail-item"><span class="label">${getTranslation('projectArea')}:</span> <span class="value">${getLangValue(project.details.projectArea)}</span></div>` : ''}
                                 <div class="detail-item"><span class="label">${getTranslation('facing')}:</span> <span class="value">${getLangValue(project.details.facing)}</span></div>
                                 <div class="detail-item"><span class="label">${getTranslation('negotiable')}:</span> <span class="value">${project.details.negotiable ? getTranslation('yes') : getTranslation('no')}</span></div>
                             </div>
                        </div>
                        <div class="detail-card contact-form" id="detail-contact-form"></div>
                    </div>
                </div>
                <div class="project-content">
                    <div class="project-title-bar">
                        <h1>${getLangValue(project.name)}</h1>
                         <button class="btn-compare-detail"></button>
                    </div>
                    <p class="location">${getLangValue(project.location)}</p>
                    <p class="description">${getLangValue(project.description)}</p>

                    <div class="project-section">
                        <h2>${getTranslation('amenities')}</h2>
                        <div class="amenities-grid">${amenitiesHtml}</div>
                    </div>

                    <div class="project-section">
                        <h2>${getTranslation('locationHighlights')}</h2>
                        <div class="location-grid">
                            <div>
                                <h3 data-i18n-key="nearby">${getTranslation('nearby')}</h3>
                                <ul class="nearby-list">${nearbyHtml}</ul>
                            </div>
                            <div class="map-container">
                                <iframe src="${project.gmapsUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                            </div>
                        </div>
                    </div>
                    ${reviewsSectionHtml}
                    <div id="review-form-container" class="project-section"></div>
                </div>
            </div>`;
            
        renderContactForm('detail-contact-form', project.name.en);
        renderReviewForm('review-form-container');
        
        const mainImage = dom.projectDetailContainer.querySelector('.project-gallery-main img');
        dom.projectDetailContainer.querySelectorAll('.project-gallery-thumbnails img').forEach(thumb => {
            thumb.addEventListener('click', () => {
                mainImage.src = thumb.src;
                dom.projectDetailContainer.querySelector('.project-gallery-thumbnails img.active')?.classList.remove('active');
                thumb.classList.add('active');
            });
        });
        
        const compareBtn = dom.projectDetailContainer.querySelector('.btn-compare-detail');
        const updateCompareButton = () => {
             if (state.comparisonList.includes(project.id)) {
                compareBtn.classList.add('active');
                compareBtn.innerHTML = `${iconMap.Check} ${getTranslation('compare.remove')}`;
            } else {
                const addIcon = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6"/></svg>`;
                compareBtn.classList.remove('active');
                compareBtn.innerHTML = `${addIcon} ${getTranslation('compare.add')}`;
            }
        };
        compareBtn.addEventListener('click', () => {
            toggleCompare(project.id);
            updateCompareButton();
        });
        updateCompareButton();
    }
    
    function renderContactForm(containerId, propertyName = '') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <h3>${getTranslation('interested')}</h3>
            <p class="form-subtitle" data-i18n-key="form.subtitle">${getTranslation('form.subtitle')}</p>
            <form id="inquiry-form-${containerId}">
                <div class="form-group">
                    <label for="name-${containerId}" data-i18n-key="form.name">${getTranslation('form.name')}</label>
                    <input type="text" id="name-${containerId}" required>
                    <p class="form-error" id="name-error-${containerId}"></p>
                </div>
                <div class="form-group">
                    <label for="phone-${containerId}" data-i18n-key="form.phone">${getTranslation('form.phone')}</label>
                    <input type="tel" id="phone-${containerId}" required pattern="[0-9]{10}">
                    <p class="form-error" id="phone-error-${containerId}"></p>
                </div>
                <button type="submit" class="form-btn btn-submit" data-i18n-key="form.submit">${getTranslation('form.submit')}</button>
            </form>
            <div class="form-divider" data-i18n-key="form.or">${getTranslation('form.or')}</div>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I'm interested in ${propertyName ? `the '${propertyName}' property.` : 'your properties.'}" target="_blank" class="form-btn btn-whatsapp">
                ${iconMap.Whatsapp}
                <span data-i18n-key="form.whatsapp">${getTranslation('form.whatsapp')}</span>
            </a>
            <div id="form-success-${containerId}" class="form-success-message" style="display:none;" data-i18n-key="form.success">${getTranslation('form.success')}</div>
        `;

        const form = document.getElementById(`inquiry-form-${containerId}`);
        const nameInput = document.getElementById(`name-${containerId}`);
        const phoneInput = document.getElementById(`phone-${containerId}`);
        const nameError = document.getElementById(`name-error-${containerId}`);
        const phoneError = document.getElementById(`phone-error-${containerId}`);
        const submitBtn = form.querySelector('.btn-submit');
        const successMessage = document.getElementById(`form-success-${containerId}`);

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            let isValid = true;
            nameError.textContent = '';
            phoneError.textContent = '';

            if (!nameInput.value.trim()) {
                nameError.textContent = getTranslation('form.error.name');
                isValid = false;
            }

            if (!/^[0-9]{10}$/.test(phoneInput.value)) {
                phoneError.textContent = getTranslation('form.error.phone');
                isValid = false;
            }

            if (isValid) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Submitting...';
                
                // This is a simulation. In a real app, you'd send data to a backend.
                console.log({
                    name: nameInput.value,
                    phone: phoneInput.value,
                    property: propertyName,
                    timestamp: new Date().toISOString()
                });
                
                setTimeout(() => {
                    form.style.display = 'none';
                    form.nextElementSibling.style.display = 'none'; // hide OR divider
                    form.nextElementSibling.nextElementSibling.style.display = 'none'; // hide whatsapp button
                    successMessage.style.display = 'block';
                }, 1000);
            }
        });
    }

    function renderReviewForm(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="review-form-container detail-card">
                <h3>${getTranslation('reviews.form.title')}</h3>
                <form id="review-form">
                    <div class="form-group">
                        <label for="review-name">${getTranslation('reviews.form.name')}</label>
                        <input type="text" id="review-name" required>
                        <p class="form-error" id="review-name-error"></p>
                    </div>
                    <div class="form-group">
                        <label>${getTranslation('reviews.form.rating')}</label>
                        <div class="star-rating-input">
                            <input type="radio" id="star5" name="rating" value="5" required/><label for="star5" title="5 stars">★</label>
                            <input type="radio" id="star4" name="rating" value="4"/><label for="star4" title="4 stars">★</label>
                            <input type="radio" id="star3" name="rating" value="3"/><label for="star3" title="3 stars">★</label>
                            <input type="radio" id="star2" name="rating" value="2"/><label for="star2" title="2 stars">★</label>
                            <input type="radio" id="star1" name="rating" value="1"/><label for="star1" title="1 star">★</label>
                        </div>
                         <p class="form-error" id="review-rating-error"></p>
                    </div>
                    <div class="form-group">
                        <label for="review-comment">${getTranslation('reviews.form.comment')}</label>
                        <textarea id="review-comment" rows="4" required></textarea>
                        <p class="form-error" id="review-comment-error"></p>
                    </div>
                    <button type="submit" class="form-btn btn-submit">${getTranslation('reviews.form.submit')}</button>
                </form>
                <div id="review-form-success" class="form-success-message" style="display:none;">${getTranslation('reviews.form.success')}</div>
            </div>
        `;

        const form = document.getElementById('review-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('review-name');
            const commentInput = document.getElementById('review-comment');
            const ratingInput = form.querySelector('input[name="rating"]:checked');
            
            const nameError = document.getElementById('review-name-error');
            const ratingError = document.getElementById('review-rating-error');
            const commentError = document.getElementById('review-comment-error');
            
            let isValid = true;
            nameError.textContent = '';
            ratingError.textContent = '';
            commentError.textContent = '';

            if (!nameInput.value.trim()) {
                nameError.textContent = getTranslation('reviews.form.error.name');
                isValid = false;
            }
            if (!ratingInput) {
                ratingError.textContent = getTranslation('reviews.form.error.rating');
                isValid = false;
            }
            if (!commentInput.value.trim()) {
                commentError.textContent = getTranslation('reviews.form.error.comment');
                isValid = false;
            }
            
            if (isValid) {
                console.log('Review submitted:', {
                    name: nameInput.value,
                    rating: ratingInput.value,
                    comment: commentInput.value,
                });
                
                form.style.display = 'none';
                document.getElementById('review-form-success').style.display = 'block';
            }
        });
    }

    function renderBlogListPage() {
        if (!dom.blogListContainer) return;
        dom.blogListContainer.innerHTML = blogs.map(blog => `
            <a href="#/blog/${blog.id}" class="blog-card">
                <img src="${blog.imageUrl}" alt="${getLangValue(blog.title)}" class="blog-card-image">
                <div class="blog-card-content">
                    <p class="blog-card-date">${blog.date}</p>
                    <h3 class="blog-card-title">${getLangValue(blog.title)}</h3>
                    <p class="blog-card-summary">${getLangValue(blog.summary)}</p>
                    <span class="blog-card-link" data-i18n-key="blog.readMore">${getTranslation('blog.readMore')}</span>
                </div>
            </a>
        `).join('');
    }

    function renderBlogDetailPage(blogId) {
        const blog = blogs.find(b => b.id === blogId);
        if (!blog) {
            showPage('404');
            return;
        }

        const blogStructuredData = {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "mainEntityOfPage": { "@type": "WebPage", "@id": `${window.location.origin}/#/blog/${blog.id}` },
          "headline": getLangValue(blog.title),
          "description": getLangValue(blog.summary),
          "image": `${window.location.origin}/${blog.detailImageUrl}`,  
          "author": { "@type": "Organization", "name": "Estate Mitra" },  
          "publisher": { "@type": "Organization", "name": "Estate Mitra", "logo": { "@type": "ImageObject", "url": `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🏠</text></svg>` } },
          "datePublished": blog.date
        };
        updateStructuredData(blogStructuredData);

        dom.blogDetailContainer.innerHTML = `
            <div class="container section">
                <article class="blog-post">
                    <h1 class="blog-post-title">${getLangValue(blog.title)}</h1>
                    <p class="blog-post-meta">${blog.date}</p>
                    <img src="${blog.detailImageUrl}" alt="${getLangValue(blog.title)}" class="blog-post-hero-image">
                    <div class="blog-post-content">${getLangValue(blog.content).replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>')}</div>
                    <a href="#/blog" class="btn btn-primary blog-back-btn">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        <span>${getTranslation('blog.back')}</span>
                    </a>
                </article>
            </div>
        `;
    }
    
    function renderTeamPage() {
        if (!dom.teamGrid) return;
        dom.teamGrid.innerHTML = teamMembers.map(member => `
            <div class="team-card">
                <img src="${member.image}" alt="${member.name}" class="team-card-image">
                <div class="team-card-content">
                    <h3>${member.name}</h3>
                    <p>${getLangValue(member.role)}</p>
                    <a href="${member.social}" target="_blank" rel="noopener noreferrer" class="team-social-link" aria-label="${member.name}'s LinkedIn">
                        <svg fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    </a>
                </div>
            </div>
        `).join('');
    }

    function renderAboutPage() {
        if (!dom.aboutPageContent) return;
        const { mission, vision } = aboutContent;
        dom.aboutPageContent.innerHTML = `
            <div class="about-section">
                <img src="${mission.image}" alt="Our Mission" class="about-image">
                <div class="about-text">
                    <h2>${getLangValue(mission.title)}</h2>
                    <p>${getLangValue(mission.text)}</p>
                </div>
            </div>
            <div class="about-section reverse">
                <img src="${vision.image}" alt="Our Vision" class="about-image">
                <div class="about-text">
                    <h2>${getLangValue(vision.title)}</h2>
                    <p>${getLangValue(vision.text)}</p>
                </div>
            </div>
        `;
    }

    function renderContactPage() {
        if (!dom.contactPageContent) return;
        dom.contactPageContent.innerHTML = `
            <div class="contact-info">
                <div class="contact-info-list">
                    <div class="contact-info-item">
                        <h3 data-i18n-key="contactPage.phone">${getTranslation('contactPage.phone')}</h3>
                        <p><a href="tel:${contactDetails.phone}">${contactDetails.phone}</a></p>
                    </div>
                    <div class="contact-info-item">
                        <h3 data-i18n-key="contactPage.email">${getTranslation('contactPage.email')}</h3>
                        <p><a href="mailto:${contactDetails.email}">${contactDetails.email}</a></p>
                    </div>
                    <div class="contact-info-item">
                        <h3 data-i18n-key="contactPage.address">${getTranslation('contactPage.address')}</h3>
                        <p>${contactDetails.address}</p>
                    </div>
                     <div class="contact-info-item">
                        <h3 data-i18n-key="contactPage.hours">${getTranslation('contactPage.hours')}</h3>
                        <p>10:00 AM - 6:00 PM, Mon - Sat</p>
                    </div>
                </div>
            </div>
            <div class="detail-card contact-form" id="main-contact-form">
                <!-- Contact form is rendered here -->
            </div>
        `;
        renderContactForm('main-contact-form');
    }
    
    function toggleCompare(projectId, buttonEl) {
        const index = state.comparisonList.indexOf(projectId);
        if (index > -1) {
            state.comparisonList.splice(index, 1);
            if(buttonEl) buttonEl.classList.remove('active');
        } else {
            if (state.comparisonList.length < 4) {
                state.comparisonList.push(projectId);
                if(buttonEl) buttonEl.classList.add('active');
            } else {
                alert(getTranslation('compare.max'));
            }
        }
        localStorage.setItem('comparisonList', JSON.stringify(state.comparisonList));
        updateCompareBar();
        // Also update button on detail page if it exists
        const detailButton = document.querySelector('#page-project-detail .btn-compare-detail');
        if (detailButton) {
            const project = projects.find(p => p.id === projectId);
            renderProjectDetailPage(project.id);
        }
    }

    function updateCompareBar() {
        if (state.comparisonList.length > 0) {
            const itemsHtml = state.comparisonList.map(id => {
                const project = projects.find(p => p.id === id);
                return `
                    <div class="compare-item">
                        <img src="${project.images[0]}" alt="${getLangValue(project.name)}">
                        <button class="remove-compare-item" data-id="${id}" aria-label="Remove ${getLangValue(project.name)}">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                `;
            }).join('');
            
            dom.compareBar.innerHTML = `
                <div class="compare-bar-items">
                    <strong>${getTranslation('compare.bar.title')}:</strong>
                    ${itemsHtml}
                </div>
                <div class="compare-bar-actions">
                    <button class="btn-clear">${getTranslation('compare.bar.clear')}</button>
                    <a href="#/compare" class="btn btn-primary">${getTranslation('compare.bar.button')}</a>
                </div>
            `;
            dom.compareBar.classList.remove('hidden');

            dom.compareBar.querySelectorAll('.remove-compare-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    toggleCompare(btn.dataset.id);
                    // Force re-render of current page to update compare buttons
                    const currentHash = window.location.hash || '#/';
                    router(currentHash);
                });
            });

            dom.compareBar.querySelector('.btn-clear').addEventListener('click', () => {
                state.comparisonList = [];
                localStorage.removeItem('comparisonList');
                updateCompareBar();
                 const currentHash = window.location.hash || '#/';
                 router(currentHash);
            });

        } else {
            dom.compareBar.classList.add('hidden');
        }
    }

    function renderComparePage() {
        if (state.comparisonList.length < 2) {
            dom.compareContentContainer.innerHTML = `<p class="text-center">${getTranslation('compare.min')}</p>`;
            return;
        }
        const comparedProjects = state.comparisonList.map(id => projects.find(p => p.id === id));
        
        const allAmenities = [...new Set(comparedProjects.flatMap(p => p.amenities.map(a => getLangValue(a.name))))];

        const headers = comparedProjects.map(p => `
            <th>
                <div class="compare-header-content">
                    <img src="${p.images[0]}" alt="${getLangValue(p.name)}">
                    <h3>${getLangValue(p.name)}</h3>
                    <p>${getLangValue(p.location)}</p>
                </div>
            </th>
        `).join('');

        const detailsRows = `
            <tr><td>${getTranslation('price')}</td>${comparedProjects.map(p => `<td>${getLangValue(p.details.price)}</td>`).join('')}</tr>
            <tr><td>${getTranslation('propertyArea')}</td>${comparedProjects.map(p => `<td>${getLangValue(p.details.propertyArea)}</td>`).join('')}</tr>
            ${comparedProjects.some(p => p.details.projectArea) ? `<tr><td>${getTranslation('projectArea')}</td>${comparedProjects.map(p => `<td>${p.details.projectArea ? getLangValue(p.details.projectArea) : '-'}</td>`).join('')}</tr>` : ''}
            <tr><td>${getTranslation('facing')}</td>${comparedProjects.map(p => `<td>${getLangValue(p.details.facing)}</td>`).join('')}</tr>
            <tr><td>${getTranslation('negotiable')}</td>${comparedProjects.map(p => `<td>${p.details.negotiable ? getTranslation('yes') : getTranslation('no')}</td>`).join('')}</tr>
        `;
        
        const amenitiesRows = allAmenities.map(amenityName => {
            const cells = comparedProjects.map(p => {
                const hasAmenity = p.amenities.some(a => getLangValue(a.name) === amenityName);
                return `<td>${hasAmenity ? iconMap.Check : iconMap.XMark}</td>`;
            }).join('');
            return `<tr><td>${amenityName}</td>${cells}</tr>`;
        }).join('');

        dom.compareContentContainer.innerHTML = `
            <div class="compare-table-wrapper">
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th>${getTranslation('amenity')}</th>
                            ${headers}
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="${comparedProjects.length + 1}" class="section-header">${getTranslation('projectDetails')}</td></tr>
                        ${detailsRows}
                        <tr><td colspan="${comparedProjects.length + 1}" class="section-header">${getTranslation('amenities')}</td></tr>
                        ${amenitiesRows}
                    </tbody>
                </table>
            </div>
        `;
    }

    function renderFooter() {
        dom.footerPhone.textContent = contactDetails.phone;
        dom.currentYearSpan.textContent = new Date().getFullYear();
        dom.footerProjectsList.innerHTML = projects.slice(0, 5).map(p => `<li><a href="#/projects/${p.id}">${getLangValue(p.name)}</a></li>`).join('');
    }

    function updateStructuredData(data) {
        if(dom.structuredDataScript) {
            dom.structuredDataScript.textContent = JSON.stringify(data, null, 2);
        }
    }
    
    // --- APP LOGIC & ROUTING ---

    /** Updates all text content on the page based on the current language. */
    function updateLanguage() {
        document.documentElement.lang = state.lang;
        document.querySelectorAll('[data-i18n-key]').forEach(el => {
            const key = el.dataset.i18nKey;
            if (translations[state.lang][key]) {
                el.textContent = translations[state.lang][key];
            }
        });
        dom.langEnBtn.classList.toggle('active', state.lang === 'en');
        dom.langTeBtn.classList.toggle('active', state.lang === 'te');
        // Re-render the current page to update dynamic content
        const currentHash = window.location.hash || '#/';
        router(currentHash);
        renderFooter();
    }

    /** Updates the theme (light/dark). */
    function updateTheme() {
        document.body.classList.toggle('dark-mode', state.theme === 'dark');
        localStorage.setItem('theme', state.theme);
    }
    
    /** Shows the specified page and hides others. */
    function showPage(pageId) {
        dom.pages.forEach(page => page.classList.toggle('hidden', page.id !== `page-${pageId}`));
        document.body.classList.remove('menu-open');
        window.scrollTo(0, 0);
        
        // Update active nav link
        dom.navLinks.forEach(link => {
            const href = link.getAttribute('href');
            const linkPage = href.substring(2) || 'home'; // #/ -> home, #/projects -> projects
            const pageRoot = pageId.split('-')[0]; // project-detail -> project
            link.classList.toggle('active', linkPage === pageRoot || (pageRoot === 'home' && linkPage === ''));
        });
    }

    /** Main router function */
    function router(hash) {
        const path = hash.substring(2).split('/'); // #/projects/1 -> ['projects', '1']
        const page = path[0] || 'home';
        const param = path[1];

        const defaultStructuredData = { "@context": "https://schema.org", "@type": "Organization", "name": "Estate Mitra", "url": window.location.origin, "logo": `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🏠</text></svg>`, "contactPoint": { "@type": "ContactPoint", "telephone": contactDetails.phone, "contactType": "customer service" } };
        updateStructuredData(defaultStructuredData);

        switch (page) {
            case 'home':
                renderFeaturedProjects();
                showPage('home');
                break;
            case 'projects':
                if (param) {
                    renderProjectDetailPage(param);
                    showPage('project-detail');
                } else {
                    renderAllProjects();
                    showPage('projects');
                }
                break;
            case 'about':
                renderAboutPage();
                showPage('about');
                break;
            case 'team':
                renderTeamPage();
                showPage('team');
                break;
            case 'blog':
                if (param) {
                    renderBlogDetailPage(param);
                    showPage('blog-detail');
                } else {
                    renderBlogListPage();
                    showPage('blog');
                }
                break;
            case 'contact':
                renderContactPage();
                showPage('contact');
                break;
            case 'compare':
                renderComparePage();
                showPage('compare');
                break;
            default:
                showPage('404');
        }
    }

    /** Initializes the application. */
    function init() {
        // Set initial theme
        updateTheme();
        
        // Set initial language and render content
        updateLanguage();

        // Initial render of compare bar and footer
        updateCompareBar();
        renderFooter();

        // Setup event listeners
        dom.langEnBtn.addEventListener('click', () => { state.lang = 'en'; updateLanguage(); });
        dom.langTeBtn.addEventListener('click', () => { state.lang = 'te'; updateLanguage(); });
        dom.themeSwitcher.addEventListener('click', () => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            updateTheme();
        });
        dom.mobileMenuToggle.addEventListener('click', () => {
            document.body.classList.toggle('menu-open');
        });
        
        // Close mobile menu when a link is clicked
        dom.mobileMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => document.body.classList.remove('menu-open'));
        });

        // Handle routing
        window.addEventListener('hashchange', () => router(window.location.hash));
        router(window.location.hash || '#/');
    }

    init();
});
