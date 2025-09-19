const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

 function createNote(initialText = "") {
  const noteDiv = document.createElement("div");
  noteDiv.className = "note";
  const inputBox = document.createElement("p");
  inputBox.className = "input-box";
  inputBox.contentEditable = "true";
  inputBox.innerHTML = initialText;
  const trash = document.createElement("ion-icon");
  trash.setAttribute("name", "trash");
  trash.className = "delete";
  trash.title = "Delete note";
  trash.addEventListener("click", () => noteDiv.remove());
  noteDiv.appendChild(inputBox);
  noteDiv.appendChild(trash);
  notesContainer.appendChild(noteDiv);
  inputBox.focus();
  placeCaretAtEnd(inputBox);
}


function placeCaretAtEnd(el) {
  const range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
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


