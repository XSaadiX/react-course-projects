import React from "react";
import { geocode, forecast, cityNames } from "./climate";

const QUICK = ["Cairo", "Dubai", "Riyadh", "Doha", "Kuwait City", "Muscat", "Manama", "London"];

function getWeatherIcon(wmoCode) {
  const icons = new Map([
    [[0], "☀️"],
    [[1], "🌤"],
    [[2], "⛅️"],
    [[3], "☁️"],
    [[45, 48], "🌫"],
    [[51, 56, 61, 66, 80], "🌦"],
    [[53, 55, 63, 65, 57, 67, 81, 82], "🌧"],
    [[71, 73, 75, 77, 85, 86], "🌨"],
    [[95], "🌩"],
    [[96, 99], "⛈"],
  ]);
  const arr = [...icons.keys()].find((key) => key.includes(wmoCode));
  if (!arr) return "NOT FOUND";
  return icons.get(arr);
}

function convertToFlag(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

function formatDay(dateStr) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
  }).format(new Date(dateStr + "T12:00:00"));
}

const toUnit = (c, unit) => (unit === "F" ? c * 1.8 + 32 : c);

class App extends React.Component {
  state = {
    location: "",
    isLoading: false,
    displayLocation: "",
    weather: {},
    unit: "C",
    error: "",
  };

  fetchWeather = async () => {
    if (this.state.location.length < 2) return this.setState({ weather: {} });

    try {
      this.setState({ isLoading: true });

      // 1) Getting location (offline geocoding)
      await new Promise((r) => setTimeout(r, 200));
      const geo = geocode(this.state.location);
      if (!geo) throw new Error("Location not found");

      this.setState({
        displayLocation: `${geo.name} ${convertToFlag(geo.country_code)}`,
        error: "",
      });

      // 2) Forecast generated from typical climate for this time of year
      this.setState({ weather: forecast(geo) });
    } catch (err) {
      this.setState({ weather: {}, error: err.message });
    } finally {
      this.setState({ isLoading: false });
    }
  };

  setLocation = (e) => this.setState({ location: e.target.value });

  // useEffect []
  componentDidMount() {
    // this.fetchWeather();

    let saved = "";
    let unit = "C";
    try {
      saved = localStorage.getItem("location") || "Cairo";
      unit = localStorage.getItem("unit") || "C";
    } catch (e) {
      saved = "Cairo";
    }
    this.setState({ location: saved, unit });
  }

  // useEffect [location]
  componentDidUpdate(prevProps, prevState) {
    if (this.state.location !== prevState.location) {
      this.fetchWeather();

      try {
        localStorage.setItem("location", this.state.location);
      } catch (e) {}
    }
  }

  render() {
    return (
      <div className="app">
        <h1>Classy Weather</h1>
        <Input
          location={this.state.location}
          onChangeLocation={this.setLocation}
        />
        <div className="quick">
          {QUICK.map((c) => (
            <button key={c} onClick={() => this.setState({ location: c })}>
              {c}
            </button>
          ))}
        </div>
        <div className="unit">
          {["C", "F"].map((u) => (
            <button
              key={u}
              className={this.state.unit === u ? "on" : ""}
              onClick={() => {
                this.setState({ unit: u });
                try {
                  localStorage.setItem("unit", u);
                } catch (e) {}
              }}
            >
              &deg;{u}
            </button>
          ))}
        </div>
        {this.state.error && this.state.location.length >= 2 && (
          <p className="err">
            Not in the offline city list. Try: {cityNames.slice(0, 10).join(", ")}…
          </p>
        )}

        {this.state.isLoading && <p className="loader">Loading...</p>}

        {this.state.weather.weathercode && (
          <Weather
            weather={this.state.weather}
            location={this.state.displayLocation}
            unit={this.state.unit}
          />
        )}
        <p className="note">
          Offline demo: the forecast is generated from typical climate for this
          time of year, because live weather APIs can't be called from this host.
          Built by Saadi with class components.
        </p>
      </div>
    );
  }
}

export default App;

class Input extends React.Component {
  render() {
    return (
      <div>
        <input
          type="text"
          placeholder="Search from location..."
          value={this.props.location}
          onChange={this.props.onChangeLocation}
        />
      </div>
    );
  }
}

class Weather extends React.Component {
  componentWillUnmount() {
    console.log("Weather will unmount");
  }

  render() {
    const {
      temperature_2m_max: max,
      temperature_2m_min: min,
      time: dates,
      weathercode: codes,
    } = this.props.weather;

    return (
      <div>
        <h2>Weather {this.props.location}</h2>
        <ul className="weather">
          {dates.map((date, i) => (
            <Day
              date={date}
              max={max.at(i)}
              min={min.at(i)}
              code={codes.at(i)}
              key={date}
              isToday={i === 0}
              unit={this.props.unit}
            />
          ))}
        </ul>
      </div>
    );
  }
}

class Day extends React.Component {
  render() {
    const { date, code, isToday, unit } = this.props;
    const max = toUnit(this.props.max, unit);
    const min = toUnit(this.props.min, unit);

    return (
      <li className="day">
        <span>{getWeatherIcon(code)}</span>
        <p>{isToday ? "Today" : formatDay(date)}</p>
        <p>
          {Math.floor(min)}&deg; &mdash; <strong>{Math.ceil(max)}&deg;</strong>
        </p>
      </li>
    );
  }
}
