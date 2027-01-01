// ===== NOTES SYSTEM =====
let notes = JSON.parse(localStorage.getItem("notes")) || [];

function save(){
  localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote(){
  let title = document.getElementById("title");
  let tag = document.getElementById("tag");
  let content = document.getElementById("content");

  if(!title || !content) return;

  // A note needs at least a title or some content
  if(!title.value.trim() && !content.value.trim()){
    title.classList.add("invalid");
    content.classList.add("invalid");
    title.focus();
    return;
  }

  notes.push({
    title: title.value.trim(),
    tag: tag.value.trim(),
    content: content.value.trim()
  });

  save();
  render();
  clearInputs();
}

function clearInputs(){
  ["title", "tag", "content"].forEach(id => {
    const field = document.getElementById(id);
    if(field){
      field.value = "";
      field.classList.remove("invalid");
    }
  });
}

function render(){
  let box = document.getElementById("notes");
  if(!box) return;

  box.innerHTML = "";

  // Build cards with textContent so note text is never parsed as HTML
  notes.forEach(n=>{
    const card = document.createElement("div");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = n.title;

    const tag = document.createElement("small");
    tag.style.color = "var(--accent)";
    tag.textContent = n.tag || "#note";

    const text = document.createElement("p");
    text.style.color = "var(--muted)";
    text.textContent = n.content;

    card.append(heading, tag, text);
    box.appendChild(card);
  });
}

render();

// Ctrl + Enter (Cmd + Enter on macOS) adds the note, as the hint promises
document.addEventListener("keydown", e => {
  if(e.key === "Enter" && (e.ctrlKey || e.metaKey) && document.getElementById("notes")){
    e.preventDefault();
    addNote();
  }
});

// Remove the error outline as soon as the user starts typing
["title", "content"].forEach(id => {
  const field = document.getElementById(id);
  if(field){
    field.addEventListener("input", () => {
      document.getElementById("title").classList.remove("invalid");
      document.getElementById("content").classList.remove("invalid");
    });
  }
});


// ===== THEME SYNC FIX (MAIN FIX) =====
const toggleBtn = document.getElementById("themeToggle");

if(toggleBtn){

  // load saved theme
  const saved = localStorage.getItem("theme");

  if(saved === "light"){
    document.body.classList.add("light");
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
      localStorage.setItem("theme","light");
      toggleBtn.textContent = "☀️";
    } else {
      localStorage.setItem("theme","dark");
      toggleBtn.textContent = "🌙";
    }
  });
}


// ===== ACTIVE NAV FIX =====
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-link");
  const page = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    if(link.getAttribute("href") === page){
      link.classList.add("active");
    }
  });
});
