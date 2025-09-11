import { IonButton, IonCheckbox, IonIcon, IonItem, IonLabel, IonList } from '@ionic/react';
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
    await userService.setActiveUser(user.id);
    await storageServ.setActiveUserById(user.id, true);
    setActiveUser(user);
  }



  useEffect(() => {
    const setCurrentActiveUser = async () => {
      const userList = await storageServ.getUsers();
      for(const userItem of userList){
        if(userItem.isactive === true){
          setActiveUser(userItem);
        }
      }
    }
    setCurrentActiveUser();
  }, [users])

  return (
    <IonList className="UserList"  style={{"background":"transparent"}}>
      {users.map((user: UserModel) => (
        <IonItem key={user.id} style={{"marginBottom":"5px", "background":"transparent"}} onClick={()=> handleChangeActiveUser(user)}>
          <IonCheckbox
            disabled={true}
            slot="start"
            aria-label=""
            checked={activeUser?.id === user.id}
          ></IonCheckbox>
          <IonLabel>{user.name}</IonLabel>
          {onDeleteUser && 
          <IonButton
            slot="end"
            fill="clear"
            color="danger"
            onClick={() => onDeleteUser(user.id)}
          >
            <IonIcon icon={trash}/>
          </IonButton>}
        </IonItem>
      ))}
    </IonList>
  )
};

export default UserList;
