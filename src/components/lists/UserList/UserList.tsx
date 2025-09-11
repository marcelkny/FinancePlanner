import { IonButton, IonCheckbox, IonIcon, IonItem, IonList } from '@ionic/react';
import { trash } from 'ionicons/icons'; // Import the trash icon
import { FC, useContext, useEffect, useState } from 'react';
import { UserModel, UserModelArray } from '../../../models/UserModel';
import './UserList.css';
import { StorageServiceContext, UserServiceContext } from '../../../App';

interface UserListProps {
  users: UserModelArray,
  onDeleteUser?: (userId: number) => void;
}

const UserList: FC<UserListProps> = ({ users, onDeleteUser }) => {
  const userService = useContext(UserServiceContext);
  const storageServ = useContext(StorageServiceContext);
  const [activeUser, setActiveUser] = useState<UserModel>();

  const handleChangeActiveUser = async(user: UserModel)=>{
    await userService.setActiveUser(user.identifier);
    setActiveUser(user);
  }



  useEffect(() => {
    const setCurrentActiveUser = async () => {
      const activeUserIdentifier = await userService.getActiveUser();
      if (activeUserIdentifier) {
        const userArray = await storageServ.getUsersByIdentifier(activeUserIdentifier);
        setActiveUser(userArray[0]);
      }
    }
    setCurrentActiveUser();
  }, [])

  return (
    <IonList className="UserList">
      {users.map((user: UserModel) => (
        <IonItem key={user.id} onClick={()=> handleChangeActiveUser(user)}>
          <IonCheckbox
            disabled={true}
            slot="start"
            aria-label=""
            checked={activeUser?.id === user.id}
          ></IonCheckbox>
          {user.name}
          {onDeleteUser && <IonButton
            slot="end"
            fill="clear"
            color="danger"
            onClick={() => onDeleteUser(user.id)}
          >
            <IonIcon icon={trash} />
          </IonButton>}
        </IonItem>
      ))}
    </IonList>
  )
};

export default UserList;
