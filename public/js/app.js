document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("delete")) {
    const li = e.target.closest("li");
    const id = li.getAttribute("data-id");
    try {
      await fetch(`/notes/${id}`, { method: "DELETE" });
      li.remove();
    } catch (err) {
      alert("Failed to delete note");
    }
  }
});
