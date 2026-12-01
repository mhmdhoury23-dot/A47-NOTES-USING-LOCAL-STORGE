const notes = document.getElementById("notes");
const List = document.getElementById("List");
const noteform = document.getElementById("notesform");
const Notes = JSON.parse(localStorage.getItem("NOTES")) || [];

noteform.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = notes.value;
    if (note == "") {
        alert("Please enter a valid note!");
        return;
    }
    Notes.push(note);
    localStorage.setItem("NOTES", JSON.stringify(Notes));
    DisplayNotes();
    notes.value = "";
});
function DisplayNotes() {
    List.innerHTML = "";
    Notes.forEach (note => {
        const li = document.createElement("li");
        li.innerHTML = note;
        List.appendChild(li);
    });
}
DisplayNotes();