/* The Cheffes' stories: a face on the left picks the story on the right */
{
  const tabs = [...document.querySelectorAll(".voices button[data-voice]")], stories = [...document.querySelectorAll(".story")];
  const show = (i) => {
    tabs.forEach((t, j) => t.setAttribute("aria-pressed", j === i));
    stories.forEach((s, j) => { s.hidden = j !== i; });
  };
  tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
  document.querySelector(".voices .next").addEventListener("click", () => show((stories.findIndex((s) => !s.hidden) + 1) % stories.length));
  show(0);
}
