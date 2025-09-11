// Model for Financial Transactions
export interface TransactionModel{
    id: number;
    identifier: string; // GUID that should be uniquely set for this transaction and all repeating occurences
    name: string;
    amount: number; // amount of the transaction, set to 2 decimal digits
    type: string; // deposit or withdrawal
    comment: string;
    repeating: string; // flag (none, monthly, quaterly, yearly)
    createdAt: Date;
    updatedAt: Date;
    account_id: string; // GUID to the account (banking account, cash) the transaction is going to, used as foreign key 
    user_id: string; // GUID to the user, used as foreign key
}

export type TransactionModelArray = TransactionModel[];