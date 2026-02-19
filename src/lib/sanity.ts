import { createClient, type SanityClient } from '@sanity/client';

// TODO: Replace the fallback value with your actual Sanity project ID.
// You can find this at https://www.sanity.io/manage after creating your project.
// Or set PUBLIC_SANITY_PROJECT_ID in your .env file.
export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || '';
export const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2024-01-01';

// Only create the client when a valid projectId is present.
// This prevents build errors when Sanity hasn't been configured yet.
export const sanityClient: SanityClient | null = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true, // Set to false if you need fresh data on every request
    })
  : null;

// ─── TypeScript Types ───────────────────────────────────────────────────────

export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  alt?: string;
}

export interface SanitySlug {
  _type: 'slug';
  current: string;
}

export type PortableTextBlock = {
  _type: 'block';
  _key: string;
  style?: string;
  children: Array<{
    _type: 'span';
    _key: string;
    text: string;
    marks?: string[];
  }>;
  markDefs?: Array<{
    _key: string;
    _type: string;
    href?: string;
  }>;
  listItem?: string;
  level?: number;
};

export type PortableTextContent = PortableTextBlock[];

export interface BlogPost {
  _id: string;
  _type: 'blogPost';
  title: string;
  slug: SanitySlug;
  publishedAt: string;
  excerpt?: string;
  mainImage?: SanityImage;
  body?: PortableTextContent;
}

export interface Service {
  _id: string;
  _type: 'service';
  title: string;
  slug: SanitySlug;
  description?: string;
  icon?: string;
  order?: number;
  body?: PortableTextContent;
}

// ─── GROQ Queries ───────────────────────────────────────────────────────────

/** Fetch all services ordered by the order field, then alphabetically */
export async function getAllServices(): Promise<Service[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch<Service[]>(
    `*[_type == "service"] | order(order asc, title asc) {
      _id,
      _type,
      title,
      slug,
      description,
      icon,
      order,
      body
    }`
  );
}

/** Fetch a single service by slug */
export async function getServiceBySlug(slug: string): Promise<Service | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<Service | null>(
    `*[_type == "service" && slug.current == $slug][0] {
      _id,
      _type,
      title,
      slug,
      description,
      icon,
      order,
      body
    }`,
    { slug }
  );
}

/** Fetch all blog posts ordered newest first */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch<BlogPost[]>(
    `*[_type == "blogPost"] | order(publishedAt desc) {
      _id,
      _type,
      title,
      slug,
      publishedAt,
      excerpt,
      mainImage,
      body
    }`
  );
}

/** Fetch a single blog post by slug */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<BlogPost | null>(
    `*[_type == "blogPost" && slug.current == $slug][0] {
      _id,
      _type,
      title,
      slug,
      publishedAt,
      excerpt,
      mainImage,
      body
    }`,
    { slug }
  );
}

/** Fetch a few recent blog posts (for homepage preview) */
export async function getRecentBlogPosts(limit = 3): Promise<BlogPost[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch<BlogPost[]>(
    `*[_type == "blogPost"] | order(publishedAt desc)[0...$limit] {
      _id,
      _type,
      title,
      slug,
      publishedAt,
      excerpt
    }`,
    { limit: limit - 1 } // Sanity slice is inclusive on both ends
  );
}

/** Fetch a few featured services (for homepage preview) */
export async function getFeaturedServices(limit = 3): Promise<Service[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch<Service[]>(
    `*[_type == "service"] | order(order asc)[0...$limit] {
      _id,
      _type,
      title,
      slug,
      description,
      icon
    }`,
    { limit: limit - 1 }
  );
}
