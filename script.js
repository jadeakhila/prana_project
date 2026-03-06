document.getElementById('citySelect').addEventListener('change', function () {
  const city = this.value;
  fetch('data.csv')
    .then(response => response.text())
    .then(data => {
      const lines = data.split('\n');
      const headers = lines[0].split(',');
      const cityIndex = headers.indexOf('City');
      const aqiIndex = headers.indexOf('AQI');

      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',');
        if (cols[cityIndex] === city) {
          const aqi = parseInt(cols[aqiIndex]);
          let reward = 0;
          if (aqi < 100) reward = 10;
          else if (aqi < 200) reward = 5;
          else reward = 1;
          document.getElementById('result').innerHTML =
            `City: ${city}<br>AQI: ${aqi}<br>🌿 Prana Tokens Earned: ${reward}`;
          break;
        }
      }
    });
});