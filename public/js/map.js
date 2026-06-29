
          mapboxgl.accessToken = maptoken;
          console.log(maptoken);
    const map = new mapboxgl.Map({
        accessToken:  'pk.eyJ1Ijoic2F1cnlhc3JpLTIxIiwiYSI6ImNtcW5tenR1NjA1YjUyc3IwY3I5eXgzNW4ifQ.sfb15d2xQPkW6x_8CEjJ8A',
        container: 'map', // container ID
        center: coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });
   console.log(coordinates);
   console.log(title);
const marker = new mapboxgl.Marker({color:"red"})
.setPopup(new mapboxgl.Popup({offset:25}).setHTML(`<h5 >${title}</h5><p>Exact location will be provided after booking</p>`))
.setLngLat(coordinates)

.addTo(map);