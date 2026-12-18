
const projects = [
  {
    category: "Art Film",
    works: [
      {
        id: "ibon",
        title: "이본(異本) | Another Version (2026)",
                media: [
          {
            type: "youtube",
            id: "Ij_spjZ3cAg"
          },
          ...Array.from({ length: 24 }, (_, i) => ({
            type: "image",
            src: `../assets/video/ibon/${String(i + 1).padStart(2, "0")}.jpeg`
          }))
        ]
      }
    ]
  },
  {
    category: "Brand Film Project",
    works: [
      {
        id: "granhand",
        title: "GRANHAND (2026)",
        media: [
          {
            type: "youtube",
            id: "Z9bibJFKBF4"
          },
          ...Array.from({ length: 14 }, (_, i) => ({
            type: "image",
            src: `../assets/video/granhand/${String(i + 1).padStart(2, "0")}.jpeg`
          }))
        ]
      }
    ]
  },
  {
    category: "K-Culture Promotion",
    works: [
      {
        id: "ink",
        title: "Traces of Korea_Ink (2026)",
        media: [
          {
            type: "youtube",
            id: "9nJErXaEMnM"
          },
          ...Array.from({ length: 23 }, (_, i) => ({
            type: "image",
            src: `../assets/video/traces-of-korea-ink/${String(i + 1).padStart(2, "0")}.jpeg`
          }))
        ]
      }
    ]
  },
  {
    category: "Experimental Art",
    works: [
      {
        id: "stardust",
        title: "별의 탄생과 죽음의 순환 | Stardust Cycle (2025)",
        media: [
          {
            type: "youtube",
            id: "QtzLCSZLuKE"
          },
          ...Array.from({ length: 24 }, (_, i) => ({
            type: "image",
            src: `../assets/video/stardust-cycle/${String(i + 1).padStart(2, "0")}.jpeg`
          }))
        ]
      }
    ]
  }
];

const statementHTML = `
  <div class="text-section video-statement">
    <h2>artist statement</h2>

    <div class="statement-body">
      <div lang="ko">
        <p>
          한국적인 것이 시간과 매체의 변화 속에서 어떤 형태로 지속될 수 있는지 탐구한다.
        </p>

        <p>
          동양화를 기반으로 한국의 문화와 사상, 기억과 정서를 새로운 시각 언어로 풀어낸다. 회화에서 영상으로, 전통에서 동시대의 기술로 작업의 <br>영역을 확장하며 한국적인 것이 지닌 다양한 가능성을 모색한다.
        </p>

        <p>
          한국적 헤리티지가 과거에 머무르지 않고, 시대와 매체를 넘나들며 새로운 형태로 지속되고 순환하기를 바란다.
        </p>
      </div>

      <div lang="en">
        <p>
          I explore the forms in which Korean cultural identity can endure through changes in time and media.
        </p>

        <p>
          Grounded in traditional Korean painting, my practice translates Korean culture, philosophy, memories, and emotions into a new visual language. Expanding from painting to moving images, and from tradition to contemporary technology, I explore the diverse possibilities inherent in Korean cultural identity.
        </p>

        <p>
          I hope that Korean heritage does not remain confined to the past, but continues to evolve and circulate in new forms across time and media.
        </p>
      </div>
    </div>
  </div>
`;

const aboutHTML = `
  <div class="text-section">
    <h2>CV</h2>

    <div class="cv-block">
      <p>한승윤 (b.2003)</p>
      <p>학력</p>
            <p>2027 Oriental Painting, Hongik University, Seoul, Korea</p>
    </div>

    <div class="cv-block">
      <p>Han Seungyoon (b.2003)</p>
      <p>education</p>
            <p>2027 Oriental Painting, Hongik University, Seoul, Korea</p>
    </div>

    <h2 class="contact-heading">Contact</h2>
    <p>Instagram | <a href="https://www.instagram.com/han.s._yoon/" target="_blank" rel="noopener noreferrer">@han.s._yoon</a></p>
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

  const media = work.media || [];

  if (media.length) {
    workContent.innerHTML = media.map(item => {
      if (item.type === "youtube") {
  return `
    <figure class="artwork-figure">
      <iframe
        class="artwork-video"
        data-src="https://www.youtube-nocookie.com/embed/${escapeHTML(item.id)}?autoplay=1&controls=1&rel=0&playsinline=1"
        title="${escapeHTML(work.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
    </figure>
  `;
}

      if (item.type === "video") {
        return `
          <figure class="artwork-figure">
            <video
              class="artwork-video"
              controls
              playsinline
              preload="metadata"
            >
              <source
                src="${escapeHTML(item.src)}"
                type="video/mp4"
              >
            </video>
          </figure>
        `;
      }

      if (item.type === "image") {
        return `
          <figure class="artwork-figure">
            <img
              class="artwork-image"
              loading="lazy"
              src="${escapeHTML(item.src)}"
              alt="${escapeHTML(work.title)}"
            >
            <figcaption class="artwork-caption">
              ${escapeHTML(item.caption || "")}
            </figcaption>
          </figure>
        `;
      }

      return "";
    }).join("");
  } else {
    workContent.innerHTML = `
      <div class="image-placeholder">
        ${escapeHTML(work.title)}
        <p>작품 이미지와 영상을 추가할 예정입니다.</p>
      </div>
    `;
  }

/* =================================
   IBON - 이미지 배치
================================= */

if (id === "ibon") {
  const figures = [...workContent.querySelectorAll(
    '.artwork-figure:has(.artwork-image[src*="/ibon/"])'
  )];

  if (figures.length) {
    const gallery = document.createElement("div");
    gallery.className = "ibon-gallery";

    figures[0].before(gallery);

    figures.forEach((figure, index) => {
      const number = index + 1;

      figure.classList.add("ibon-image");
      figure.classList.add(`ibon-image-${number}`);

      if (number === 1 || number === 8 || number === 17 || number === 24) {
        figure.classList.add("ibon-full");
      }

      gallery.appendChild(figure);
    });
  }
}

/* =================================
   IBON - 영상 캡션
================================= */

if (id === "ibon") {
  const videoFigure = workContent.querySelector(
    ".artwork-figure:has(.artwork-video)"
  );

  if (videoFigure) {
    videoFigure.insertAdjacentHTML("beforeend", `
      <figcaption class="video-project-caption">
        <div class="video-project-title">
          이본(異本) | Another Version (2026)
        </div>

        <div>AI Concept Film · Art Film · Academic Project</div>
        <div>1440 × 1080 · 4:3 · 24 fps · 02:16</div>

        <div class="video-project-tools">
          <div>Image Generation — Midjourney, ChatGPT, Seedream</div>
          <div>Video Generation — Midjourney, Higgsfield</div>
          <div>Video & Sound Editing — Adobe Premiere Pro</div>
        </div>

        <div class="ibon-music-credits">
          <div class="ibon-credit-title">Music Credits</div>

          <div>비밀의 정원 · 박다울 (Park Daul)</div>

          <div class="ibon-music-notice">
            Music used with permission for non-commercial purposes.
          </div>
        </div>
      </figcaption>
    `);
  }
}

/* =================================
   IBON - 작품 설명
================================= */

if (id === "ibon") {
  workContent.insertAdjacentHTML("beforeend", `
    <section class="video-project-description">

      <h3>Project Description</h3>

      <div lang="ko">
        <p>
          이본(異本)은 동일한 원본에서 비롯되었으나 서로 다른 형태로 전해지는 판본을 의미한다.
        </p>

        <p>
          외할머니의 예물함에 대한 개인적인 기억에서 출발하여, 세대를 거쳐 이어지는 한국적 정서와 기억을 영상으로 재해석한 작업이다.
        </p>

        <p>
          기억 속 전통 오브제들을 비현실적인 크기와 공간, 몽환적인 이미지의 흐름으로 재구성하였다. <br>할머니의 시간에서 나의 시간으로 이어지는 기억이 동시대의 기술과 시각 언어를 통해 또 하나의 이본으로 존재할 수 있음을 이야기한다.
        </p>
      </div>

      <div lang="en">
        <p>
          The Korean term ibon (異本) refers to a variant of the same text that differs in form or content from other versions.
        </p>

        <p>
          Originating from a personal memory of my grandmother’s wedding chest, this film reinterprets Korean cultural sensibilities and memories passed down through generations.
        </p>

        <p>
          Traditional objects drawn from memory are reimagined through surreal scales, spaces, and dreamlike imagery. <br>The film explores how memories carried from my grandmother’s time into my own can take on another form through contemporary technology and visual language.
        </p>
      </div>

    </section>
  `);
}

  if (id === "granhand") {
    const videoFigure = workContent
      .querySelector(".artwork-video")
      .closest(".artwork-figure");

    videoFigure.insertAdjacentHTML("beforeend", `
      <figcaption class="video-project-caption">
        <div class="video-project-title">
          GRANHAND — Brand Film (2026)
        </div>
        <div>AI Brand Film · Personal Project</div>
        <div>1920 × 1080 · 16:9 · 24 fps · 00:48</div>

        <div class="video-project-tools">
          <div>Image Generation — ChatGPT</div>
          <div>Video Generation — Seedance</div>
          <div>Editing & Color Grading — Adobe Premiere Pro</div>
        </div>
      </figcaption>
    `);

    workContent.insertAdjacentHTML("beforeend", `
      <section class="video-project-description">

        <h3>Project Description</h3>

        <div lang="ko">
          <p>그랑핸드가 가진 공간적 감성과 향에 대한 서사를 AI 영상으로 재해석한 브랜드 필름이다.</p>

          <p>평소 관심을 가지고 있던 브랜드에 대한 개인적인 경험에서 출발하여, 향이라는 비가시적인 감각을 시각적 이미지로 표현하고자 했다.<br> 수지 살몬의 향 스토리에 등장하는 꽃다발과 과일을 중심으로, 한옥과 자연광, 바람, 여름의 공기를 담아 브랜드 특유의 한국적이고 담백한<br> 분위기를 표현했다.</p>

          <p>제품의 기능을 직접적으로 설명하기보다 감각적인 이미지의 흐름을 통해 향이 만들어내는 공간과 정서를 전달하고자 했다.</p>
        </div>

        <div lang="en">
          <p>This AI-generated brand film reinterprets GRANHAND’s spatial sensibility and its approach to storytelling through scent.</p>

          <p>Inspired by personal experiences with the brand, the project explores how the invisible sensation of fragrance can be translated into visual imagery. Drawing on the scent narrative of Susie Salmon, flowers and fruit are brought together with traditional Korean architecture, natural sunlight, gentle breezes, and summer air to reflect the brand’s understated Korean aesthetic.</p>

          <p>Rather than directly describing the functions of the products, the film conveys the atmosphere and emotions evoked by fragrance through a sequence of sensory images.</p>
        </div>

      </section>
    `);
  }

/* STARDUST - 이미지 그룹 설정 */
if (id === "stardust") {
  const groups = [
    {
      className: "stardust-group-01",
      numbers: ["01", "02", "03", "04"]
    },
    {
      className: "stardust-group-02",
      numbers: ["06", "07", "08", "09", "10", "11"]
    }
  ];

  groups.forEach(({ className, numbers }) => {
    const images = numbers.map(num =>
      workContent.querySelector(
        `.artwork-image[src*="/stardust-cycle/${num}.jpeg"]`
      ).closest(".artwork-figure")
    );

    const group = document.createElement("div");
    group.className = className;

    images[0].before(group);
    images.forEach(figure => group.appendChild(figure));
  });
}
/* STARDUST - 영상 캡션 및 작품 설명 */
if (id === "stardust") {
  const videoFigure = workContent.querySelector(
    ".artwork-figure:has(.artwork-video)"
  );

  if (videoFigure) {
    videoFigure.insertAdjacentHTML("beforeend", `
      <figcaption class="video-project-caption">
        <div class="video-project-title">
          별의 탄생과 죽음의 순환 | Stardust Cycle (2025)
        </div>
        <div>AI Experimental Art Film · Academic Project</div>
        <div>1430 × 1080 · 4:3 · 24 fps · 01:10</div>

        <div class="video-project-tools">
          <div>Image Generation — Midjourney</div>
          <div>Video Generation — Kling AI</div>
          <div>Video & Sound Editing — Adobe Premiere Pro</div>
        </div>
      </figcaption>
    `);
  }

  workContent.insertAdjacentHTML("beforeend", `
    <section class="video-project-description">
      <h3>Project Description</h3>

      <div lang="ko">
        <p>
          얼음 위에 먹을 떨어뜨리고, 얼음이 녹으며 한지에 스며드는 우연적인 번짐을 활용한 기존 회화 작업을 AI 영상으로 확장한 실험적 아트필름이다.
        </p>

        <p>
          먹이 응축되고 확산되는 모습에서 별의 탄생과 폭발을 연상하였으며, 동양사상에서 우주 만물을 구성하는 근원인 ‘기(氣)’와 현대 우주론의 우주먼지 개념을 <br>연결했다. 먼지에서 별로, 다시 먼지로 돌아가는 우주의 물질 순환을 오행의 변화 원리에 빗대어 회화적으로 표현하고자 했다.
        </p>

        <p>
          직접 제작한 회화 작품을 시각적 레퍼런스로 활용하여 먹 특유의 질감과 번짐을 구현하고, 얼음의 크기와 한지의 물리적 특성으로 인해 제한되었던 회화 작업에 <br>공간적 확장성과 시간성을 부여했다. 먹의 응축과 확산, 빛의 발산과 소멸을 중심으로 별의 탄생과 죽음을 표현하며, 다시 처음으로 돌아가는 순환적 영상 구조를 <br>구성했다.
        </p>

        <p>
          예측할 수 없는 먹의 번짐과 데이터 및 연산을 기반으로 생성되는 AI의 우연성을 결합하여, 자연과 인공의 경계에서 새로운 회화적 표현 가능성을 탐구하고자 했다.
        </p>
      </div>

      <div lang="en">
        <p>
          This experimental AI art film extends an existing painting practice that explores the unpredictable diffusion of ink on hanji as ice gradually melts.
        </p>

        <p>
          The condensation and dispersion of ink evoke the birth and explosion of stars. Drawing a conceptual connection between Qi, the fundamental force underlying all things in Eastern philosophy, and cosmic dust in modern cosmology, the film reinterprets the cycle of cosmic matter—from dust to stars and back to dust—through the principles of the Five Elements.
        </p>

        <p>
          Using my own paintings as visual references, the film recreates the distinctive textures and diffusion of ink while introducing spatial expansion and temporality beyond the physical limitations of ice and hanji. The condensation and dispersion of ink, together with the emission and disappearance of light, depict the birth and death of stars within a cyclical visual structure that returns to its beginning.
        </p>

        <p>
          By combining the unpredictable nature of ink diffusion with the algorithmic chance of AI-generated imagery, the project explores new possibilities for painterly expression at the intersection of the natural and the artificial.
        </p>
      </div>
    </section>
  `);
}

/* TRACES OF KOREA_INK - 영상 캡션 및 작품 설명 */
if (id === "ink") {
  const videoFigure = workContent.querySelector(
    ".artwork-figure:has(.artwork-video)"
  );

  if (videoFigure) {
    videoFigure.insertAdjacentHTML("beforeend", `
      <figcaption class="video-project-caption">
        <div class="video-project-title">
          Traces of Korea_Ink (2026)
        </div>

        <div>AI Media Art · K-Culture Promotion · Academic Project</div>
        <div>3840 × 2160 · 16:9 · 24 fps · 01:15</div>

        <div class="video-project-tools">
          <div>Image Generation — Midjourney, ChatGPT</div>
          <div>Video Generation — Midjourney, Runway</div>
          <div>Video & Sound Editing — Adobe Premiere Pro</div>
        </div>

        <div class="ink-music-credits">
          <div class="ink-credit-title">Music Credits</div>

          <div>혼불 8 — 맥(脈) · 임준희</div>
          <div>감정의 집 (House of Emotions) · 최지혜</div>
          <div>A Beautiful Life · 안현정</div>
          <div>Performed by Seoul Metropolitan Traditional Orchestra (서울시국악관현악단)</div>

          <div class="ink-music-notice">
            Created for non-commercial and educational purposes.<br>
            Original music sources are listed in the YouTube video description.
          </div>
        </div>
      </figcaption>
    `);
  }

  workContent.insertAdjacentHTML("beforeend", `
    <section class="video-project-description">

      <h3>Project Description</h3>

      <div lang="ko">
        <p>
          수묵의 조형적 특성과 한국의 민속적 전통 요소를 바탕으로 한국 문화의 미감을 동시대적으로 재해석한 AI 미디어아트 영상이다. 도심 속 공공·야외 미디어 파사드를 통한 한국 문화 홍보를 목적으로 기획하였다.
        </p>

        <p>
          완성된 전통문화의 이미지를 보여주는 기존의 홍보 영상과 달리, 먹의 필선으로부터 형태가 만들어지고 변형되는 과정에 주목했다. 서민의 일상과 정서, 해학과 염원이 담긴 민속 오브제를 중심으로 먹의 농담과 갈필, 번짐과 스밈을 활용하였으며, 여백을 형태가 생성되고 소멸하는 공간으로 설정했다.
        </p>

        <p>
          먹의 응축과 폭발, 확산과 순환을 중심으로 영상의 구조를 구성했다. 국악관현악 연주 음원을 재편집하여 사운드의 리듬과 영상의 움직임을 연결하고, 필묵의 동세와 빠르고 역동적인 화면 전개를 통해 전통의 미감과 리듬을 현대적인 감각으로 표현하고자 했다.
        </p>

        <p>
          전통을 고정된 과거가 아닌 현재에도 지속적으로 생성되고 변화하는 문화로 바라보았다. AI의 학습과 생성, 변형의 과정에서 전통문화가 계승되고 변화해 온 방식과의 유사성을 발견하고, 이를 통해 전통의 단순한 재현을 넘어 동시대적 시각 언어로 재구성하고자 했다.
        </p>
      </div>

      <div lang="en">
        <p>
          This AI-generated media artwork reinterprets Korean aesthetics through the visual qualities of traditional ink painting and Korean folk culture. The project was conceived to promote Korean culture through public outdoor media façades in urban spaces.
        </p>

        <p>
          Rather than presenting fully formed images of traditional culture, as conventional promotional videos often do, the film focuses on the process through which forms emerge and transform from ink strokes. Drawing on folk objects that embody everyday life, emotions, humor, and aspirations, the film explores tonal variations, dry brushstrokes, ink diffusion, and absorption, while treating negative space as a field in which forms emerge and disappear.
        </p>

        <p>
          The visual structure follows a cycle of condensation, explosion, expansion, and renewal. Recordings of traditional Korean orchestral music were re-edited to connect musical rhythms with visual movement. Through the dynamic energy of ink strokes and rapid visual transitions, the film reinterprets traditional aesthetics and rhythms with a contemporary sensibility.
        </p>

        <p>
          The project approaches tradition not as a fixed remnant of the past, but as a living culture that continues to evolve. By drawing parallels between the processes of AI learning, generation, and transformation and the ways in which traditions have been inherited and reshaped, the film seeks to move beyond the reproduction of tradition and reconstruct it through a contemporary visual language.
        </p>
      </div>

    </section>

    <section class="ink-facade-section">

      <figure class="artwork-figure">
        <iframe
          class="artwork-video"
          data-src="https://www.youtube-nocookie.com/embed/ob-ORn67Blc?autoplay=1&controls=1&rel=0&playsinline=1"
          title="Media Façade Application — Gwanghwamun"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>

        <figcaption class="video-project-caption">
          <div class="video-project-title">
            Media Façade Application — Gwanghwamun (2026)
          </div>

          <div>Media Façade Concept Visualization</div>
          <div>1920 × 1080 · 16:9 · 24 fps · 01:15</div>

          <div class="video-project-tools">
            <div>Proposed Site — Gwanghwamun, Seoul, Korea</div>
          </div>
        </figcaption>
      </figure>

      <section class="video-project-description ink-facade-description">

        <div lang="ko">
          <p>
            조선시대 궁궐 건축과 현대 미디어 기술이 공존하는 광화문을 프로젝트의 적용 공간으로 선정했다. 광화문의 역사적 상징성과 공공성, 접근성은 한국 전통문화를 동시대적으로 <br>재해석하는 프로젝트의 방향성과 연결된다.
          </p>

          <p>
            광화문 정면의 건축적 실루엣을 활용하여 수묵 기반의 영상 콘텐츠와 건축 구조가 결합되는 미디어 파사드 환경을 가정했다. 프로젝션 맵핑을 통한 공간적 확장을 시각화하고, <br>국내외 관광객과 다양한 연령층이 자연스럽게 한국 문화를 경험할 수 있는 공공 미디어아트 콘텐츠로서의 활용 가능성을 제시하고자 했다.
          </p>
        </div>

        <div lang="en">
          <p>
            Gwanghwamun, where traditional Joseon-era palace architecture meets contemporary media technology, was selected as the proposed site for the project. <br>Its historical symbolism, public character, and accessibility align with the project's aim of reinterpreting Korean traditional culture through a contemporary visual language.
          </p>

          <p>
            Using the architectural silhouette of Gwanghwamun, the project visualizes a proposed media façade environment in which ink-based imagery interacts with the architectural structure. Through the concept of projection mapping, it explores the spatial extension of the film and its potential as public media art that allows domestic and international visitors of all ages to experience Korean culture.
          </p>
        </div>

      </section>

    </section>
  `);
}

  /* 유튜브 재생 전 커스텀 썸네일 */
  workContent.querySelectorAll("iframe.artwork-video[data-src]").forEach(iframe => {
    const videoURL = iframe.dataset.src;
    const videoID = videoURL.split("/embed/")[1].split("?")[0];

    const preview = document.createElement("button");
    preview.type = "button";
    preview.className = "artwork-video video-preview";
    preview.setAttribute("aria-label", "Play video");

    preview.innerHTML = `
      <img
        src="https://i.ytimg.com/vi/${videoID}/maxresdefault.jpg"
        alt=""
      >
      <span class="video-play-icon"></span>
    `;

    const thumbnail = preview.querySelector("img");

    thumbnail.onerror = () => {
      thumbnail.onerror = null;
      thumbnail.src = `https://i.ytimg.com/vi/${videoID}/hqdefault.jpg`;
    };

    preview.addEventListener("click", () => {
      iframe.src = videoURL;
      preview.replaceWith(iframe);
    }, { once: true });

    iframe.replaceWith(preview);
  });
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

