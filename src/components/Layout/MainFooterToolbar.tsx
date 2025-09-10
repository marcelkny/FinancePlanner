import { IonButton, IonButtons, IonIcon, IonToolbar } from "@ionic/react";
import { calendarClearOutline, personCircle, trashBinOutline } from "ionicons/icons";
import './MainFooterToolbar.css'
import { useContext, useRef, useState } from "react";
import { SQLiteDBConnection } from "@capacitor-community/sqlite";
import { SqliteServiceContext, StorageServiceContext } from "../../App";
import { Toast } from "@capacitor/toast";

const ionIconStyle = { "fontSize": "50px" }

const MainFooterToolbar = () => {

  return (
    <IonToolbar className="mainfootertoolbar">
      <IonButtons slot='primary' className="mainfooterbuttonscontainer">
        <IonButton href='/user' className="mainfooterbutton">
          <IonIcon slot="icon-only" style={ionIconStyle} icon={personCircle} className="mainfootericon"></IonIcon>
        </IonButton>
        <IonButton href='/calendar'>
          <IonIcon slot="icon-only" style={ionIconStyle} icon={calendarClearOutline}></IonIcon>
        </IonButton>
      </IonButtons>
    </IonToolbar>
  );
}

export default MainFooterToolbar;