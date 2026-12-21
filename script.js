// ==========================================
// EVENTORA - JAVASCRIPT
// ==========================================

// 1. COMMON HELPER FUNCTIONS

function getSavedData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    return [];
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function showModal(modalId) {
  const modal = document.getElementById(modalId);

  if (modal) {
    modal.classList.remove("hidden");
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);

  if (modal) {
    modal.classList.add("hidden");
  }
}

function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);

  if (input) {
    input.classList.toggle("input-invalid", Boolean(message));
  }

  if (error) {
    error.textContent = message;
  }
}

// Email validation

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Phone validation

function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

// ==========================================
// 2. EVENT DATA
// ==========================================

const defaultEvents = [
  {
    id: "music-fest",
    title: "Music Festivals",
    category: "Music",
    date: "20 January 2027",
    venue: "Hyderabad",

    description: "Get ready for music, dance and unlimited entertainment!",

    extra:
      "Enjoy live performances, discover new artists and spend an unforgettable evening with friends.",

    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900",

    alt: "Music festival with a cheering audience",
  },

  {
    id: "tech-events",
    title: "Technical Events",
    category: "Technology",
    date: "25 January 2027",
    venue: "Hyderabad",

    description: "Explore innovation, technology and exciting competitions.",

    extra:
      "Take part in technology challenges, workshops, presentations and collaborative activities.",

    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",

    alt: "Technology conference",
  },

  {
    id: "cultural-fest",
    title: "Cultural Festivals",
    category: "Culture",
    date: "5 February 2027",
    venue: "Hyderabad",

    description: "Celebrate traditions, talents and creativity!",

    extra:
      "Experience performances, art, traditions, food and creative showcases.",

    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",

    alt: "Cultural celebration venue",
  },

  {
    id: "college-fest",
    title: "College Fests",
    category: "College",
    date: "10 February 2027",
    venue: "Hyderabad",

    description: "Fun, friendships, competitions and unforgettable memories!",

    extra:
      "Join student-led competitions, performances, games and campus activities.",

    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900",

    alt: "Students participating in an event",
  },
];

// ==========================================
// 3. DOM MANIPULATION - CREATE EVENT CARDS
// ==========================================

function createEventCard(event) {
  // Create article element

  const article = document.createElement("article");

  article.className = "event-card";

  // Create image

  const image = document.createElement("img");

  image.src = event.image;

  image.alt = event.alt || event.title;

  image.loading = "lazy";

  // Create card body

  const body = document.createElement("div");

  body.className = "event-body";

  // Create category

  const tag = document.createElement("span");

  tag.className = "event-tag";

  tag.textContent = event.category;

  // Create heading

  const title = document.createElement("h2");

  title.textContent = event.title;

  // Create description

  const description = document.createElement("p");

  description.textContent = event.description;

  // Create date and venue

  const meta = document.createElement("div");

  meta.className = "event-meta";

  const date = document.createElement("span");

  date.textContent = "📅 " + event.date;

  const venue = document.createElement("span");

  venue.textContent = "📍 " + event.venue;

  meta.append(date, venue);

  // Create buttons

  const actions = document.createElement("div");

  actions.className = "event-actions";

  const detailsButton = document.createElement("button");

  detailsButton.type = "button";

  detailsButton.className = "link-button";

  detailsButton.textContent = "Show details +";

  const registerLink = document.createElement("a");

  registerLink.className = "btn btn-primary";

  registerLink.href = "register.html";

  registerLink.textContent = "Register";

  // Collapsible description

  const extra = document.createElement("div");

  extra.className = "event-extra hidden";

  extra.textContent = event.extra || "More information will be announced soon.";

  // Event handling

  detailsButton.addEventListener("click", function () {
    const isHidden = extra.classList.toggle("hidden");

    detailsButton.textContent = isHidden ? "Show details +" : "Hide details −";
  });

  // Add elements

  actions.append(detailsButton, registerLink);

  body.append(tag, title, description, meta, actions, extra);

  article.append(image, body);

  return article;
}

// ==========================================
// 4. SEARCH AND FILTER EVENTS
// ==========================================

function renderEvents() {
  const eventList = document.getElementById("eventList");

  if (!eventList) return;

  const searchInput = document.getElementById("eventSearch");

  const categorySelect = document.getElementById("categoryFilter");

  const searchText = searchInput.value.trim().toLowerCase();

  const selectedCategory = categorySelect.value;

  // Clear existing event cards

  eventList.textContent = "";

  // Filter events

  const filteredEvents = defaultEvents.filter(function (event) {
    const matchesSearch = (
      event.title +
      " " +
      event.description +
      " " +
      event.category
    )
      .toLowerCase()
      .includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Dynamically add filtered events

  filteredEvents.forEach(function (event) {
    eventList.appendChild(createEventCard(event));
  });

  // Show message if no events exist

  document
    .getElementById("noEvents")
    .classList.toggle("hidden", filteredEvents.length !== 0);
}

// ==========================================
// 5. REGISTRATION - DISPLAY SAVED DATA
// ==========================================

function renderRegistrations() {
  const list = document.getElementById("registrationList");

  if (!list) return;

  const registrations = getSavedData("eventoraRegistrations");

  list.textContent = "";

  registrations.forEach(function (item) {
    const card = document.createElement("div");

    card.className = "saved-item";

    const details = document.createElement("div");

    const heading = document.createElement("h3");

    heading.textContent = item.event;

    const info = document.createElement("p");

    info.textContent =
      item.name +
      " · " +
      item.email +
      " · " +
      item.participants +
      " participant(s)";

    const date = document.createElement("p");

    date.textContent = "Saved: " + item.savedAt;

    details.append(heading, info, date);

    // Delete button

    const deleteButton = document.createElement("button");

    deleteButton.className = "delete-btn";

    deleteButton.type = "button";

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      const updated = getSavedData("eventoraRegistrations").filter(
        function (saved) {
          return saved.id !== item.id;
        },
      );

      saveData("eventoraRegistrations", updated);

      renderRegistrations();
    });

    card.append(details, deleteButton);

    list.appendChild(card);
  });

  document
    .getElementById("noRegistrations")
    .classList.toggle("hidden", registrations.length !== 0);
}

// ==========================================
// 6. CLIENT-SIDE FORM VALIDATION
// ==========================================

function setupRegistrationForm() {
  const form = document.getElementById("registrationForm");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    // Prevent page reload

    event.preventDefault();

    // Get input values

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const selectedEvent = document.getElementById("eventSelect").value;

    const participants = Number(document.getElementById("participants").value);

    let isValid = true;

    // Clear previous errors

    setError("fullName", "nameError", "");

    setError("email", "emailError", "");

    setError("phone", "phoneError", "");

    setError("eventSelect", "eventError", "");

    setError("participants", "participantsError", "");

    // Validate name

    if (name.length < 2) {
      setError(
        "fullName",
        "nameError",
        "Please enter a name with at least 2 characters.",
      );

      isValid = false;
    }

    // Validate email

    if (!isValidEmail(email)) {
      setError("email", "emailError", "Please enter a valid email address.");

      isValid = false;
    }

    // Validate phone

    if (!isValidPhone(phone)) {
      setError(
        "phone",
        "phoneError",
        "Enter a valid 10-digit Indian mobile number.",
      );

      isValid = false;
    }

    // Validate event selection

    if (selectedEvent === "") {
      setError("eventSelect", "eventError", "Please select an event.");

      isValid = false;
    }

    // Validate participants

    if (
      !Number.isInteger(participants) ||
      participants < 1 ||
      participants > 10
    ) {
      setError(
        "participants",
        "participantsError",
        "Choose between 1 and 10 participants.",
      );

      isValid = false;
    }

    // Stop if validation fails

    if (!isValid) return;

    // Create registration object

    const registration = {
      id: Date.now().toString(),

      name: name,

      email: email,

      phone: phone,

      event: selectedEvent,

      participants: participants,

      requirements: document.getElementById("requirements").value.trim(),

      savedAt: new Date().toLocaleString(),
    };

    // Retrieve existing registrations

    const registrations = getSavedData("eventoraRegistrations");

    // Add new registration

    registrations.push(registration);

    // Save in Local Storage

    saveData("eventoraRegistrations", registrations);

    // Update confirmation message

    document.getElementById("modalMessage").textContent =
      "Thank you, " +
      name +
      "! Your registration for " +
      selectedEvent +
      " has been saved on this device.";

    // Reset form

    form.reset();

    // Update webpage without reloading

    renderRegistrations();

    // Open success modal

    showModal("successModal");
  });
}

// ==========================================
// 7. ORGANIZER - DISPLAY SAVED PROPOSALS
// ==========================================

function renderProposals() {
  const list = document.getElementById("proposalList");

  if (!list) return;

  const proposals = getSavedData("eventoraProposals");

  list.textContent = "";

  proposals.forEach(function (proposal) {
    const card = document.createElement("div");

    card.className = "saved-item";

    const details = document.createElement("div");

    const heading = document.createElement("h3");

    heading.textContent = proposal.eventName;

    const info = document.createElement("p");

    info.textContent =
      proposal.category +
      " · " +
      proposal.organizer +
      " · Expected audience: " +
      proposal.audience;

    const date = document.createElement("p");

    date.textContent =
      "Proposed date: " + proposal.date + " · Saved: " + proposal.savedAt;

    details.append(heading, info, date);

    // Delete proposal

    const deleteButton = document.createElement("button");

    deleteButton.className = "delete-btn";

    deleteButton.type = "button";

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      const updated = getSavedData("eventoraProposals").filter(
        function (saved) {
          return saved.id !== proposal.id;
        },
      );

      saveData("eventoraProposals", updated);

      renderProposals();
    });

    card.append(details, deleteButton);

    list.appendChild(card);
  });

  document
    .getElementById("noProposals")
    .classList.toggle("hidden", proposals.length !== 0);
}

// ==========================================
// 8. ORGANIZER FORM VALIDATION
// ==========================================

function setupOrganizerForm() {
  const form = document.getElementById("organizerForm");

  if (!form) return;

  // Prevent past dates

  const dateInput = document.getElementById("proposedDate");

  dateInput.min = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get values

    const organizer = document.getElementById("organizerName").value.trim();

    const email = document.getElementById("organizerEmail").value.trim();

    const phone = document.getElementById("organizerPhone").value.trim();

    const eventName = document.getElementById("eventName").value.trim();

    const category = document.getElementById("eventCategory").value;

    const audience = Number(document.getElementById("audience").value);

    const date = document.getElementById("proposedDate").value;

    const description = document
      .getElementById("eventDescription")
      .value.trim();

    let isValid = true;

    // Validation conditions

    const checks = [
      [
        "organizerName",
        "organizerNameError",
        organizer.length >= 2,
        "Enter your name (at least 2 characters).",
      ],

      [
        "organizerEmail",
        "organizerEmailError",
        isValidEmail(email),
        "Enter a valid email address.",
      ],

      [
        "organizerPhone",
        "organizerPhoneError",
        isValidPhone(phone),
        "Enter a valid 10-digit Indian mobile number.",
      ],

      [
        "eventName",
        "eventNameError",
        eventName.length >= 3,
        "Event name must contain at least 3 characters.",
      ],

      [
        "eventCategory",
        "eventCategoryError",
        category !== "",
        "Please select a category.",
      ],

      [
        "audience",
        "audienceError",
        Number.isInteger(audience) && audience > 0,
        "Enter an audience size greater than zero.",
      ],

      [
        "proposedDate",
        "proposedDateError",
        date !== "" && date >= new Date().toISOString().split("T")[0],
        "Choose today or a future date.",
      ],

      [
        "eventDescription",
        "eventDescriptionError",
        description.length >= 10,
        "Please describe your event in at least 10 characters.",
      ],
    ];

    // Check every field

    checks.forEach(function (check) {
      setError(check[0], check[1], check[2] ? "" : check[3]);

      if (!check[2]) {
        isValid = false;
      }
    });

    if (!isValid) return;

    // Create proposal object

    const proposal = {
      id: Date.now().toString(),

      organizer: organizer,

      email: email,

      phone: phone,

      eventName: eventName,

      category: category,

      audience: audience,

      date: date,

      description: description,

      savedAt: new Date().toLocaleString(),
    };

    // Get existing proposals

    const proposals = getSavedData("eventoraProposals");

    // Add new proposal

    proposals.push(proposal);

    // Save proposals

    saveData("eventoraProposals", proposals);

    // Clear form

    form.reset();

    // Display updated proposals

    renderProposals();

    // Show success modal

    showModal("proposalModal");
  });
}

// ==========================================
// 9. MODAL DIALOG EVENT HANDLING
// ==========================================

function setupModalButtons() {
  const modalPairs = [
    ["closeModal", "successModal"],

    ["doneModal", "successModal"],

    ["closeProposalModal", "proposalModal"],

    ["doneProposalModal", "proposalModal"],
  ];

  modalPairs.forEach(function (pair) {
    const button = document.getElementById(pair[0]);

    if (button) {
      button.addEventListener("click", function () {
        hideModal(pair[1]);
      });
    }
  });

  // Close modal by clicking outside the popup

  ["successModal", "proposalModal"].forEach(function (modalId) {
    const modal = document.getElementById(modalId);

    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          hideModal(modalId);
        }
      });
    }
  });
}

// ==========================================
// 10. RUN FUNCTIONS WHEN PAGE LOADS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  // Explore Events page

  if (document.getElementById("eventList")) {
    renderEvents();

    document
      .getElementById("eventSearch")
      .addEventListener("input", renderEvents);

    document
      .getElementById("categoryFilter")
      .addEventListener("change", renderEvents);
  }

  // Registration page

  setupRegistrationForm();

  renderRegistrations();

  // Organizer page

  setupOrganizerForm();

  renderProposals();

  // Modal interactions

  setupModalButtons();
});
