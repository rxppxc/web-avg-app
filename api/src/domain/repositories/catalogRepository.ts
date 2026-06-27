import type { CatalogItem } from '../entities/catalogItem';

export interface CatalogRepository {
  getAll(): Promise<CatalogItem[]>;
  create(item: Omit<CatalogItem, 'id'>): Promise<CatalogItem>;
}
