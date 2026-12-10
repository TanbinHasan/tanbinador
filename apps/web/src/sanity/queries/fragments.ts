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
