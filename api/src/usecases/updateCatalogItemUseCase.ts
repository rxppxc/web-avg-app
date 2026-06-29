import type { CatalogRepository } from '../domain/repositories/catalogRepository';
import type { CatalogItem } from '../domain/entities/catalogItem';

export interface UpdateCatalogItemInput {
  id: number;
  name: string;
  description: string;
  price: number;
}

export class UpdateCatalogItemUseCase {
  constructor(private readonly repository: CatalogRepository) {}

  async execute(input: UpdateCatalogItemInput): Promise<CatalogItem> {
    if (!input.id || input.id <= 0) {
      throw new Error('ID inválido');
    }
    if (!input.name || input.name.trim() === '') {
      throw new Error('El nombre es requerido');
    }
    if (input.price < 0) {
      throw new Error('El precio no puede ser negativo');
    }
    return this.repository.update(input);
  }
}