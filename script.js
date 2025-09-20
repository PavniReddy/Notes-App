const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

window.addEventListener("DOMContentLoaded", () => {
  const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
  savedNotes.forEach(text => createNote(text));
});

function createNote(initialText = "") {
  const noteDiv = document.createElement("div");
  noteDiv.className = "note";

  const inputBox = document.createElement("p");
  inputBox.className = "input-box";
  inputBox.contentEditable = "true";
  inputBox.innerHTML = initialText;
  inputBox.addEventListener("input", saveNotes);

  const trash = document.createElement("ion-icon");
  trash.setAttribute("name", "trash");
  trash.className = "delete";
  trash.title = "Delete note";
  trash.addEventListener("click", () => {
    noteDiv.remove();
    saveNotes();
  });

  noteDiv.appendChild(inputBox);
  noteDiv.appendChild(trash);
  notesContainer.appendChild(noteDiv);

  inputBox.focus();
  placeCaretAtEnd(inputBox);
  saveNotes();
}

function placeCaretAtEnd(el) {
  const range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

function saveNotes() {
  const notes = [];
  document.querySelectorAll(".input-box").forEach(note => {
    notes.push(note.innerHTML);
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}             

if (window.customElements && window.customElements.whenDefined) {
  customElements.whenDefined("ion-icon").then(() => {
    createBtn.addEventListener("click", () => createNote());
  }).catch(() => {
    createBtn.addEventListener("click", () => createNote());
  });
} else {
  createBtn.addEventListener("click", () => createNote());
}

