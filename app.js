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
            <h4>${item.title}</h4>
            <p>สถานะ: ${item.status}</p>
            <strong>ความสำคัญ: ${item.priority}</strong>
        `;
    grid.appendChild(card);
  });
}

// 2. โจทย์ Day 4: เขียนระบบ Validation และการเพิ่มข้อมูลลงใน Array 'tickets'
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("พนักงานต้องเขียน Logic การเพิ่มข้อมูลตรงนี้...");
});

// 3. โจทย์ Day 2-3: เขียนระบบ Search และ Filter
// Hint: ใช้ .filter() และ .toLowerCase()

// 4. โจทย์ Day 5: เขียนระบบ Save/Load ข้อมูลจาก LocalStorage

// เริ่มต้นแสดงผลครั้งแรก
render(tickets);
