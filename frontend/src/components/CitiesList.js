
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth0 } from '@auth0/auth0-react';

function CitiesList() {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();
  const [cities, setCities] = useState([]);
  
  useEffect(() => {
    // Fetch cities from backend OR use your JSON directly
    const fetchCities = async () => {
      try {
        // Option 1: From backend
        // const res = await axios.get(`${process.env.REACT_APP_API_BASE}/api/cities`);
        // setCities(res.data);

        // Option 2: Use your provided JSON directly
        const data = {
          "List":[
            {"CityCode":"1248991","CityName":"Colombo","Temp":"33.0","Status":"Clouds"},
            {"CityCode":"1850147","CityName":"Tokyo","Temp":"8.6","Status":"Clear"},
            {"CityCode":"2644210","CityName":"Liverpool","Temp":"16.5","Status":"Rain"},
            {"CityCode":"2988507","CityName":"Paris","Temp":"22.4","Status":"Clear"},
            {"CityCode":"2147714","CityName":"Sydney","Temp":"27.3","Status":"Rain"},
            {"CityCode":"4930956","CityName":"Boston","Temp":"4.2","Status":"Mist"},
            {"CityCode":"1796236","CityName":"Shanghai","Temp":"10.1","Status":"Clouds"},
            {"CityCode":"3143244","CityName":"Oslo","Temp":"-3.9","Status":"Clear"}
          ]
        };
        setCities(data.List);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCities();
  }, []);

  return (
    <div>
      <h2>Weather Dashboard</h2>
      <ul>
        {cities.map(city => (
          <li key={city.CityCode} style={{marginBottom:'10px'}}>
            <b>{city.CityName}</b><br/>
            Temp: {city.Temp}°C<br/>
            Condition: {city.Status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CitiesList;
