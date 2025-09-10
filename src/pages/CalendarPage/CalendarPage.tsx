import { IonBackButton, IonButtons, IonContent, IonFooter, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../../components/ExploreContainer';
import CalendarComponent from '../../components/CalendarComponent/CalendarComponent';
import MainFooterToolbar from '../../components/Layout/MainFooterToolbar';
import MainHeaderToolbar from '../../components/Layout/MainHeaderToolbar';

const CalendarPage: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <MainHeaderToolbar title='Kalender' backButtonHref='/home' backButtonText='Start'/>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <CalendarComponent />
      </IonContent>
      <IonFooter>
        <MainFooterToolbar />
      </IonFooter>
    </IonPage>
  );
};

export default CalendarPage;
