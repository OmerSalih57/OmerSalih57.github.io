const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const taken = new Set(["1A", "2C", "3B", "4D", "5A", "6C", "7B", "8D"]);
const selected = new Set();
const bus = document.querySelector("#bus");
const summary = document.querySelector("#seat-summary");

function renderSeats() {
  bus.innerHTML = "";
  for (let row = 1; row <= 8; row += 1) {
    const line = document.createElement("div");
    line.className = "row";
    ["A", "B", "", "C", "D"].forEach((col) => {
      if (!col) {
        const aisle = document.createElement("span");
        aisle.className = "aisle";
        aisle.setAttribute("aria-hidden", "true");
        line.appendChild(aisle);
        return;
      }
      const id = `${row}${col}`;
      const seat = document.createElement("button");
      seat.type = "button";
      seat.className = "seat";
      seat.textContent = id;
      seat.setAttribute("aria-label", `Koltuk ${id}`);
      if (taken.has(id)) {
        seat.classList.add("taken");
        seat.disabled = true;
        seat.setAttribute("aria-label", `Koltuk ${id} dolu`);
      } else if (selected.has(id)) {
        seat.classList.add("selected");
        seat.setAttribute("aria-pressed", "true");
      } else {
        seat.setAttribute("aria-pressed", "false");
      }
      seat.addEventListener("click", () => {
        if (taken.has(id)) return;
        if (selected.has(id)) selected.delete(id);
        else selected.add(id);
        renderSeats();
      });
      line.appendChild(seat);
    });
    bus.appendChild(line);
  }

  if (selected.size === 0) {
    summary.textContent = "Henüz koltuk seçilmedi.";
  } else {
    summary.textContent = `Seçilen koltuklar: ${[...selected].sort().join(", ")}`;
  }
}

document.querySelector("#seat-reset").addEventListener("click", () => {
  selected.clear();
  renderSeats();
});

renderSeats();
