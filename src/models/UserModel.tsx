// Model for Financial Transactions
export interface UserModel{
    id: number;
    identifier: string; // GUID that should be uniquely set for this transaction and all repeating occurences
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    isactive: boolean;
}

export type UserModelArray = UserModel[];