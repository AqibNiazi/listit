import React, { useEffect, useState } from "react";
import { googleMapApiKey } from "@api/config";
import { useDispatch } from "react-redux";
import { setAdLocation } from "@store/adsSlice";

import PlacesAutocomplete from "react-google-autocomplete";
import RenderGoogleMap from "./RenderGoogleMap";

const AutoComplete = ({ placeholder, className, value }) => {
  const [corrdinates, setCoordinates] = useState("");
  const dispatch = useDispatch();

  const HandlePlaceChanged = (places) => {
    if (places) {
      setCoordinates(
        places?.formatted_address +
          `_${places?.geometry?.location?.lat()}_${places?.geometry?.location?.lng()}`
      );
    }
  };

  useEffect(() => {
    if (!corrdinates) return;
    dispatch(setAdLocation(corrdinates));
  }, [corrdinates, dispatch]);

  return (
    <>
      <PlacesAutocomplete
        defaultValue={value ? value : ""}
        apiKey={googleMapApiKey}
        onPlaceSelected={(place) => {
          HandlePlaceChanged(place);
        }}
        placeholder={placeholder}
        options={{
          // types: ["(regions)"],
          types: ["establishment", "geocode"],
          componentRestrictions: { country: "ae" },
          strictBounds: true,
        }}
        className={className}
      />
      {corrdinates && (
        <RenderGoogleMap
          coord={[corrdinates?.split("_")[1], corrdinates?.split("_")[2]]}
        />
      )}
    </>
  );
};

export default AutoComplete;
