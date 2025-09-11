import { IonButton, IonInput, IonSelect, IonSelectOption, IonTextarea } from '@ionic/react';
import { FC, useContext, useEffect, useRef, useState } from 'react';

import './AccountForm.css';
import { Guid } from 'guid-typescript';
import { UserModel, UserModelArray } from '../../../models/UserModel';
import { StorageServiceContext } from '../../../App';
import { Toast } from '@capacitor/toast';

export interface AccountFormModel {
  identifier: string;
  name: string;
  comment: string;
  user_id: string;
  createdAt: Date;
  updatedAt: Date;
}

interface AccountFormProps {
  onAddAccount: (account: AccountFormModel) => void;
}

const AccountForm: FC<AccountFormProps> = ({ onAddAccount }) => {
  const isFormValid = useRef(false);
  const storageServ = useContext(StorageServiceContext);
  const [name, setName] = useState<string | undefined>(undefined);
  const [comment, setComment] = useState<string | undefined>(undefined);
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [users, setUsers] = useState<UserModelArray>([]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    console.log(e)
    if (name && comment && userId) {
      onAddAccount({
        identifier: Guid.create().toString(),
        name: name,
        comment: comment,
        createdAt: new Date(),
        updatedAt: new Date(),
        user_id: userId // To be set properly
      });
    }

    // onAddAccount(newAccount);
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
   const handleChangeUser = (value?: string | null) => {
    if (value && value !== null) {
      const userResult = storageServ.getUsersByIdentifier(value);
      userResult.then((userArray) => {
        if (userArray.length > 0) {
          setUserId(userArray[0].identifier.toString());
        } else {
          throw new Error('User not found');
        }
      }).catch((error) => {
        console.error('Error fetching user by identifier:', error);
        setUserId(undefined);
      });
    }
  }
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
          <IonSelectOption key={key} value={user.identifier}>{user.name}</IonSelectOption>
        ))}
        </IonSelect>

      <IonButton style={{ marginTop: '20px' }} expand="block" type='submit'>
        Hinzufügen
      </IonButton>
    </form>
  )
};

export default AccountForm;
