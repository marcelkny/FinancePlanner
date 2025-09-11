import React, { useEffect, useState } from 'react';
import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Home from './pages/Home';
import { Capacitor } from '@capacitor/core';
import SqliteService from './services/sqliteService';
import DbVersionService from './services/dbVersionService';
import StorageService from './services/storageService';
import AppInitializer from './components/AppInitializer/AppInitializer';
import UsersPage from './pages/UsersPage/UsersPage';
import AppMenu from './components/AppMenu/AppMenu';


/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

import '@ionic/react/css/palettes/dark.always.css';
/* import '@ionic/react/css/palettes/dark.class.css'; */
// import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';
import CalendarPage from './pages/CalendarPage/CalendarPage';
import SettingsPage from './pages/SettingsPage/SettingsPage';
import AccountsPage from './pages/AccountPage/AccountPage';
import { UserService } from './services/userService';

export const platform = Capacitor.getPlatform();

// Singleton Services
export const SqliteServiceContext = React.createContext(SqliteService);
export const DbVersionServiceContext = React.createContext(DbVersionService);
export const StorageServiceContext = React.createContext(new StorageService(SqliteService, DbVersionService),);
export const UserServiceContext = React.createContext<UserService>(new UserService());

const userService = new UserService();

setupIonicReact();

const App: React.FC = () => {
  const [isUserAndAccountSetState, setIsUserAndAccountSetState] = useState<boolean>(false);
  useEffect(()=>{
    const checkUserAndAccountSet = async () => {
      const result = await userService.getIsUserAndAccountSet();
      setIsUserAndAccountSetState(result);
    }
    checkUserAndAccountSet();
  },[])
  return (
    <SqliteServiceContext.Provider value={SqliteService}>
      <DbVersionServiceContext.Provider value={DbVersionService}>
        <StorageServiceContext.Provider value={new StorageService(SqliteService, DbVersionService)}>
          <UserServiceContext.Provider value={userService}>
            <AppInitializer>
              <IonApp>
                <IonReactRouter>
                  <IonTabs>
                    <IonRouterOutlet>
                      <Route exact path="/home">
                        <Home />
                      </Route>
                      <Route exact path="/">
                        <Redirect to="/home" />
                      </Route>
                      <Route path={"/account"} component={AccountsPage} />
                      <Route path={"/calendar"} component={CalendarPage} />
                      <Route path={"/settings"} component={SettingsPage} />
                      <Route path={"/user"} component={UsersPage} />
                    </IonRouterOutlet>
                  </IonTabs>
                </IonReactRouter>
              </IonApp>
            </AppInitializer>
          </UserServiceContext.Provider >
        </StorageServiceContext.Provider>
      </DbVersionServiceContext.Provider>
    </SqliteServiceContext.Provider >
  )
};

export default App;
