
const projects = [
  {
    category: "Hanji",
    works: [
      "슬픈 눈을 보기까지 걸리는 시간 (2026)",
      "새소리 (2026)",
      "우주에서 지표로 떨어진 암석 (2026)",
      "여행자 (2025)",
      "천천히 무너지는 중 (2026)",
      "금붕어 X마리가 연못에 생긴 날 (2025)",
      "네잎클로버 찾기 (2025)",
      "독버섯이 지면 초록 기둥만 남는다 (2025)",
      "태양에 닿을 때까지 (2025)",
      "사가토리이모토코자카초 (2025)",
      "다자이후시사이후 (2025)",
      "사가니손인몬젠초진초 (2025)",
      "이륜차 커튼 뒤엔 풀이 사라진 흙더미 (2025)",
      "딱지 (2023)",
      "물과 바람이 부는 (2023)",
      "죽은나무 (2023)",
      "우주먼지와 아기별 (2023)",
      "｢ ｣ (2023)",
      "[ ] (2023)",
      "{ } (2023)",
      "( ) (2023)",
      "〔 〕(2023)",
      "< > (2023)"
    ]
  },
  {
    category: "Suseok",
    works: [
      "11월 5일– 손등 (2025)",
      "5월 17일– 분수 (2025)",
      "1월 22일– 예류 (2025)",
      "11월 15일– 낙엽 (2025)",
      "사라진 뒤에 남은 것 (2025)",
      "등과 배 (2025)"
    ]
  }
].map((group, groupIndex) => ({
  category: group.category,
    works: group.works.map((title, index) => {

    const imagePaths = {
     "슬픈 눈을 보기까지 걸리는 시간": "the-time-it-takes-to-see-sad-eyes",
     "새소리": "birdsong",
     "우주에서 지표로 떨어진 암석": "rock-fallen-from-space",
     "여행자": "traveler",
     "천천히 무너지는 중": "slowly-collapsing",
     "금붕어 X마리가 연못에 생긴 날": "the-day-x-goldfish-appeared-in-the-pond",
     "네잎클로버 찾기": "finding-a-four-leaf-clover",
     "독버섯이 지면 초록 기둥만 남는다": "when-poisonous-mushrooms-fall-only-green-stems-remain",
     "태양에 닿을 때까지": "until-reaching-the-sun",
     "사가니손인몬젠초진초": "saga-nisonin-monzen-chincho",
     "다자이후시사이후": "dazaifu-shi-saifu",
     "사가토리이모토코자카초": "saga-toriimoto-kozaka-cho",
     "이륜차 커튼 뒤엔 풀이 사라진 흙더미": "a-mound-of-dirt",
     "딱지": "ttakji",
     "물과 바람이 부는": "where-water-and-wind-blow",
     "죽은나무": "dead-tree",
     "우주먼지와 아기별": "cosmic-dust-and-baby-stars",
     "｢ ｣": "corner-brackets",
     "{ }": "curly-brackets",
     "[ ]": "square-brackets",
     "( )": "round-brackets",
     "〔 〕": "tortoise-shell-brackets",
     "< >": "angle-brackets",
     "11월 5일– 손등": "nov-5-back-of-hand",
     "5월 17일– 분수": "may-17-fountain",
     "1월 22일– 예류": "jan-22-yehliu",
     "11월 15일– 낙엽": "nov-15-fallen-leaf",
     "사라진 뒤에 남은 것": "what-remains-after-disappearing",
     "등과 배": "back-and-belly"
    };

    const workName = title.replace(/\s*\(\d{4}\)$/, "");
const folder = imagePaths[workName];

const captions = {
  "슬픈 눈을 보기까지 걸리는 시간": [
    "슬픈 눈을 보기까지 걸리는 시간, 2026, 순지에 먹, 75 × 190cm",
    "The time it takes to see sad eyes, 2026, Ink on Sunji (Korean mulberry paper), 75 × 190cm"
  ],
  "새소리": [
    "새소리, 2026, 순지에 먹, 24 × 36cm",
    "Birdsong, 2026, Ink on Sunji (Korean mulberry paper), 24 × 36cm"
  ],
  "우주에서 지표로 떨어진 암석": [
    "우주에서 지표로 떨어진 암석, 2026, 순지에 먹, 53 × 33.5cm",
    "Rock fallen from space, 2026, Ink on Sunji (Korean mulberry paper), 53 × 33.5cm"
  ],
  "여행자": [
  "여행자, 2025, 순지에 먹, 26 × 17.7cm",
  "Traveler, 2025, Ink on Sunji (Korean mulberry paper), 26 × 17.7cm"
  ],
  "천천히 무너지는 중": [
    "천천히 무너지는 중, 2026, 순지에 먹, 145 × 75cm",
    "Slowly collapsing, 2026, Ink on Sunji (Korean mulberry paper), 145 × 75cm"
  ],
  "금붕어 X마리가 연못에 생긴 날": [
    "금붕어 X마리가 연못에 생긴 날, 2025, 순지에 먹, 172.5 × 84cm",
    "The day X goldfish appeared in the pond, 2025, Ink on Sunji (Korean mulberry paper), 172.5 × 84cm"
  ],
  "네잎클로버 찾기": [
    "네잎클로버 찾기, 2025, 순지에 먹, 145 × 75cm",
    "Finding a four-leaf clover, 2025, Ink on Sunji (Korean mulberry paper), 145 × 75cm"
  ],
  "독버섯이 지면 초록 기둥만 남는다": [
    "독버섯이 지면 초록 기둥만 남는다, 2025, 순지에 먹, 145 × 75cm",
    "When poisonous mushrooms fall, only green stems remain, 2025, Ink on Sunji (Korean mulberry paper), 145 × 75cm"
  ],
  "태양에 닿을 때까지": [
  "태양에 닿을 때까지, 2025, 순지에 먹, 124 × 75cm",
  "Until reaching the sun, 2025, Ink on Sunji (Korean mulberry paper), 124 × 75cm"
  ],
  "사가니손인몬젠초진초": [
  "사가니손인몬젠초진초, 2025, 순지에 먹, 145 × 75cm",
  "Saga Nisonin Monzen Chincho, 2025, Ink on Sunji (Korean mulberry paper), 145 × 75cm"
  ],
  "다자이후시사이후": [
  "다자이후시사이후, 2025, 순지에 먹, 145 × 75cm",
  "Dazaifu-shi Saifu, 2025, Ink on Sunji (Korean mulberry paper), 145 × 75cm"
  ],
  "사가토리이모토코자카초": [
  "사가토리이모토코자카초, 2025, 순지에 먹, 135 × 75cm",
  "Saga Toriimoto Kozaka-cho, 2025, Ink on Sunji (Korean mulberry paper), 135 × 75cm"
  ],
  "이륜차 커튼 뒤엔 풀이 사라진 흙더미": [
  "이륜차 커튼 뒤엔 풀이 사라진 흙더미, 2025, 순지에 먹, 180 × 75cm",
  "A Mound of Dirt Stripped of Grass Behind the Two-Wheeler Curtain, 2025, Ink on Sunji (Korean mulberry paper), 180 × 75cm"
  ],
  "딱지": [
  "딱지, 2023, 장지에 수묵, 130.3 × 97.0cm",
  "Ttakji, 2023, Ink on Jangji (traditional Korean paper), 130.3 × 97.0cm"
  ],
  "물과 바람이 부는": [
  "물과 바람이 부는, 2023, 장지에 수묵, 91.0 × 60.6cm",
  "Where Water and Wind Blow, 2023, Ink on Jangji (traditional Korean paper), 91.0 × 60.6cm"
  ],
  "죽은나무": [
  "죽은나무, 2023, 장지에 얼음과 먹, 각 24.2 × 34.8cm",
  "Dead Tree, 2023, Ice and ink on Jangji (traditional Korean paper), 24.2 × 34.8cm each"
  ],
  "우주먼지와 아기별": [
  "우주먼지와 아기별, 2023, 화선지에 얼음과 먹, 각 25.5 × 17.5cm",
  "Cosmic Dust and Baby Stars, 2023, Ice and ink on Korean paper, 25.5 × 17.5cm each"
  ],
  "｢ ｣": [
  "｢ ｣, 2023, 화선지에 얼음과 투명먹, 먹, 20 × 20cm",
  "｢ ｣, 2023, Ice, transparent ink, and black ink on Hwaseonji (traditional Korean paper), 20 × 20cm"
  ],
  "{ }": [
  "{ }, 2023, 옥당지에 얼음과 투명먹, 먹, 40 × 40cm",
  "{ }, 2023, Ice, transparent ink, and black ink on Okdangji (traditional Korean paper), 40 × 40cm"
  ],
  "[ ]": [
  "[ ], 2023, 옥당지에 얼음과 투명먹, 먹, 25 × 25cm",
  "[ ], 2023, Ice, transparent ink, and black ink on Okdangji (traditional Korean paper), 25 × 25cm"
  ],
  "( )": [
  "( ), 2023, 화선지에 얼음과 먹, 15 × 15cm",
  "( ), 2023, Ice and ink on Hwaseonji (traditional Korean paper), 15 × 15cm"
  ],
  "〔 〕": [
  "〔 〕, 2023, 화선지에 얼음과 투명먹, 먹, 10 × 10cm",
  "〔 〕, 2023, Ice, transparent ink, and black ink on Hwaseonji (traditional Korean paper), 10 × 10cm"
  ],
  "< >": [
  "< >, 2023, 화선지에 투명먹과 먹, 지름 15cm",
  "< >, 2023, Transparent ink and black ink on Hwaseonji (traditional Korean paper), Ø 15cm"
  ],
  "11월 5일– 손등": [
  "11월 5일– 손등, 2025, 바스우드, 순지에 먹, 8.4 × 7.5 × 1cm",
  "November 5 – Back of Hand, 2025, Basswood and ink on Sunji (Korean mulberry paper), 8.4 × 7.5 × 1cm"
  ],
  "5월 17일– 분수": [
  "5월 17일– 분수, 2025, 바스우드, 순지에 먹, 20.3 × 7.5 × 1cm",
  "May 17 – Fountain, 2025, Basswood and ink on Sunji (Korean mulberry paper), 20.3 × 7.5 × 1cm"
  ],
  "1월 22일– 예류": [
  "1월 22일– 예류, 2025, 바스우드, 순지에 먹, 12.5 × 7.7 × 1cm",
  "January 22 – Yehliu, 2025, Basswood and ink on Sunji (Korean mulberry paper), 12.5 × 7.7 × 1cm"
  ],
  "11월 15일– 낙엽": [
  "11월 15일– 낙엽, 2025, 바스우드, 순지에 먹, 17.8 × 7.7 × 1cm",
  "November 15 – Fallen Leaf, 2025, Basswood and ink on Sunji (Korean mulberry paper), 17.8 × 7.7 × 1cm"
  ],
  "사라진 뒤에 남은 것": [
  "사라진 뒤에 남은 것, 2025, 종이죽에 먹, 3.2 × 2 × 2cm",
  "What Remains After Disappearing, 2025, Ink on papier-mâché, 3.2 × 2 × 2cm"
  ],
  "등과 배": [
  "등과 배, 2025, 종이죽에 먹, 6 × 5 × 3.3cm",
  "Back and Belly, 2025, Ink on papier-mâché, 6 × 5 × 3.3cm"
  ]
};

// 회화 작품별 클로즈업 사진 개수
const detailImageCounts = {
  "슬픈 눈을 보기까지 걸리는 시간": 4,
  "새소리": 2,
  "우주에서 지표로 떨어진 암석": 1,
  "여행자": 1,
  "천천히 무너지는 중": 1,
  "금붕어 X마리가 연못에 생긴 날": 1,
  "네잎클로버 찾기": 1,
  "독버섯이 지면 초록 기둥만 남는다": 1,
  "태양에 닿을 때까지": 1,
  "사가토리이모토코자카초": 1,
  "다자이후시사이후": 1,
  "사가니손인몬젠초진초": 1,
  "이륜차 커튼 뒤엔 풀이 사라진 흙더미": 2
};

    return {
      id: `${groupIndex}-${index}`,
      title,
      images: folder && detailImageCounts[workName]
  ? Array.from(
      { length: detailImageCounts[workName] + 1 },
      (_, i) => ({
        src: `../assets/images/art/${folder}/${String(i + 1).padStart(2, "0")}.jpeg`,
        caption: i === 0
          ? (captions[workName] || []).join("\n")
          : ""
      })
    )
  : folder
  ? (["우주먼지와 아기별", "죽은나무", "11월 5일– 손등", "5월 17일– 분수", "1월 22일– 예류", "11월 15일– 낙엽", "사라진 뒤에 남은 것", "등과 배"].includes(workName)
      ? Array.from(
          {
           length: workName === "우주먼지와 아기별" ? 8
           : ["11월 5일– 손등", "등과 배"].includes(workName) ? 7
           : ["1월 22일– 예류", "사라진 뒤에 남은 것"].includes(workName) ? 5
           : workName === "11월 15일– 낙엽" ? 4
           : 6
          },
            (_, i) => ({
            src: `../assets/images/art/${folder}/${String(i + 1).padStart(2, "0")}.jpeg`,
            caption: (
             (workName === "11월 5일– 손등" && i < 6) ||
             (workName === "5월 17일– 분수" && i < 5) ||
             (workName === "1월 22일– 예류" && i < 4) ||
             (workName === "11월 15일– 낙엽" && i < 3) ||
             (workName === "사라진 뒤에 남은 것" && i < 4) ||
             (workName === "등과 배" && i < 6)
            )
            ? ""
            : (captions[workName] || []).join("\n")
          })
        )
      : [{
          src: `../assets/images/art/${folder}/01.jpeg`,
          caption: (captions[workName] || []).join("\n")
        }])
  : []
    };
  })
}));

const statementHTML = `
  <div class="text-section artist-statement">
    <h2>artist statement</h2>
    <h3>머물지 않는 것들의 기록</h3>

    <div class="statement-body">
      <p>일상의 견고한 질서 위로 예기치 않게 마주치는 이질적인 존재에 시선이 머문다.<br>규칙적인 풍경을 비집고 나타난 '어긋난 대상'은 생경한 감각으로 다가온다. 설명되지 않는 방식으로 자리 잡은 사물은 의지와 관계없이 일상의 일부가 되었다가, 예고 없이 사라진다. 이 불안정한 대상은 그 순간의 공기와 온도, 소리와 같은 감각들을 한데 머금고 있다. 시선은 대상과 그 주변의 감각이 분리되지 않은 상태에서 오래 머문다.</p>

      <p>이러한 존재가 언젠가 자취를 감출지도 모른다는 위태로움에서 작업은 시작된다. 다시 찾아간 자리에 사라져 있을지도 모른다는 불안은 기록을 낳는다. 주변 풍경을 비워내고 대상만을 남기는 방식은 그 순간 마주한 감각을 흩뜨리지 않기 위함이다. 여백 속 화면의 중심에 놓인 대상은 발견되었던 당시의 인상을 유지한 채 화면에 남는다. 주변으로부터 분리된 대상은 실제 크기와 관계없이 확대되어 그것이 시선에 남겼던 생경함을 드러낸다.</p>

      <p>세필로 그어 내리는 얇은 먹선은 이러한 감각을 드러내는 방식이다. 일기에 가볍게 올라가는 연필의 인상을 빌려오되, 쉽게 지워지고 흐려지는 흑연과 달리 먹은 한지 조직 사이로 스며든다. 이는 다른 이들의 시선에는 포착되지 못한 채 유실될 법한 이름 모를 존재를 붙들어 두기 위함이다. 흐릿하면서도 선명한 중묵 선들은 화면 위에서 겹치고 스쳐 지나가며 미세한 움직임을 남긴다. 촘촘히 반복되어 하나의 형상이 점차 화면 위에 드러나지만, 그 안에는 여전히 움직임을 품은 수 많은 선들의 흔적이 남아 있다. 짧고 유연한 선들은 대상이 지닌 갑작스러운 출현과 사라질 듯한 움직임을 따라 형성되며, 화면 위의 형상은 그 움직임이 잠시 붙들린 결과에 가깝다.</p>

      <p>얇고 투명한 순지는 대상이 지닌 위태로움을 드러낸다. 한지에 스며든 먹선과 미세한 변화에도 쉽게 반응하는 순지 사이에서, 붙들고자 하는 의지와 연약한 상태가 동시에 드러난다. 화면 위에 남겨진 대상은 일상의 일부로 확정되지 않고, 처음 마주했던 순간의 생경함을 유지한다.</p>

      <p>선의 층위 안에서 무심코 지나쳤던 무언가는 화면 위에 지워지지 않는 흔적으로 남는다. 그것은 특정한 이름이나 의미로 고정되지 않은 채, 시선이 멈추었던 순간의 어긋남으로 머문다. 집요한 손질은 그 기척을 가늠하며 감각의 흔적을 짚어간다. 무심히 지나쳤던 대상은 어느 순간 다시 떠오르고, 사라진 뒤에도 쉽게 지워지지 않는다. 작업은 그 기척을 따라가며, 언젠가 자취를 감출지도 모르는 존재를 기록으로 남겨 두기 위한 시도이다.</p>
    </div>

    <p class="statement-date">2026년 04월 29일 작성</p>
  
  <div class="statement-english" lang="en">

  <h3>A Record of Things That Do Not Stay</h3>

  <div class="statement-body">

    <p>My gaze lingers on unfamiliar presences unexpectedly encountered within the familiar order of everyday life. Objects that emerge out of place within otherwise orderly surroundings evoke a sense of estrangement. They become part of everyday life in inexplicable ways, regardless of intention, only to disappear without warning. These precarious objects hold within them the air, temperature, and sounds of the moment. My gaze remains where the object and its surrounding sensations have yet to separate.</p>

    <p>My practice begins with the precarious possibility that these presences may one day vanish. The unease that they might no longer be there upon my return gives rise to the act of recording. I remove the surrounding scenery and retain only the object to preserve the sensations of that encounter. Positioned at the center of an empty pictorial space, the object retains the impression it made when first discovered. Isolated from its surroundings, it is enlarged regardless of its actual size, revealing the sense of unfamiliarity it left upon my gaze.</p>

    <p>Fine ink lines drawn with a delicate brush are a means of expressing these sensations. They recall the light touch of pencil marks in a diary, yet unlike graphite, which easily fades or is erased, ink penetrates the fibers of hanji. Through this process, I seek to hold onto unnamed presences that might otherwise escape the attention of others and be lost. Soft yet distinct lines of medium-toned ink overlap and pass one another, leaving traces of subtle movement. Through their dense repetition, a form gradually emerges, while countless lines within it continue to hold a sense of motion. Short, supple strokes follow the object's sudden appearance and seemingly imminent disappearance. The resulting form is closer to a momentary suspension of that movement.</p>

    <p>Thin, translucent sunji reveals the precarious nature of these objects. Between the ink lines absorbed into the paper and the sunji that responds sensitively to even the slightest change, both the desire to preserve and the fragility of what is preserved become visible. The object remaining on the paper never becomes an established part of everyday life, retaining instead the unfamiliarity of the moment it was first encountered.</p>

    <p>Within the layers of lines, something once passed unnoticed remains as an indelible trace. Without being fixed to a particular name or meaning, it lingers as the momentary disruption that caused my gaze to pause. Through meticulous and repeated gestures, I follow the traces of these sensations, sensing their presence. An object once overlooked resurfaces at an unexpected moment and is not easily erased, even after its disappearance. My practice follows these faint presences, attempting to record what may one day vanish.</p>

  </div>

  <p class="statement-date">Written on April 29, 2026</p>

</div>
  </div>
`;

const aboutHTML = `
  <div class="text-section">
    <h2>CV</h2>

     <div class="cv-block">
      <p class="cv-name">한승윤 (b.2003)</p>

      <p class="cv-label">학력</p>
      <p class="cv-entry">2027 홍익대학교 미술대학 동양화과</p>

      <p class="cv-label">단체전</p>
      <p class="cv-entry">2025 &lt;어떤 말들은 입 없이 전해지고&gt;, 배렴가옥, 서울</p>
    </div>

    <div class="cv-block">
      <p class="cv-name">Han Seungyoon (b.2003)</p>

      <p class="cv-label">education</p>
      <p class="cv-entry">2027 Oriental Painting, Hongik University, Seoul, Korea</p>

      <p class="cv-label">group exhibitions</p>
      <p class="cv-entry">2025 &lt;Some Words Are Conveyed Without a Mouth&gt;, Baeryeom House, Seoul, Korea</p>
    </div>
  
      <h2 class="contact-heading">Contact</h2>
     <p>Instagram | <a href="https://www.instagram.com/han.s.yoon_archive/" target="_blank" rel="noopener noreferrer">@han.s.yoon_archive</a></p>
     <p>Email | <a href="mailto:sungyun.ham@gmail.com">sungyun.ham@gmail.com</a></p>
    </div>
`;

const layout = document.getElementById("layout");
const menuButtons = [...document.querySelectorAll(".menu button")];
const workList = document.getElementById("work-list");
const workContent = document.getElementById("work-content");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function alignColumns() {
  const button = document.querySelector(
    '.menu button[data-section="works"]'
  );

  if (!button) return;

  const layoutTop = layout.getBoundingClientRect().top;
  const buttonTop = button.getBoundingClientRect().top - layoutTop;
  const style = getComputedStyle(button);
  const textTop = buttonTop + parseFloat(style.paddingTop || 0);

  layout.style.setProperty(
    "--menu-baseline-top",
    `${Math.max(0, textTop)}px`
  );

  layout.style.setProperty(
    "--content-top",
    `${Math.max(0, textTop - 3)}px`
  );
}

function showSection(section) {
  menuButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.section === section
    );
  });

  layout.classList.toggle("works-mode", section === "works");
  layout.classList.toggle("info-mode", section !== "works");

  workList.innerHTML = "";
  workContent.innerHTML = "";
  workContent.scrollTop = 0;

  if (section === "works") {
    const inner = document.createElement("div");
    inner.className = "work-list-inner";

    projects.forEach(group => {
      const container = document.createElement("div");
      container.className = "work-group";

      const heading = document.createElement("h2");
      heading.textContent = group.category;
      container.appendChild(heading);

      group.works.forEach(work => {
       const button = document.createElement("button");
       button.type = "button";
       button.className = "work-item";
       button.dataset.work = work.id;
       button.textContent = work.title;

  if (work.title.startsWith("｢")) {
    button.classList.add("first-bracket");
  }

  if (work.title.startsWith("〔")) {
    button.classList.add("fifth-bracket");
  }

  if (work.title.startsWith("{")) {
    button.classList.add("curly-bracket");
  }

  container.appendChild(button);
  });

      inner.appendChild(container);
    });

    workList.appendChild(inner);
  }

  if (section === "statement") {
    workContent.innerHTML = statementHTML;
  }

  if (section === "about") {
    workContent.innerHTML = aboutHTML;
  }

  requestAnimationFrame(alignColumns);
}

function selectWork(id) {
  const work = projects
    .flatMap(group => group.works)
    .find(item => item.id === id);

  if (!work) return;

  workList.querySelectorAll(".work-item").forEach(button => {
    button.classList.toggle("active", button.dataset.work === id);
  });

  const images = work.images || [];

if (images.length) {

  // 우주먼지와 아기별 - 4열 × 2행
  if (
  work.title === "우주먼지와 아기별 (2023)" ||
  work.title === "죽은나무 (2023)"
) {
    workContent.innerHTML = `
      <figure class="artwork-figure">
        <div class="${work.title === "죽은나무 (2023)" ? "dead-tree-grid" : "cosmic-grid"}">
          ${images.map(image => `
            <img
              src="${escapeHTML(image.src)}"
              alt="${escapeHTML(work.title)}"
            >
          `).join("")}
        </div>
        <figcaption class="artwork-caption">
          ${escapeHTML(images[0].caption || "")}
        </figcaption>
      </figure>
    `;

  } else {

    // 기존 작품 이미지 표시
workContent.innerHTML = images.map((image, i) => `
  <figure class="artwork-figure">
    <img
      class="artwork-image image-${i + 1}"
      src="${escapeHTML(image.src)}"
      alt="${escapeHTML(work.title)}"
    >
    ${image.caption ? `
      <figcaption class="artwork-caption">
        ${escapeHTML(image.caption)}
      </figcaption>
    ` : ""}
  </figure>
`).join("");

  }

} else {
  workContent.innerHTML = `
    <div class="image-placeholder">
      ${escapeHTML(work.title)}
      <p>작품 이미지를 추가할 예정입니다.</p>
    </div>
  `;
}

// 슬픈 눈을 보기까지 걸리는 시간 - 연속 가로 스크롤
if (work.title === "슬픈 눈을 보기까지 걸리는 시간 (2026)") {

  const figures = workContent.querySelectorAll(".artwork-figure");

  if (figures.length >= 5) {

    const panorama = document.createElement("div");
    panorama.className = "sad-eyes-panorama";
    panorama.tabIndex = 0;
    panorama.setAttribute("aria-label", "Scroll horizontally to explore artwork details");

    // 02, 03, 04번 이미지를 하나의 영역으로 연결
    figures[1].before(panorama);

    [1, 2, 3].forEach(index => {
      panorama.appendChild(figures[index]);
    });

    // 마우스 드래그
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;

    panorama.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      isDragging = true;
      startX = event.clientX;
      startScroll = panorama.scrollLeft;

      panorama.classList.add("dragging");
      panorama.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    panorama.addEventListener("pointermove", event => {
      if (!isDragging) return;

      panorama.scrollLeft =
        startScroll - (event.clientX - startX);
    });

    function stopDragging() {
      isDragging = false;
      panorama.classList.remove("dragging");
    }

    panorama.addEventListener("pointerup", stopDragging);
    panorama.addEventListener("pointercancel", stopDragging);
    panorama.addEventListener("lostpointercapture", stopDragging);
  }
}

workContent.scrollTop = 0;
}

menuButtons.forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

workList.addEventListener("click", event => {
  const button = event.target.closest("[data-work]");
  if (button) selectWork(button.dataset.work);
});

window.addEventListener("resize", alignColumns);
window.addEventListener("load", alignColumns);

if (document.fonts) {
  document.fonts.ready.then(alignColumns);
}

// 초기 화면: 모든 목차와 콘텐츠 닫기
function resetPage() {
  menuButtons.forEach(button => {
    button.classList.remove("active");
  });

  layout.classList.remove("works-mode", "info-mode");

  workList.innerHTML = "";
  workContent.innerHTML = "";
  workList.scrollTop = 0;
  workContent.scrollTop = 0;

  requestAnimationFrame(alignColumns);
}

document.getElementById("reset-page").addEventListener("click", resetPage);

resetPage();

// 왼쪽 아래 돌 회전 애니메이션
const sidebarStone = document.querySelector(".sidebar-stone");

const stoneFrames = [
  "back-and-belly_01.png",
  "back-and-belly_02.png",
  "back-and-belly_03.png",
  "back-and-belly_04.png",
  "back-and-belly_05.png",
  "back-and-belly_06.png",
  "back-and-belly_07.png"
];

const stoneFolder = "../assets/images/back-and-belly/";

// 이미지 미리 불러오기
stoneFrames.forEach(filename => {
  const image = new Image();
  image.src = stoneFolder + filename;
});

let stoneFrameIndex = 0;

setInterval(() => {
  stoneFrameIndex = (stoneFrameIndex + 1) % stoneFrames.length;
  sidebarStone.src = stoneFolder + stoneFrames[stoneFrameIndex];
}, 500);


// =================================
// MOBILE - 화면 전환 및 뒤로가기
// =================================

const mobileBack = document.getElementById("mobile-back");

// 메인 메뉴 선택
menuButtons.forEach(button => {
  button.addEventListener("click", () => {
    layout.classList.remove("mobile-detail");
    workList.scrollTop = 0;
  });
});

// 작품 선택 시 감상 화면으로 이동
workList.addEventListener("click", event => {
  const button = event.target.closest("[data-work]");

  if (!button) return;

  layout.classList.add("mobile-detail");
  workContent.scrollTop = 0;
});

// 뒤로가기
mobileBack.addEventListener("click", () => {

  // 작품 감상 → 작품 목차
  if (
    layout.classList.contains("works-mode") &&
    layout.classList.contains("mobile-detail")
  ) {
    layout.classList.remove("mobile-detail");

    workContent.innerHTML = "";
    workContent.scrollTop = 0;

    workList.querySelectorAll(".work-item").forEach(button => {
      button.classList.remove("active");
    });

    return;
  }

  // 작품 목차 / Artist statement / About → 메인 메뉴
  layout.classList.remove("mobile-detail");
  resetPage();
});

// 이름 클릭 시 모바일 상태도 초기화
document.getElementById("reset-page").addEventListener("click", () => {
  layout.classList.remove("mobile-detail");
});
