import { Router } from 'express';
import type { CatalogoController } from '../controllers/catalogoController';

export default function catalogoRoutes(controller: CatalogoController): Router {
  const router = Router();
  router.get('/', controller.listCatalogo.bind(controller));
  router.post('/', controller.createCatalogItem.bind(controller));
  router.put('/:id', controller.updateCatalogItem.bind(controller));
  router.delete('/:id', controller.deleteCatalogItem.bind(controller));
  return router;
}
