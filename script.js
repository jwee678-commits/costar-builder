const fieldIds = ["context", "objective", "style", "tone", "audience", "response"];
const labels = {
  context: "CONTEXT",
  objective: "OBJECTIVE",
  style: "STYLE",
  tone: "TONE",
  audience: "AUDIENCE",
  response: "RESPONSE"
};

const templates = {
  email: {
    context: "I work in a professional organisation and need to communicate with colleagues or external stakeholders.",
    objective: "Draft a professional email addressing the matter described.",
    style: "Clear, concise and professional business writing.",
    tone: "Respectful, courteous and approachable.",
    audience: "Colleagues, management or external stakeholders.",
    response: "Include a suitable subject line, greeting, organised paragraphs and an appropriate closing."
  },
  academic: {
    context: "I am completing a university assignment and need help developing an academic response.",
    objective: "Explain and analyse the given topic using relevant concepts and supporting evidence.",
    style: "Formal academic writing with clear arguments and logical progression.",
    tone: "Objective, analytical and critical.",
    audience: "University lecturer and academic assessors.",
    response: "Use structured paragraphs, relevant examples and credible references. Follow the specified word limit."
  },
  social: {
    context: "I manage communications for an organisation and need content for social media.",
    objective: "Create an engaging social media post about the specified subject.",
    style: "Accessible, engaging and conversational.",
    tone: "Friendly, positive and informative.",
    audience: "The organisation's target social media audience.",
    response: "Provide a concise post with an engaging opening, a clear message and an appropriate call to action."
  }
};

let currentFormat = "structured";
const form = document.getElementById("promptForm");
const output = document.getElementById("promptOutput");
const copyButton = document.getElementById("copyButton");
const downloadButton = document.getElementById("downloadButton");
const feedback = document.getElementById("feedback");

function getValues() {
  return Object.fromEntries(fieldIds.map(id => [id, document.getElementById(id).value.trim()]));
}

function buildPrompt(values) {
  const entries = fieldIds.map(id => [labels[id], values[id]]).filter(([, value]) => value);
  if (!entries.length) return "";
  if (currentFormat === "structured") {
    return entries.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  }

  const parts = [];
  if (values.context) parts.push(values.context);
  if (values.objective) parts.push(values.objective);
  if (values.style) parts.push(`Use the following style: ${values.style}`);
  if (values.tone) parts.push(`The tone should be ${values.tone}`);
  if (values.audience) parts.push(`The intended audience is ${values.audience}`);
  if (values.response) parts.push(`Response requirements: ${values.response}`);
  return parts.join(" ");
}

function refresh() {
  const values = getValues();
  const completed = Object.values(values).filter(Boolean).length;
  const prompt = buildPrompt(values);
  document.getElementById("progressLabel").textContent = `${completed} of 6 completed`;
  output.textContent = "";
  if (prompt) {
    output.textContent = prompt;
  } else {
    const placeholder = document.createElement("span");
    placeholder.className = "placeholder";
    placeholder.textContent = "Your prompt will appear here as you complete the fields above.";
    output.appendChild(placeholder);
  }
  copyButton.disabled = !prompt;
  downloadButton.disabled = !prompt;
  feedback.textContent = "";
}

form.addEventListener("input", () => {
  document.getElementById("templateSelect").value = "custom";
  refresh();
});

document.getElementById("templateSelect").addEventListener("change", event => {
  const template = templates[event.target.value];
  if (!template) return;
  fieldIds.forEach(id => { document.getElementById(id).value = template[id]; });
  refresh();
});

document.querySelectorAll(".format-button").forEach(button => {
  button.addEventListener("click", () => {
    currentFormat = button.dataset.format;
    document.querySelectorAll(".format-button").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    refresh();
  });
});

copyButton.addEventListener("click", async () => {
  const prompt = buildPrompt(getValues());
  try {
    await navigator.clipboard.writeText(prompt);
    feedback.textContent = "Prompt copied to clipboard.";
  } catch {
    const temporary = document.createElement("textarea");
    temporary.value = prompt;
    document.body.appendChild(temporary);
    temporary.select();
    const copied = document.execCommand("copy");
    temporary.remove();
    feedback.textContent = copied ? "Prompt copied to clipboard." : "Copy was unavailable. Please select and copy the text manually.";
  }
});

downloadButton.addEventListener("click", () => {
  const prompt = buildPrompt(getValues());
  const blob = new Blob([prompt], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "costar-prompt.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  feedback.textContent = "Your text file has been prepared.";
});

document.getElementById("resetButton").addEventListener("click", () => {
  form.reset();
  document.getElementById("templateSelect").value = "custom";
  refresh();
});

document.getElementById("guideToggle").addEventListener("click", event => {
  const button = event.currentTarget;
  const content = document.getElementById("guideContent");
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  content.hidden = expanded;
  button.querySelector(".chevron").textContent = expanded ? "+" : "−";
});

refresh();
