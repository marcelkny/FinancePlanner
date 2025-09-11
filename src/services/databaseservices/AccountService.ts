import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { AccountModel, AccountModelArray } from '../../models/AccountModel';
import { platform } from '../../App';
import { ISQLiteService } from '../sqliteService';

export interface IAccountService {
  getAccounts(): Promise<AccountModelArray>;
  addAccount(account: AccountModel): Promise<number>;
  updateAccountById(id: string, active: number): Promise<void>;
  deleteAccountById(id: string): Promise<void>;
}

export class AccountService implements IAccountService {
  constructor(
    private db: SQLiteDBConnection,
    private sqliteServ: ISQLiteService,
    private database: string
  ) {}

  async getAccounts(): Promise<AccountModelArray> {
    const queryResult = await this.db.query('SELECT * FROM accounts;');
    return queryResult.values as AccountModelArray;
  }

  async addAccount(account: AccountModel): Promise<number> {
    const sql = `INSERT INTO accounts (name, identifier, comment, createdAt, updatedAt, user_id) VALUES (?, ?, ?, ?, ?, ?);`;
    const res = await this.db.run(sql, [
      account.name,
      account.identifier,
      account.comment,
      new Date(account.createdAt).toISOString(),
      new Date(account.updatedAt).toISOString(),
      account.user_id
    ]);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }

    if (res.changes?.lastId !== undefined && res.changes.lastId > 0) {
      return res.changes.lastId;
    }
    throw new Error(`accountService.addAccount: lastId not returned`);
  }

  async updateAccountById(id: string, active: number): Promise<void> {
    const sql = `UPDATE accounts SET active=${active} WHERE id=${id}`;
    await this.db.run(sql);
    
    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }

  async deleteAccountById(id: string): Promise<void> {
    const sql = `DELETE FROM accounts WHERE id=${id}`;
    await this.db.run(sql);
    
    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }
}