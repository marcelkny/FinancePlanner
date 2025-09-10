import { IonButton, IonCheckbox, IonIcon, IonItem, IonList } from '@ionic/react';
import { trash } from 'ionicons/icons'; // Import the trash icon
import { FC } from 'react';
import { UserModel, UserModelArray } from '../../models/UserModel';
import './UserList.css';

interface UserListProps {
  users: UserModelArray,
  onUpdateUser: (user: UserModel) => void;
  onDeleteUser: (userId: number) => void;
}

const UserList: FC<UserListProps> = ({ users, onUpdateUser, onDeleteUser }) => {
  const handleCheckboxChange = (user: UserModel) => {
    // Create a new user object with the updated active value
    const updatedUser = { ...user, active: true };
    onUpdateUser(updatedUser);
  };

  return (
    <IonList className="UserList">
      {users.map((user: UserModel) => (
        <IonItem key={user.id}>
          <IonCheckbox
            slot="start"
            aria-label=""
            checked={true}
            onIonChange={() => handleCheckboxChange(user)}
          ></IonCheckbox>
          {user.name}
          <IonButton
            slot="end"
            fill="clear"
            color="danger"
            onClick={() => onDeleteUser(user.id)}
          >
            <IonIcon icon={trash} />
          </IonButton>
        </IonItem>
      ))}
    </IonList>
  )
};

export default UserList;
