export const contactFields = /* groq */ `
  email,
  location,
  socialLinks[]{ _key, label, url }
`;

export const postLinkFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  publishedAt
`;

export const imageFields = /* groq */ `
  alt,
  crop,
  hotspot,
  "asset": asset->{ _id, url, metadata { lqip } }
`;

export const richTextFields = /* groq */ `
  ...,
  _type == "imageWithAlt" => { ${imageFields} }
`;

export const postListFields = /* groq */ `
  ${postLinkFields},
  excerpt,
  coverImage{ ${imageFields} }
`;

export const postsNewestFirst = /* groq */ `order(publishedAt desc, _id desc)`;

export const authorField = /* groq */ `
  "author": *[_type == "profile" && _id == "profile"][0].name
`;

export const seoFields = /* groq */ `
  title,
  description,
  image{ ${imageFields} }
`;
