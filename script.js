window.addEventListener("scroll", function () {
  let skills = document.querySelector("#skills");
  let position = skills.getBoundingClientRect().top;
  let screen = window.innerHeight;

  if (position < screen - 100) {
    document.querySelectorAll(".progress-bar").forEach(bar => {
      bar.style.transition = "1.5s";
    });
  }
});
// FILTRE PROJETS
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    // changer style bouton actif
    filterButtons.forEach(btn => btn.classList.remove("btn-warning"));
    filterButtons.forEach(btn => btn.classList.add("btn-outline-warning"));
    button.classList.remove("btn-outline-warning");
    button.classList.add("btn-warning");

    const filter = button.getAttribute("data-filter");

    projects.forEach(project => {
      if (filter === "all" || project.classList.contains(filter)) {
        project.style.display = "block";
      } else {
        project.style.display = "none";
      }
    });

  });
});
const skillsSection = document.querySelector("#skills");
const progressBars = document.querySelectorAll(".progress-bar");
const counters = document.querySelectorAll(".counter");
const skills = document.querySelectorAll(".skill");

let started = false;

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !started) {
      started = true;

      // Animation barres
      progressBars.forEach(bar => {
        bar.style.width = bar.dataset.width + "%";
      });

      // Animation compteurs
      counters.forEach(counter => {
        let target = +counter.dataset.target;
        let count = 0;
        let speed = target / 100;

        const update = () => {
          if (count < target) {
            count += speed;
            counter.innerText = Math.ceil(count) + "%";
            requestAnimationFrame(update);
          } else {
            counter.innerText = target + "%";
          }
        };

        update();
      });

      // Animation apparition
      skills.forEach(skill => {
        skill.classList.add("show");
      });
    }
  });
}, { threshold: 0.4 });

observer.observe(skillsSection);