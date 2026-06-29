import type { CatalogRepository } from '../domain/repositories/catalogRepository';
import type { CatalogItem } from '../domain/entities/catalogItem';

export class GetCatalogItemByIdUseCase {
  constructor(private readonly repository: CatalogRepository) {}

  async execute(id: number): Promise<CatalogItem | null> {
    if (!id || id <= 0) {
      throw new Error('ID inválido');
    }
    return this.repository.getById(id);
  }
}