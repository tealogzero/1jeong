const places = [
  {
    name: "충무중학교",
    category: "학교 · 추억",
    emoji: "🏫",
    intro: "동네 골목 끝, 조용한 운동장과 교실이 남아 있는 나의 학창 시절 공간.",
    address: "경상남도 통영시 평인일주로 65 (인평동)",
    lat: 34.8398,
    lng: 128.4148
  },
  {
    name: "통영대교",
    category: "다리 · 산책",
    emoji: "🌉",
    intro: "운하 위로 펼쳐진 다리, 바닷바람을 맞으며 천천히 걷기 좋은 길.",
    address: "경상남도 통영시 미수해안로 53-1",
    lat: 34.8295,
    lng: 128.4048
  },
  {
    name: "충무교",
    category: "다리 · 운하",
    emoji: "🌊",
    intro: "통영운하를 가로지르는 다리, 배와 물결 소리를 들으며 걷는 조용한 코스.",
    address: "경상남도 통영시 당동 (미수동 방향)",
    lat: 34.8344,
    lng: 128.4095
  },
  {
    name: "미수해양공원",
    category: "공원 · 바다",
    emoji: "🌿",
    intro: "파도 소리와 나무 그늘만 있는, 한적한 해안 공원.",
    address: "경상남도 통영시 미수해안로 45 (미수동 913-22)",
    lat: 34.8407,
    lng: 128.3965
  },
  {
    name: "이순신공원",
    category: "공원 · 해안",
    emoji: "🌅",
    intro: "해안 데크를 따라 이어지는 산책로, 바다를 바라보며 걷기 좋은 곳.",
    address: "경상남도 통영시 멘데해안길 205 (정량동 688-1)",
    lat: 34.8448,
    lng: 128.4442
  },
  {
    name: "강구안",
    category: "항구 · 산책",
    emoji: "⚓",
    intro: "항구 골목과 바닷길을 천천히 거닐기 좋은, 통영의 대표 산책로.",
    address: "경상남도 통영시 중앙동",
    lat: 34.8437,
    lng: 128.4239
  }
];

const map = L.map("map", {
  zoomControl: true,
  scrollWheelZoom: true
}).setView([34.838, 128.415], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

function createEmojiIcon(emoji) {
  return L.divIcon({
    html: emoji,
    className: "emoji-marker",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });
}

function createPopupContent(place) {
  return `
    <div class="popup">
      <div class="popup__header">
        <span class="popup__emoji">${place.emoji}</span>
        <h3 class="popup__title">${place.name}</h3>
      </div>
      <span class="popup__category">${place.category}</span>
      <p class="popup__intro">${place.intro}</p>
      <p class="popup__address">${place.address}</p>
    </div>
  `;
}

const markers = [];
const placeList = document.getElementById("placeList");

places.forEach((place, index) => {
  const marker = L.marker([place.lat, place.lng], {
    icon: createEmojiIcon(place.emoji)
  })
    .addTo(map)
    .bindPopup(createPopupContent(place));

  markers.push(marker);

  const li = document.createElement("li");
  li.className = "place-item";
  li.innerHTML = `
    <span class="place-item__emoji">${place.emoji}</span>
    <div>
      <p class="place-item__name">${place.name}</p>
      <p class="place-item__category">${place.category}</p>
    </div>
  `;

  li.addEventListener("click", () => {
    map.setView([place.lat, place.lng], 15, { animate: true });
    marker.openPopup();
    setActiveItem(index);
  });

  placeList.appendChild(li);
});

function setActiveItem(activeIndex) {
  document.querySelectorAll(".place-item").forEach((item, i) => {
    item.classList.toggle("is-active", i === activeIndex);
  });
}

const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
map.fitBounds(bounds, { padding: [48, 48] });
