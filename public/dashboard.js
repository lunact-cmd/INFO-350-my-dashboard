// profile closure
function createProfileManager() {
  let profile = { name: "", email: "", color: "" };

  return {
    getProfile: function () {
      return profile;
    },
    updateProfile: function (name, email, color) {
      profile = { name: name, email: email, color: color };
    },
    toJSON: function () {
      return JSON.stringify(profile); // object to  JSON string
    },
    loadFromJSON: function (text) {
      profile = JSON.parse(text); // JSON string to object
    }
  };
}

const profileManager = createProfileManager();

// show an error under an input 
function showError(inputId, message) {
  const input = document.getElementById(inputId);
  document.getElementById(inputId + "-error").textContent = message;

  if (message === "") {
    input.classList.remove("invalid");
  } else {
    input.classList.add("invalid");
  }
}

//  throw an error if something is wrong
function checkName(name) {
  if (name.trim() === "") {
    throw new Error("Please enter your name.");
  }
  if (name.trim().length < 2) {
    throw new Error("Your name needs at least 2 characters.");
  }
}

function checkEmail(email) {
  if (email.trim() === "") {
    throw new Error("Please enter your email.");
  }
  if (!email.includes("@") || !email.includes(".")) {
    throw new Error("That email doesn't look right. Try name@example.com");
  }
}

// try/catch catches the error and shows the message to the user
function validateProfile(name, email) {
  let isValid = true;

  try {
    checkName(name);
    showError("name", "");
  } catch (error) {
    showError("name", error.message);
    isValid = false;
  }

  try {
    checkEmail(email);
    showError("email", "");
  } catch (error) {
    showError("email", error.message);
    isValid = false;
  }

  return isValid;
}

// update the profile card on the page
function showProfile() {
  const profile = profileManager.getProfile();
  const swatch = document.getElementById("color-swatch");

  document.getElementById("display-name").textContent = profile.name || "Your Name Here";
  document.getElementById("display-email").textContent = profile.email || "you@example.com";
  document.getElementById("display-color").textContent = profile.color || "Not selected";

  // show the color circle and color the card border
  if (profile.color !== "") {
    swatch.style.backgroundColor = profile.color;
    swatch.style.display = "inline-block";
    document.getElementById("profile-card").style.borderColor = profile.color;
  } else {
    swatch.style.display = "none";
  }
}

// when the profile form is submitted
document.getElementById("user-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const color = document.getElementById("favorite-color").value;

  if (validateProfile(name, email)) {
    profileManager.updateProfile(name.trim(), email.trim(), color);
    showProfile();
    localStorage.setItem("dashboardProfile", profileManager.toJSON()); // save
    document.getElementById("profile-status").textContent = "Profile saved! ♡";
  } else {
    document.getElementById("profile-status").textContent = "";
  }
});

// clear the error when the user starts typing again
document.getElementById("name").addEventListener("input", function () {
  showError("name", "");
});
document.getElementById("email").addEventListener("input", function () {
  showError("email", "");
});

// Edit Profile button puts the saved info back in the form
document.getElementById("edit-profile").addEventListener("click", function () {
  const profile = profileManager.getProfile();
  document.getElementById("name").value = profile.name;
  document.getElementById("email").value = profile.email;
  if (profile.color !== "") {
    document.getElementById("favorite-color").value = profile.color;
  }
  document.getElementById("name").focus();
});


// task list closure
function createTaskManager() {
  let tasks = [];
  let nextId = 1;

  return {
    addTask: function (text, category, priority) {
      tasks.push({
        id: nextId,
        text: text,
        category: category,
        priority: priority,
        done: false
      });
      nextId = nextId + 1;
    },
    // map goes through each task and flips "done" for the matching one
    toggleTask: function (id) {
      tasks = tasks.map(function (task) {
        if (task.id === id) {
          task.done = !task.done;
        }
        return task;
      });
    },
    // filter keeps every task except the one with this id
    deleteTask: function (id) {
      tasks = tasks.filter((task) => task.id !== id);
    },
    // filter keeps only the tasks that are not done
    clearDone: function () {
      tasks = tasks.filter((task) => !task.done);
    },
    getTasks: function () {
      return tasks;
    },
    toJSON: function () {
      return JSON.stringify(tasks); // array to  JSON string
    },
    loadFromJSON: function (text) {
      tasks = JSON.parse(text); // JSON string back to array
      // reduce finds the biggest id so new tasks get a new number
      const biggest = tasks.reduce((max, task) => {
        if (task.id > max) {
          return task.id;
        }
        return max;
      }, 0);
      nextId = biggest + 1;
    }
  };
}

const taskManager = createTaskManager();

// High = 1, Medium = 2, Low = 3 
function priorityNumber(priority) {
  if (priority === "High") {
    return 1;
  }
  if (priority === "Medium") {
    return 2;
  }
  return 3;
}

// filter and sort the tasks using the dropdowns
function getVisibleTasks() {
  const status = document.getElementById("filter-status").value;
  const category = document.getElementById("filter-category").value;
  const sortBy = document.getElementById("sort-by").value;

  // filter: keep only the tasks that match the dropdowns
  const list = taskManager.getTasks().filter(function (task) {
    if (status === "active" && task.done) {
      return false;
    }
    if (status === "done" && !task.done) {
      return false;
    }
    if (category !== "all" && task.category !== category) {
      return false;
    }
    return true;
  });

  // sort: put them in the order that was picked
  list.sort(function (a, b) {
    if (sortBy === "oldest") {
      return a.id - b.id;
    }
    if (sortBy === "alpha") {
      return a.text.localeCompare(b.text);
    }
    if (sortBy === "priority") {
      return priorityNumber(a.priority) - priorityNumber(b.priority);
    }
    return b.id - a.id; // newest first (the default)
  });

  return list;
}

// build one list item for one task
function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = "task";
  if (task.done) {
    li.className = "task done";
  }

  // checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.id = "task-" + task.id;
  checkbox.addEventListener("change", function () {
    taskManager.toggleTask(task.id);
    showTasks();
  });

  // task text (a label, so clicking it also checks the box)
  const text = document.createElement("label");
  text.className = "task-text";
  text.htmlFor = checkbox.id;
  text.textContent = task.text;

  // priority and category badges
  const priorityBadge = document.createElement("span");
  priorityBadge.className = "badge priority-" + task.priority.toLowerCase();
  priorityBadge.textContent = task.priority;

  const categoryBadge = document.createElement("span");
  categoryBadge.className = "badge category";
  categoryBadge.textContent = task.category;

  // delete button
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete";
  deleteButton.textContent = "✕";
  deleteButton.title = "Delete task";
  deleteButton.setAttribute("aria-label", "Delete " + task.text);
  deleteButton.addEventListener("click", function () {
    taskManager.deleteTask(task.id);
    showTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(text);
  li.appendChild(priorityBadge);
  li.appendChild(categoryBadge);
  li.appendChild(deleteButton);
  return li;
}

// redraw the task list on the page
function showTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = ""; // clear the old list

  const visibleTasks = getVisibleTasks();

  if (visibleTasks.length === 0) {
    list.innerHTML = '<li class="empty">No tasks to show yet. Add one on the left ♡</li>';
  } else {
    // map turns each task object into a list item
    visibleTasks.map(createTaskItem).forEach((item) => list.appendChild(item));
  }

  // reduce counts how many tasks are done
  const allTasks = taskManager.getTasks();
  const doneCount = allTasks.reduce((count, task) => {
    if (task.done) {
      return count + 1;
    }
    return count;
  }, 0);

  if (allTasks.length === 0) {
    document.getElementById("task-stats").textContent = "No tasks yet.";
  } else {
    document.getElementById("task-stats").textContent =
      `${doneCount} of ${allTasks.length} tasks completed`;
  }

  // save the tasks as JSON every time something changes
  localStorage.setItem("dashboardTasks", taskManager.toJSON());
}

// when the task form is submitted
document.getElementById("task-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const input = document.getElementById("task-text");
  const text = input.value.trim();

  // validation: the task can't be empty
  if (text === "") {
    document.getElementById("task-error").textContent = "Please type a task first.";
    input.classList.add("invalid");
    return;
  }

  taskManager.addTask(
    text,
    document.getElementById("task-category").value,
    document.getElementById("task-priority").value
  );

  // reset the form
  input.value = "";
  document.getElementById("task-error").textContent = "";
  input.classList.remove("invalid");

  showTasks();
});

// clear the error when they start typing
document.getElementById("task-text").addEventListener("input", function () {
  document.getElementById("task-error").textContent = "";
  document.getElementById("task-text").classList.remove("invalid");
});

// redraw the list when a dropdown changes
document.getElementById("filter-status").addEventListener("change", showTasks);
document.getElementById("filter-category").addEventListener("change", showTasks);
document.getElementById("sort-by").addEventListener("change", showTasks);

// remove all finished tasks
document.getElementById("clear-done").addEventListener("click", function () {
  taskManager.clearDone();
  showTasks();
});



// saved data is a JSON string, so it gets turned back into objects
// try/catch for error checking 
try {
  const savedProfile = localStorage.getItem("dashboardProfile");
  if (savedProfile !== null) {
    profileManager.loadFromJSON(savedProfile);
  }

  const savedTasks = localStorage.getItem("dashboardTasks");
  if (savedTasks !== null) {
    taskManager.loadFromJSON(savedTasks);
  }
} catch (error) {
  console.log("Could not load saved data:", error);
}

showProfile();
showTasks();


// the address of our own Express server
const API_URL = "/api";

// get the greeting from the API and show it under the title
async function getGreeting() {
  try {
    const response = await fetch(API_URL + "/greet");

    // treat bad responses (like 404) as errors too
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    // parse the JSON data
    const data = await response.json();
    document.getElementById("greeting").textContent = data.message;
  } catch (error) {
    console.error("Error fetching greeting:", error);
  }
}

// run the function when the page loads
getGreeting();


// fetch a user from the API and show it on the dashboard
async function getUser() {
  const display = document.getElementById("user-display");

  display.textContent = "Loading user..."; // loading message

  try {
    const response = await fetch(API_URL + "/items/1");

    // treat bad responses (like 404) as errors too
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    // parse the JSON data
    const user = await response.json();

    // display the data in the HTML
    display.innerHTML = `
      <p><strong>Name:</strong> ${user.name}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>City:</strong> ${user.address.city}</p>
    `;
  } catch (error) {
    // show a friendly message if anything goes wrong
    console.error("Error fetching user:", error);
    display.textContent = "Unable to load user data.";
  }
}

// run the function when the page loads
getUser();


// fetched data (Project 3)
// first the fetch code for the API, then the code that shows the data on the page
// API_URL is at the top of the fetch code

// get all the users from the API
// async + await means we wait for the data before moving on
async function fetchUsers() {
  const response = await fetch(API_URL + "/items?type=users");

  // treat bad responses (like 404) as errors too
  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }

  // parse the JSON data
  const users = await response.json();
  return users;
}

// get all the posts from the API
async function fetchPosts() {
  const response = await fetch(API_URL + "/items?type=posts");

  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }

  // parse the JSON data
  const posts = await response.json();
  return posts;
}

// save a favorite on our Express server
async function saveFavorite(item) {
  const response = await fetch(API_URL + "/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item) // object to JSON string
  });

  if (!response.ok) {
    throw new Error("Save failed: " + response.status);
  }

  // parse the JSON data
  const saved = await response.json();
  return saved;
}

// show the data on the page

// favorites closure
function createFavoritesManager() {
  let favorites = []; // keys like "users-3" or "posts-12"

  return {
    isFavorite: function (key) {
      return favorites.includes(key);
    },
    // filter keeps every favorite except this one, if it is not there yet it gets added
    toggleFavorite: function (key) {
      if (favorites.includes(key)) {
        favorites = favorites.filter((k) => k !== key);
      } else {
        favorites.push(key);
      }
    },
    getFavorites: function () {
      return favorites;
    },
    toJSON: function () {
      return JSON.stringify(favorites); // array to JSON string
    },
    loadFromJSON: function (text) {
      favorites = JSON.parse(text); // JSON string back to array
    }
  };
}

const favoritesManager = createFavoritesManager();

let currentType = "users"; // remembers what is on the page so Reload knows what to fetch

// show a message under the buttons (type is "loading", "success" or "error")
function showStatus(message, type) {
  const status = document.getElementById("data-status");
  status.textContent = message;
  status.className = "status";
  if (type !== "") {
    status.classList.add(type);
  }
}

// update the favorite count on the page
function showFavorites() {
  const count = favoritesManager.getFavorites().length;

  if (count === 0) {
    document.getElementById("favorite-count").textContent = "No favorites yet.";
  } else {
    document.getElementById("favorite-count").textContent = `⭐ ${count} favorites`;
  }

  // save the favorites as JSON every time something changes
  localStorage.setItem("dashboardFavorites", favoritesManager.toJSON());
}

// build one card for one user or post
function createDataCard(type, item) {
  const key = type + "-" + item.id;

  const card = document.createElement("article");
  card.className = "data-card";

  // title and small text
  const title = document.createElement("h3");
  const subtitle = document.createElement("p");
  subtitle.className = "data-subtitle";

  // badge (the same kind as the task badges)
  const badge = document.createElement("span");
  badge.className = "badge category";

  if (type === "users") {
    title.textContent = item.name;
    subtitle.textContent = item.email;
    badge.textContent = item.address.city;
  } else {
    title.textContent = item.title;
    subtitle.textContent = "Written by user " + item.userId;
    badge.textContent = "Post #" + item.id;
  }

  // favorite button
  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "fav";
  favButton.title = "Favorite";
  if (favoritesManager.isFavorite(key)) {
    favButton.textContent = "⭐";
  } else {
    favButton.textContent = "☆";
  }

  // async because we wait for the save to finish
  favButton.addEventListener("click", async function () {
    favoritesManager.toggleFavorite(key);

    if (favoritesManager.isFavorite(key)) {
      favButton.textContent = "⭐";

      // save it to the API
      // try/catch catches the error and shows the message to the user
      try {
        const saved = await saveFavorite({ itemKey: key });
        showStatus("Favorite saved! (id " + saved.id + ")", "success");
      } catch (error) {
        console.error("Error saving favorite:", error);
        showStatus("Could not save your favorite.", "error");
      }
    } else {
      favButton.textContent = "☆";
    }

    showFavorites();
  });

  // details (hidden until the button is clicked)
  const details = document.createElement("div");
  details.className = "data-details";
  details.hidden = true;

  // display the data in the HTML
  if (type === "users") {
    details.innerHTML = `
      <p><strong>Username:</strong> ${item.username}</p>
      <p><strong>Phone:</strong> ${item.phone}</p>
      <p><strong>Company:</strong> ${item.company.name}</p>
    `;
  } else {
    details.textContent = item.body;
  }

  // See Details button shows and hides the details
  const detailsButton = document.createElement("button");
  detailsButton.type = "button";
  detailsButton.className = "secondary";
  detailsButton.textContent = "See Details";
  detailsButton.addEventListener("click", function () {
    details.hidden = !details.hidden;
    if (details.hidden) {
      detailsButton.textContent = "See Details";
    } else {
      detailsButton.textContent = "Hide Details";
    }
  });

  const header = document.createElement("div");
  header.className = "data-card-header";
  header.appendChild(title);
  header.appendChild(favButton);

  card.appendChild(header);
  card.appendChild(subtitle);
  card.appendChild(badge);
  card.appendChild(details);
  card.appendChild(detailsButton);
  return card;
}

// fetch the data from the API and show it on the page (type is "users" or "posts")
async function loadData(type) {
  const results = document.getElementById("data-results");
  results.innerHTML = ""; // clear the old cards
  showStatus("Loading data...", "loading");

  // try/catch catches the error and shows the message to the user
  try {
    // await waits until the data comes back
    let items;
    if (type === "users") {
      items = await fetchUsers();
    } else {
      items = await fetchPosts();
    }
    currentType = type;

    // if there is nothing to show
    if (items.length === 0) {
      results.innerHTML = '<p class="empty">No results found.</p>';
      showStatus("", "");
      return;
    }

    results.innerHTML = ""; // clear the old cards again so users and posts don't mix

    // map turns each item into a card
    items.map((item) => createDataCard(type, item)).forEach((card) => results.appendChild(card));
    showStatus("Loaded " + items.length + " " + type + "!", "success");
  } catch (error) {
    // show a friendly message if anything goes wrong
    console.error("Error loading data:", error);
    showStatus("Could not load " + type + ". Please try again.", "error");
  }
}

// when a button is clicked
document.getElementById("load-users").addEventListener("click", function () {
  loadData("users");
});
document.getElementById("load-posts").addEventListener("click", function () {
  loadData("posts");
});
document.getElementById("reload-data").addEventListener("click", function () {
  loadData(currentType);
});

// remove all the fetched data
document.getElementById("clear-data").addEventListener("click", function () {
  document.getElementById("data-results").innerHTML = "";
  showStatus("Data cleared.", "success");
});

// saved data is a JSON string, so it gets turned back into objects
// try/catch for error checking
try {
  const savedFavorites = localStorage.getItem("dashboardFavorites");
  if (savedFavorites !== null) {
    favoritesManager.loadFromJSON(savedFavorites);
  }
} catch (error) {
  console.log("Could not load saved data:", error);
}

showFavorites();

// run the function when the page loads
loadData("users");