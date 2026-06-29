import type { CatalogRepository } from '../domain/repositories/catalogRepository';

export class DeleteCatalogItemUseCase {
  constructor(private readonly repository: CatalogRepository) {}

  async execute(id: number): Promise<void> {
    if (!id || id <= 0) {
      throw new Error('ID inválido');
    }
    await this.repository.delete(id);
  }
}