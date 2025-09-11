import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { AccountModel, AccountModelArray } from '../../models/AccountModel';
import { platform } from '../../App';
import { ISQLiteService } from '../sqliteService';

export interface IAccountService {
  getAccounts(): Promise<AccountModelArray>;
  addAccount(account: AccountModel): Promise<number>;
  updateAccountById(id: number, active: number): Promise<void>;
  deleteAccountById(id: number): Promise<void>;
}

export class AccountService implements IAccountService {
  constructor(
    private db: SQLiteDBConnection,
    private sqliteServ: ISQLiteService,
    private database: string,

  ) { }
  private isSettingActive = false;
  async getAccounts(): Promise<AccountModelArray> {
    const queryResult = (await this.db.query('SELECT * FROM accounts;')).values as AccountModelArray;;
    for (const account of queryResult) {
      account.isactive = account.isactive ? true : false;
    }
    return queryResult;
  }

  async addAccount(account: AccountModel): Promise<number> {
    const sql = `INSERT INTO accounts (name, identifier, comment, createdAt, updatedAt, user_id, isactive) VALUES (?, ?, ?, ?, ?, ?,?);`;
    const res = await this.db.run(sql, [
      account.name,
      account.identifier,
      account.comment,
      new Date(account.createdAt).toISOString(),
      new Date(account.updatedAt).toISOString(),
      account.user_id,
      account.isactive ? 1 : 0
    ]);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }

    if (res.changes?.lastId !== undefined && res.changes.lastId > 0) {
      return res.changes.lastId;
    }
    throw new Error(`accountService.addAccount: lastId not returned`);
  }

  async updateAccountById(id: number, active: number): Promise<void> {
    const sql = `UPDATE accounts SET active=${active} WHERE id=${id}`;
    await this.db.run(sql);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }

  async removeActiveFromAccounts(): Promise<void>{
    if (this.isSettingActive) {
      console.warn("⚠️ setActiveAccountById skipped: already running");
      return;
    }
    this.isSettingActive = true;
    try {
      await this.db.run(`UPDATE accounts SET isactive=0`);
      if (platform === 'web') {
        await this.sqliteServ.saveToStore(this.database);
      }
    } catch (err) {
      console.error(err)
      throw err;
    } finally {
      this.isSettingActive = false;
    }
  }

  async setActiveAccountById(id: number, active: boolean): Promise<void> {
    if (this.isSettingActive) {
      console.warn("⚠️ setActiveAccountById skipped: already running");
      return;
    }
    this.isSettingActive = true;
    try {
      
      await this.db.run(`UPDATE accounts SET isactive=${active ? 1 : 0} WHERE id=${id}`);

      if (platform === 'web') {
        await this.sqliteServ.saveToStore(this.database);
      }
    } catch (err) {
      console.error(err)
      throw err;
    } finally {
      this.isSettingActive = false;
    }
  }

  async deleteAccountById(id: number): Promise<void> {
    const sql = `DELETE FROM accounts WHERE id=${id}`;
    try {
      await this.db.run(sql);

      if (platform === 'web') {
        await this.sqliteServ.saveToStore(this.database);
      }
    } catch (err) {
      console.error("Error deleting account:", err);
      throw err;
    }
  }
}