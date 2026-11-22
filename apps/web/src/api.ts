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
