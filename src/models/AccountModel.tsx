// Model for Financial Transactions
export interface AccountModel{
    id: number;
    identifier: string; // GUID that should be uniquely set for this transaction and all repeating occurences
    name: string;
    comment: string;
    createdAt: Date;
    updatedAt: Date;
    user_id: string; // GUID to the user, used as foreign key
}

export type AccountModelArray = AccountModel[];