import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { BehaviorSubject } from 'rxjs';
import { platform } from '../App';
import { UserModel, UserModelArray } from '../models/UserModel';
import { IDbVersionService } from '../services/dbVersionService';
import { ISQLiteService } from '../services/sqliteService';
import { UpgradeStatements } from '../upgrades/upgrade.statements';
import { UserService, IUserService } from './databaseservices/UserService';
import { DATABASE } from '../config/config';
import { AccountService } from './databaseservices/AccountService';
import { AccountModel, AccountModelArray } from '../models/AccountModel';
import { findAllByTestId } from '@testing-library/dom';
import { TransactionService } from './databaseservices/TransactionService';
import { TransactionModel, TransactionModelArray } from '../models/TransactionModel';

export interface IStorageService {
  initializeDatabase(): Promise<void>
  getUsers(): Promise<UserModelArray>
  getUserById(id: number): Promise<UserModelArray>
  addUser(user: UserModel): Promise<number>
  updateUserById(id: number, active: boolean): Promise<void>
  setActiveUserById(id: number, active: boolean): Promise<void>;
  setActiveAccountById(id: number, active: boolean): Promise<void>;
  deleteUserById(id: number): Promise<void>
  getDatabaseName(): string
  getDatabaseVersion(): number
};
class StorageService implements IStorageService {
  private userService!: UserService;
  private accountService!: AccountService;
  private transactionService!: TransactionService;
  versionUpgrades = UpgradeStatements;
  loadToVersion = UpgradeStatements[UpgradeStatements.length - 1].toVersion;
  db!: SQLiteDBConnection;
  database: string = DATABASE;
  sqliteServ!: ISQLiteService;
  dbVerServ!: IDbVersionService;
  isInitCompleted = new BehaviorSubject(false);

  constructor(sqliteService: ISQLiteService, dbVersionService: IDbVersionService) {
    this.sqliteServ = sqliteService;
    this.dbVerServ = dbVersionService;
  }
  private isInitialized = false;

  // --- QUEUE ---
  private opQueue: Promise<any> = Promise.resolve();

  private enqueue<T>(fn: () => Promise<T>): Promise<T> {
    this.opQueue = this.opQueue.then(fn)
    return this.opQueue;
  }

  getDatabaseName(): string {
    return this.database;
  }
  getDatabaseVersion(): number {
    return this.loadToVersion;
  }
  async initializeDatabase(): Promise<void> {
    if (this.isInitialized == true) return;

    // create upgrade statements
    try {
      if (platform === 'web') {
        await this.sqliteServ.initWebStore();
      }
      await this.sqliteServ.addUpgradeStatement({
        database: this.database,
        upgrade: this.versionUpgrades
      });

      this.db = await this.sqliteServ.openDatabase(this.database, 0, false);
      // Run migrations manually with error logging
      await this.runAllUpgradeStatements();
      this.db = await this.sqliteServ.openDatabase(this.database, this.loadToVersion, false);
      // Initialize user service
      this.userService = new UserService(this.db, this.sqliteServ, this.database);
      this.accountService = new AccountService(this.db, this.sqliteServ, this.database);
      this.transactionService = new TransactionService(this.db, this.sqliteServ, this.database);

      //let targetVersion = this.loadToVersion;
      const tableExists = await this.db.query("SELECT name FROM sqlite_master WHERE type='table' AND name='sqlite_sequence'");
      if (tableExists.values!.length > 0) {
        const isData = await this.db.query("select * from sqlite_sequence");
        if (isData.values!.length === 0) {
          //
        }
      }

      this.dbVerServ.setDbVersion(this.database, this.loadToVersion);
      if (platform === 'web') {
        await this.sqliteServ.saveToStore(this.database);
      }
      this.isInitCompleted.next(true);
      this.isInitialized = true
    } catch (error: any) {
      const msg = error.message ? error.message : error;
      throw new Error(`storageService.initializeDatabase: ${msg}`);
    }
  }

  /**
 * Run all upgrade statements step by step and log failures clearly
 */
  private async runAllUpgradeStatements(): Promise<void> {
    for (const upgrade of this.versionUpgrades) {
      const { fromVersion, toVersion, statements } = upgrade;

      for (const sql of statements) {
        try {
          await this.db.execute(sql);
        } catch (err: any) {
          console.error(
            `❌ Migration failed (${fromVersion} → ${toVersion}):\n${sql}\nError: ${err.message || err
            }`
          );
          throw err; // stop so you see the error immediately
        }
      }
    }
  }

  // USER METHODS
  async getUsers(): Promise<UserModelArray> {
    if (!this.userService) {
      await this.initializeDatabase();
    }
    return this.enqueue(() => this.userService.getUsers());
  }
  async getUserById(id: number): Promise<UserModelArray> {
    return this.enqueue(() =>this.userService.getUserById(id));
  }
  async addUser(user: UserModel): Promise<number> {
    return this.enqueue(() =>this.userService.addUser(user));
  }
  async updateUserById(id: number, active: boolean): Promise<void> {
    return this.enqueue(() =>this.userService.updateUserById(id, active));
  }
  async setActiveUserById(id: number, active: boolean): Promise<void> {
    return this.enqueue(() =>this.userService.setActiveUserById(id, active));
  }
  async deleteUserById(id: number): Promise<void> {
    return this.enqueue(() =>this.userService.deleteUserById(id));
  }


  // ACCOUNT METHODS
  async getAccounts(): Promise<AccountModelArray> {
    if (!this.accountService) {
      await this.initializeDatabase();
    }
    return this.enqueue(() =>this.accountService.getAccounts());
  }
  async addAccount(account: AccountModel): Promise<number> {
    return this.enqueue(() =>this.accountService.addAccount(account));
  }
  async updateAccountById(id: number, active: number): Promise<void> {
    return this.enqueue(() =>this.accountService.updateAccountById(id, active));
  }
  async setActiveAccountById(id: number, active: boolean): Promise<void> {
    return this.enqueue(() =>this.accountService.setActiveAccountById(id, active));
  }
  async removeActiveFromAccounts(): Promise<void> {
    return this.enqueue(() =>this.accountService.removeActiveFromAccounts());
  }
  async deleteAccountById(id: number): Promise<void> {
    return this.enqueue(() =>this.accountService.deleteAccountById(id));
  }


  // TRANSACTION METHODS
  async getTransactions(): Promise<TransactionModelArray> {
    if (!this.transactionService) {
      await this.initializeDatabase();
    }
    return this.enqueue(() => this.transactionService.getTransactions());
  }
  async getTransactionById(id: number): Promise<TransactionModelArray> {
    return this.enqueue(() => this.transactionService.getTransactionById(id));
  }
  async addTransaction(transaction: TransactionModel): Promise<number> {
    return this.enqueue(() => this.transactionService.addTransaction(transaction));
  }
  async deleteTransactionById(id: number): Promise<void> {
    return this.enqueue(() => this.transactionService.deleteTransactionById(id));
  }

}
export default StorageService;
