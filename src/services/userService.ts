export interface IUserService {
    setActiveUser(userId: number): Promise<void>;
    getActiveUser(): Promise<number | undefined>;
    setActiveAccount(accountId: number): Promise<void>;
    getActiveAccount(): Promise<number | undefined>;
    getIsUserAndAccountSet(): Promise<boolean>;
}

export class UserService implements IUserService {
    // set and store active user here with no database to use this as a simple react context
    private activeUser: number | undefined = undefined;
    private activeAccount: number | undefined = undefined;

    constructor() {}

    setActiveUser(userId: number): Promise<void> {
        this.activeUser = userId;
        return Promise.resolve();
    }

    async getActiveUser(): Promise<number | undefined> {
        return this.activeUser;
    }

    setActiveAccount(accountId: number): Promise<void> {
        this.activeAccount = accountId;
        return Promise.resolve();
    }

    async getActiveAccount(): Promise<number | undefined> {
        return this.activeAccount;
    }

    async getIsUserAndAccountSet(): Promise<boolean> {
        return this.activeUser !== undefined && this.activeAccount !== undefined;
    }
}