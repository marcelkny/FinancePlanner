import { IonButton, IonInput, IonSelect, IonSelectOption, IonTextarea } from '@ionic/react';
import { FC, useContext, useEffect, useRef, useState } from 'react';

import './AccountForm.css';
import { Guid } from 'guid-typescript';
import { UserModel, UserModelArray } from '../../../models/UserModel';
import { StorageServiceContext, UserServiceContext } from '../../../App';
import { Toast } from '@capacitor/toast';
import { UserService } from '../../../services/userService';
import { createGuidId } from '../../../utils/createGuidId';

export interface AccountFormModel {
  identifier: string;
  name: string;
  comment: string;
  account_id: string;
  createdAt: Date;
  updatedAt: Date;
  user_id: number;
  isactive: boolean;
}

interface AccountFormProps {
  onAddAccount: (account: AccountFormModel) => void;
}

const AccountForm: FC<AccountFormProps> = ({ onAddAccount }) => {
  const isFormValid = useRef(false);
  const userService = useContext(UserServiceContext);
  const storageServ = useContext(StorageServiceContext);
  const [name, setName] = useState<string | undefined>(undefined);
  const [comment, setComment] = useState<string | undefined>(undefined);
  const [userId, setUserId] = useState<number | undefined>(undefined);
  const [users, setUsers] = useState<UserModelArray>([]);

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    let currentActiveAccount;
    const accountList = await storageServ.getAccounts();
    for(const accountItem of accountList){
      if(accountItem.isactive === true){
        currentActiveAccount = accountItem;
      }
    }
    if (name && userId) {
      const newAccount = {
        id: 0,
        identifier: createGuidId(),
        name: name,
        comment: comment ?? "",
        user_id: userId,
        createdAt: new Date(),
        updatedAt: new Date(),
        isactive: !currentActiveAccount ? true : false
      };
      const newAddedAccount = await storageServ.addAccount(newAccount);
      if(!currentActiveAccount){
        await storageServ.setActiveAccountById(newAddedAccount, newAccount.isactive);
        await userService.setActiveAccount(newAccount.id);
      }
    }
  }

  const handleChangeName = (value?: string | null) => {
    if (value && value !== null) {
      setName(value)
    }
  }
  const handleChangeComment = (value?: string | null) => {
    if (value && value !== null) {
      setComment(value)
    }
  }
   const handleChangeUser = (value?: number | null) => {
    if (value && value !== null) {
      const userResult = storageServ.getUserById(value);
      userResult.then((userArray) => {
        if (userArray.length > 0) {
          setUserId(userArray[0].id);
        } else {
          throw new Error('User not found');
        }
      }).catch((error) => {
        setUserId(undefined);
      });
    }
  }
  const getUsers = async () => {
    try {
      const fetchedUsers = await storageServ.getUsers();
      setUsers(fetchedUsers);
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
    getUsers();
  }, []);

  return (
    <form className="AccountForm" onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <IonInput
        required={true}
        type="text"
        value={name}
        placeholder="Accountname"
        onIonInput={(e) => handleChangeName(e.detail.value)}
      ></IonInput>
      <IonTextarea 
        required={true}
        value={comment}
        placeholder="Kommentar (optional)"
        onIonInput={(e) => handleChangeComment(e.detail.value)}
      ></IonTextarea >
      <IonSelect placeholder="keine Auswahl" onIonChange={e => handleChangeUser(e.detail.value!)}>
        {users.map((user, key)=>(
          <IonSelectOption key={key} value={user.id}>{user.name}</IonSelectOption>
        ))}
        </IonSelect>

      <IonButton style={{ marginTop: '20px' }} expand="block" type='submit'>
        Hinzufügen
      </IonButton>
    </form>
  )
};

export default AccountForm;
