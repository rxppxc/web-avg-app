import type { CatalogItem } from '../entities/catalogItem';

export interface CatalogRepository {
  getAll(): Promise<CatalogItem[]>;
  getById(id: number): Promise<CatalogItem | null>;
  create(item: Omit<CatalogItem, 'id'>): Promise<CatalogItem>;
  update(item: CatalogItem): Promise<CatalogItem>;
  delete(id: number): Promise<void>;
}