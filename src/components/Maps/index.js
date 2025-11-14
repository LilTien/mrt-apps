import React, { useRef, useCallback, useState, useEffect } from "react";
import { GoogleMap, MarkerF, useJsApiLoader } from "@react-google-maps/api";
import WalkIcon from "@/images/icon/walk.png";
// import DestinationIcon from "@/images/icon/destination.png";

const containerStyle = {
  width: "100%",
  maxWidth: "800px",
  height: "200px",
  borderRadius: "25px",
  overflow: "hidden",
  position: "relative",
};

const mapStyle = [
  { elementType: "geometry", stylers: [{ color: "#1b1b1c" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8ec3b9" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1a3646" }] },
  {
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }], // Hide icons
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#0e1626" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [
      { color: "#2c2c2c" },
      { visibility: "simplified" }, // Make roads thinner and simpler
    ],
  },
  {
    featureType: "road.local",
    stylers: [{ visibility: "off" }], // Hide small local roads
  },
  {
    featureType: "road.arterial",
    stylers: [{ visibility: "simplified" }], // Only show big roads
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#3a3a3a" }],
  },
  {
    featureType: "poi",
    stylers: [{ visibility: "off" }], // Hide all POI (points of interest)
  },
];

const Maps = ({ originCoordinate, destinationCoordinate }) => {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_API,
  });

  const mapRef = useRef(null);
  const [googleObj, setGoogleObj] = useState(null);
  const [directionsRenderer, setDirectionsRenderer] = useState(null);

  const onLoad = useCallback((map) => {
    mapRef.current = map;
    setGoogleObj(window.google);
  }, []);

  const onUnmount = useCallback(() => {
    mapRef.current = null;
  }, []);

  useEffect(() => {
    if (googleObj && mapRef.current && originCoordinate && destinationCoordinate) {
      const directionsService = new googleObj.maps.DirectionsService();
      const renderer = new googleObj.maps.DirectionsRenderer({
        map: mapRef.current,
        suppressMarkers: true, // we’ll add custom markers instead
        polylineOptions: {
          strokeColor: "#00FF99", // transit line color
          strokeOpacity: 0.8,
          strokeWeight: 5,
        },
      });
      setDirectionsRenderer(renderer);

      directionsService.route(
        {
          origin: originCoordinate,
          destination: destinationCoordinate,
          travelMode: googleObj.maps.TravelMode.TRANSIT, // 🚇 transit route
        },
        (result, status) => {
          if (status === "OK") {
            renderer.setDirections(result);
          } else {
            console.error("Directions request failed:", status);
          }
        }
      );
    }
  }, [googleObj, originCoordinate, destinationCoordinate]);

  if (!isLoaded) return <p>Loading map...</p>;

  return (
    <div style={{ position: "relative" }}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={originCoordinate}
        zoom={13}
        options={{
          styles: mapStyle,
          disableDefaultUI: true,
        }}
        onLoad={onLoad}
        onUnmount={onUnmount}
      >
        {googleObj && (
          <>
            {/* Origin marker */}
            <MarkerF
              position={originCoordinate}
              icon={{
                url: WalkIcon.src,
                scaledSize: new googleObj.maps.Size(30, 30),
              }}
            />

            {/* Destination marker */}
            <MarkerF
              position={destinationCoordinate}
              icon={{
                url: WalkIcon.src,
                scaledSize: new googleObj.maps.Size(30, 30),
              }}
            />
          </>
        )}
      </GoogleMap>

      {/* Gradient overlay */}
      {/* <div
        style={{
          position: "absolute",
          bottom: 0,
          height: "100px",
          width: "100%",
          background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
          borderRadius: "25px",
        }}
      /> */}
    </div>
  );
};

export default Maps;
