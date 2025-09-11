import { IonButton, IonCheckbox, IonIcon, IonItem, IonList } from '@ionic/react';
import { trash } from 'ionicons/icons'; // Import the trash icon
import { FC } from 'react';
import { AccountModel, AccountModelArray } from '../../../models/AccountModel';
import './AccountList.css';

interface AccountListProps {
  accounts: AccountModelArray,
  onUpdateAccount: (account: AccountModel) => void;
  onDeleteAccount: (accountId: number) => void;
}

const AccountList: FC<AccountListProps> = ({ accounts, onUpdateAccount, onDeleteAccount }) => {
  const handleCheckboxChange = (account: AccountModel) => {
    // Create a new account object with the updated active value
    const updatedAccount = { ...account, active: true };
    onUpdateAccount(updatedAccount);
  };

  return (
    <IonList className="AccountList">
      {accounts.map((account: AccountModel) => (
        <IonItem key={account.id}>
          <IonCheckbox
            slot="start"
            aria-label=""
            checked={true}
            onIonChange={() => handleCheckboxChange(account)}
          ></IonCheckbox>
          {account.name}
          <IonButton
            slot="end"
            fill="clear"
            color="danger"
            onClick={() => onDeleteAccount(account.id)}
          >
            <IonIcon icon={trash} />
          </IonButton>
        </IonItem>
      ))}
    </IonList>
  )
};

export default AccountList;
