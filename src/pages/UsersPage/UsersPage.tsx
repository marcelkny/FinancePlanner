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
import UserForm, { UserFormModel } from '../../components/forms/UserForm/UserForm';
import UserList from '../../components/lists/UserList/UserList';
import { UserModelArray } from '../../models/UserModel';
import './UsersPage.css';

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<UserModelArray>([]);
  const storageServ = useContext(StorageServiceContext);

  // Fetch users from storageService
  const getUsers = async () => {
    try {
      const fetchedUsers = await storageServ.getUsers();
      setUsers(fetchedUsers);

      const testUser = await storageServ.getUserById(fetchedUsers[0]?.id || 0);
    } catch (error) {
      const msg = `Error fetching user data: ${error}`;
      console.error(msg);
      Toast.show({
        text: `${msg}`,
        duration: 'long'
      });
    }
  };

  const handleDeleteUser = async (userId: number) => {
    await storageServ.deleteUserById(userId);
    await getUsers(); // Refresh the user list
  };

  useEffect(() => {
    getUsers();
  }, []);




  return (
    <IonPage>
      <IonHeader>
        <MainHeaderToolbar title='Benutzer' backButtonHref='/home' backButtonText='Start' />
      </IonHeader>
      <IonContent>

        <div>
          <IonCard style={{ padding: '16px', paddingBottom: '0px', marginBottom: '30px' }}>
            <h1>Neuen Benutzer anlegen</h1>
            <UserForm getUsers={getUsers} />
          </IonCard>
          <IonCard style={{ padding: '16px' }}>
            <h2>Benutzer</h2>
            <UserList users={users} onDeleteUser={handleDeleteUser} />
          </IonCard>
        </div>

      </IonContent>
      <IonFooter>
        <MainFooterToolbar />
      </IonFooter>
    </IonPage>
  );
};

export default UsersPage;
