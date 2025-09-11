import { IonIcon, IonLabel, IonTabBar, IonTabButton } from "@ionic/react";
import { briefcaseOutline, calendarClearOutline, logoEuro, personCircle } from "ionicons/icons";
import { useContext, useEffect, useState } from "react";
import { StorageServiceContext, UserServiceContext } from "../../App";
import './MainFooterToolbar.css';

const ionIconStyle = { "fontSize": "40px" }

const MainFooterToolbar = () => {
  const userService = useContext(UserServiceContext);
  const storageServ = useContext(StorageServiceContext);
  const [isUserSet, setIsUserSet] = useState<boolean>(false);
  const [isAccountSet, setIsAccountSet] = useState<boolean>(false);
  const [isUserAndAccountSet, setIsUserAndAccountSet] = useState<boolean>(false);

  useEffect(() => {
    const checkUserAndAccountSet = async () => {
      const userResult = await storageServ.getUsers();
      const accountResult = await storageServ.getAccounts();
      let activeUser = undefined;
      let activeAccount = undefined;
      for (const userItem of userResult) {
        if (userItem.isactive === true) {
          activeUser = userItem;
          setIsUserSet(true);
        }
      }
      for (const accountItem of accountResult) {
        if (accountItem.isactive === true) {
          activeAccount = accountItem;
          setIsAccountSet(true);
        }
      }
      setIsUserAndAccountSet(activeUser && activeAccount ? true : false);
    }
    checkUserAndAccountSet();
  }, [])

  return (
    <IonTabBar slot="bottom">
      <IonTabButton tab="user" href='/user'>
        <IonIcon icon={personCircle}></IonIcon>
        <IonLabel>Benutzer</IonLabel>
      </IonTabButton>

      {isUserSet && 
      <IonTabButton tab="account" href='/account'>
        <IonIcon icon={briefcaseOutline}></IonIcon>
        <IonLabel>Konten</IonLabel>
      </IonTabButton>}

      {isUserSet && 
      <IonTabButton tab="account" href='/account'>
        <IonIcon icon={logoEuro}></IonIcon>
        <IonLabel>Transaktionen</IonLabel>
      </IonTabButton>}

      {isUserAndAccountSet &&
        <IonTabButton tab="calendar" href='/calendar'>
          <IonIcon icon={calendarClearOutline}></IonIcon>
          <IonLabel>Kalender</IonLabel>
        </IonTabButton>
      }
    </IonTabBar>
  );
}

export default MainFooterToolbar;