export const UpgradeStatements = [
    {
        fromVersion: 0,
        toVersion: 1,
        statements: [
            // add users table
            `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        identifier TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        createdAt DATE NOT NULL,
        updatedAt DATE NOT NULL,
        isactive BOOLEAN NOT NULL
        );`,
            // add accounts table
            `CREATE TABLE IF NOT EXISTS accounts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        identifier TEXT NOT NULL,
        name TEXT NOT NULL,
        comment TEXT NOT NULL,
        createdAt DATE NOT NULL,
        updatedAt DATE NOT NULL,
        user_id INTEGER NOT NULL,
        isactive BOOLEAN NOT NULL
        );`,
            // add transactions table
            `CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        identifier TEXT NOT NULL,
        name TEXT NOT NULL,
        amount DOUBLE NOT NULL,
        type TEXT NOT NULL,
        comment TEXT NOT NULL,
        repeating TEXT NOT NULL,
        account_id INTEGER NOT NULL,
        createdAt DATE NOT NULL,
        updatedAt DATE NOT NULL,
        user_id INTEGER NOT NULL
        );`
        ]
    },
    /* add new statements below for next database version when required*/
    /*
    {
    toVersion: 2,
    statements: [
        `ALTER TABLE users ADD COLUMN email TEXT;`,
    ]
    },
    */
]
