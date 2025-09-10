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
import UserForm, { UserFormModel } from '../../components/UserForm/UserForm';
import UserList from '../../components/UserList/UserList';
import { UserModelArray } from '../../models/UserModel';
import './UsersPage.css';

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<UserModelArray>([]);
  const storageServ = useContext(StorageServiceContext);

  // Fetch users from storageService
  const getUsers = async () => {
    try {
      const fetchedUsers = await storageServ.getUsers();
      console.log('Fetched users:', fetchedUsers);
      setUsers(fetchedUsers);
    } catch (error) {
      const msg = `Error fetching user data: ${error}`;
      console.error(msg);
      Toast.show({
        text: `${msg}`,
        duration: 'long'
      });
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleAddUser = async (newUser: UserFormModel) => {
    const newAddedUser = await storageServ.addUser({
      id: 0,
      identifier: newUser.identifier, // Will be set in the service
      name: newUser.name,
      email: newUser.email,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('New user added with ID:', newAddedUser);
    await getUsers(); // Refresh the user list
  };
  const handleUpdateUser = async (newUser: UserFormModel) => {
  };
  const handleDeleteUser = async (userId: number) => {
    await storageServ.deleteUserById(userId.toString());
    await getUsers(); // Refresh the user list
  };


  return (
    <IonPage>
      <IonHeader>
        <MainHeaderToolbar title='Benutzer' backButtonHref='/home' backButtonText='Start' />
      </IonHeader>
      <IonContent>

        <div>
          <IonCard style={{ padding: '16px', paddingBottom: '0px', marginBottom: '30px' }}>
            <h1>Neuen Benutzer anlegen</h1>
            <UserForm onAddUser={handleAddUser} />
          </IonCard>
          <IonCard style={{ padding: '16px' }}>
            <h2>Benutzer</h2>
            <UserList users={users} onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser} />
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
