import { IonButton, IonButtons, IonContent, IonFooter, IonHeader, IonIcon, IonLabel, IonPage, IonProgressBar, IonTabBar, IonTabButton, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import { calendar, calendarClearOutline, ellipsisHorizontal, ellipsisVertical, logoEuro, personCircle, search } from 'ionicons/icons';
import MainFooterToolbar from '../components/Layout/MainFooterToolbar';
import HomeHeaderToolbar from '../components/Layout/HomeHeaderToolbar';
import { Redirect, Route } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <HomeHeaderToolbar title="Finanzplaner" />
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
