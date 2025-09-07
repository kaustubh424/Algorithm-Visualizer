function generateArray(size = 10) {
  let arr = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 100) + 10);
  }
  return arr;
}

function renderArray(arr) {
  const container = document.getElementById("visualization");
  container.innerHTML = "";
  arr.forEach((val) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = val * 3 + "px";
    container.appendChild(bar);
  });
}

async function bubbleSort(arr) {
  let bars = document.getElementsByClassName("bar");
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      bars[j].style.background = "red";
      bars[j + 1].style.background = "red";
      await new Promise((r) => setTimeout(r, 300));
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        renderArray(arr);
        bars = document.getElementsByClassName("bar");
      }
      bars[j].style.background = "#4cafef";
      bars[j + 1].style.background = "#4cafef";
    }
  }
}

function startVisualization() {
  const algo = document.getElementById("algorithm").value;
  let arr = generateArray(15);
  renderArray(arr);
  if (algo === "bubble") bubbleSort(arr);
}
