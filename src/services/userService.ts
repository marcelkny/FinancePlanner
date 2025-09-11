export interface IUserService {
    setActiveUser(userId: string): Promise<void>;
    getActiveUser(): Promise<string | undefined>;
    setActiveAccount(accountId: string): Promise<void>;
    getActiveAccount(): Promise<string | undefined>;
    getIsUserAndAccountSet(): Promise<boolean>;
}

export class UserService implements IUserService {
    // set and store active user here with no database to use this as a simple react context
    private activeUser: string | undefined = undefined;
    private activeAccount: string | undefined = undefined;

    constructor() {}

    setActiveUser(userId: string): Promise<void> {
        this.activeUser = userId;
        return Promise.resolve();
    }

    async getActiveUser(): Promise<string | undefined> {
        return this.activeUser;
    }

    setActiveAccount(accountId: string): Promise<void> {
        this.activeAccount = accountId;
        return Promise.resolve();
    }

    async getActiveAccount(): Promise<string | undefined> {
        return this.activeAccount;
    }

    async getIsUserAndAccountSet(): Promise<boolean> {
        return this.activeUser !== undefined && this.activeAccount !== undefined;
    }
}