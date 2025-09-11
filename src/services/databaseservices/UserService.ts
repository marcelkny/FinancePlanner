import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { UserModel, UserModelArray } from '../../models/UserModel';
import { platform } from '../../App';
import { ISQLiteService } from '../sqliteService';

export interface IUserService {
  getUsers(): Promise<UserModelArray>;
  addUser(user: UserModel): Promise<number>;
  updateUserById(id: string, active: number): Promise<void>;
  deleteUserById(id: string): Promise<void>;
}

export class UserService implements IUserService {
  constructor(
    private db: SQLiteDBConnection,
    private sqliteServ: ISQLiteService,
    private database: string
  ) {}

  async getUsers(): Promise<UserModelArray> {
    const queryResult = await this.db.query('SELECT * FROM users;');
    return queryResult.values as UserModelArray;
  }
    async getUserByIdentifier(identifier: string): Promise<UserModelArray> {
      const sql = 'SELECT * FROM users WHERE identifier = ?;';
    const queryResult = await this.db.query(sql, [identifier]);
    return queryResult.values as UserModelArray;
  }

  async addUser(user: UserModel): Promise<number> {
    const sql = `INSERT INTO users (name, identifier, email, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?);`;
    const res = await this.db.run(sql, [
      user.name,
      user.identifier,
      user.email,
      new Date(user.createdAt).toISOString(),
      new Date(user.updatedAt).toISOString()
    ]);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }

    if (res.changes?.lastId !== undefined && res.changes.lastId > 0) {
      return res.changes.lastId;
    }
    throw new Error(`userService.addUser: lastId not returned`);
  }

  async updateUserById(id: string, active: number): Promise<void> {
    const sql = `UPDATE users SET active=${active} WHERE id=${id}`;
    await this.db.run(sql);
    
    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }

  async deleteUserById(id: string): Promise<void> {
    const sql = `DELETE FROM users WHERE id=${id}`;
    await this.db.run(sql);
    
    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }
}