import { projects } from "./projects.js";

const nav = document.getElementById("portfolio-sidebar");
const button = document.createElement("button");
button.textContent = "X";
button.style.position = "absolute";
button.style.top = "10px";
button.style.right = "10px";

button.style.background = "transparent";
button.style.border = "none";
button.style.padding = "0";

button.style.fontSize = "1.2rem";
button.style.fontWeight = "bold";
button.style.cursor = "pointer";
button.style.color = "inherit";
nav.appendChild(button);
const div = document.createElement("div");
div.style.height = "40px";
nav.appendChild(div);
for (const [category, items] of Object.entries(projects)) {
    const categoryLi = document.createElement("li");
    categoryLi.textContent = category;
    nav.appendChild(categoryLi);

    const ul = document.createElement("ul");

    items.forEach((project) => {
        console.log(project.href);
        console.log(project.title);
        const projectLink = document.createElement("project-link");
        projectLink.setAttribute("href", project.href);
        projectLink.textContent = project.title;
        ul.appendChild(projectLink);
    });

    nav.appendChild(ul);
}

button.addEventListener("click", () => {
    nav.style.display = "none";
});
