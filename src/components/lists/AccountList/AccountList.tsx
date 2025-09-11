import { IonButton, IonCheckbox, IonIcon, IonItem, IonLabel, IonList } from '@ionic/react';
import { trash } from 'ionicons/icons'; // Import the trash icon
import { FC, useContext, useEffect, useState } from 'react';
import { AccountModel, AccountModelArray } from '../../../models/AccountModel';
import './AccountList.css';
import { StorageServiceContext, UserServiceContext } from '../../../App';

interface AccountListProps {
  accounts: AccountModelArray,
  onDeleteAccount?: (accountId: number) => void;
}

const AccountList: FC<AccountListProps> = ({ accounts, onDeleteAccount }) => {
  const userService = useContext(UserServiceContext);
  const storageServ = useContext(StorageServiceContext);
  const [activeAccount, setActiveAccount] = useState<AccountModel>();

  const setCurrentActiveAccount = async () => {
      const accountList = await storageServ.getAccounts();
      for (const accountItem of accountList) {
        if (accountItem.isactive === true) {
          setActiveAccount(accountItem);
        }
      }
    }

  const handleChangeActiveAccount = async (account: AccountModel) => {
    await userService.setActiveAccount(account.id);
    await storageServ.removeActiveFromAccounts();
    await storageServ.setActiveAccountById(account.id, true);

    setActiveAccount(account);
  }

  useEffect(() => {
    setCurrentActiveAccount();
  }, [])
  return (
    <IonList className="AccountList"  style={{"background":"transparent"}}>
          {accounts.map((account: AccountModel) => (
            <IonItem key={account.id} style={{"marginBottom":"5px", "background":"transparent"}} onClick={()=> handleChangeActiveAccount(account)}>
              <IonCheckbox
                disabled={true}
                slot="start"
                aria-label=""
                checked={activeAccount?.id === account.id}
              ></IonCheckbox>
              <IonLabel>{account.name}</IonLabel>
              {onDeleteAccount && 
              <IonButton
                slot="end"
                fill="clear"
                color="danger"
                onClick={() => onDeleteAccount(account.id)}
              >
                <IonIcon icon={trash}/>
              </IonButton>}
            </IonItem>
          ))}
        </IonList>
  )
};

export default AccountList;
