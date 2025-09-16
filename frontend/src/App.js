import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import WeatherDashboard from './components/WeatherDashboard';


function App(){
  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();
  return (
    <div>
      <header style={{ display:'flex', justifyContent:'space-between', padding: 16 }}>
        <h2>Weather App</h2>
        <div>
          {!isAuthenticated ? (
            <button onClick={() => loginWithRedirect()}>Login</button>
          ) : (
            <>
              <span style={{marginRight:10}}>{user?.email}</span>
              <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>Logout</button>
            </>
          )}
        </div>
      </header>
      {isAuthenticated ? <WeatherDashboard /> : <div style={{padding:20}}>Please log in to view weather data.</div>}
    </div>
  );
}

export default App;
