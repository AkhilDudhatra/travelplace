import React from 'react';
import './Weather.css';
import { FaCloud, FaSun } from 'react-icons/fa';

const Weather = () => {
  const weatherData = [
    {
      destination: 'Bangkok, Thailand',
      temperature: '32°C',
      condition: 'Sunny',
      humidity: '70%',
      icon: <FaSun className="weather-icon sun" />
    },
    {
      destination: 'Buenos Aires, Argentina',
      temperature: '24°C',
      condition: 'Partly Cloudy',
      humidity: '55%',
      icon: <FaCloud className="weather-icon cloud" />
    },
    {
      destination: 'Los Cabos, Mexico',
      temperature: '29°C',
      condition: 'Sunny',
      humidity: '45%',
      icon: <FaSun className="weather-icon sun" />
    },
    {
      destination: 'Marrakesh, Morocco',
      temperature: '27°C',
      condition: 'Clear',
      humidity: '30%',
      icon: <FaSun className="weather-icon sun" />
    }
  ];

  return (
    <div className="weather-container">
      <div className="weather-header">
        <h2>Weather Forecast</h2>
        <p>Check the weather at our popular destinations before planning your trip</p>
      </div>
      <div className="weather-cards">
        {weatherData.map((location, index) => (
          <div className="weather-card" key={index}>
            <h3>{location.destination}</h3>
            <div className="weather-icon-container">
              {location.icon}
            </div>
            <div className="weather-details">
              <p className="temperature">{location.temperature}</p>
              <p className="condition">{location.condition}</p>
              <p className="humidity">Humidity: {location.humidity}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Weather;
