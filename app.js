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



// 1. ฟังก์ชันแสดงผล (Render) - โจทย์: เขียนให้สามารถแสดงผล Card ได้ถูกต้อง
function render(data) {
  grid.innerHTML = "";
  data.forEach((item) => {
    const card = document.createElement("div");
    card.className = `card ${item.priority}`;
    card.innerHTML = `
            <p>#${item.id}</p>
            <h4>${item.title}</h4>
            <p>${item.status.toUpperCase()}</p>
        `;
    grid.appendChild(card);
  });
}

// 2. โจทย์ Day 4: เขียนระบบ Validation และการเพิ่มข้อมูลลงใน Array 'tickets'
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const titleInput = document.getElementById("ticketTitle");
  const priorityInput = document.getElementById("ticketPriority");
  const status = "open"
  const title = titleInput.value.trim();
  const priority = priorityInput.value;

  // validation
  if (!title) {
    alert("กรุณากรอก Title");
    return;
  } else if(title && title.length < 10){
    alert("กรุณากรอก Title มากกว่า 10 ตัวอักษร");
    return;
  }

  if (!priority || priority == "") {
    alert("กรุณาระบุ Priority");
    return;
  } 

  // สร้าง ticket ใหม่
  const newTicket = {
    id: tickets.length + 1,
    title: title,
    status: status,
    priority: priority,
  };

  // เพิ่มเข้า array
  tickets.push(newTicket);

  // render ใหม่
  render(tickets);

  // reset form
  form.reset();
});

// 3. โจทย์ Day 2-3: เขียนระบบ Search และ Filter
// Hint: ใช้ .filter() และ .toLowerCase()

// 4. โจทย์ Day 5: เขียนระบบ Save/Load ข้อมูลจาก LocalStorage

// เริ่มต้นแสดงผลครั้งแรก
render(tickets);
