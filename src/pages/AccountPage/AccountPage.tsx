import { Toast } from '@capacitor/toast';
import {
  IonCard,
  IonContent,
  IonFooter,
  IonHeader, IonPage
} from '@ionic/react';
import { useContext, useEffect, useState } from 'react';
import { StorageServiceContext } from '../../App';
import MainFooterToolbar from '../../components/Layout/MainFooterToolbar';
import MainHeaderToolbar from '../../components/Layout/MainHeaderToolbar';
import AccountList from '../../components/lists/AccountList/AccountList';
import { AccountModelArray } from '../../models/AccountModel';
import './AccountPage.css';
import AccountForm, { AccountFormModel } from '../../components/forms/AccountForm/AccountForm';

const AccountsPage: React.FC = () => {
  const [accounts, setAccounts] = useState<AccountModelArray>([]);
  const storageServ = useContext(StorageServiceContext);

  // Fetch accounts from storageService
  const getAccounts = async () => {
    try {
      const fetchedAccounts = await storageServ.getAccounts();
      console.log('Fetched accounts:', fetchedAccounts);
      setAccounts(fetchedAccounts);
    } catch (error) {
      const msg = `Error fetching account data: ${error}`;
      console.error(msg);
      Toast.show({
        text: `${msg}`,
        duration: 'long'
      });
    }
  };

  useEffect(() => {
    getAccounts();
  }, []);

  const handleAddAccount = async (newAccount: AccountFormModel) => {
    const newAddedAccount = await storageServ.addAccount({
      id: 0,
      identifier: newAccount.identifier, // Will be set in the service
      name: newAccount.name,
      comment: newAccount.comment,
      createdAt: new Date(),
      updatedAt: new Date(),
      user_id: newAccount.user_id // To be set properly
    });
    console.log('New account added with ID:', newAddedAccount);
    await getAccounts(); // Refresh the account list
  };
  const handleUpdateAccount = async (newAccount: AccountFormModel) => {
  };
  const handleDeleteAccount = async (accountId: number) => {
    await storageServ.deleteAccountById(accountId.toString());
    await getAccounts(); // Refresh the account list
  };


  return (
    <IonPage>
      <IonHeader>
        <MainHeaderToolbar title='Accounts' backButtonHref='/home' backButtonText='Start' />
      </IonHeader>
      <IonContent>

        <div>
          <IonCard style={{ padding: '16px', paddingBottom: '0px', marginBottom: '30px' }}>
            <h1>Neuen Account anlegen</h1>
            <AccountForm onAddAccount={handleAddAccount} />
          </IonCard>
          <IonCard style={{ padding: '16px' }}>
            <h2>Accounts</h2>
            <AccountList accounts={accounts} onUpdateAccount={handleUpdateAccount}
              onDeleteAccount={handleDeleteAccount} />
          </IonCard>
        </div>

      </IonContent>
      <IonFooter>
        <MainFooterToolbar />
      </IonFooter>
    </IonPage>
  );
};

export default AccountsPage;
