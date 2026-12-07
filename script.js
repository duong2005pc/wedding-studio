
const templates = [
  {
    id: "golden",
    name: "THE GOLDEN PROMISE",
    tag: "Sang trọng · Hiện đại",
    subtitle: "An elegant promise",
    klass: "theme-golden",
    script: "The Wedding Of",
    symbol: "✧"
  },
  {
    id: "blush",
    name: "Blush Romance",
    tag: "Lãng mạn · Ngọt ngào",
    subtitle: "A tender love story",
    klass: "theme-blush",
    script: "Our Love Story",
    symbol: "❀"
  },
  {
    id: "garden",
    name: "Garden Love",
    tag: "Trong lành · Thiên nhiên",
    subtitle: "Where love grows",
    klass: "theme-garden",
    script: "In The Garden",
    symbol: "❧"
  },
  {
    id: "korean",
    name: "Korean Day",
    tag: "Tinh tế · Tối giản",
    subtitle: "A beautiful day",
    klass: "theme-korean",
    script: "Our Special Day",
    symbol: "—"
  },
  {
    id: "cinema",
    name: "Cinema Night",
    tag: "Điện ảnh · Cuốn hút",
    subtitle: "A love in frames",
    klass: "theme-cinema",
    script: "The Main Event",
    symbol: "✦"
  },
  {
    id: "royal",
    name: "Royal Classic",
    tag: "Quý phái · Cổ điển",
    subtitle: "A royal celebration",
    klass: "theme-royal",
    script: "A Royal Wedding",
    symbol: "♛"
  }
];

const $ = id => document.getElementById(id);

let active = 0;
let photoData = "";

const fields = [
  "groomName",
  "brideName",
  "weddingDate",
  "weddingTime",
  "venue",
  "message"
];

function formData() {
  return Object.fromEntries(
    fields.map(id => [id, $(id).value])
  );
}

function toast(msg) {
  const el = $("toast");

  el.textContent = msg;
  el.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    el.classList.remove("show");
  }, 2600);
}

// HIỂN THỊ 6 MẪU THIỆP
function renderCards() {
  $("templateGrid").innerHTML = templates.map((t, i) => `
    <button
      type="button"
      class="template-card ${i === active ? "active" : ""} ${t.klass}"
      data-index="${i}"
      aria-label="Chọn mẫu ${t.name}"
    >
      <div class="template-thumb">
        <div class="thumb-content">
          <span class="thumb-caption">${t.subtitle}</span>
          <span class="thumb-script">${t.script}</span>
          <span class="thumb-names">♡ & ♡</span>
          <span class="thumb-caption">
            ${t.symbol} WEDDING INVITATION ${t.symbol}
          </span>
        </div>
      </div>

      <div class="template-meta">
        <span>
          <strong>${String(i + 1).padStart(2, "0")}. ${t.name}</strong>
          <small>${t.tag}</small>
        </span>

        <span class="template-arrow">↗</span>
      </div>
    </button>
  `).join("");

  document.querySelectorAll(".template-card").forEach(card => {
    card.addEventListener("click", () => {
      selectTemplate(Number(card.dataset.index));
    });
  });
}

// CHUYỂN ĐỔI MẪU
function selectTemplate(index) {
  active = (index + templates.length) % templates.length;

  const t = templates[active];
  const card = $("invitation");

  card.className = `invitation ${t.klass}`;

  $("inviteScript").textContent = t.script;

  $("templatePosition").textContent =
    `${String(active + 1).padStart(2, "0")} / 06`;

  renderCards();

  // Chạy lại animation khi đổi mẫu
  const inner = card.querySelector(".invite-inner");

  inner.style.animation = "none";
  void inner.offsetWidth;
  inner.style.animation = "";

  toast(`Đã chuyển sang ${t.name}`);

  localStorage.setItem(
    "weddingStudioTemplate",
    String(active)
  );
}

// CẬP NHẬT THÔNG TIN THIỆP
function updatePreview() {
  const d = formData();

  $("previewGroom").textContent =
    d.groomName || "Tên chú rể";

  $("previewBride").textContent =
    d.brideName || "Tên cô dâu";

  $("previewMessage").textContent = d.message;

  $("previewVenue").textContent = d.venue;

  $("previewTime").textContent = d.weddingTime || "";

  if (d.weddingDate) {
    const [y, m, day] = d.weddingDate.split("-");

    $("previewDate").textContent =
      `${day} · ${m} · ${y}`;
  } else {
    $("previewDate").textContent = "Ngày cưới";
  }

  updateCountdown();

  localStorage.setItem(
    "weddingStudioDetails",
    JSON.stringify(d)
  );
}

// ĐẾM NGƯỢC NGÀY CƯỚI
function updateCountdown() {
  const date = $("weddingDate").value;
  const time = $("weddingTime").value || "00:00";

  if (!date) {
    $("countdown").textContent =
      "HẸN GẶP BẠN TRONG NGÀY VUI";
    return;
  }

  const target = new Date(`${date}T${time}:00`);
  const diff = target - new Date();

  if (Number.isNaN(target.getTime())) return;

  if (diff <= 0) {
    $("countdown").textContent =
      "HÔM NAY LÀ NGÀY TRỌNG ĐẠI ♡";
    return;
  }

  const days = Math.floor(diff / 86400000);

  const hours = Math.floor(
    diff % 86400000 / 3600000
  );

  const mins = Math.floor(
    diff % 3600000 / 60000
  );

  $("countdown").textContent =
    `CÒN ${days} NGÀY · ${hours} GIỜ · ${mins} PHÚT`;
}

// LẮNG NGHE THAY ĐỔI THÔNG TIN
fields.forEach(id => {
  $(id).addEventListener("input", updatePreview);
});

// TẢI ẢNH CÔ DÂU CHÚ RỂ
$("couplePhoto").addEventListener("change", e => {
  const file = e.target.files?.[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    toast("Vui lòng chọn một tệp hình ảnh.");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    photoData = reader.result;

    $("invitePhoto").innerHTML = `
      <img
        alt="Ảnh cô dâu chú rể"
        src="${photoData}"
      >
    `;

    toast("Đã thêm ảnh xem trước.");
  };

  reader.readAsDataURL(file);
});

// MẪU TRƯỚC / MẪU TIẾP THEO
$("previousTemplate").addEventListener("click", () => {
  selectTemplate(active - 1);
});

$("nextTemplate").addEventListener("click", () => {
  selectTemplate(active + 1);
});

// NÚT ĐỔI MẪU
$("changeTemplateBtn").addEventListener("click", () => {
  $("library").scrollIntoView({
    behavior: "smooth"
  });

  toast("Chọn một mẫu khác trong thư viện nhé!");
});

// NÚT XEM THIỆP
$("previewBtn").addEventListener("click", () => {
  $("preview").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

// ĐẶT LẠI THÔNG TIN
$("resetBtn").addEventListener("click", () => {
  $("editorForm").reset();

  photoData = "";

  $("invitePhoto").innerHTML = `
    <span>＋</span>
    <small>Ảnh của hai bạn</small>
  `;

  $("groomName").value = "Minh Anh";
  $("brideName").value = "Thảo Vy";
  $("weddingDate").value = "2026-12-20";
  $("weddingTime").value = "10:30";

  $("venue").value =
    "The Garden Wedding, Hà Nội";

  $("message").value =
    "Trân trọng kính mời bạn đến chung vui và chứng kiến khoảnh khắc hạnh phúc của chúng mình.";

  updatePreview();

  toast("Đã đặt lại thông tin mẫu.");
});

// TẠO LINK XEM TRƯỚC
$("shareBtn").addEventListener("click", async () => {
  const payload = {
    template: active,
    details: formData()
  };

  const url = new URL(location.href);

  url.hash =
    "invite=" +
    encodeURIComponent(
      btoa(
        unescape(
          encodeURIComponent(
            JSON.stringify(payload)
          )
        )
      )
    );

  try {
    await navigator.clipboard.writeText(url.toString());

    toast("Đã sao chép link xem trước!");
  } catch {
    prompt(
      "Sao chép link này:",
      url.toString()
    );
  }
});

// ĐỌC THÔNG TIN TỪ LINK
function loadShared() {
  const hash = location.hash.match(/invite=([^&]+)/);

  if (!hash) return;

  try {
    const p = JSON.parse(
      decodeURIComponent(
        escape(
          atob(
            decodeURIComponent(hash[1])
          )
        )
      )
    );

    if (p.details) {
      fields.forEach(id => {
        if (p.details[id] !== undefined) {
          $(id).value = p.details[id];
        }
      });
    }

    if (Number.isInteger(p.template)) {
      active = p.template;
    }

    toast("Đã tải thông tin từ link xem trước.");

  } catch (e) {
    console.warn("Không đọc được dữ liệu link", e);
  }
}

// NHẠC NỀN NGÀY ĐẦU TIÊN
const audio = $("weddingAudio");

$("musicToggle").addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();

      $("musicIcon").textContent = "Ⅱ";

      $("musicLabel").textContent =
        "Đang phát Ngày Đầu Tiên";

    } catch {
      toast(
        "Hãy đặt file ngay-dau-tien.mp3 cạnh index.html nhé."
      );
    }

  } else {
    audio.pause();

    $("musicIcon").textContent = "♫";

    $("musicLabel").textContent =
      "Phát Ngày Đầu Tiên";
  }
});

// KHỞI TẠO WEBSITE
loadShared();

try {
  const saved = JSON.parse(
    localStorage.getItem("weddingStudioDetails") || "null"
  );

  if (saved && !location.hash) {
    fields.forEach(id => {
      if (saved[id] !== undefined) {
        $(id).value = saved[id];
      }
    });
  }

  const savedTemplate = Number(
    localStorage.getItem("weddingStudioTemplate")
  );

  if (
    !location.hash &&
    Number.isInteger(savedTemplate) &&
    savedTemplate >= 0 &&
    savedTemplate < 6
  ) {
    active = savedTemplate;
  }

} catch (e) {
  console.warn("Không thể tải dữ liệu đã lưu.", e);
}

renderCards();

selectTemplate(active);

updatePreview();

// CẬP NHẬT ĐẾM NGƯỢC MỖI PHÚT
setInterval(updateCountdown, 60000);
