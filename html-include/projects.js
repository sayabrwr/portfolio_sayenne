
const projects = [
  {
    id: "project1",
    title: "A Pink Thread",
    category: "Branding",
    image: "project1/apinkthread.thumbnail.png",
    url: "project1/index.html"
  },
  {
    id: "project2",
    title: "ArTrash",
    category: "Editorial",
    image: "project2/artrash.thumbnail.png",
    url: "project2/index.html"
  },
  {
    id: "project3",
    title: "How Shall We Repaint the Kitchen?",
    category: "Photography",
    image: "project3/hswrtk.thumbnail.png",
    url: "project3/index.html"
  },
  {
    id: "project4",
    title: "January Calendar",
    category: "Art Direction",
    image: "project4/januarycalendar.thumbnail.png",
    url: "project4/index.html"
  },
  {
    id: "project5",
    title: "Untitled",
    category: "Experiments",
    image: "project5/untitled.thumbnail.png",
    url: "project5/index.html"
  },
  {
    id: "project6",
    title: "Cognitive Archive # 664",
    category: "caca",
    image: "project6/cog.png",
    url: "project6/index.html"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const cluster = document.getElementById("project-cluster");
  const navigation = document.getElementById("project-navigation");

  if (!cluster || !navigation) return;

  projects.forEach((project, index) => {
    const link = document.createElement("a");
link.className = `cluster-project ${project.id}-link`;    link.href = project.url;
    link.style.setProperty("--index", index);
    link.style.setProperty("--angle", `${index * 72 - 90}deg`);
    link.setAttribute("aria-label", project.title);

    const visual = document.createElement("span");
    visual.className = `cluster-visual ${project.id}-visual`;

    if (project.image) {
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.title;
      image.classList.add(`${project.id}-image`);
      image.loading = "lazy";

      image.onerror = () => {
        image.remove();
        showPlaceholder(link, index);
      };

      visual.appendChild(image);
    } else {
      showPlaceholder(link, index);
    }

  
    link.appendChild(visual);
    cluster.appendChild(link);

    const titleLink = document.createElement("a");
    titleLink.href = project.url;
    titleLink.className = "project-nav-link";

    const number = document.createElement("span");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("span");
    title.textContent = project.title;

    titleLink.append(number, title);
    navigation.appendChild(titleLink);
  });
});

function showPlaceholder(link, index) {
  const placeholder = document.createElement("span");
  placeholder.className = "project-placeholder";
  placeholder.textContent = String(index + 1).padStart(2, "0");
  link.prepend(placeholder);
}
