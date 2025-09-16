import React, { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';

export default function WeatherDashboard(){
  const { getAccessTokenSilently } = useAuth0();
  const [cities, setCities] = useState([]);
  const [weatherMap, setWeatherMap] = useState({});

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE}/api/cities`)
      .then(r => r.json())
      .then(setCities)
      .catch(console.error);
  }, []);

  const fetchWeather = async (cityId) => {
    try {
      const token = await getAccessTokenSilently();
      const r = await fetch(`${process.env.REACT_APP_API_BASE}/api/weather/${cityId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const json = await r.json();
      setWeatherMap(prev => ({ ...prev, [cityId]: json }));
    } catch (e) {
      console.error(e);
      alert('Failed to fetch weather — check console for details.');
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display:'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 12 }}>
        {cities.map(c => (
          <div key={c.id} style={{padding:12, border:'1px solid #ddd', borderRadius:8}}>
            <h4>{c.name}</h4>
            <button onClick={() => fetchWeather(c.id)}>Get Weather</button>
            {weatherMap[c.id] && (
              <div style={{marginTop:10}}>
                <div><b>{weatherMap[c.id].name}</b></div>
                <div>{weatherMap[c.id].description}</div>
                <div>{weatherMap[c.id].temp} °C</div>
                <div style={{fontSize:12,color:'#666'}}>{weatherMap[c.id].cached ? 'served from cache' : 'fetched'}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
