const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const noteForm = document.querySelector("#noteForm");
const noteInput = document.querySelector("#noteInput");
const noteList = document.querySelector("#noteList");
const clearNotes = document.querySelector("#clearNotes");
const notesKey = "apexplanet-notes";
let notes = JSON.parse(localStorage.getItem(notesKey) || "[]");

function saveNotes() {
  localStorage.setItem(notesKey, JSON.stringify(notes));
}

function renderNotes() {
  noteList.innerHTML = "";

  if (notes.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No saved notes yet.";
    noteList.append(empty);
    return;
  }

  notes.forEach((note, index) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    const removeButton = document.createElement("button");

    text.textContent = note;
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      notes.splice(index, 1);
      saveNotes();
      renderNotes();
    });

    item.append(text, removeButton);
    noteList.append(item);
  });
}

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = noteInput.value.trim();

  if (!value) {
    noteInput.focus();
    return;
  }

  notes.unshift(value);
  noteInput.value = "";
  saveNotes();
  renderNotes();
});

clearNotes.addEventListener("click", () => {
  notes = [];
  saveNotes();
  renderNotes();
});

const quizQuestions = [
  {
    question: "Which tag creates the largest heading in HTML?",
    options: ["h1", "header", "title"],
    answer: "h1"
  },
  {
    question: "Which CSS feature is best for a two-dimensional layout?",
    options: ["Grid", "Alert", "Prompt"],
    answer: "Grid"
  },
  {
    question: "Which browser API saves small pieces of data locally?",
    options: ["localStorage", "querySelector", "fetch"],
    answer: "localStorage"
  }
];

const quiz = document.querySelector("#quiz");
const quizScore = document.querySelector("#quizScore");
const checkQuiz = document.querySelector("#checkQuiz");

function renderQuiz() {
  quizQuestions.forEach((item, index) => {
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");

    legend.textContent = item.question;
    fieldset.append(legend);

    item.options.forEach((option) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "radio";
      input.name = `question-${index}`;
      input.value = option;
      label.append(input, ` ${option}`);
      fieldset.append(label);
    });

    quiz.append(fieldset);
  });
}

checkQuiz.addEventListener("click", () => {
  let score = 0;

  quizQuestions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (selected?.value === item.answer) {
      score += 1;
    }
  });

  quizScore.textContent = `${score}/${quizQuestions.length}`;
});

const jokeText = document.querySelector("#jokeText");
const jokeButton = document.querySelector("#jokeButton");

async function loadJoke() {
  jokeText.textContent = "Loading a joke from a public API...";

  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    if (!response.ok) {
      throw new Error("Request failed");
    }
    const joke = await response.json();
    jokeText.textContent = `${joke.setup} ${joke.punchline}`;
  } catch {
    jokeText.textContent = "API unavailable right now. Why did the developer go broke? Because they used up all their cache.";
  }
}

jokeButton.addEventListener("click", loadJoke);

const slides = [
  {
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1000&q=80",
    alt: "Code editor on a laptop screen",
    caption: "HTML, CSS, and JavaScript foundations"
  },
  {
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80",
    alt: "People collaborating around a laptop",
    caption: "Responsive design and teamwork-ready UI"
  },
  {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    alt: "Analytics dashboard on a laptop",
    caption: "Dynamic data and product filtering"
  }
];

const carouselImage = document.querySelector("#carouselImage");
const carouselCaption = document.querySelector("#carouselCaption");
const prevSlide = document.querySelector("#prevSlide");
const nextSlide = document.querySelector("#nextSlide");
let slideIndex = 0;

function renderSlide() {
  const slide = slides[slideIndex];
  carouselImage.src = slide.image;
  carouselImage.alt = slide.alt;
  carouselCaption.textContent = slide.caption;
}

prevSlide.addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  renderSlide();
});

nextSlide.addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % slides.length;
  renderSlide();
});

const products = [
  { name: "HTML Starter Course", category: "course", price: 499, rating: 4.5, description: "Beginner lessons for semantic HTML and page structure." },
  { name: "Responsive CSS Kit", category: "template", price: 799, rating: 4.8, description: "Reusable responsive layouts powered by Grid and Flexbox." },
  { name: "JavaScript DOM Lab", category: "course", price: 899, rating: 4.7, description: "Practice app interactions, events, and browser storage." },
  { name: "Portfolio Template", category: "template", price: 599, rating: 4.4, description: "Clean portfolio sections for projects and contact details." },
  { name: "Product Filter Tool", category: "tool", price: 999, rating: 4.9, description: "Client-side filtering and sorting interface for listings." },
  { name: "Performance Checklist", category: "tool", price: 299, rating: 4.3, description: "Optimization checklist for faster, more reliable pages." }
];

const productGrid = document.querySelector("#productGrid");
const categoryFilter = document.querySelector("#categoryFilter");
const sortProducts = document.querySelector("#sortProducts");

function renderProducts() {
  const category = categoryFilter.value;
  const sortBy = sortProducts.value;
  let filteredProducts = products.filter((product) => category === "all" || product.category === category);

  filteredProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  productGrid.innerHTML = "";

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span>${product.category}</span>
        <span>Rs. ${product.price}</span>
        <span>${product.rating} rating</span>
      </div>
    `;
    productGrid.append(card);
  });
}

categoryFilter.addEventListener("change", renderProducts);
sortProducts.addEventListener("change", renderProducts);

const contactForm = document.querySelector("#contactForm");
const formSuccess = document.querySelector("#formSuccess");
const fields = {
  name: {
    input: document.querySelector("#name"),
    error: document.querySelector("#nameError"),
    validate(value) {
      return value.trim().length >= 2 ? "" : "Please enter at least 2 characters.";
    }
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#emailError"),
    validate(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Please enter a valid email address.";
    }
  },
  message: {
    input: document.querySelector("#message"),
    error: document.querySelector("#messageError"),
    validate(value) {
      return value.trim().length >= 10 ? "" : "Please enter a message with at least 10 characters.";
    }
  }
};

function validateField(field) {
  const message = field.validate(field.input.value);
  field.error.textContent = message;
  return !message;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => {
    validateField(field);
    formSuccess.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = Object.values(fields).every(validateField);

  if (!isValid) {
    formSuccess.textContent = "";
    return;
  }

  contactForm.reset();
  Object.values(fields).forEach((field) => {
    field.error.textContent = "";
  });
  formSuccess.textContent = "Thank you. Your project message has been validated successfully.";
});

renderNotes();
renderQuiz();
renderSlide();
renderProducts();
loadJoke();
