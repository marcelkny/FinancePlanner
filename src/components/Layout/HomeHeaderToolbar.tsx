import { IonBackButton, IonButton, IonButtons, IonIcon, IonTitle, IonToolbar } from "@ionic/react";
import { calendarClearOutline, personCircle, settingsOutline, trashBinOutline } from "ionicons/icons";

interface HeaderProps {
    title: string;
}
const ionIconStyle = { "fontSize": "30px" }
const HomeHeaderToolbar = (props: HeaderProps) => {
    return (
        <IonToolbar>
            <IonTitle color={"primary"} style={{ "textAlign": "center"}}>{props.title}</IonTitle>
             <IonButtons slot="start">
            </IonButtons>
            <IonButtons slot="end">
                <IonButton href="/settings">
                    <IonIcon slot="icon-only" style={ionIconStyle} icon={settingsOutline}></IonIcon>
                </IonButton>
            </IonButtons>
        </IonToolbar>
    );
}

export default HomeHeaderToolbar;