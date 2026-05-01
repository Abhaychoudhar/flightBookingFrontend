export function routeOptions(airports) {
  const options = [];

  airports.forEach((fromAirport) => {
    airports.forEach((toAirport) => {
      if (fromAirport.code !== toAirport.code) {
        options.push({
          value: `${fromAirport.code}-${toAirport.code}`,
          label: `${fromAirport.code} to ${toAirport.code}`
        });
      }
    });
  });

  return options;
}
