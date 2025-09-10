import { IonButton, IonButtons, IonContent, IonFooter, IonHeader, IonIcon, IonPage, IonProgressBar, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import { calendar, calendarClearOutline, ellipsisHorizontal, ellipsisVertical, personCircle, search } from 'ionicons/icons';
import MainFooterToolbar from '../components/Layout/MainFooterToolbar';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Blank</IonTitle>
          {/* <IonProgressBar type="indeterminate"></IonProgressBar> */}
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <ExploreContainer />

      </IonContent>
      <IonFooter>
        <MainFooterToolbar />
      </IonFooter>
    </IonPage>
  );
};

export default Home;
