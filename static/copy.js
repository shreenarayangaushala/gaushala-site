// The site's only script: copies the UPI id. Without it the button stays hidden and the id is plain text to select.
for (const button of document.querySelectorAll(".upiid button")) {
  const chip = button.parentElement, id = chip.querySelector(".id"), said = chip.querySelector("[role=status]");
  let timer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(id.textContent);
    } catch {
      // Copying was not allowed: select the id, so that it can be copied by hand.
      getSelection().selectAllChildren(id);
      return;
    }
    chip.classList.add("copied");
    said.textContent = button.dataset.done;
    clearTimeout(timer);
    timer = setTimeout(() => { chip.classList.remove("copied"); said.textContent = ""; }, 2500);
  });
}
