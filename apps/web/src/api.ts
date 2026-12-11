import { sanity } from "./sanity";

// ---------- Новости ----------
export interface NewsItem {
  _id: string;
  category: string;
  title: string;
  date: string;
  description: string;
  details?: string;
  image?: any;
}

export const getNews = () =>
  sanity.fetch<NewsItem[]>(
    `*[_type == "news"] | order(date desc)[0...12]{_id, category, title, date, description, details, image}`,
  );

// ---------- Каталог ----------
export interface CatalogRow {
  zone: string;
  price: number;
  priceAlt?: number;
}

export interface CatalogColumn {
  title: string;
  subtitle?: string;
  rows: CatalogRow[];
}

export interface Ps5Price {
  duration: string;
  price: number;
  priceAlt?: number;
}

export interface CatalogLocation {
  _id: string;
  address: string;
  columns: CatalogColumn[];
  ps5?: Ps5Price[];
}

export const getCatalog = () =>
  sanity.fetch<CatalogLocation[]>(
    `*[_type == "location"] | order(order asc){_id, address, columns, ps5}`,
  );

// ---------- Галерея ----------
export interface GalleryPhoto {
  _id: string;
  title: string;
  category: string;
  order: number;
  image: any;
}

export const getGalleryPhotos = () =>
  sanity.fetch<GalleryPhoto[]>(
    `*[_type == "galleryPhoto"] | order(order asc){_id, title, category, order, image}`,
  );

// ---------- Отзывы ----------
export interface ReviewItem {
  _id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
  source: string;
  order: number;
}

export const getReviews = () =>
  sanity.fetch<ReviewItem[]>(
    `*[_type == "review"] | order(order asc){_id, name, date, rating, text, source, order}`,
  );
