// All site content lives here. Edit this file to add or change projects.
export type Project = { id: string; type: string; title: string; slug: string; description: string; tags: string[]; tone: string; image?: string; video?: string; poster?: string; mediaType?: 'image' | 'video'; year: string; category: string }
export type Study = { title: string; label: string; image: string; tone: string; intro: string; challenge: string; approach: string; outcome: string; projectUrl?: string; gallery?: string[]; steps: string[] }
export type Design = { title: string; type: string; year: string; category: 'identity' | 'ui-ux' | 'editorial' | 'digital' | 'motion'; image: string; size: 'wide' | 'standard' | 'tall'; video?: string; slug?: string; gallery?: string[] }

export const projects: Project[] = [
  { id: '01', type: 'UI/UX Design', title: 'Ayuuto Market', slug: 'ayuuto-market', description: 'A unified digital marketplace designed to connect shoppers with products, services, and seamless payment experiences. Part of the Ayuuto ecosystem, the platform brings convenience, accessibility, and a connected shopping experience into one intuitive interface.', tags: ['UI/UX Design', 'E-commerce', 'Marketplace Design', 'User Experience'], tone: 'coral', video: 'https://images-kb76.netlify.app/videos/Ayuuto%20Market.mp4', year: '2026', category: 'uiux', mediaType: 'video', poster: 'https://p-images.vercel.app/images/ui-ux/Hero.png'},
  { id: '02', type: 'Branding', title: 'Chill n Scoop', slug: 'chill-n-scoop', description: 'A playful and refreshing brand identity for an ice cream shop, combining distinctive logo design, vibrant colors, and cohesive packaging applications to create a memorable customer experience.', tags: ['Brand Identity', 'Logo Design', 'Packaging Design'], tone: 'coral', image: 'https://images-kb76.netlify.app/images/projects/CnS%20Branding.png', year: '2026', category: 'branding'},
  { id: '03', type: 'Branding', title: 'Ayuuto Limited', slug: 'ayuuto', description: 'A distinctive visual identity for Ayuuto Limited, built around a modern and meaningful logo that reflects the brand’s vision of accessible, ethical finance for every African. The design establishes a recognizable brand presence, balancing simplicity, cultural relevance, and versatility across its interconnected digital platforms.', tags: ['Brand Identity', 'Logo Design', 'Visual Identity'], tone: 'coral', image: 'https://images-kb76.netlify.app/images/projects/Ayuuto%20mockup.png', year: '2026', category: 'branding'},
  { id: '04', type: 'Branding', title: 'IRG Realty Group', slug: 'irg-realty-group', description: 'A refined visual identity for a real estate group, built around a distinctive logo, sophisticated color palette, and consistent brand applications that communicate trust, professionalism, and modern property investment.', tags: ['Brand Identity', 'Logo Design', 'Visual Direction'], tone: 'green', image: 'https://images-kb76.netlify.app/images/projects/IRG%20Branding.png', year: '2026', category: 'branding'},
  { id: '05', type: 'UI/UX + Branding', title: 'PXL-Prints', slug: 'pxl-prints', description: 'A stylish apparel branding experience designed to make discovering, customizing, and exploring clothing and personalized merchandise simpler and more intuitive.', tags: ['UI/UX', 'Branding', 'Apparel'], tone: 'purple', image: 'https://images-kb76.netlify.app/images/projects/PXL-Prints@2x.png', year: '2026', category: 'graphic' },
  { id: '06', type: 'UI/UX', title: 'Agent 4', slug: 'agent-4', description: 'A social media management platform designed to simplify content planning, publishing, and performance management.', tags: ['UI/UX', 'Dashboard', 'Product design'], tone: 'blue', image:('https://images-kb76.netlify.app/images/ui-ux/Component%204.png'), year:('2025'), category:(('uiux')) },
  { id: '07', type: 'UI/UX', title: 'Go Cart', slug: 'go-cart', description: 'A multivendor delivery platform connecting customers, vendors, and delivery operations through a unified digital experience.', tags: ['Product design', 'Dashboard', 'Web development'], tone: 'green', image: 'https://images-kb76.netlify.app/images/ui-ux/Go-cart.png', year: '2024', category: 'uiux' },
  { id: '08', type: 'Branding + UI/UX', title: 'Newlife Fountain Ministries', slug: 'newlife-fountain-ministries', description: 'A digital platform and visual experience created to connect the ministry with its community and support online engagement and donations.', tags: ['Branding', 'UI/UX', 'Digital experience'], tone: 'yellow', image: 'https://images-kb76.netlify.app/images/projects/NFM.png', year: '2023', category: 'graphic' }, 
]

export const caseStudies = [
  {slug: 'ayuuto', title: 'Ayuuto Limited', label: 'One ecosystem. Multiple possibilities.', copy: 'A unified corporate digital experience that brings Ayuuto’s interconnected platforms under one recognizable brand. From digital payments and online shopping to property, employment, and emerging financial solutions, the experience communicates a shared vision of accessible, ethical, and connected services for Africa.', stats: [['5+', 'countries reached'], ['8+', 'currencies supported'], ['5', 'connected platforms']], tone: 'purple'},
  { slug: 'mercan-autospares', title: 'Mercan Autospares', label: 'A clearer route to automotive care', copy: 'A responsive web experience designed to help customers explore auto parts, garage services, and automotive solutions with clarity and ease.', stats: [['12 wks', 'timeline'], ['+34%', 'activation'], ['4.8/5', 'prototype score']], tone: 'coral' },
  { slug: 'agent-4', title: 'Agent 4', label: 'Social media management, simplified', copy: 'A focused social media management platform that brings content planning, publishing, and performance management into one streamlined workspace.', stats: [['08 wks', 'timeline'], ['2.4k', 'beta users'], ['−41%', 'task time']], tone: 'blue' },
  { slug: 'go-cart', title: 'Go Cart', label: 'A multivendor marketplace built to move', copy: 'A multivendor delivery platform connecting customers, vendors, and delivery operations through a unified experience with dedicated dashboard functionality.', stats: [['10 wks', 'timeline'], ['86%', 'retention'], ['3.2x', 'faster handoff']], tone: 'green' },
]

export const services = [
  { id: '01', title: 'Brand identity', copy: 'Logos, color, type, and guidelines that give a business a clear voice and keep it consistent everywhere it shows up.', tags: ['Logo design', 'Visual systems', 'Guidelines'], tone: 'coral' },
  { id: '02', title: 'UI/UX & web design', copy: 'Research-led interfaces, prototypes, and responsive websites that make products easier to understand and use.', tags: ['Web design', 'Dashboards', 'Prototyping'], tone: 'blue' },
  { id: '03', title: 'Editorial & print', copy: 'Flyers, posters, brochures, and layouts that carry a brand beyond the screen with the same care.', tags: ['Print design', 'Layout', 'Packaging'], tone: 'yellow' },
  { id: '04', title: 'Motion & campaigns', copy: 'Social campaigns, promos, and motion graphics that help ideas get noticed and remembered.', tags: ['Social media', 'Motion graphics', 'Promo video'], tone: 'purple' },
]

export const process = [
  { id: '01', title: 'Discover', copy: 'I start by listening. I learn about your goals, audience, and constraints so the work solves the right problem.', time: 'Phase 1', tone: 'coral' },
  { id: '02', title: 'Define', copy: 'Insights turn into a clear direction: moodboards, structure, and a plan everyone agrees on before design begins.', time: 'Phase 2', tone: 'blue' },
  { id: '03', title: 'Design', copy: 'I build, test, and refine. You see progress early and often, with room for feedback at every stage.', time: 'Phase 3', tone: 'lime' },
  { id: '04', title: 'Deliver', copy: 'Final files, guidelines, and handoff, plus support after launch so everything keeps working as intended.', time: 'Phase 4', tone: 'purple' },
]

export const studies: Record<string, Study> = {
  'mercan-autospares': { 
    title: 'Mercan Autospares', 
    label: 'A clearer route to automotive care.', 
    image: 'https://cdn.sanity.io/images/pda6g6vd/production/5e3b997d88d367ddbf068afa781dce373ec857d9-5184x3144.png?w=1600&q=75&auto=format', 
    tone: 'coral', 
    intro: 'A digital experience for an automotive business, bringing together vehicle services, auto parts, and customer information.', 
    challenge: 'Customers needed to move between parts, services, and business information without knowing where to start or which option was right for their vehicle.', 
    approach: 'I organized the experience around clear service pathways, responsive layouts, and a visual hierarchy that makes automotive information easier to scan and act on.', 
    outcome: 'A more approachable web experience that helps customers find the right product or service with less friction.', 
    gallery: ['/Assets/Mercan/Component 15.png', '/Assets/Mercan/Component 16.png', '/Assets/Mercan/car.png', '/Assets/Mercan/Checkout.png'],
    steps: ['Discovery & interviews', 'Information architecture', 'Responsive UI design', 'Prototype & testing'] ,
    projectUrl: 'https://www.figma.com/design/BxdZPLe8wG0dyoVhttiEfQ/Mercan-auto-spares?node-id=0-1&t=wxORoWXnfcv7pr4D-1'
  },
  'pure-uxels': {
    title: 'Pure UXels',
    label: 'Crafting experiences, pixel by pixel.',
    image: 'https://images-kb76.netlify.app/images/projects/8.png',
    tone: 'lime',
    intro: 'A creative studio identity and digital platform built to bring branding, UI/UX design, web development, and visual storytelling together under one cohesive creative direction.',
    challenge: 'Pure UXels needed a distinctive brand presence that could communicate its creative capabilities while presenting multiple design disciplines as one cohesive offering. The challenge was balancing visual expression with clarity, ensuring the brand felt both creative and professional.',
    approach: 'I developed a cohesive visual identity and digital experience centered on expressive typography, bold visual elements, and a consistent design language. The website was structured to showcase creative services, highlight selected projects, and communicate the studio’s approach to design through an intuitive and responsive interface.',
    outcome: 'A unified creative brand and digital portfolio that gives Pure UXels a recognizable identity, communicates its multidisciplinary services, and creates a stronger foundation for attracting clients and showcasing creative work.',
    steps: [
        'Brand strategy & discovery',
        'Visual identity development',
        'UI/UX design & information architecture',
        'Website development & responsive optimization'
    ],
    projectUrl: 'https://pureuxels.com'
},
'pxl-prints': {
    title: 'PXL-Prints',
    label: 'Wear your identity. Make it personal.',
    image: 'https://images-kb76.netlify.app/images/projects/PXL-Prints@2x.png',
    tone: 'purple',
    intro: 'A modern apparel branding and digital shopping experience designed to bring custom clothing, personalized merchandise, and creative expression together through one cohesive platform.',
    challenge: 'The apparel customization space can feel overwhelming when customers have to navigate different products, printing options, and personalization possibilities. PXL-Prints needed a digital presence that could communicate its creative offering while making product discovery and customization feel effortless.',
    approach: 'I developed a visual direction built around contemporary typography, expressive layouts, and a distinctive brand identity. The digital experience was structured to showcase apparel collections, communicate customization possibilities, and create intuitive pathways for exploring products and personalized merchandise.',
    outcome: 'A cohesive apparel brand and digital experience that positions PXL-Prints as a creative destination for personalized clothing, merchandise, and custom branding solutions.',
    steps: [
        'Brand discovery & positioning',
        'Visual identity development',
        'Product experience & information architecture',
        'UI/UX design & responsive layouts'
    ],
    projectUrl: 'https://pxl-lilac.vercel.app/'
},
'newlife-fountain-ministries': {
    title: 'Newlife Fountain Ministries',
    label: 'Faith, connection, and community.',
    image: 'https://images-kb76.netlify.app/images/ui-ux/nfm@2x.png',
    tone: 'yellow',
    intro: 'A ministry-focused digital experience designed to strengthen community connections, communicate the church’s mission, and make online engagement and giving more accessible.',
    challenge: 'The ministry needed a cohesive digital presence that could communicate its vision, connect members and visitors with relevant information, and provide a convenient way to support its work through online donations. The challenge was creating an experience that felt welcoming while maintaining clarity and trust.',
    approach: 'I approached the project with a community-first design direction, combining a recognizable visual identity with an intuitive digital platform. Content was organized around the ministry’s mission, activities, and engagement opportunities, while the donation experience was designed to make supporting the ministry straightforward and accessible.',
    outcome: 'A more connected digital presence that communicates the ministry’s identity, improves access to essential information, and creates a convenient pathway for community engagement and online giving.',
    steps: [
        'Brand discovery & visual direction',
        'Information architecture & content strategy',
        'UI/UX design & responsive development',
        'Donation integration & user experience refinement'
    ],
    projectUrl: 'https://nfm-phi.vercel.app/'
    
},
  'agent-4': 
  { title: 'Agent 4', 
    label: 'Social media management, simplified.', 
    image: 'https://cdn.sanity.io/images/pda6g6vd/production/d9add872e9b075eaf35df4d0b0186315f198947b-2978x1498.png?w=1600&q=75&auto=format', 
    tone: 'blue', 
    intro: 'A social media management platform designed to simplify content planning, publishing, and performance management.', 
    challenge: 'Social teams were balancing calendars, approvals, publishing, and reporting across disconnected tools, creating unnecessary context switching.', 
    approach: 'I mapped the publishing workflow and designed a focused dashboard that brings planning, content status, and performance into one clear workspace.', 
    outcome: 'A streamlined product experience that gives teams better visibility over their content and more confidence in what goes live next.', 
    gallery: ['/Assets/Agent 4/1.png', '/Assets/Agent 4/2.png', '/Assets/Agent 4/3.png', '/Assets/Agent 4/4.png'],
    steps: ['Workflow research', 'Dashboard architecture', 'Interaction design', 'Beta validation'],
    projectUrl: 'https://www.figma.com/design/uLObMKQzpyC8oDHgFwV0XG/Agent4?node-id=0-1&t=6LkmhGXwk2gHVkeY-1' 
  },
  'go-cart': { 
    title: 'Go Cart', 
    label: 'A multivendor marketplace built to move.', 
    image: 'https://cdn.sanity.io/images/pda6g6vd/production/2e2609062f25a458df486726ec83b7a7fbac0dbe-1127x689.png?w=1600&q=75&auto=format', 
    tone: 'green', 
    intro: 'A multivendor delivery platform connecting customers, vendors, and delivery operations through a unified digital experience.', 
    challenge: 'Customers, vendors, and delivery teams each needed different information at different moments, but the experience had to feel like one connected system.', 
    approach: 'I designed the core marketplace and operational dashboards around shared order states, clear handoffs, and fast actions for every participant.', 
    outcome: 'A unified product direction that makes ordering, vendor management, and delivery coordination feel more transparent.', 
    gallery: ['/Assets/Go cart/1.png', '/Assets/Go cart/2.png', '/Assets/Go cart/3.png', '/Assets/Go cart/4.png'],
    steps: ['Service mapping', 'Marketplace flows', 'Operations dashboard', 'Design system'],
    projectUrl: 'https://www.figma.com/design/ePTMv926E5XJIxkGc30QpB/witz-new?node-id=0-1&t=45zo5PnHHMaMi6rW-1' 
  },
  'chill-n-scoop': {
  title: 'Chill n Scoop',
  label: 'A little joy in every scoop.',
  image: 'https://images-kb76.netlify.app/images/projects/CnS%20Branding.png',
  tone: 'coral',
  intro: 'A playful brand identity for an ice cream shop, translating the joy of frozen treats into a distinctive visual language across logo design, packaging, and brand applications.',
  challenge: 'The brand needed an identity that could stand out in a competitive dessert market while communicating freshness, fun, and an inviting personality that appeals to customers of different ages.',
  approach: 'I developed a recognizable logo and a vibrant visual identity built around playful typography, a carefully selected color palette, and cohesive packaging concepts. The identity was extended across ice cream containers and other brand touchpoints to create a consistent experience.',
  outcome: 'A distinctive and approachable brand identity that gives Chill n Scoop a recognizable personality and a cohesive visual presence across its packaging and customer-facing materials.',
  steps: [
    'Brand discovery & direction',
    'Logo conceptualization & design',
    'Color palette & typography',
    'Packaging design & mockups',
    'Brand identity applications'
  ],
  projectUrl: ''
},

'ayuuto-market': {
  title: 'Ayuuto Market',
  label: 'A marketplace built around everyday convenience.',
  image: 'https://images-kb76.netlify.app/images/ui-ux/Hero.png',
  tone: 'coral',
  intro: 'A unified digital marketplace designed to bring shopping, services, and payments into one seamless experience. As part of the wider Ayuuto ecosystem, Ayuuto Market connects customers with products and service providers through an accessible, intuitive, and convenient digital platform.',
  challenge: 'The challenge was to create a marketplace experience that could accommodate different product categories, service offerings, and customer needs without overwhelming users. The platform needed to make product discovery straightforward, simplify navigation across a diverse catalogue, and establish a consistent experience that supports customers from browsing and comparing options through to checkout. It also needed to feel connected to the broader Ayuuto ecosystem rather than operate as an isolated shopping platform.',
  approach: 'I approached the design with a focus on clarity, discoverability, and a frictionless customer journey. The interface was structured around intuitive navigation, prominent search functionality, clear product categories, and carefully organized product listings. I explored ways to make product discovery more engaging through visual hierarchy, promotional sections, product recommendations, and practical filtering options. Particular attention was given to product detail presentation, pricing, availability, and the steps leading to checkout. The design also considered the relationship between shopping, service discovery, and Ayuuto’s wider payment ecosystem, ensuring the marketplace feels like part of one connected digital experience.',
  outcome: 'A cohesive ecommerce marketplace experience that makes it easier for customers to discover products, explore available services, and move confidently toward purchase. The resulting design establishes a clear visual and functional foundation for Ayuuto Market, balancing the flexibility of a multi-category marketplace with a simple, approachable shopping experience.',
  steps: [
    'Product discovery & platform research',
    'User journeys & information architecture',
    'Marketplace navigation & category structure',
    'Search, filtering & product discovery',
    'Product listing & detail page design',
    'Shopping cart & checkout experience',
    'Visual system & responsive interface design',
    'Integration with the wider Ayuuto ecosystem'
  ],
  projectUrl: 'https://market.ayuutto.com/'
},

'ayuuto': {
  title: 'Ayuuto',
  label: 'Building a distinctive identity for a connected African ecosystem.',
  image: 'https://images-kb76.netlify.app/images/projects/Ayuuto%20mockup.png',
  tone: 'coral',

  intro: 'A comprehensive brand identity exploration for Ayuuto, a digital ecosystem built around accessible, ethical finance and interconnected services for Africa. The project focused on developing a distinctive visual identity that could communicate the company’s vision, establish a recognizable brand presence, and provide a consistent foundation across its growing portfolio of digital platforms. Beyond creating a logo, the objective was to establish a visual language that could bring together different products and services under one cohesive brand.',

  challenge: 'Ayuuto needed an identity that could represent more than a single financial product or digital service. With an expanding ecosystem spanning payments, marketplaces, properties, employment, and other digital solutions, the brand required a visual identity flexible enough to accommodate different audiences, industries, and applications while maintaining a recognizable central identity. The challenge was to strike a balance between professionalism and approachability, innovation and trust, as well as cultural relevance and a contemporary digital aesthetic. The logo also needed to remain distinctive and functional across different environments, from digital interfaces and websites to marketing materials and brand communications.',

  approach: 'The design process began with understanding Ayuuto’s vision, positioning, and the broader ecosystem it intended to build. I explored the relationship between the brand’s core values of accessibility, ethical finance, connectivity, and empowerment, translating these ideas into a visual direction that could communicate the brand beyond its individual services. The creative exploration focused on simplicity, memorability, and versatility, considering how the identity would perform across different sizes, backgrounds, and digital applications. Through logo exploration, refinement, and visual evaluation, the final direction aimed to establish a distinctive brand mark that feels contemporary, confident, and adaptable. Particular attention was given to the relationship between the logomark and logotype, colour application, visual balance, and the consistency required to support a multi-platform brand ecosystem.',

  outcome: 'A cohesive and recognizable brand identity that provides Ayuuto with a strong visual foundation for its growing digital ecosystem. The resulting logo establishes a consistent brand presence while allowing individual platforms and services to maintain their own functional identities within the wider Ayuuto family. The identity is designed to work across digital products, corporate communications, marketing materials, and other brand touchpoints, creating a unified visual experience that reinforces recognition, credibility, and trust.',

  steps: [
    'Brand discovery & strategic understanding',
    'Brand positioning & identity direction',
    'Visual research & creative exploration',
    'Logo concepts & initial design development',
    'Logomark & logotype exploration',
    'Logo refinement & visual balancing',
    'Colour palette & visual identity development',
    'Logo variations & application testing',
    'Brand consistency & digital adaptability',
    'Final identity presentation & delivery'
  ],

  projectUrl: 'https://ayuutto.com/'
},

'irg-realty-group': {
  title: 'IRG Realty Group',
  label: 'Shaping spaces. Building confidence.',
  image: 'https://images-kb76.netlify.app/images/projects/IRG%20Branding.png',
  tone: 'green',
  intro: 'A comprehensive brand identity project for IRG Realty Group, focused on developing a distinctive corporate presence within the real estate industry. The project explored how strategic logo design, visual consistency, and thoughtful brand applications could communicate the company’s values while establishing a recognizable identity across its touchpoints.',
  challenge: 'In the competitive real estate industry, a brand needs to communicate more than the properties it represents. It must establish confidence, convey credibility, and create a lasting impression before a potential client even engages with the business. IRG required an identity that could position the company as a professional, contemporary, and dependable real estate group while differentiating it from conventional property brands. The challenge was to create a visual system that balanced corporate sophistication with a distinctive personality, without relying on overly familiar real estate symbols or generic industry aesthetics.',
  approach: 'I approached the project by first establishing a visual direction that reflected the relationship between real estate, investment, and long-term value. The identity was built around a distinctive logo concept, using carefully considered proportions, visual balance, and a recognizable brand mark to establish a strong foundation. I then developed a complementary color palette and typography system that reinforced the intended corporate personality. Particular attention was given to how the identity would translate across different formats, ensuring that the logo remained recognizable and the visual language remained consistent whether applied to digital communications, printed materials, promotional assets, or corporate stationery.',
  outcome: 'The result was a cohesive corporate identity that gives IRG Realty Group a more defined and recognizable visual presence. The branding establishes a consistent foundation for communicating the company’s identity across multiple platforms, helping bridge the gap between its corporate positioning and its customer-facing communications. Beyond the logo itself, the project demonstrates how a carefully developed visual system can give a real estate business a distinctive personality, communicate professionalism, and create a more unified brand experience.',
  steps: [
    'Brand discovery & visual research',
    'Industry analysis & creative direction',
    'Logo conceptualization & development',
    'Logo refinement & visual balancing',
    'Color palette & typography selection',
    'Visual identity system development',
    'Corporate stationery & brand applications',
    'Brand mockups & presentation'
  ],

  projectUrl: ''
},
}

export const designs: Design[] = [
  {title: 'Ayuuto Limited', type: 'Brand identity', year: '2026', category: 'identity', image: 'https://images-kb76.netlify.app/images/projects/Ayuuto%20mockup.png', size: 'tall', slug: 'ayuuto'},
  { title: 'Chill n Scoop', type: 'Brand identity', year: '2026', category: 'identity', image: 'https://images-kb76.netlify.app/images/projects/CnS%20Branding.png', size: 'tall', slug: 'chill-n-scoop' },
  { title: 'IRG Realty Group', type: 'Brand identity', year: '2026', category: 'identity', image: 'https://images-kb76.netlify.app/images/projects/IRG%20Branding.png', size: 'tall', slug: 'irg-realty-group' },
  { title: 'Designer', type: 'Print Design', year: '2026', category: 'editorial', image: 'https://images-kb76.netlify.app/images/projects/O.png', size: 'tall' },
  { title: 'Pure Uxels', type: 'Brand identity', year: '2025', category: 'identity', image: 'https://images-kb76.netlify.app/images/branding/pux.png', size: 'wide', slug: 'pure-uxels' },
  { title: 'NFM Branding', type: 'Brand identity', year: '2024', category: 'identity', image: 'https://images-kb76.netlify.app/images/projects/NFM.png', size: 'standard', slug: 'newlife-fountain-ministries' },
  { title: 'Charity', type: 'Motion graphics', year: '2026', category: 'motion', image: 'https://images-kb76.netlify.app/images/graphics/weg.png', video: '/media/video/charity.mp4', size: 'wide' },
  { title: 'PUX Brand', type: 'Print Design', year: '2025', category: 'editorial', image: '/Assets/8.png', size: 'standard' },
  { title: 'Precious', type: 'Print Design', year: '2026', category: 'editorial', image: 'https://images-kb76.netlify.app/images/projects/Her%20Own%20Beauty.png', size: 'tall' },
  { title: 'PXL-Prints', type: 'Brand identity', year: '2026', category: 'identity', image: 'https://images-kb76.netlify.app/images/projects/PXL-Prints@2x.png', size: 'standard', slug: 'pxl-prints' },
  { title: 'I\'m Possible', type: 'Graphic Design', year: '2026', category: 'digital', image: 'https://images-kb76.netlify.app/images/graphics/Be%20Your%20Own.png', size: 'tall' },
  { title: 'Youth Ministry', type: 'Digital campaign', year: '2026', category: 'digital', image: 'https://images-kb76.netlify.app/images/projects/YOUTH%20NFM.png', size: 'tall' },
  { title: 'Mercan Autospares', type: 'UI/UX Design', year: '2025', category: 'ui-ux', image: 'https://images-kb76.netlify.app/images/ui-ux/Component%2016.png', size: 'wide', slug: 'mercan-autospares' },
  { title: 'Creative Suite', type: 'Digital campaign', year: '2025', category: 'digital', image: '/Assets/11.jpg', size: 'standard' },
  { title: 'Autoprogress', type: 'Promo video', year: '2025', category: 'motion', image: 'https://images-kb76.netlify.app/images/graphics/auto.png', video: 'https://ossy.vercel.app/Assets/images/projects/we%20bring%20back%20the%20beat.mp4', size: 'wide' },
  { title: 'Crispy Fries', type: 'Digital campaign', year: '2025', category: 'digital', image: 'https://images-kb76.netlify.app/images/projects/dagracia.png', size: 'standard' },
  { title: 'Donation', type: 'Digital campaign', year: '2025', category: 'digital', image: 'https://images-kb76.netlify.app/images/projects/give%20to%20live.png', size: 'standard' },
  { title: 'Football Match', type: 'Digital campaign', year: '2024', category: 'digital', image: 'https://images-kb76.netlify.app/images/graphics/autoprogress.png', size: 'standard' },
  { title: 'Asset Builders', type: 'Brand identity', year: '2025', category: 'identity', image: 'https://images-kb76.netlify.app/images/branding/ab.png', size: 'wide', gallery: ['/Assets/AB/2.png', '/Assets/AB/10.png', '/Assets/AB/13.png', '/Assets/AB/AB logo brand guidelines.png'] },
  { title: 'Agent 4', type: 'UI/UX Design', year: '2025', category: 'ui-ux', image: 'https://cdn.sanity.io/images/pda6g6vd/production/d9add872e9b075eaf35df4d0b0186315f198947b-2978x1498.png?w=1600&q=75&auto=format', size: 'wide', slug: 'agent-4' },
  { title: 'Go Cart', type: 'UI/UX Design', year: '2024', category: 'ui-ux', image: 'https://cdn.sanity.io/images/pda6g6vd/production/2e2609062f25a458df486726ec83b7a7fbac0dbe-1127x689.png?w=1600&q=75&auto=format', size: 'wide', slug: 'go-cart' },
  { title: 'Mental Health', type: 'Motion graphics', year: '2025', category: 'motion', image: 'https://images-kb76.netlify.app/images/graphics/zen.png', video: 'https://ossy.vercel.app/Assets/images/projects/If%20the%20Mind%20Struggles,%20Everything%20Struggles..mp4', size: 'standard' },
  { title: 'Fashion', type: 'Digital campaign', year: '2025', category: 'digital', image: 'https://images-kb76.netlify.app/images/projects/fashion.jpeg', size: 'tall' },
  { title: 'X Mobit', type: 'Digital campaign', year: '2025', category: 'digital', image: 'https://images-kb76.netlify.app/images/graphics/Send.%20Confirm.%20Done..png', size: 'tall' },
  { title: 'Quest Foods', type: 'Digital campaign', year: '2025', category: 'digital', image: '/Assets/12.png', size: 'standard' },
  { title: 'Newlife Fountain Ministries', type: 'Brand identity', year: '2025', category: 'identity', image: 'https://images-kb76.netlify.app/images/graphics/youth%20flyer%20nfm.png', size: 'tall' },
  { title: 'Funny Poster', type: 'Digital campaign', year: '2026', category: 'digital', image: 'https://images-kb76.netlify.app/images/graphics/funny.png', size: 'standard' },
  { title: 'Zetor Global', type: 'Digital campaign', year: '2025', category: 'digital', image: 'https://images-kb76.netlify.app/images/projects/Zetor%20Global%202175.png', size: 'standard' },
  { title: 'Pux', type: 'Digital campaign', year: '2026', category: 'digital', image: '/Assets/pux.jpg', size: 'standard' },
  { title: 'ECO Friendly', type: 'Short-form video', year: '2025', category: 'motion', image: 'https://images-kb76.netlify.app/images/graphics/pot.png', video: '/media/video/eco-friendly.mp4', size: 'wide' },
]
