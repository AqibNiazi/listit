// import React from "react";
// import { GoogleMap, useLoadScript, MarkerF } from "@react-google-maps/api";
// import { googleMapApiKey } from "@api/constants";
// const libraries = ["places"];
// const mapContainerStyle = {
//   width: "100vw",
//   height: "100vh",
// };
// const center = {
//   lat: 7.2905715, // default latitude
//   lng: 80.6337262, // default longitude
// };

// const GoogleMapComponent = () => {
//   const { isLoaded, loadError } = useLoadScript({
//     googleMapsApiKey: googleMapApiKey,
//     libraries,
//   });

//   if (loadError) {
//     return <div>Error loading maps</div>;
//   }

//   if (!isLoaded) {
//     return <div>Loading maps</div>;
//   }

//   return (
//     <div>
//       <GoogleMap
//         mapContainerStyle={mapContainerStyle}
//         zoom={10}
//         center={center}
//       >
//         <MarkerF position={center} />
//       </GoogleMap>
//     </div>
//   );
// };

// export default GoogleMapComponent;
