import React, { useEffect, useState } from "react";
import { GoogleMap, Marker } from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "400px",
};

const RenderGoogleMap = ({ coord }) => {
  const [center, setCenter] = useState(null);

  useEffect(() => {
    setCenter({
      lat: Number(coord[0]),
      lng: Number(coord[1]),
    });
  }, [coord]);

  return (
    <div className="mb-6">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={10}
        center={center}
      >
        <Marker position={center} />
      </GoogleMap>
    </div>
  );
};

export default RenderGoogleMap;
