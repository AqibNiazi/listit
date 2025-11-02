import React, { useEffect, useRef, useState } from "react";
import { googleMapApiKey } from "@api/config";
import { useDispatch } from "react-redux";

import PlacesAutocomplete from "react-google-autocomplete";
import RenderGoogleMap from "./maps/RenderGoogleMap";

const LocationPicker = ({ className, handleLocationSelect }) => {
  const [corrdinates, setCoordinates] = useState("");
  const dispatch = useDispatch();

  const HandlePlaceChanged = (places) => {
    console.log("places", places);
    if (places) {
      setCoordinates(
        `${places?.geometry?.location?.lat()}_${places?.geometry?.location?.lng()}`
      );
    }
  };
  useEffect(() => {
    setCoordinates("");
  }, []);
  useEffect(() => {
    if (!corrdinates) return;
    let tempCord = corrdinates?.split("_");

    handleLocationSelect(
      `https://www.google.com/maps/@${tempCord[0]},${tempCord[1]},18z`
    );
  }, [corrdinates]);
  return (
    <>
      <PlacesAutocomplete
        apiKey={googleMapApiKey}
        onPlaceSelected={(place) => {
          HandlePlaceChanged(place);
        }}
        options={{
          types: ["geocode", "establishment"],
          componentRestrictions: { country: "ae" },
          strictBounds: true,
        }}
        className={className}
      />
      {corrdinates && (
        <RenderGoogleMap
          coord={[corrdinates?.split("_")[0], corrdinates?.split("_")[1]]}
        />
      )}
    </>
  );
};

export default LocationPicker;
