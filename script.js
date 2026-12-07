// =====================================================
// 1) CHỈNH THÔNG TIN CẶP ĐÔI TẠI ĐÂY
// =====================================================
const wedding = {
  groom: "Nguyễn Văn A",
  bride: "Nguyễn Thị B",
  date: "2026-12-20T18:00:00",
  dateDisplay: "20 . 12 . 2026",
  dateLong: "Chủ Nhật, ngày 20 tháng 12 năm 2026",
  eventTime: "18:00 | Chủ Nhật, 20.12.2026",
  venue: "Trung tâm tiệc cưới Golden Palace",
  address: "123 Đường Hạnh Phúc, Hà Nội",
  mapUrl: "https://maps.google.com"
};

// Điền email nhận xác nhận RSVP tại đây. Để trống nếu chưa cần dùng.
const RSVP_EMAIL = "";

// =====================================================
// 2) ĐỒNG BỘ TÊN, NGÀY VÀ ĐỊA ĐIỂM
// =====================================================
const setText = (id, value) => {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
};
["groomCover","groomName","footerGroom"].forEach(id => setText(id, wedding.groom));
["brideCover","brideName","footerBride"].forEach(id => setText(id, wedding.bride));
["coverDate","footerDate"].forEach(id => setText(id, wedding.dateDisplay));
setText("dateLong", wedding.dateLong);
setText("eventDate", wedding.eventTime);
setText("venueName", wedding.venue);
setText("venueAddress", wedding.address);
document.getElementById("mapLink").href = wedding.mapUrl;

// =====================================================
// 3) CHỌN ẢNH VÀ XEM TRƯỚC
// =====================================================
function showPreview(input, target) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("Vui lòng chọn một tệp hình ảnh.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (target === "cover") {
      document.querySelector(".cover").style.setProperty("--cover-image", `url("${reader.result}")`);
      document.querySelector(".cover").classList.add("has-image");
    } else {
      const slot = input.closest(".image-slot");
      let img = slot.querySelector("img");
      if (!img) {
        img = document.createElement("img");
        slot.appendChild(img);
      }
      img.src = reader.result;
      slot.querySelector("span").style.display = "none";
      slot.querySelector("small").style.display = "none";
    }
  };
  reader.readAsDataURL(file);
}

document.querySelectorAll("[data-preview]").forEach(input => {
  input.addEventListener("change", () => showPreview(input, "slot"));
});

document.querySelectorAll("[data-image]").forEach(button => {
  button.addEventListener("click", () => document.getElementById("coverImageInput").click());
});
document.getElementById("coverImageInput").addEventListener("change", event => showPreview(event.target, "cover"));

// =====================================================
// 4) MỞ THIỆP VÀ PHÁT NHẠC
// Trình duyệt chỉ cho phát nhạc sau thao tác của khách.
// =====================================================
document.getElementById("openInvitation").addEventListener("click", async () => {
  document.getElementById("invitation").scrollIntoView({ behavior: "smooth" });
  const music = document.getElementById("backgroundMusic");
  try {
    await music.play();
  } catch (error) {
    console.warn("Chưa phát được nhạc. Kiểm tra file MP3 trong assets/music.", error);
  }
});

// =====================================================
// 5) ĐẾM NGƯỢC ĐẾN NGÀY CƯỚI
// =====================================================
const weddingTime = new Date(wedding.date).getTime();
function updateCountdown() {
  let distance = weddingTime - Date.now();
  if (distance <= 0) {
    setText("countdownMessage", "Ngày hạnh phúc đã đến. Chúc mừng cô dâu chú rể!");
    ["days","hours","minutes","seconds"].forEach(id => setText(id, "00"));
    return;
  }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  setText("days", String(days).padStart(3, "0"));
  setText("hours", String(hours).padStart(2, "0"));
  setText("minutes", String(minutes).padStart(2, "0"));
  setText("seconds", String(seconds).padStart(2, "0"));
}
updateCountdown();
setInterval(updateCountdown, 1000);

// =====================================================
// 6) RSVP DEMO: MỞ EMAIL ĐỂ GỬI, CHƯA LƯU DATABASE
// =====================================================
document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const count = document.getElementById("guestCount").value;
  const attendance = document.getElementById("attendance").value;
  const message = document.getElementById("guestMessage").value.trim();
  const body = `Tên khách mời: ${name}\nSố người: ${count}\nXác nhận: ${attendance}\nLời nhắn: ${message}`;
  if (!RSVP_EMAIL) {
    alert("RSVP demo đã hoạt động! Khi triển khai thật, hãy điền email nhận xác nhận trong file script.js hoặc kết nối backend.");
    return;
  }
  window.location.href = `mailto:${RSVP_EMAIL}?subject=${encodeURIComponent("Xác nhận tham dự tiệc cưới")}&body=${encodeURIComponent(body)}`;
});
