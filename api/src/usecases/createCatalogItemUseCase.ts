import type { CatalogRepository } from '../domain/repositories/catalogRepository';
import type { CatalogItem } from '../domain/entities/catalogItem';

export interface CreateCatalogItemInput {
  name: string;
  description: string;
  price: number;
}

export class CreateCatalogItemUseCase {
  constructor(private readonly repository: CatalogRepository) {}

  async execute(input: CreateCatalogItemInput): Promise<CatalogItem> {
    if (!input.name || input.name.trim() === '') {
      throw new Error('El nombre del item es requerido');
    }
    if (input.price < 0) {
      throw new Error('El precio no puede ser negativo');
    }

    return this.repository.create({
      name: input.name.trim(),
      description: input.description?.trim() ?? '',
      price: input.price,
    });
  }
}
