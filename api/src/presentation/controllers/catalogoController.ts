import type { Request, Response } from 'express';
import type { GetCatalogListUseCase } from '../../usecases/getCatalogListUseCase';
import type { CreateCatalogItemUseCase } from '../../usecases/createCatalogItemUseCase';

export class CatalogoController {
  constructor(
    private readonly getCatalogListUseCase: GetCatalogListUseCase,
    private readonly createCatalogItemUseCase: CreateCatalogItemUseCase,
  ) {}

  async listCatalogo(_req: Request, res: Response): Promise<Response> {
    try {
      const catalog = await this.getCatalogListUseCase.execute();
      return res.status(200).json(catalog);
    } catch (error) {
      console.error('CatalogoController.listCatalogo failed:', error);
      return res.status(500).json({ error: 'Unable to load catalog data' });
    }
  }

  async createCatalogItem(req: Request, res: Response): Promise<Response> {
    try {
      const { name, description, price } = req.body as {
        name: string;
        description: string;
        price: number;
      };

      const newItem = await this.createCatalogItemUseCase.execute({
        name,
        description: description ?? '',
        price: Number(price),
      });

      return res.status(201).json(newItem);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      console.error('CatalogoController.createCatalogItem failed:', error);
      return res.status(500).json({ error: 'Unable to create catalog item' });
    }
  }
}
