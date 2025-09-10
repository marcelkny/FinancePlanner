import { IonBackButton, IonButton, IonButtons, IonIcon, IonTitle, IonToolbar } from "@ionic/react";
import { calendarClearOutline, personCircle, settingsOutline, trashBinOutline } from "ionicons/icons";

interface HeaderProps {
    title: string;
    backButtonText: string;
    backButtonHref: string;
}
const ionIconStyle = { "fontSize": "30px" }
const MainHeaderToolbar = (props: HeaderProps) => {
    return (
        <IonToolbar>
            <IonTitle>{props.title}</IonTitle>
            <IonButtons slot="start">
                <IonBackButton text={props.backButtonText} defaultHref={props.backButtonHref}></IonBackButton>
            </IonButtons>
            <IonButtons slot="end">
                <IonButton href="/settings">
                    <IonIcon slot="icon-only" style={ionIconStyle} icon={settingsOutline}></IonIcon>
                </IonButton>
            </IonButtons>
        </IonToolbar>
    );
}

export default MainHeaderToolbar;