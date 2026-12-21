import inventory from "./images.json";

export type ProjectImage = { src: string; width: number; height: number; alt: string; original: string; observations: string };
type ImageKey = keyof typeof inventory;
export const images: Record<ImageKey, ProjectImage> = inventory;
type Collection = {
  slug: string; title: string; category: string; filter: string;
  intro: string; concept: string; details: string[]; palette: {name:string;color:string}[];
  imageKeys: ImageKey[]; previewKey?: ImageKey;
};
const collections: Collection[] = [
  {
    slug: "the-ivory-residence", title: "The Ivory Residence", category: "Contemporary residential interiors", filter: "Residential",
    intro: "Warm neutrals, rounded silhouettes and light that softly defines every surface.",
    concept: "A collection of residential visualizations exploring the relationship between modern simplicity and familiar Indian domestic rituals. Curved openings create a gentle transition between rooms, while fluted cabinetry and illuminated niches introduce rhythm and warmth.",
    details: ["Curved timber and ivory architectural openings", "Integrated kitchen and entry storage", "Layered ambient and concealed lighting", "A dedicated illuminated pooja cabinet"],
    palette: [{name:"Warm ivory",color:"#E8D9C8"},{name:"Natural timber",color:"#A87343"},{name:"Brushed gold",color:"#B9965D"},{name:"Soft taupe",color:"#A99A88"}],
    previewKey: "ivory-kitchen-arch",
    imageKeys: ["ivory-living","ivory-kitchen-arch","ivory-media","ivory-kitchen-detail","ivory-entry","ivory-console"],
  },
  {
    slug: "quiet-contemporary", title: "Quiet Contemporary", category: "Living & dining interiors", filter: "Residential",
    intro: "A restrained palette, clean architectural lines and a sense of everyday calm.",
    concept: "These living and dining studies use muted wall paneling, upholstered seating and walnut-toned furniture to create a coherent visual language. Linear ceiling lights and generous glazing bring emphasis to proportion, circulation and the quieter details of an open-plan interior.",
    details:["Neutral furnishings and pared-back wall paneling","Floating media and entrance cabinetry","Soft daylight and linear lighting","Coordinated dining and living arrangements"],
    palette:[{name:"Stone grey",color:"#A6A39E"},{name:"Walnut",color:"#654C38"},{name:"Linen",color:"#DAD5CA"},{name:"Muted teal",color:"#38656A"}],
    previewKey: "quiet-lounge",
    imageKeys:["quiet-panorama","quiet-lounge","quiet-open-plan","quiet-entry-wide","quiet-wall","quiet-console","quiet-dining"],
  },
  {
    slug:"amber-reverie", title:"Amber Reverie", category:"Bedroom design studies", filter:"Bedroom",
    intro:"Two interpretations of intimacy, softened by timber, texture and warm light.",
    concept:"The bedrooms explore light as a material. Timber slats, layered upholstered headboards, pendant fixtures and textured wall panels give each composition a distinct depth. The first study is airy and natural, while the second uses darker tones and illuminated vertical transitions to create a more enveloping atmosphere.",
    details:["Layered upholstered headboards","Vertical wood and textured wall treatments","Warm suspended bedside lighting","Soft neutral bedding"],
    palette:[{name:"Honey oak",color:"#A96D36"},{name:"Sand",color:"#D3BBA0"},{name:"Mocha",color:"#63452E"},{name:"Cream",color:"#E6D6BF"}],
    imageKeys:["amber-bedroom","amber-texture"],
  },
  {
    slug:"the-midnight-workspace", title:"The Midnight Workspace", category:"Contemporary workspace", filter:"Workspace",
    intro:"A focused creative environment in deep navy, white and vivid architectural light.",
    concept:"Integrated furniture makes the workspace feel cohesive, with a continuous desk, overhead display shelves and a window framed by storage. Navy accents and precise LED lines emphasize the geometry while task lighting supports the activity at the desk.",
    details:["Integrated corner desk and illuminated shelving","Window-side storage and recessed accents","Blue ambient LED lighting","Track lighting over the work zone"],
    palette:[{name:"Midnight navy",color:"#102E52"},{name:"Soft white",color:"#E5E2E1"},{name:"Electric blue",color:"#28BDEB"},{name:"Graphite",color:"#333538"}],
    imageKeys:["midnight-desk","midnight-storage"],
  },
  {
    slug:"little-dreamscape",title:"Little Dreamscape",category:"Children’s bedroom",filter:"Bedroom",
    intro:"A playful room with gentle colors and an imaginative sense of scale.",
    concept:"A hot-air balloon mural sets the tone for a bedroom built around soft blue upholstery, pink details and practical storage. Rounded furniture and the scalloped headboard give the room a playful rhythm, while the study area and wardrobe integrate daily routines into the design.",
    details:["Soft pastel palette and illustrative mural","Scalloped upholstered headboard","Integrated study area and wardrobe","Rounded shelving and storage bench"],
    palette:[{name:"Dusty blue",color:"#7E9BAD"},{name:"Blush",color:"#E7BCB8"},{name:"Cloud",color:"#ECE7DE"},{name:"Sand",color:"#CCB895"}],
    imageKeys:["dreamscape-bedroom"],
  },
  {
    slug:"modern-heritage",title:"Modern Heritage",category:"Living room design",filter:"Residential",
    intro:"Classical wall details meet a contemporary furniture composition.",
    concept:"Decorative moldings frame a textured central panel, creating a balanced backdrop for a warm brown sofa and two pale accent chairs. Timber flooring and slender wall lights bring a tactile, familiar character to a carefully composed contemporary room.",
    details:["Traditional-inspired wall molding","Textured feature panel","Warm timber flooring","Balanced conversational seating"],
    palette:[{name:"Terracotta brown",color:"#8B5838"},{name:"Parchment",color:"#E1D2C2"},{name:"Natural wood",color:"#B78A58"},{name:"Espresso",color:"#3D2A21"}],
    imageKeys:["heritage-lounge"],
  },
  {
    slug:"the-balcony-retreat",title:"The Balcony Retreat",category:"Transitional outdoor space",filter:"Residential",
    intro:"A small moment of retreat, framed by wood, glass and warm evening light.",
    concept:"A timber-lined ceiling, built-in cabinet and suspended seat make this balcony a room in its own right. Dark glazed frames connect it to the interior, while the soft lighting and planted details create a welcoming transition between inside and outside.",
    details:["Timber slatted ceiling","Suspended swing seating","Integrated storage and planting","Glazed opening to the interior"],
    palette:[{name:"Dark timber",color:"#71503A"},{name:"Warm linen",color:"#D6C8B3"},{name:"Charcoal",color:"#38332E"},{name:"Olive",color:"#656B45"}],
    imageKeys:["balcony-retreat"],
  },
];
export const projects = collections.map((collection) => ({...collection, images: collection.imageKeys.map((key) => images[key]), cover: images[collection.imageKeys[0]], preview: images[collection.previewKey || collection.imageKeys[0]]}));
export type Project = (typeof projects)[number];
export const findProject = (slug: string) => projects.find((project) => project.slug === slug);
