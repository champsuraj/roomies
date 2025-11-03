import "./SelectCity.css";
import bridge from "../assets/bridge.png"
import city_buildings from "../assets/city-buildings.png"
import gate_way_of_india from "../assets/gateway-of-india.png"
import building from "../assets/building.png"
import charminar from "../assets/charminar.png"
import city from "../assets/city.png"
import office from "../assets/office.png"
import temple from "../assets/temple.png"
import beach from "../assets/beach.png"
import ganesha from "../assets/ganesha.png"
function SelectCity() {
  return (
    <>
      <div className="overlay">
        <div className="city-selector-card">
          <div className="search-section">
            <div className="search-bar">
              <input type="text" placeholder="Search for your city" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="gray"
                className="icon"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
                />
              </svg>
            </div>
            <div className="detect-location">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="#e50914"
                className="loc-icon"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 11.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 20.25a8.25 8.25 0 100-16.5 8.25 8.25 0 000 16.5z"
                />
              </svg>
              <span>Detect my location</span>
            </div>
          </div>

          <h3 className="popular-title">Popular Cities</h3>

          <div className="cities-grid">
            <div className="city">
              <img
                src={city_buildings}
                alt=""
              />
              <p>Mumbai</p>
            </div>
            <div className="city">
              <img
                src={gate_way_of_india}
                alt=""
              />
              <p>Delhi-NCR</p>
            </div>
            <div className="city">
              <img
                src={building}
                alt=""
              />
              <p>Bengaluru</p>
            </div>
            <div className="city">
              <img
                src={charminar}
                alt=""
              />
              <p>Hyderabad</p>
            </div>
            <div className="city">
              <img
                src={city}
                alt=""
              />
              <p>Ahmedabad</p>
            </div>
            <div className="city">
              <img
                src={office}
                alt=""
              />
              <p>Chandigarh</p>
            </div>
            <div className="city">
              <img
                src={temple}
                alt=""
              />
              <p>Chennai</p>
            </div>
            <div className="city">
              <img
                src={ganesha}
                alt=""
              />
              <p>Pune</p>
            </div>
            <div className="city">
              <img
                src={bridge}
                alt=""
              />
              <p>Kolkata</p>
            </div>
            <div className="city">
              <img
                src={beach}
                alt=""
              />
              <p>Kochi</p>
            </div>
          </div>

          <a href="#" className="view-all">
            View All Cities
          </a>
        </div>
      </div>
    </>
  );
}

export default SelectCity;
