
const filterButtons = document.querySelectorAll(".filters button");
const projects = document.querySelectorAll(".project");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    projects.forEach(project => {
      const category = project.dataset.category;

      if (filter === "all" || filter === category) {
        project.classList.remove("hidden");
      } else {
        project.classList.add("hidden");
      }
    });

  });
});
