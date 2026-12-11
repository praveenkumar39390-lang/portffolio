const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-30% 0px -60% 0px" },
);

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelector("#download-resume").addEventListener("click", () => {
  const resume = [
    "Praveen Kumar",
    "Computer Science Student | Aspiring Software Developer",
    "India",
    "",
    "PROFILE",
    "Motivated Computer Science student interested in software development, programming, web development, problem solving, and technology. Enjoys learning by building useful digital projects.",
    "",
    "TECHNICAL SKILLS",
    "C, C++, Java, Python, HTML, CSS, JavaScript, Git, GitHub, VS Code",
    "",
    "PROJECTS",
    "Personal Portfolio Website — HTML, CSS, JavaScript",
    "IPL Ticket Booking Form — HTML, CSS",
    "C Programming Practice Projects",
    "Programming Problem-Solving Projects",
    "",
    "EDUCATION",
    "College: To be added",
    "Degree: To be added",
    "Department: To be added",
    "Graduation year: To be added",
    "",
    "GITHUB",
    "https://github.com/praveenkumar39390-lang",
    "",
    "CONTACT",
    "Email: your.email@example.com",
    "LinkedIn: Add profile link",
  ].join("\n");
  const file = new Blob([resume], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const downloadLink = document.createElement("a");
  downloadLink.href = url;
  downloadLink.download = "Praveen-Kumar-Resume.txt";
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  URL.revokeObjectURL(url);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const subject = `Portfolio message from ${formData.get("name")}`;
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    "",
    formData.get("message"),
  ].join("\n");
  const mailto = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.querySelector("#form-feedback").textContent = "Opening your email app…";
  window.location.href = mailto;
});
