let todayInSpace = document.getElementById("today-in-space");
let planets = document.getElementById("planets");
let launchesGrid = document.getElementById("launches-grid");
let launches = document.getElementById("launches");
let image = document.getElementById("apod-image");
let title = document.getElementById("apod-title");
let explanation = document.getElementById("apod-explanation");
let fullResBtn = document.getElementById("full-res-btn");
let spinner = document.getElementById("apod-loading");
let launchesBtn = document.getElementById("launchesBtn");
let planetsBtn = document.getElementById("planetsBtn");
let todayInSpaceBtn = document.getElementById("todayInSpaceBtn");
let allPlanetCard = document.querySelectorAll(".planet-card");
let planetDetailImage = document.getElementById("planet-detail-image");
let planetDetailName = document.getElementById("planet-detail-name");
let planetDetailDescription = document.getElementById(
  "planet-detail-description"
);
let planetDistance = document.getElementById("planet-distance");
let planetRadius = document.getElementById("planet-radius");
let planetMass = document.getElementById("planet-mass");
let planetDensity = document.getElementById("planet-density");
let planetOrbitalPeriod = document.getElementById("planet-orbital-period");
let planetRotation = document.getElementById("planet-rotation");
let planetMoons = document.getElementById("planet-moons");
let planetGravity = document.getElementById("planet-gravity");
let planetDiscoverer = document.getElementById("planet-discoverer");
let planetDiscoveryDate = document.getElementById("planet-discovery-date");
let planetVolume = document.getElementById("planet-volume");
let planetFacts = document.getElementById("planet-facts");
let planetPerihelion = document.getElementById("planet-perihelion");
let planetAphelion = document.getElementById("planet-aphelion");
let planetEccentricity = document.getElementById("planet-eccentricity");
let planetInclination = document.getElementById("planet-inclination");
let planetAxialTilt = document.getElementById("planet-axial-tilt");
let planetTemp = document.getElementById("planet-temp");
let planetEscape = document.getElementById("planet-escape");

getApod();
getLaunches();

async function getApod() {
  spinner.classList.remove("hidden");
  image.classList.add("hidden");

  let response = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=2Jcobxh2YicAQeSz9TilpBl5GjFVnJMbQ1sRtdnG"
  );

  let data = await response.json();
  // console.log(data);

  image.src = data.url;
  title.innerHTML = data.title;
  explanation.innerHTML = data.explanation;

  spinner.classList.add("hidden");
  image.classList.remove("hidden");
}

// ? dy momken nel3yih
fullResBtn.addEventListener("click", function () {
  if (image.src) {
    window.open(image.src, "_blank");
  }
});

// ? الازرار
launchesBtn.addEventListener("click", function () {
  todayInSpace.classList.add("hidden");
  launches.classList.remove("hidden");
  planets.classList.add("hidden");
});

planetsBtn.addEventListener("click", function () {
  todayInSpace.classList.add("hidden");
  launches.classList.add("hidden");
  planets.classList.remove("hidden");
});

todayInSpaceBtn.addEventListener("click", function () {
  todayInSpace.classList.remove("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");
});
// ? الازرار

async function getLaunches() {
  try {
    let response = await fetch(
      `https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`
    );
    let data = await response.json();

    if (data.results) {
      displayLaunches(data.results);
    }

    if (data.error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `${data.error}`,
        footer: '<a href="#">Why do I have this issue?</a>',
      });
    }
  } catch (erro) {
    console.log(`EROORR FROM CATCH ${erro}`);
  }
}

function displayLaunches(launches) {
  let htmlMarkup = "";

  for (var i = 0; i < launches.length; i++) {
    let imgSrc =
      launches[i].image && launches[i].image.image_url
        ? launches[i].image.image_url
        : "assets/images/launch-placeholder.png";

    htmlMarkup += `
            <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
               <img
                 src="${imgSrc}"
                  alt="Launch Image"
                      class="w-full h-full object-cover"
  onerror="this.onerror=null; this.src='assets/images/launch-placeholder.png'"
>

                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${launches[i].status.name || "TBD"}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launches[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launches[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(
                      launches[i].net
                    ).toDateString()}${new Date(
      launches[i].net
    ).toDateString()}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      launches[i].rocket.configuration.name
                    }UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">Falcon 9</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${
                      launches[i].pad?.name
                    }</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
    `;

    launchesGrid.innerHTML = htmlMarkup;
  }

  console.log(launches[0].image.image_url, "resultsssssssssssssss");

  featuredLaunch.innerHTML = `
              <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>

              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        Go
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                     ${launches[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${launches[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${new Date(launches[0].net).toDateString()}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                     
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${new Date(
                          launches[0].net
                        ).toDateString()}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${
                          launches[0].rocket.configuration.name
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${
                          launches[0].pad?.name
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${
                          launches[0].pad.country.name
                        }</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${launches[0].status.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>

                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      id="imgRplace"
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                 <img src="${
                   launches[0].image_url
                     ? launches[0].image_url
                     : "assets/images/launch-placeholder.png"
                 }" alt="">

                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

  `;
}

// &&&&&&&&&&&&&&&&&&&&&&&&&7

async function getPlanets() {
  let response = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets"
  );
  let data = await response.json();

  console.log(data.bodies, "data");

  allPlanetCard.forEach(function (card) {
    card.addEventListener("click", function () {
      let planetId = this.dataset.planetId;
      // console.log(this.dataset);

      let selectedPlanet = data.bodies.find(function (planet) {
        return planet.id === planetId;
      });

      if (selectedPlanet) {
        planetDetailImage.src = selectedPlanet.image;

        planetDetailName.textContent =
          selectedPlanet.englishName || selectedPlanet.name;

        planetDetailDescription.innerHTML = selectedPlanet.description;

        planetDistance.innerHTML =
          (selectedPlanet.semimajorAxis / 1000000).toFixed(1) + " M km";

        planetRadius.innerHTML = selectedPlanet.meanRadius + " km";

        planetMass.innerHTML =
          selectedPlanet.mass.massValue.toFixed(2) + " × 10²";

        planetDensity.innerHTML = selectedPlanet.density.toFixed(2) + " g/cm³";

        planetOrbitalPeriod.innerHTML = selectedPlanet.sideralOrbit + " days";

        planetRotation.innerHTML =
          selectedPlanet.sideralRotation.toFixed(2) + " hours";

        planetMoons.innerHTML = selectedPlanet.moons
          ? selectedPlanet.moons.length
          : 0;

        planetGravity.innerHTML = selectedPlanet.gravity + " m/s²";

        planetDiscoverer.innerHTML = selectedPlanet.discoveredBy
          ? selectedPlanet.discoveredBy
          : "Known since antiquity";

        planetDiscoveryDate.textContent = selectedPlanet.discoveryDate
          ? selectedPlanet.discoveryDate
          : "Ancient";

        planetVolume.innerHTML =
          selectedPlanet.vol.volValue +
          " × 10^ " +
          selectedPlanet.vol.volExponent +
          " km³";

        planetFacts.innerHTML = "";

        planetFacts.innerHTML += `
  <li class="flex items-start">
    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
    <span class="text-slate-300">
      Mass: ${selectedPlanet.meanRadius} km
    </span>
  </li>
`;

        planetFacts.innerHTML += `
  <li class="flex items-start">
    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
    <span class="text-slate-300">
      Surface gravitys: ${selectedPlanet.gravity} m/s²
    </span>
  </li>
`;

        planetFacts.innerHTML += `
  <li class="flex items-start">
    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
    <span class="text-slate-300">
      Density: ${selectedPlanet.density} g/cm³
    </span>
  </li>
`;

        planetPerihelion.innerHTML =
          (selectedPlanet.perihelion / 1000000).toFixed(1) + " M km";

        planetAphelion.innerHTML =
          (selectedPlanet.aphelion / 1000000).toFixed(1) + " M km";

        planetEccentricity.innerHTML = selectedPlanet.eccentricity;

        planetInclination.innerHTML =
          selectedPlanet.inclination.toFixed(2) + "°";

        planetAxialTilt.innerHTML = selectedPlanet.axialTilt + "°";

        planetTemp.innerHTML = selectedPlanet.avgTemp + "°C";

        // console.log(selectedPlanet.avgTemp, "avgTemp");
      }
    });
  });
}

getPlanets();
