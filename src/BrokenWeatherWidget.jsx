function BrokenWeatherWidget() {
  throw new Error("Weather API crashed!");
}

export default BrokenWeatherWidget;
