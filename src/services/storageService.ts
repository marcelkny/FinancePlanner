import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { BehaviorSubject } from 'rxjs';
import { platform } from '../App';
import { UserModel, UserModelArray } from '../models/UserModel';
import { IDbVersionService } from '../services/dbVersionService';
import { ISQLiteService } from '../services/sqliteService';
import { UpgradeStatements } from '../upgrades/upgrade.statements';
import { UserService, IUserService } from './databaseservices/UserService';
import { DATABASE } from '../config/config';

export interface IStorageService {
  initializeDatabase(): Promise<void>
  getUsers(): Promise<UserModelArray>
  addUser(user: UserModel): Promise<number>
  updateUserById(id: string, active: number): Promise<void>
  deleteUserById(id: string): Promise<void>
  getDatabaseName(): string
  getDatabaseVersion(): number
};
class StorageService implements IStorageService {
  private userService!: UserService;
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

  getDatabaseName(): string {
    return this.database;
  }
  getDatabaseVersion(): number {
    return this.loadToVersion;
  }
  async initializeDatabase(): Promise<void> {
    // create upgrade statements
    try {
      if (platform === 'web') {
        await this.sqliteServ.initWebStore();
      }
      await this.sqliteServ.addUpgradeStatement({
        database: this.database,
        upgrade: this.versionUpgrades
      });
      
      this.db = await this.sqliteServ.openDatabase(this.database, this.loadToVersion, false);
      // Initialize user service
      this.userService = new UserService(this.db, this.sqliteServ, this.database);
      const isData = await this.db.query("select * from sqlite_sequence");
      if (isData.values!.length === 0) {
        // create database initial users if any

      }

      this.dbVerServ.setDbVersion(this.database, this.loadToVersion);
      if (platform === 'web') {
        await this.sqliteServ.saveToStore(this.database);
      }
      this.isInitCompleted.next(true);
    } catch (error: any) {
      const msg = error.message ? error.message : error;
      throw new Error(`storageService.initializeDatabase: ${msg}`);
    }
  }
  // Delegate user methods to userService
  async getUsers(): Promise<UserModelArray> {
    if (!this.userService) {
      await this.initializeDatabase();
    }
    return this.userService.getUsers();
  }

  async addUser(user: UserModel): Promise<number> {
    return this.userService.addUser(user);
  }

  async updateUserById(id: string, active: number): Promise<void> {
    return this.userService.updateUserById(id, active);
  }

  async deleteUserById(id: string): Promise<void> {
    return this.userService.deleteUserById(id);
  }

}
export default StorageService;
