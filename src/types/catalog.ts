export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: Pick<CatalogCategory, "id" | "name" | "slug">;
  scentProfile: string;
  size: string;
  imageUrl: string;
  images: string[];
  notes: {
    top: string;
    heart: string;
    base: string;
  } | null;
  usageInstructions: string | null;
  ritual: string | null;
  isFeatured: boolean;
  isBestSeller: boolean;
  stock: number;
}

export interface CatalogFilters {
  scentProfiles: Array<{
    slug: string;
    name: string;
  }>;
}

export interface ProductListResponse {
  items: CatalogProduct[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductQuery {
  category?: string;
  scentProfile?: string;
  search?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
}
