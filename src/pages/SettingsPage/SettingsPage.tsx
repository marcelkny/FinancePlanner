import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonFooter, IonHeader, IonPage } from "@ionic/react";
import MainHeaderToolbar from "../../components/Layout/MainHeaderToolbar";
import MainFooterToolbar from "../../components/Layout/MainFooterToolbar";
import { useContext, useRef } from "react";
import { SqliteServiceContext, StorageServiceContext } from "../../App";
import { Toast } from "@capacitor/toast";


const ionCardTitleStyle = { "width":"100%", "textAlign":"center" }

const SettingsPage: React.FC = () => {
    const ref = useRef(false);
      const dbNameRef = useRef('');
      const isInitComplete = useRef(false);
    const sqliteServ = useContext(SqliteServiceContext);
    const storageServ = useContext(StorageServiceContext);

    const handleDeleteDatabase = async () => {
    try {
      const dbName = storageServ.getDatabaseName();
      dbNameRef.current = dbName;
      const version = storageServ.getDatabaseVersion();
      sqliteServ.resetDatabase(dbName);
    } catch (error) {
      const msg = `Error deleting database:: ${error}`;
      console.error(msg);
      Toast.show({
        text: `${msg}`,
        duration: 'long'
      });
    }
  }
    return (
        <IonPage>
            <IonHeader>
                <MainHeaderToolbar title='Einstellungen' backButtonHref='/home' backButtonText='Start' />
            </IonHeader>
            <IonContent>
                <IonCard>
                    <IonCardContent>
                        <IonCardHeader>
                            <IonCardTitle style={ionCardTitleStyle}>Datenbank</IonCardTitle>
                        </IonCardHeader>
                <IonButton expand="block" onClick={handleDeleteDatabase}>Datenbank löschen</IonButton>
                </IonCardContent>
                </IonCard>
            </IonContent>
            <IonFooter>
                <MainFooterToolbar />
            </IonFooter>
        </IonPage>
    );
}
export default SettingsPage;