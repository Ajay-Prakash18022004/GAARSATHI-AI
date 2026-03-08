const fs = require('fs');

const areas = [
  { name: "Banjara Hills", lat: 17.4126, lng: 78.4483 },
  { name: "Jubilee Hills", lat: 17.4313, lng: 78.4145 },
  { name: "HITEC City", lat: 17.4435, lng: 78.3772 },
  { name: "Gachibowli", lat: 17.4401, lng: 78.3489 },
  { name: "Madhapur", lat: 17.4488, lng: 78.3912 },
  { name: "Kondapur", lat: 17.4622, lng: 78.3587 },
  { name: "Kukatpally", lat: 17.4834, lng: 78.3948 },
  { name: "Miyapur", lat: 17.4968, lng: 78.3614 },
  { name: "Manikonda", lat: 17.3995, lng: 78.3888 },
  { name: "Narsingi", lat: 17.3900, lng: 78.3563 },
  { name: "Tellapur", lat: 17.4475, lng: 78.3031 },
  { name: "KPHB", lat: 17.4939, lng: 78.3976 },
  { name: "Begumpet", lat: 17.4436, lng: 78.4617 },
  { name: "Somajiguda", lat: 17.4265, lng: 78.4593 },
  { name: "Ameerpet", lat: 17.4375, lng: 78.4482 },
  { name: "Secunderabad", lat: 17.4399, lng: 78.4983 },
  { name: "Uppal", lat: 17.3984, lng: 78.5583 },
  { name: "LB Nagar", lat: 17.3457, lng: 78.5522 },
  { name: "Dilsukhnagar", lat: 17.3685, lng: 78.5316 },
  { name: "Shamshabad", lat: 17.2625, lng: 78.3913 }
];

const types = ["Apartment", "Villa", "Penthouse", "House"];
const amenitiesList = ["Pool", "Gym", "Parking", "Garden", "Security", "Lift", "Clubhouse", "Smart Home", "Play Area", "Power Backup", "Balcony"];

const generateProperties = () => {
  const properties = [];
  let id = 1;

  for (let i = 0; i < 100; i++) {
    const area = areas[Math.floor(Math.random() * areas.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    
    // Determine BHK and specs based on type
    let bedrooms = 2;
    if (type === "Apartment") bedrooms = [2, 3, 4][Math.floor(Math.random() * 3)];
    else if (type === "Villa") bedrooms = [3, 4, 5][Math.floor(Math.random() * 3)];
    else if (type === "Penthouse") bedrooms = [4, 5][Math.floor(Math.random() * 2)];
    else if (type === "House") bedrooms = [2, 3, 4][Math.floor(Math.random() * 3)];

    const bathrooms = Math.max(2, bedrooms - 1 + Math.floor(Math.random() * 2));
    const size = bedrooms * 600 + Math.floor(Math.random() * 500);
    const price = size * 6000 + Math.floor(Math.random() * 2000000);

    const propertyAmenities = [];
    const numAmenities = 3 + Math.floor(Math.random() * 5);
    while(propertyAmenities.length < numAmenities) {
        let amenity = amenitiesList[Math.floor(Math.random() * amenitiesList.length)];
        if(!propertyAmenities.includes(amenity)) {
            propertyAmenities.push(amenity);
        }
    }

    let image = "🏢";
    if (type === "Villa") image = "🏛️";
    else if (type === "Penthouse") image = "🌆";
    else if (type === "House") image = "🏡";

    const titlePrefix = type === "Apartment" ? `${bedrooms}BHK Premium Flat` 
                      : type === "Villa" ? `Luxury ${bedrooms}BHK Villa`
                      : type === "Penthouse" ? `Exclusive ${bedrooms}BHK Penthouse`
                      : `Spacious ${bedrooms}BHK Independent House`;

    properties.push({
      id: id++,
      title: `${titlePrefix} in ${area.name}`,
      type: type,
      price: price,
      area: size,
      bedrooms: bedrooms,
      bathrooms: bathrooms,
      location: `${area.name}, Hyderabad`,
      fullAddress: `Plot No. ${Math.floor(Math.random() * 100) + 1}, ${area.name}, Hyderabad, Telangana`,
      lat: area.lat + (Math.random() - 0.5) * 0.02,
      lng: area.lng + (Math.random() - 0.5) * 0.02,
      description: `A beautiful ${type.toLowerCase()} located in the prime area of ${area.name}, offering great amenities and a comfortable lifestyle.`,
      amenities: propertyAmenities,
      addedBy: "admin",
      image: image,
      nearby: [`Supermarket ${Math.floor(Math.random() * 3) + 1}km`, `Hospital ${Math.floor(Math.random() * 5) + 1}km`],
      ownerEmail: "seller_hyd@gaarsathi.com",
      ownerPhone: `+91 9${Math.floor(Math.random() * 1000000000).toString().padStart(9, '0')}`
    });
  }
  
  return properties;
}

const properties = generateProperties();

let content = `export const INITIAL_PROPERTIES = [\n`;
properties.forEach((p, index) => {
    content += `    ${JSON.stringify(p)}`;
    if (index < properties.length - 1) content += ',';
    content += '\n';
});
content += `];\n`;

fs.writeFileSync('frontend/src/utils/properties.js', content);
console.log('Successfully wrote 100 properties to frontend/src/utils/properties.js');
