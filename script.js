// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    })
  );
}

// Automatic copyright year
const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Read simple values from the activity Markdown files
function parseActivityFile(markdown) {
  const match = markdown.match(/^---\s*([\s\S]*?)\s*---/);

  if (!match) return {};

  const lines = match[1].split(/\r?\n/);
  const activity = {};

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const field = line.match(/^([a-zA-Z0-9_-]+):(?:\s*(.*))?$/);

    if (!field) continue;

    const key = field[1];
    let value = (field[2] || "").trim();

    // Read longer text fields written as YAML block text
    if (value === ">" || value === ">-" || value === "|" || value === "|-") {
      const textLines = [];

      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) {
        i++;
        textLines.push(lines[i].trim());
      }

      activity[key] = textLines.join(" ").trim();
      continue;
    }

    // Remove surrounding quotation marks
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (value === "true") value = true;
    else if (value === "false") value = false;
    else if (value !== "" && !isNaN(Number(value))) value = Number(value);

    activity[key] = value;
  }

  return activity;
}

// Safely display text on the page
function escapeHTML(value) {
  return String(value || "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Load published activities from the GitHub repository
async function loadChurchActivities() {
  const activityList = document.querySelector("#activity-list");
  if (!activityList) return;

  try {
    const apiURL =
      "https://api.github.com/repos/St-John-s-Presbyterian-Church/stjohns-website/contents/content/activities?ref=main";

    const response = await fetch(apiURL);

    if (!response.ok) {
      throw new Error("Could not retrieve the activities.");
    }

    const files = await response.json();
    const markdownFiles = files.filter(file =>
      file.type === "file" && file.name.endsWith(".md")
    );

    const activities = await Promise.all(
      markdownFiles.map(async file => {
        const fileResponse = await fetch(file.download_url);
        if (!fileResponse.ok) return null;

        const markdown = await fileResponse.text();
        return parseActivityFile(markdown);
      })
    );

    const publishedActivities = activities
      .filter(activity => activity && activity.published === true)
      .sort((a, b) => (Number(a.order) || 10) - (Number(b.order) || 10));

    if (publishedActivities.length === 0) {
      activityList.innerHTML = "";
      return;
    }

    activityList.innerHTML = publishedActivities.map(activity => {
      const photo = activity.photo
        ? `<img src="${escapeHTML(activity.photo)}" alt="${escapeHTML(activity.title)}" class="activity-photo">`
        : `<div class="activity-placeholder">Church activity</div>`;

      const contact = activity.contact_person
        ? `<small>Contact: ${escapeHTML(activity.contact_person)}</small>`
        : "";

      const phone = activity.contact_number
        ? `<small>Telephone: ${escapeHTML(activity.contact_number)}</small>`
        : "";

      const whatsapp = activity.whatsapp
        ? `<small><a href="https://wa.me/${escapeHTML(activity.whatsapp.replace(/\D/g, ""))}" target="_blank" rel="noopener">Contact us on WhatsApp</a></small>`
        : "";

      const email = activity.email
        ? `<small><a href="mailto:${escapeHTML(activity.email)}">${escapeHTML(activity.email)}</a></small>`
        : "";

      const website = activity.website
        ? `<small><a href="${escapeHTML(activity.website)}" target="_blank" rel="noopener">Visit website or Facebook page</a></small>`
        : "";

      return `
        <article class="activity-card">
          ${photo}
          <div class="activity-copy">
            <h3>${escapeHTML(activity.title)}</h3>
            <p>${escapeHTML(activity.body)}</p>
            ${contact}
            ${phone}
            ${whatsapp}
            ${email}
            ${website}
          </div>
        </article>
      `;
    }).join("");

  } catch (error) {
    console.error("Church activities could not be loaded:", error);
    activityList.innerHTML =
      "<p>Church activities are temporarily unavailable. Please check again later.</p>";
  }
}

loadChurchActivities();
