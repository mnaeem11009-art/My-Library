const booksData = [
  // Pakistan Curriculum & BS/Associate Portals
  {
    id: "pctb-9-12",
    title: "Punjab Curriculum & Textbook Board (Grades 9–12)",
    system: "Pakistan",
    level: "Matric / FSc",
    subject: "Multi-Subject",
    branch: "PCTB",
    url: "https://pctb.punjab.gov.pk/E-Books",
    accessType: "portal"
  },
  {
    id: "nbf-fbise",
    title: "National Book Foundation (Federal Board)",
    system: "Pakistan",
    level: "Matric / FSc",
    subject: "Multi-Subject",
    branch: "NBF",
    url: "https://www.nbf.org.pk",
    accessType: "verify"
  },
  {
    id: "aiou-books-soft",
    title: "AIOU Soft Books (BS / BA / B.Ed Clusters)",
    system: "Pakistan",
    level: "BS / Associate",
    subject: "Multi-Subject",
    branch: "AIOU",
    url: "https://www.aiou.edu.pk/Books%20Soft.asp",
    accessType: "portal"
  },

  // BS Core Sciences, Math, CS & Engineering
  {
    id: "openstax-core",
    title: "OpenStax Core Sciences, Math & Economics",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Physics, Calculus, Biology, Chemistry, Economics",
    branch: "OpenStax",
    url: "https://openstax.org/subjects",
    accessType: "open"
  },
  {
    id: "hefferon-la",
    title: "Linear Algebra",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Mathematics",
    branch: "Linear Algebra",
    url: "https://hefferon.net/linearalgebra/",
    accessType: "pdf-web"
  },
  {
    id: "jeffe-algo",
    title: "Algorithms",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Computer Science",
    branch: "Algorithms",
    url: "https://jeffe.cs.illinois.edu/teaching/algorithms/",
    accessType: "pdf-web"
  },
  {
    id: "ostep-os",
    title: "Operating Systems: Three Easy Pieces",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Computer Science",
    branch: "Operating Systems",
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    accessType: "pdf-web"
  },
  {
    id: "systems-net",
    title: "Computer Networks: A Systems Approach",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Computer Science",
    branch: "Networking",
    url: "https://book.systemsapproach.org",
    accessType: "web"
  },
  {
    id: "freetechbooks-cs",
    title: "FreeTechBooks CS, SE, AI, Databases & Math",
    system: "University",
    level: "BS / Graduate",
    subject: "Computer Science & Software Engineering",
    branch: "FreeTechBooks",
    url: "https://freetechbooks.org/books/",
    accessType: "open"
  },
  {
    id: "freecomputerbooks-all",
    title: "FreeComputerBooks Technical & Math Catalog",
    system: "University",
    level: "BS / Engineering",
    subject: "CS, Electronics, Math, Physics",
    branch: "FreeComputerBooks",
    url: "https://freecomputerbooks.com/",
    accessType: "open"
  },
  {
    id: "mit-ocw-main",
    title: "MIT OpenCourseWare Course Materials",
    system: "University",
    level: "BS / Graduate",
    subject: "Engineering, CS, Math, Physics",
    branch: "MIT OCW",
    url: "https://ocw.mit.edu/",
    accessType: "open"
  },
  {
    id: "libretexts-main",
    title: "LibreTexts OER Textbook Libraries",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Chemistry, Biology, Math, Physics, Engineering",
    branch: "LibreTexts",
    url: "https://www.libretexts.org/",
    accessType: "open"
  },
  {
    id: "open-textbook-library",
    title: "Open Textbook Library (UMN)",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Multi-Subject Open Textbooks",
    branch: "Open Education Network",
    url: "https://open.umn.edu/opentextbooks",
    accessType: "open"
  },
  {
    id: "ncbi-mcb",
    title: "Molecular Biology of the Cell (Bookshelf)",
    system: "University",
    level: "BS / Undergraduate",
    subject: "Biology",
    branch: "Cell Biology",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK21054/",
    accessType: "search-reader"
  },
  {
    id: "open-library-textbooks",
    title: "Open Library Textbooks Subject Catalog",
    system: "Global Catalog",
    level: "School / BS",
    subject: "Textbooks",
    branch: "Internet Archive / Open Library",
    url: "https://openlibrary.org/subjects/textbooks",
    accessType: "search-reader"
  },
  {
    id: "gutenberg-archive",
    title: "Project Gutenberg Free eBooks",
    system: "Public Domain",
    level: "Reference / Classics",
    subject: "History, Literature, Science",
    branch: "Public Domain",
    url: "https://www.gutenberg.org/",
    accessType: "open"
  }
];

const mcqData = [
  // Computer Science
  {
    id: "cs-1",
    subject: "Computer Science",
    question: "Which data structure uses LIFO (Last-In, First-Out) order?",
    options: ["Queue", "Stack", "Binary Heap", "Hash Table"],
    answer: 1,
    explanation: "A stack pushes and pops elements from the top (LIFO)."
  },
  {
    id: "cs-2",
    subject: "Computer Science",
    question: "Which scheduling algorithm can cause starvation without aging?",
    options: ["Round Robin", "FIFO", "Shortest Job First (SJF)", "FCFS"],
    answer: 2,
    explanation: "SJF can repeatedly delay long processes if shorter jobs keep arriving."
  },
  {
    id: "cs-3",
    subject: "Computer Science",
    question: "What is the average-case time complexity of binary search on a sorted array?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1,
    explanation: "Binary search halves the remaining search space on each step."
  },
  {
    id: "cs-4",
    subject: "Computer Science",
    question: "Which OSI layer is responsible for logical addressing and routing?",
    options: ["Data Link", "Network", "Transport", "Session"],
    answer: 1,
    explanation: "The Network layer handles IP addressing and packet routing."
  },

  // Software Engineering
  {
    id: "se-1",
    subject: "Software Engineering",
    question: "Which Agile ceremony focuses on inspecting the team's process to improve in the next sprint?",
    options: ["Daily Standup", "Sprint Retrospective", "Backlog Refinement", "Sprint Planning"],
    answer: 1,
    explanation: "The Sprint Retrospective reviews what went well and what to improve."
  },
  {
    id: "se-2",
    subject: "Software Engineering",
    question: "Which testing level verifies how multiple modules or services work together?",
    options: ["Unit Testing", "Integration Testing", "Smoke Testing", "Alpha Testing"],
    answer: 1,
    explanation: "Integration testing checks interfaces and interactions between components."
  },

  // Mathematics
  {
    id: "math-1",
    subject: "Mathematics",
    question: "For an invertible n × n matrix A, what is A⁻¹ · A?",
    options: ["Zero matrix", "Identity matrix I", "Transpose Aᵀ", "Determinant |A|"],
    answer: 1,
    explanation: "Multiplying a matrix by its inverse yields the identity matrix."
  },
  {
    id: "math-2",
    subject: "Mathematics",
    question: "What is the derivative of sin(x) with respect to x?",
    options: ["-cos(x)", "cos(x)", "-sin(x)", "tan(x)"],
    answer: 1,
    explanation: "d/dx [sin(x)] = cos(x)."
  },

  // Physics
  {
    id: "phys-1",
    subject: "Physics",
    question: "What is the SI unit of electric charge?",
    options: ["Ampere", "Volt", "Coulomb", "Ohm"],
    answer: 2,
    explanation: "Electric charge is measured in coulombs (C)."
  },
  {
    id: "phys-2",
    subject: "Physics",
    question: "According to Newton's second law, force equals:",
    options: ["m / a", "m · v", "m · a", "v / t"],
    answer: 2,
    explanation: "F = m · a (mass times acceleration)."
  },

  // Chemistry
  {
    id: "chem-1",
    subject: "Chemistry",
    question: "A solution with a pH of 7 at 25°C is:",
    options: ["Strongly acidic", "Weakly basic", "Neutral", "Alkaline"],
    answer: 2,
    explanation: "At 25°C, pH 7 indicates equal concentrations of H⁺ and OH⁻ ions."
  },
  {
    id: "chem-2",
    subject: "Chemistry",
    question: "What type of bond is formed by sharing electron pairs between atoms?",
    options: ["Ionic bond", "Covalent bond", "Metallic bond", "Hydrogen bond"],
    answer: 1,
    explanation: "Covalent bonds involve the sharing of electron pairs."
  },

  // Biology
  {
    id: "bio-1",
    subject: "Biology",
    question: "Which organelle is primarily responsible for ATP synthesis in eukaryotes?",
    options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
    answer: 1,
    explanation: "Mitochondria generate most cellular ATP via oxidative phosphorylation."
  },
  {
    id: "bio-2",
    subject: "Biology",
    question: "In DNA, adenine (A) pairs with which base?",
    options: ["Cytosine (C)", "Guanine (G)", "Thymine (T)", "Uracil (U)"],
    answer: 2,
    explanation: "In DNA, A pairs with T via two hydrogen bonds."
  },

  // Economics
  {
    id: "econ-1",
    subject: "Economics",
    question: "Opportunity cost is best defined as:",
    options: [
      "Total accounting expense",
      "Value of the next best alternative foregone",
      "Fixed cost per unit",
      "Marginal tax rate"
    ],
    answer: 1,
    explanation: "Opportunity cost measures what you give up to pursue a choice."
  },
  {
    id: "econ-2",
    subject: "Economics",
    question: "When the price of a normal good rises (ceteris paribus), quantity demanded usually:",
    options: ["Increases", "Decreases", "Stays unchanged", "Doubles"],
    answer: 1,
    explanation: "By the law of demand, higher price leads to lower quantity demanded."
  }
];

const accessLabels = {
  open: "Open Access",
  "pdf-web": "PDF / Web",
  portal: "E-Book Portal",
  web: "Web Reader",
  "search-reader": "Search Reader",
  verify: "Verify Link"
};

// Tabs
const booksTabBtn = document.getElementById("booksTabBtn");
const mcqTabBtn = document.getElementById("mcqTabBtn");
const booksSection = document.getElementById("booksSection");
const mcqSection = document.getElementById("mcqSection");

booksTabBtn.addEventListener("click", () => {
  booksTabBtn.classList.add("active");
  mcqTabBtn.classList.remove("active");
  booksSection.classList.remove("hidden");
  mcqSection.classList.add("hidden");
});

mcqTabBtn.addEventListener("click", () => {
  mcqTabBtn.classList.add("active");
  booksTabBtn.classList.remove("active");
  mcqSection.classList.remove("hidden");
  booksSection.classList.add("hidden");
});

// Books Logic
const searchInput = document.getElementById("searchInput");
const systemFilter = document.getElementById("systemFilter");
const levelFilter = document.getElementById("levelFilter");
const subjectFilter = document.getElementById("subjectFilter");
const branchFilter = document.getElementById("branchFilter");
const resetBtn = document.getElementById("resetBtn");
const booksGrid = document.getElementById("booksGrid");
const resultsCount = document.getElementById("resultsCount");

function populateDropdown(selectEl, field) {
  const uniqueValues = [...new Set(booksData.map((book) => book[field]))].sort();
  uniqueValues.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    selectEl.appendChild(option);
  });
}

function renderBooks(books) {
  resultsCount.textContent = `${books.length} ${books.length === 1 ? "book" : "books"} found`;
  booksGrid.innerHTML = "";

  if (!books.length) {
    booksGrid.innerHTML = `<div class="empty-state"><p>No textbooks match your current search or filters.</p></div>`;
    return;
  }

  books.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";
    const badgeLabel = accessLabels[book.accessType] || "Link";

    card.innerHTML = `
      <div>
        <div class="badge-row">
          <span class="system-tag">${book.system}</span>
          <span class="access-badge badge-${book.accessType}">${badgeLabel}</span>
        </div>
        <h2>${book.title}</h2>
        <div class="meta">
          <strong>Level:</strong> ${book.level}<br>
          <strong>Subject:</strong> ${book.subject}<br>
          <strong>Branch:</strong> ${book.branch}
        </div>
      </div>
      <a href="${book.url}" target="_blank" rel="noopener noreferrer" class="read-btn">
        Open Book / Portal ↗
      </a>
    `;
    booksGrid.appendChild(card);
  });
}

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const sys = systemFilter.value;
  const lvl = levelFilter.value;
  const sub = subjectFilter.value;
  const br = branchFilter.value;

  const filtered = booksData.filter((b) => {
    const matchText =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.subject.toLowerCase().includes(q) ||
      b.branch.toLowerCase().includes(q) ||
      b.system.toLowerCase().includes(q);
    return (
      matchText &&
      (!sys || b.system === sys) &&
      (!lvl || b.level === lvl) &&
      (!sub || b.subject === sub) &&
      (!br || b.branch === br)
    );
  });
  renderBooks(filtered);
}

populateDropdown(systemFilter, "system");
populateDropdown(levelFilter, "level");
populateDropdown(subjectFilter, "subject");
populateDropdown(branchFilter, "branch");

[searchInput, systemFilter, levelFilter, subjectFilter, branchFilter].forEach((el) => {
  el.addEventListener(el.tagName === "INPUT" ? "input" : "change", applyFilters);
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  systemFilter.value = "";
  levelFilter.value = "";
  subjectFilter.value = "";
  branchFilter.value = "";
  applyFilters();
});

renderBooks(booksData);

// MCQ Logic
const mcqSubjectFilter = document.getElementById("mcqSubjectFilter");
const mcqContainer = document.getElementById("mcqContainer");
const mcqScore = document.getElementById("mcqScore");
const submitQuizBtn = document.getElementById("submitQuizBtn");
const resetQuizBtn = document.getElementById("resetQuizBtn");

let selectedAnswers = {};
let isGraded = false;

function getFilteredMcqs() {
  const sub = mcqSubjectFilter.value;
  return sub === "All" ? mcqData : mcqData.filter((q) => q.subject === sub);
}

function renderMcqs() {
  const list = getFilteredMcqs();
  mcqContainer.innerHTML = "";

  list.forEach((q, idx) => {
    const card = document.createElement("article");
    card.className = "mcq-card";
    const chosen = selectedAnswers[q.id];

    const optionsHtml = q.options
      .map((opt, optIdx) => {
        let stateClass = "";
        if (isGraded) {
          if (optIdx === q.answer) stateClass = "correct";
          else if (chosen === optIdx) stateClass = "wrong";
        }
        const checkedAttr = chosen === optIdx ? "checked" : "";
        return `
          <label class="mcq-option ${stateClass}">
            <input
              type="radio"
              name="mcq-${q.id}"
              value="${optIdx}"
              ${checkedAttr}
              onchange="selectMcqOption('${q.id}', ${optIdx})"
            />
            <span>${opt}</span>
          </label>
        `;
      })
      .join("");

    const feedbackHtml = isGraded
      ? `<div class="mcq-feedback"><strong>Explanation:</strong> ${q.explanation}</div>`
      : "";

    card.innerHTML = `
      <span class="mcq-subject">${q.subject}</span>
      <div class="mcq-question">${idx + 1}. ${q.question}</div>
      <div class="mcq-options">${optionsHtml}</div>
      ${feedbackHtml}
    `;
    mcqContainer.appendChild(card);
  });
}

window.selectMcqOption = function (questionId, optIdx) {
  selectedAnswers[questionId] = optIdx;
};

submitQuizBtn.addEventListener("click", () => {
  const list = getFilteredMcqs();
  let score = 0;
  list.forEach((q) => {
    if (selectedAnswers[q.id] === q.answer) score += 1;
  });
  isGraded = true;
  mcqScore.textContent = `Score: ${score} / ${list.length}`;
  renderMcqs();
});

resetQuizBtn.addEventListener("click", () => {
  selectedAnswers = {};
  isGraded = false;
  mcqScore.textContent = `Score: 0 / ${getFilteredMcqs().length}`;
  renderMcqs();
});

mcqSubjectFilter.addEventListener("change", () => {
  isGraded = false;
  mcqScore.textContent = `Score: 0 / ${getFilteredMcqs().length}`;
  renderMcqs();
});

mcqScore.textContent = `Score: 0 / ${mcqData.length}`;
renderMcqs();
