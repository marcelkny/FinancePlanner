import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { UserModel, UserModelArray } from '../../models/UserModel';
import { platform } from '../../App';
import { ISQLiteService } from '../sqliteService';

export interface IUserService {
  getUsers(): Promise<UserModelArray>;
  addUser(user: UserModel): Promise<number>;
  updateUserById(id: number, active: boolean): Promise<void>;
  setActiveUserById(id: number, active: boolean): Promise<void>;
  deleteUserById(id: number): Promise<void>;
}

export class UserService implements IUserService {
  constructor(
    private db: SQLiteDBConnection,
    private sqliteServ: ISQLiteService,
    private database: string
  ) { }

  async getUsers(): Promise<UserModelArray> {
    try {
      const queryResult = (await this.db.query('SELECT * FROM users;')).values as UserModelArray;
      for (const user of queryResult) {
        user.isactive = user.isactive ? true : false;
      }

      return queryResult;
    } catch (error) {
      console.error("Error in UserService.getUsers:", error);
      return []; // Return an empty array or handle the error as needed
    }
  }
  async getUserById(id: number): Promise<UserModelArray> {
    const sql = 'SELECT * FROM users WHERE id = ?;';
    const queryResult = await this.db.query(sql, [id]);
    return queryResult.values as UserModelArray;
  }

  async addUser(user: UserModel): Promise<number> {
    const sql = `INSERT INTO users (name, identifier, email, createdAt, updatedAt, isactive) VALUES (?, ?, ?, ?, ?,?);`;
    const res = await this.db.run(sql, [
      user.name,
      user.identifier,
      user.email,
      new Date(user.createdAt).toISOString(),
      new Date(user.updatedAt).toISOString(),
      user.isactive === true ? 1 : 0
    ]);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }

    if (res.changes?.lastId !== undefined && res.changes.lastId > 0) {
      return res.changes.lastId;
    }
    throw new Error(`userService.addUser: lastId not returned`);
  }

  async updateUserById(id: number, active: boolean): Promise<void> {
    const sql = `UPDATE users SET isactive=${active} WHERE id=${id}`;
    await this.db.run(sql);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }
  async setActiveUserById(id: number, active: boolean): Promise<void> {
    const sql1 = `UPDATE users SET isactive=${false} WHERE NOT id=${id}`;
    await this.db.run(sql1);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
    const sql2 = `UPDATE users SET isactive=${active} WHERE id=${id}`;
    await this.db.run(sql2);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }

  async deleteUserById(id: number): Promise<void> {
    const sql = `DELETE FROM users WHERE id=${id}`;
    await this.db.run(sql);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }
}