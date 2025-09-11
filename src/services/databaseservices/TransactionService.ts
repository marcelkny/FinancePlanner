import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { TransactionModel, TransactionModelArray } from '../../models/TransactionModel';
import { platform } from '../../App';
import { ISQLiteService } from '../sqliteService';

export interface ITransactionService {
  getTransactions(): Promise<TransactionModelArray>;
  getTransactionById(id: number): Promise<TransactionModelArray>;
  addTransaction(transaction: TransactionModel): Promise<number>;
  deleteTransactionById(id: number): Promise<void>;
}

export class TransactionService implements ITransactionService {
  constructor(
    private db: SQLiteDBConnection,
    private sqliteServ: ISQLiteService,
    private database: string
  ) { }

  async getTransactions(): Promise<TransactionModelArray> {
    try {
      const queryResult = (await this.db.query('SELECT * FROM transactions;')).values as TransactionModelArray;
      return queryResult;
    } catch (error) {
      console.error("Error in TransactionService.getTransactions:", error);
      return []; // Return an empty array or handle the error as needed
    }
  }
  async getTransactionById(id: number): Promise<TransactionModelArray> {
    const sql = 'SELECT * FROM transactions WHERE id = ?;';
    const queryResult = await this.db.query(sql, [id]);
    return queryResult.values as TransactionModelArray;
  }

  async addTransaction(transaction: TransactionModel): Promise<number> {
    const sql = `INSERT INTO transactions (
                      name, 
                      identifier, 
                      amount, 
                      type, 
                      comment, 
                      repeating, 
                      account_id, 
                      user_id, 
                      createdAt, 
                      updatedAt
                      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`;
    const res = await this.db.run(sql, [
      transaction.name,
      transaction.identifier,
      transaction.amount,
      transaction.type,
      transaction.comment,
      transaction.repeating,
      transaction.account_id,
      transaction.user_id,
      new Date(transaction.createdAt).toISOString(),
      new Date(transaction.updatedAt).toISOString()
    ]);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }

    if (res.changes?.lastId !== undefined && res.changes.lastId > 0) {
      return res.changes.lastId;
    }
    throw new Error(`transactionService.addTransaction: lastId not returned`);
  }

  async deleteTransactionById(id: number): Promise<void> {
    const sql = `DELETE FROM transactions WHERE id=${id}`;
    await this.db.run(sql);

    if (platform === 'web') {
      await this.sqliteServ.saveToStore(this.database);
    }
  }
}