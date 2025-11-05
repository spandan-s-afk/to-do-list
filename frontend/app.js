const apiUrl = "http://127.0.0.1:5000/api/tasks";

const toMinutes = (hhmm) => {
  if (!hhmm) return null;
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const nowMinutes = () => new Date().getHours() * 60 + new Date().getMinutes();
const statusFor = (t) => {
  if (t.completed) return "done";
  const s = toMinutes(t.startTime), e = toMinutes(t.endTime), n = nowMinutes();
  if (s == null || e == null) return "upcoming";
  if (n < s) return "upcoming";
  if (n >= s && n <= e) return "ongoing";
  return "past";
};
const formatRange = (s,e)=>`${s||"—"} → ${e||"—"}`;

async function fetchTasks() {
  const res = await fetch(apiUrl);
  const data = await res.json();
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  data.forEach((t) => {
    const li = document.createElement("li");
    li.className = `item ${t.completed ? "completed" : ""}`;
    const badge = statusFor(t);
    li.innerHTML = `
      <div class="meta">
        <span class="title">${t.title}</span>
        <span class="timechip">${formatRange(t.startTime, t.endTime)}</span>
        <span class="badge ${badge}">${badge}</span>
      </div>
      <div class="actions">
        <button class="btn complete" onclick="toggleTask('${t._id}')">✔</button>
        <button class="btn delete" onclick="deleteTask('${t._id}')">✖</button>
      </div>`;
    list.appendChild(li);
  });
}

async function addTask() {
  const title = document.getElementById("taskInput").value.trim();
  const startTime = document.getElementById("startTime").value || null;
  const endTime = document.getElementById("endTime").value || null;
  if (!title) return;
  if (startTime && endTime && toMinutes(startTime) > toMinutes(endTime)) {
    alert("Start time must be before end time."); return;
  }
  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, startTime, endTime }),
  });
  document.getElementById("taskInput").value = "";
  document.getElementById("startTime").value = "";
  document.getElementById("endTime").value = "";
  fetchTasks();
}

async function toggleTask(id) {
  await fetch(`${apiUrl}/${id}`, { method: "PUT" });
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  fetchTasks();
}

fetchTasks();
