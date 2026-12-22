export const profile = {
  name: "Lalit Suthar",
  title: "Interior Designer & 3D Visualization Artist",
  location: "Jaipur, Rajasthan, India",
  email: "sutharlalit7873@gmail.com",
  phone: "+91 7849950141",
  phoneHref: "+917849950141",
  whatsapp: "https://wa.me/917849950141",
  resume: "/documents/lalit-suthar-resume.pdf",
  portrait: "/images/profile/lalit-professional.webp",
  portraitWidth: 1107,
  portraitHeight: 1421,
  summary: "I'm a Jaipur-based interior designer and 3D visualization artist with a passion for creating functional, elegant spaces. I bring ideas to life through thoughtful space planning, carefully considered materials and detailed architectural visualization.",
};

export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const capabilities = [
  ["Interior design", "Considered residential interiors that balance everyday functionality with a coherent visual language."],
  ["Space planning", "Purposeful layouts that make movement, proportion and use of space feel intuitive."],
  ["3D modeling", "Detailed digital models that explore furniture, joinery and architectural forms."],
  ["Architectural visualization", "Interior renders that communicate atmosphere, lighting and the relationship between materials."],
  ["Technical drafting", "Clear layouts, floor plans and elevations, supported by AutoCAD."],
  ["Material & lighting concepts", "Material palettes and layered lighting studies that establish the character of a room."],
] as const;

export const process = [
  ["Understand", "Explore the space, lifestyle, requirements and functional needs."],
  ["Conceptualize", "Develop the spatial direction, color palette and material choices."],
  ["Visualize", "Build detailed 3D models and bring the concept to life through renders."],
  ["Refine", "Review details, improve functionality and prepare design documentation."],
] as const;

export const software = [
  ["AutoCAD", "Drafting & layouts"], ["SketchUp", "3D modeling"], ["V-Ray", "Rendering"],
  ["3ds Max", "Modeling & rendering"], ["Enscape", "Architectural visualization"],
  ["Photoshop", "Creative editing"], ["CapCut", "Video editing"],
] as const;
