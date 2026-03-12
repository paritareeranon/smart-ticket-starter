// ข้อมูลเริ่มต้นสำหรับทดสอบ
let tickets = [
  {
    id: 1,
    title: "ปุ่ม Login ในหน้า Mobile กดไม่ได้",
    status: "open",
    priority: "high",
  },
  {
    id: 2,
    title: "แก้คำผิดในหน้า Footer",
    status: "resolved",
    priority: "low",
  },
];

const grid = document.getElementById("ticketGrid");
const form = document.getElementById("ticketForm");
const statusFilter = document.getElementById("statusFilter");
const searchInput = document.getElementById("searchInput");
const titleInput = document.getElementById("ticketTitle");
const priorityInput = document.getElementById("ticketPriority");

//promp AI "วิธีทำ id ให้เป็นเลข 5 หลักแบบไม่ซ้ำกัน"
function generateId() {
  let id;

  do {
    id = Math.floor(10000 + Math.random() * 90000);
  } while (tickets.some((ticket) => ticket.id === id));

  return id;
}

function saveTickets() {
  localStorage.setItem("tickets", JSON.stringify(tickets));
}

// 1. ฟังก์ชันแสดงผล (Render) - โจทย์: เขียนให้สามารถแสดงผล Card ได้ถูกต้อง
function render(data) {
  grid.innerHTML = "";

  //promp AI แสดง ticket แบบเรียง priority
  const priorityOrder = { high: 1, medium: 2, low: 3 };

  const sorted = [...data].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority],
  );

  sorted.forEach((item) => {
    const card = document.createElement("div");
    card.className = `card ${item.priority} ${item.status}`;
    card.innerHTML = `
            <p>#${item.id}</p>
            <h4 class="${item.status === "resolved" ? "finished-title" : ""}">${item.title}</h4>
            <p class="status-row">
            ${item.status.toUpperCase()}

            ${
              item.status === "open"
                ? `<button class="done-btn" onclick="markDone(${item.id})">Done</button>`
                : `<button class="finished-btn" disabled>Finished</button>`
            }
            </p>    
        `;
    grid.appendChild(card);
  });
}

//promp AI "จะเพิ่ม input เข้าไปในตัวแปร ticket ยังไง"
// 2. โจทย์ Day 4: เขียนระบบ Validation และการเพิ่มข้อมูลลงใน Array 'tickets'
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const status = "open";
  const title = titleInput.value.trim();
  const priority = priorityInput.value;

  // validation
  if (!title) {
    alert("กรุณากรอก Title");
    return;
  } else if (title.length < 10) {
    alert("กรุณากรอก Title มากกว่า 10 ตัวอักษร");
    return;
  }

  if (!priority || priority == "") {
    alert("กรุณาระบุ Priority");
    return;
  }

  // สร้าง ticket ใหม่
  const newTicket = {
    id: generateId(),
    title: title,
    status: status,
    priority: priority,
  };

  // เพิ่มเข้า array
  tickets.push(newTicket);

  saveTickets();

  // render ใหม่
  render(tickets);

  // reset form
  form.reset();
});

// 3. โจทย์ Day 2-3: เขียนระบบ Search และ Filter
// Hint: ใช้ .filter() และ .toLowerCase()
//promp AI "ต้องการ filter ตาม status"
statusFilter.addEventListener("change", () => {
  const selectedStatus = statusFilter.value;

  if (selectedStatus === "all") {
    render(tickets);
    return;
  }

  const filtered = tickets.filter((ticket) => ticket.status === selectedStatus);

  render(filtered);
});

//promp AI "ต้องการทำ Smart search โดยมีระบบ debouncing"
let debounceTimer;

const SEARCH_DELAY = 400;

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword.length < 1) {
      render(tickets);
      return;
    }

    const filtered = tickets.filter((ticket) =>
      ticket.title.toLowerCase().includes(keyword),
    );

    render(filtered);
  }, SEARCH_DELAY);
});

function markDone(id) {
  const ticket = tickets.find((t) => t.id === id);

  if (!ticket) return;

  ticket.status = "resolved";

  saveTickets();
  render(tickets);
}

// 4. โจทย์ Day 5: เขียนระบบ Save/Load ข้อมูลจาก LocalStorage
function loadTickets() {
  const saved = localStorage.getItem("tickets");

  if (saved) {
    tickets = JSON.parse(saved);
  }
}

// เริ่มต้นแสดงผลครั้งแรก
loadTickets();
render(tickets);
