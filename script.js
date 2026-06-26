const wrapper = document.getElementById("wrapper");
const error = document.getElementById("error");

const input = document.createElement("input");

input.placeholder = "Type email...";

wrapper.appendChild(input);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createChip(email) {
  const chip = document.createElement("div");

  chip.className = "chip";

  chip.innerHTML = `
<span>${email}</span>
<span class="remove">&times;</span>
`;

  chip.querySelector(".remove").onclick = () => {
    chip.remove();
  };

  wrapper.insertBefore(chip, input);
}

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();

    const value = input.value.trim();

    if (!value) return;

    if (!emailRegex.test(value)) {
      error.textContent = "Enter a valid email address.";
      return;
    }

    createChip(value);

    input.value = "";

    error.textContent = "";
  }

  if (e.key === "Backspace" && input.value === "") {
    const chips = document.querySelectorAll(".chip");

    if (chips.length) {
      chips[chips.length - 1].remove();
    }
  }
});

wrapper.addEventListener("click", () => {
  input.focus();
});
