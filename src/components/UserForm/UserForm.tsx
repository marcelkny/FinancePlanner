import { IonButton, IonInput } from '@ionic/react';
import { FC, useRef, useState } from 'react';

import './UserForm.css';
import { Guid } from 'guid-typescript';

export interface UserFormModel {
    identifier: string;
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}

interface UserFormProps {
  onAddUser: (user: UserFormModel) => void;
}

const UserForm: FC<UserFormProps> = ({ onAddUser }) => {
  const isFormValid = useRef(false);
  const [name, setName] = useState<string | undefined>(undefined);
  const [email, setEmail] = useState<string | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    console.log(e)
    if(name && email){
      onAddUser({
        identifier: Guid.create().toString(),
        name: name,
        email: email,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    // onAddUser(newUser);
  }

  const handleChangeName = (value?: string|null)=>{
    if(value && value !== null){
      setName(value)
    }
  }
   const handleChangeEmail = (value?: string|null)=>{
    if(value && value !== null){
      setEmail(value)
    }
  }

return (
  <form className="UserForm" onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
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
