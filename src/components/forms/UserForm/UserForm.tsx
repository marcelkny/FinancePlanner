import { IonButton, IonInput } from '@ionic/react';
import { FC, useContext, useRef, useState } from 'react';

import './UserForm.css';
import { Guid } from 'guid-typescript';
import { StorageServiceContext } from '../../../App';

export interface UserFormModel {
  identifier: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

interface UserFormProps {
  getUsers(): Promise<void>
}

const UserForm: FC<UserFormProps> = ({ getUsers }) => {
  const storageServ = useContext(StorageServiceContext);
  const isFormValid = useRef(false);
  const [name, setName] = useState<string | undefined>(undefined);
  const [email, setEmail] = useState<string | undefined>(undefined);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log(e)
    if (name && email) {
      const newUser = {
        id: 0,
        identifier: Guid.create().toString(),
        name: name,
        email: email,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      const newAddedUser = await storageServ.addUser(newUser);
      console.log('New user added with ID:', newAddedUser);
    }
  }

  const handleUpdateUser = async (newUser: UserFormModel) => {
  };
  const handleDeleteUser = async (userId: number) => {
    await storageServ.deleteUserById(userId.toString());
    await getUsers(); // Refresh the user list
  };

  const handleChangeName = (value?: string | null) => {
    if (value && value !== null) {
      setName(value)
    }
  }
  const handleChangeEmail = (value?: string | null) => {
    if (value && value !== null) {
      setEmail(value)
    }
  }

  return (
    <form className="UserForm" onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <IonInput
        required={true}
        type="text"
        value={name}
        placeholder="Max Mustermann"
        onIonInput={(e) => handleChangeName(e.detail.value)}
      ></IonInput>
      <IonInput
        required={true}
        type="text"
        value={email}
        placeholder="email@test.de"
        onIonInput={(e) => handleChangeEmail(e.detail.value)}
      ></IonInput>

      <IonButton style={{ marginTop: '20px' }} expand="block" type='submit'>
        Hinzufügen
      </IonButton>
    </form>
  )
};

export default UserForm;
