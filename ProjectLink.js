class ProjectLink extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({
            mode: "open",
        });

        const style = document.createElement("style");
        style.textContent = `
		li {
			padding: .2rem .2rem .2rem 2rem;
			border-bottom: black solid .05px;
		}
		
		li:hover {
			background-color: #c4ffdd;
		}

		a {
			text-decoration: none;
			color: black;
		}

		a:hover {
			color: grey
		}
		`;

        const link = document.createElement("a");

        const href = this.getAttribute("href");
        link.setAttribute("href", href);

        const list = document.createElement("li");
        const slot = document.createElement("slot");

        link.appendChild(list);
        list.appendChild(slot);

        shadow.appendChild(style);
        shadow.appendChild(link);
    }
}

customElements.define("project-link", ProjectLink);
const item = document.querySelector("project-link");
console.log(item.getAttribute("href"));
