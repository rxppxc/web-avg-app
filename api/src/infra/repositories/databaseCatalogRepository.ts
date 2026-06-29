import type { Connection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import type { CatalogItem } from '../../domain/entities/catalogItem';
import type { CatalogRepository } from '../../domain/repositories/catalogRepository';

export class DatabaseCatalogRepository implements CatalogRepository {
  constructor(private readonly connection: Connection) {}

  async getAll(): Promise<CatalogItem[]> {
    const [rows] = await this.connection.query<RowDataPacket[]>(
      'SELECT id, name, description, price FROM catalog ORDER BY id ASC',
    );
    return rows.map((item) => ({
      id: Number(item.id),
      name: String(item.name),
      description: String(item.description),
      price: Number(item.price),
    }));
  }

  async getById(id: number): Promise<CatalogItem | null> {
    const [rows] = await this.connection.query<RowDataPacket[]>(
      'SELECT id, name, description, price FROM catalog WHERE id = ?',
      [id],
    );
    const row = rows[0];
    if (!row) return null;
    return {
      id: Number(row.id),
      name: String(row.name),
      description: String(row.description),
      price: Number(row.price),
    };
  }

  async create(item: Omit<CatalogItem, 'id'>): Promise<CatalogItem> {
    const [result] = await this.connection.execute<ResultSetHeader>(
      'INSERT INTO catalog (name, description, price) VALUES (?, ?, ?)',
      [item.name, item.description, item.price],
    );
    return {
      id: result.insertId,
      name: item.name,
      description: item.description,
      price: item.price,
    };
  }

  async update(item: CatalogItem): Promise<CatalogItem> {
    await this.connection.execute(
      'UPDATE catalog SET name = ?, description = ?, price = ? WHERE id = ?',
      [item.name, item.description, item.price, item.id],
    );
    return item;
  }
}