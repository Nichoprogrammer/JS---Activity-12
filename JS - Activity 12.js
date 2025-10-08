class Shape {
  constructor(color) {
    this.color = color;
  }

  draw(x, y) {
    throw new Error("draw() must be implemented by subclasses");
  }

  shrink(el, size) {
    const shrinkInterval = setInterval(() => {
      size -= 2;
      if (size <= 0) {
        clearInterval(shrinkInterval);
        if (el.parentNode) document.body.removeChild(el);
      } else {
        el.style.width = `${size * 2}px`;
        el.style.height = `${size * 2}px`;
        el.style.fontSize = `${size * 1.2}px`;
        el.style.left = `${parseInt(el.style.left, 10) + 1}px`;
        el.style.top = `${parseInt(el.style.top, 10) + 1}px`;
      }
    }, 20);
  }
}

class Circle extends Shape {
  draw(x, y) {
    const radius = Math.floor(Math.random() * (200 - 10 + 1)) + 10;
    const el = document.createElement("div");
    el.style.position = "absolute";
    el.style.left = `${x - radius}px`;
    el.style.top = `${y - radius}px`;
    el.style.width = `${radius * 2}px`;
    el.style.height = `${radius * 2}px`;
    el.style.background = this.color;
    el.style.borderRadius = "50%";
    el.style.pointerEvents = "none";
    document.body.appendChild(el);
    this.shrink(el, radius);
  }
}

class Rectangle extends Shape {
  draw(x, y) {
    const size = Math.floor(Math.random() * (150 - 20 + 1)) + 20;
    const el = document.createElement("div");
    el.style.position = "absolute";
    el.style.left = `${x - size / 2}px`;
    el.style.top = `${y - size / 2}px`;
    el.style.width = `${size * 1.5}px`;
    el.style.height = `${size}px`;
    el.style.background = this.color;
    el.style.pointerEvents = "none";
    document.body.appendChild(el);
    this.shrink(el, size);
  }
}

class Star extends Shape {
  draw(x, y) {
    const size = Math.floor(Math.random() * (150 - 20 + 1)) + 20;
    const el = document.createElement("div");
    el.style.position = "absolute";
    el.style.left = `${x - size}px`;
    el.style.top = `${y - size}px`;
    el.style.width = `${size * 2}px`;
    el.style.height = `${size * 2}px`;
    el.style.color = this.color;
    el.style.fontSize = `${size * 1.2}px`;
    el.style.textAlign = "center";
    el.style.lineHeight = `${size * 2}px`;
    el.style.pointerEvents = "none";
    el.textContent = "★";
    document.body.appendChild(el);
    this.shrink(el, size);
  }
}

const colors = ["green", "purple", "blue"];
let selectedColor = "green";
let selectedShape = "circle";

const resetBtn = document.getElementById("reset-btn");

const highlightColor = (selected) => {
  colors.forEach((color) => {
    const el = document.getElementById(`color-${color}`);
    el.style.border = selected === color ? "3px solid black" : "1px solid #888";
  });

  const selectedShapeEl = document.querySelector("#shapeSelection .selected");
  if (selectedShapeEl) selectedShapeEl.style.background = selectedColor;
};

colors.forEach((color) => {
  const el = document.getElementById(`color-${color}`);
  el.onclick = () => {
    selectedColor = color;
    highlightColor(color);
  };
});

highlightColor(selectedColor);

const shapeButtons = document.querySelectorAll("#shapeSelection span");

shapeButtons.forEach((btn) => {
  btn.onclick = () => {
    selectedShape = btn.id.replace("shape-", "");
    shapeButtons.forEach((b) => {
      b.classList.remove("selected");
      b.style.background = "white";
    });
    btn.classList.add("selected");
    btn.style.background = selectedColor;
  };
});

document.getElementById("shape-circle").classList.add("selected");

resetBtn.onclick = () => {
  const shapes = document.querySelectorAll(
    "div:not(#colorSelection):not(#shapeSelection)"
  );
  shapes.forEach((shape) => {
    if (!shape.id) document.body.removeChild(shape);
  });

  selectedColor = "green";
  selectedShape = "circle";
  highlightColor(selectedColor);

  shapeButtons.forEach((b) => b.classList.remove("selected"));
  document.getElementById("shape-circle").classList.add("selected");
};

document.body.onclick = (event) => {
  const colorSelection = document.getElementById("colorSelection");
  const shapeSelection = document.getElementById("shapeSelection");

  if (
    colorSelection.contains(event.target) ||
    shapeSelection.contains(event.target)
  )
    return;

  let shape;
  switch (selectedShape) {
    case "circle":
      shape = new Circle(selectedColor);
      break;
    case "rectangle":
      shape = new Rectangle(selectedColor);
      break;
    case "star":
      shape = new Star(selectedColor);
      break;
  }

  shape.draw(event.clientX, event.clientY);
};
