import { IonButton, IonButtons, IonIcon, IonItem, IonLabel, IonTabBar, IonTabButton, IonToolbar } from "@ionic/react";
import { calendarClearOutline, logoEuro, personCircle, trashBinOutline } from "ionicons/icons";
import './MainFooterToolbar.css'
import { useContext, useEffect, useRef, useState } from "react";
import { SQLiteDBConnection } from "@capacitor-community/sqlite";
import { SqliteServiceContext, StorageServiceContext, UserServiceContext } from "../../App";
import { Toast } from "@capacitor/toast";

const ionIconStyle = { "fontSize": "40px" }

const MainFooterToolbar = () => {
  const userService = useContext(UserServiceContext);
  const [isUserAndAccountSet, setIsUserAndAccountSet] = useState<boolean>(false);

  useEffect(() => {
    const checkUserAndAccountSet = async () => {
      const result = await userService.getIsUserAndAccountSet();
      setIsUserAndAccountSet(result);
    }
    checkUserAndAccountSet();
  }, [])

  return (
    <IonTabBar slot="bottom">
      <IonTabButton tab="user" href='/user'>
        <IonIcon icon={personCircle}></IonIcon>
        <IonLabel>Benutzer</IonLabel>
      </IonTabButton>

      <IonTabButton tab="account" href='/account'>
        <IonIcon icon={logoEuro}></IonIcon>
        <IonLabel>Konten</IonLabel>
      </IonTabButton>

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