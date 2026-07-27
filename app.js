const state = { user: null, page: "users" };

const allUsers = [
  ["Johnny", "Contributor"],
  ["jemima", "Explorer"],
  ["jemarr", "Contributor"],
  ["jemarrr", "Contributor"],
  ["jemara123", "Member"],
  ["Jeter2", "Member"],
  ["jami23", "Member"],
  ["Dotani", "Member"],
  ["Dotanj", "Member"],
  ["Yfn", "Member"],
  ["Buk", "Member"],
  ["Maya Chen", "Contributor"],
  ["Jon Bell", "Explorer"],
  ["Samira Noor", "Contributor"]
];

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function logo() {
  return `<a class="logo" data-page="home" href="#"><img src="assets/team-informatics-logo.png" alt="Team Informatics" /></a>`;
}

function nav() {
  const loggedIn = !!state.user;
  const items = loggedIn
    ? [
        ["Discover", "discover"],
        ["Users", "users"],
        ["My profile", "profile"]
      ]
    : [["Users", "users"]];

  const authButtons = loggedIn
    ? `<button class="text-btn" data-action="signout">Sign out</button>`
    : `<button class="text-btn" data-page="signin">Sign in</button><button class="pill" data-page="signup">Sign up</button>`;

  return `<header class="shell topbar">${logo()}<nav class="nav">${items
    .map(
      ([label, page]) =>
        `<button data-page="${page}" class="${
          state.page === page ? "active" : ""
        }">${label}</button>`
    )
    .join("")}${authButtons}</nav></header>`;
}

function layout(sidebar, content) {
  return `<div class="layout"><aside class="sidebar">${sidebar}</aside><section class="content">${content}</section></div>`;
}

function userRow(user, index) {
  const [name, role] = user;
  return `<article class="user-row" data-user="${index}"><div class="avatar">${initials(
    name
  )}</div><div class="user-info"><strong>${name}</strong><small>${role}</small></div><span class="arrow">→</span></article>`;
}

function usersPage() {
  const list = allUsers.map((u, i) => userRow(u, i)).join("");
  return layout(
    `<h2>All Users</h2><div class="user-list">${list}</div>`,
    `<div class="empty-state"><h3>Select a user</h3><p>Click a name from the list to view their profile.</p></div>`
  );
}

function homePage() {
  return usersPage();
}

function discoverPage() {
  return layout(
    `<h2>All Users</h2><div class="user-list">${allUsers
      .map((u, i) => userRow(u, i))
      .join("")}</div>`,
    `<div class="welcome"><h1>Discover</h1><p>Browse the full Team Informatics directory.</p></div>`
  );
}

function profilePage() {
  const name = state.user ? state.user.name : "Guest";
  return layout(
    `<h2>All Users</h2><div class="user-list">${allUsers
      .map((u, i) => userRow(u, i))
      .join("")}</div>`,
    `<div class="user-detail"><div class="avatar large">${initials(
      name
    )}</div><h2>${name}</h2><p>Team Informatics member</p><button class="pill" data-action="signout">Sign out</button></div>`
  );
}

function auth(mode) {
  const signUp = mode === "signup";
  return `<section class="shell auth-wrap"><form class="auth-card" data-form="${mode}"><div class="eyebrow">${
    signUp ? "Create your account" : "Welcome back"
  }</div><h1>${
    signUp ? "Join the team." : "Good to see you."
  }</h1><p>${
    signUp
      ? "Sign up to connect with the rest of the team."
      : "Sign in to keep exploring the directory."
  }</p>${
    signUp
      ? '<div class="field"><label for="name">Full name</label><input id="name" required placeholder="Alex Morgan" /></div>'
      : ""
  }<div class="field"><label for="email">Email address</label><input id="email" type="email" required placeholder="you@example.com" /></div><div class="field"><label for="password">Password</label><input id="password" type="password" required placeholder="••••••••" /></div><button class="cta" type="submit">${
    signUp ? "Create account" : "Sign in"
  }</button><p class="switch">${
    signUp ? "Already a member?" : "New here?"
  } <button type="button" data-page="${
    signUp ? "signin" : "signup"
  }">${signUp ? "Sign in" : "Create an account"}</button></p></form></section>`;
}

function render() {
  const body = ["signin", "signup"].includes(state.page)
    ? auth(state.page)
    : state.page === "users"
    ? usersPage()
    : state.page === "profile"
    ? profilePage()
    : state.page === "discover"
    ? discoverPage()
    : homePage();
  document.querySelector("#app").innerHTML = nav() + body;
}

document.addEventListener("click", (e) => {
  const pageBtn = e.target.closest("[data-page]");
  if (pageBtn) {
    state.page = pageBtn.dataset.page;
    render();
    return;
  }
  if (e.target.closest('[data-action="signout"]')) {
    state.user = null;
    state.page = "home";
    render();
    return;
  }
  const row = e.target.closest("[data-user]");
  if (row) {
    const [name, role] = allUsers[row.dataset.user];
    const content = document.querySelector(".content");
    if (content) {
      content.innerHTML = `<div class="user-detail"><div class="avatar large">${initials(
        name
      )}</div><h2>${name}</h2><p>${role}</p></div>`;
    }
  }
});

document.addEventListener("submit", (e) => {
  if (!e.target.matches("[data-form]")) return;
  e.preventDefault();
  const nameInput = document.querySelector("#name");
  const name = nameInput ? nameInput.value : state.user ? state.user.name : "Alex Morgan";
  state.user = { name };
  state.page = "users";
  render();
});

render();
