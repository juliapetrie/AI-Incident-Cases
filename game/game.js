const sceneList = [
  { id: "air-canada-bereavement-fare", title: "Air Canada’s Bereavement Fare" },
  { id: "01-missing-pet-scam", title: "Missing Pet AI Scam" },
  { id: "02-fake-evidence-court", title: "AI Fake Evidence in Court" },
  { id: "03-high-school-plagiarism", title: "Hingham High School AI Plagiarism" },
  { id: "04-iran-protester-images", title: "AI-Generated Iranian Protester Images" },
  { id: "05-voice-clone-scam", title: "AI Voice Clone Kidnapping Scam" },
  { id: "06-The-End-Screen", title: "End", kind: "ending" }
];

const landingScene = { id: "00-LandingPage" };
const incidentCount = sceneList.filter((scene) => scene.kind !== "ending").length;

const state = { sceneIndex: 0, trustScore: 5 };

const elements = {
  sceneKicker: document.querySelector("#scene-kicker"),
  cardTitle: document.querySelector("#card-title"),
  cardImage: document.querySelector("#card-image"),
  cardBody: document.querySelector("#card-body"),
  options: document.querySelector("#options"),
  routeTrack: document.querySelector("#route-track"),
  stateLabel: document.querySelector("#state-label"),
  restart: document.querySelector("#restart-button"),
  stage: document.querySelector(".stage"),
  storyCard: document.querySelector("#story-card"),
  perspectiveLabel: document.querySelector("#perspective-label"),
  trustFill: document.querySelector("#trust-fill"),
  trustValue: document.querySelector("#trust-value"),
  sceneTags: document.querySelector("#scene-tags"),
  analysisModal: document.querySelector("#case-analysis-modal"),
  analysisTitle: document.querySelector("#case-analysis-title"),
  analysisFlowchart: document.querySelector("#case-analysis-flowchart"),
  analysisNotes: document.querySelector("#case-analysis-notes"),
  analysisClose: document.querySelector("#case-analysis-close")
};

let scenes = new Map();
let currentScene = null;
let currentCard = null;
const analysisCache = new Map();
let mermaidApi = null;

async function start() {
  scenes = await loadScenes();
  showLanding();
}

async function loadScenes() {
  const loaded = new Map();

  for (const scene of [landingScene, ...sceneList]) {
    const response = await fetch(`./scenes/${scene.id}/cards.json`);
    if (!response.ok) throw new Error(`Could not load scene: ${scene.id}`);

    const data = await response.json();
    loaded.set(scene.id, {
      ...data,
      cards: new Map(data.cards.map((card) => [card.id, card]))
    });
  }

  return loaded;
}

function showLanding() {
  const landing = scenes.get(landingScene.id);
  const landingCard = landing.cards.get("1_scene");

  currentScene = null;
  currentCard = null;
  state.sceneIndex = 0;
  elements.stage.dataset.mode = "landing";
  elements.storyCard.dataset.perspective = "landing";
  elements.sceneKicker.textContent = landing.kicker;
  elements.perspectiveLabel.textContent = landingCard.perspectiveLabel;
  elements.cardTitle.textContent = landingCard.title;
  elements.cardBody.textContent = landingCard.body;
  elements.cardImage.src = `./scenes/${landing.id}/${landingCard.image}`;
  elements.cardImage.alt = landingCard.imageAlt || "";
  elements.stateLabel.textContent = "";
  elements.routeTrack.replaceChildren();
  elements.sceneTags.replaceChildren();
  elements.options.replaceChildren(...landingCard.options.map(createOptionButton));
}

function goToCard(sceneId, cardId) {
  currentScene = scenes.get(sceneId);
  currentCard = currentScene.cards.get(cardId);
  state.sceneIndex = sceneList.findIndex((scene) => scene.id === sceneId);

  if (!currentCard) throw new Error(`Missing card ${cardId} in ${sceneId}`);

  render();
}

function render() {
  const sceneNumber = state.sceneIndex + 1;
  const perspective = currentCard.perspective || (currentCard.id.includes("bureaucrat") ? "bureaucrat" : "individual");

  elements.stage.dataset.mode = "game";
  elements.storyCard.dataset.perspective = perspective;
  elements.sceneKicker.textContent = currentScene.kind === "ending"
    ? "Complete"
    : `Incident ${sceneNumber} of ${incidentCount}: ${currentScene.title}`;
  elements.perspectiveLabel.textContent = perspective === "bureaucrat"
    ? "Bureaucratic Perspective"
    : perspective === "summary"
      ? "Incident Summary"
      : perspective === "ending"
        ? "Prototype complete"
        : "Individual Perspective";
  elements.cardTitle.textContent = currentCard.title;
  elements.cardBody.textContent = currentCard.body;
  elements.cardImage.src = `./scenes/${currentScene.id}/${currentCard.image}`;
  elements.cardImage.alt = currentCard.imageAlt || "";
  elements.stateLabel.textContent = "";
  renderTrustMeter();
  renderRoute();
  renderTags(currentScene.tags);
  elements.options.replaceChildren(...currentCard.options.map(createOptionButton));
}

function renderTags(tags = []) {
  elements.sceneTags.replaceChildren(
    ...tags.map((tag) => {
      const label = document.createElement("span");
      label.textContent = tag;
      return label;
    })
  );
}

function renderTrustMeter() {
  elements.trustFill.style.width = `${state.trustScore * 10}%`;
  elements.trustValue.textContent = `${state.trustScore} / 10`;
  elements.trustFill.parentElement.setAttribute("aria-valuenow", state.trustScore);
}

function createOptionButton(option) {
  if (option.analysis) {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.textContent = option.label;
    button.addEventListener("click", openCaseAnalysis);
    return button;
  }

  if (option.href) {
    const link = document.createElement("a");
    link.className = "option-button";
    link.href = option.href;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = option.label;
    return link;
  }

  const button = document.createElement("button");
  button.className = "option-button";
  button.type = "button";
  button.textContent = option.label;
  if (option.tone) button.dataset.tone = option.tone;
  if (option.primary) button.classList.add("option-button--start");
  button.addEventListener("click", () => choose(option));
  return button;
}

async function openCaseAnalysis() {
  if (!currentScene?.analysisFile) return;

  elements.analysisTitle.textContent = `${currentScene.title}: Case Analysis`;
  elements.analysisFlowchart.textContent = "Loading decision flow...";
  elements.analysisNotes.textContent = "Loading case notes...";
  if (!elements.analysisModal.open) elements.analysisModal.showModal();

  try {
    const [flowchart, notes] = await Promise.all([
      loadAnalysisFile(currentScene.analysisFile),
      currentScene.analysisTextFile
        ? loadAnalysisFile(currentScene.analysisTextFile)
        : Promise.resolve("# Case notes\n\nAdd notes for this case here.")
    ]);
    elements.analysisFlowchart.replaceChildren(renderMarkdown(flowchart));
    elements.analysisNotes.replaceChildren(renderMarkdown(notes));
  } catch (error) {
    elements.analysisFlowchart.textContent = error.message;
    elements.analysisNotes.textContent = error.message;
  }

  renderMermaidDiagrams(elements.analysisFlowchart);
}

async function loadAnalysisFile(fileName) {
  const cacheKey = `${currentScene.id}/${fileName}`;
  let markdown = analysisCache.get(cacheKey);
  if (!markdown) {
    const response = await fetch(`./scenes/${currentScene.id}/${fileName}`);
    if (!response.ok) throw new Error("Analysis file could not be loaded.");
    markdown = await response.text();
    analysisCache.set(cacheKey, markdown);
  }
  return markdown;
}

async function renderMermaidDiagrams(container) {
  const diagrams = [...container.querySelectorAll(".mermaid")];
  if (!diagrams.length) return;

  try {
    if (!mermaidApi) {
      mermaidApi = (await import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs")).default;
      mermaidApi.initialize({
        startOnLoad: false,
        theme: "dark",
        securityLevel: "strict",
        markdownAutoWrap: true,
        flowchart: { htmlLabels: false, useMaxWidth: true }
      });
    }
    await mermaidApi.run({ nodes: diagrams });
  } catch (error) {
    for (const diagram of diagrams) {
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = diagram.dataset.source || "Diagram could not be rendered.";
      pre.append(code);
      diagram.replaceWith(pre);
    }
  }
}

function renderMarkdown(markdown) {
  const fragment = document.createDocumentFragment();
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let paragraph = [];
  let list = null;
  let code = null;

  const appendParagraph = () => {
    if (!paragraph.length) return;
    const element = document.createElement("p");
    element.textContent = paragraph.join(" ");
    fragment.append(element);
    paragraph = [];
  };

  const appendList = () => {
    if (!list) return;
    fragment.append(list);
    list = null;
  };

  for (const line of lines) {
    if (line.startsWith("```")) {
      appendParagraph();
      appendList();
      if (code) {
        const source = code.lines.join("\n");
        if (code.language === "mermaid") {
          const diagram = document.createElement("div");
          diagram.className = "mermaid";
          diagram.dataset.source = source;
          diagram.textContent = prepareMermaidSource(source);
          fragment.append(diagram);
        } else {
          const pre = document.createElement("pre");
          const codeElement = document.createElement("code");
          codeElement.textContent = source;
          pre.append(codeElement);
          fragment.append(pre);
        }
        code = null;
      } else {
        code = { language: line.slice(3).trim().toLowerCase(), lines: [] };
      }
      continue;
    }

    if (code) {
      code.lines.push(line);
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      appendParagraph();
      appendList();
      const element = document.createElement(`h${heading[1].length + 1}`);
      element.textContent = heading[2];
      fragment.append(element);
      continue;
    }

    const listItem = line.match(/^[-*]\s+(.+)$/);
    if (listItem) {
      appendParagraph();
      if (!list) list = document.createElement("ul");
      const item = document.createElement("li");
      item.textContent = listItem[1];
      list.append(item);
      continue;
    }

    if (!line.trim()) {
      appendParagraph();
      appendList();
      continue;
    }

    appendList();
    paragraph.push(line.trim());
  }

  appendParagraph();
  appendList();
  return fragment;
}

function prepareMermaidSource(source) {
  // Mermaid wraps Markdown-style labels; convert ordinary quoted labels at display time.
  return source.replace(/"([^"\n`]+)"/g, (match, label) => `"\`${label}\`"`);
}

function renderRoute() {
  elements.routeTrack.replaceChildren(
    ...sceneList.map((scene, index) => {
      const stop = document.createElement("button");
      stop.className = "route-stop";
      stop.type = "button";
      stop.title = scene.kind === "ending" ? "Open conclusion" : `Open Case ${index + 1}`;
      stop.setAttribute("aria-label", stop.title);
      stop.addEventListener("click", () => goToCard(scene.id, "1_scene"));
      if (index < state.sceneIndex) stop.dataset.status = "complete";
      if (index === state.sceneIndex) stop.dataset.status = "current";

      const dot = document.createElement("span");
      dot.className = "route-dot";
      dot.textContent = index + 1;

      const label = document.createElement("span");
      label.className = "route-stop-label";
      label.textContent = scene.kind === "ending" ? "End" : `Case ${index + 1}`;
      stop.append(dot, label);
      return stop;
    })
  );
}

function choose(option) {
  applyStateChanges(option.set);
  applyTrustChange(option);
  if (option.nextScene) {
    goToCard(option.nextScene, option.nextCard || "1_scene");
    return;
  }
  goToCard(currentScene.id, resolveNextCard(option));
}

function applyStateChanges(changes = {}) {
  for (const [key, value] of Object.entries(changes)) state[key] = value;
}

function applyTrustChange(option) {
  const change = option.trust ?? (option.tone === "risk" ? -1 : 0);
  state.trustScore = Math.max(0, Math.min(10, state.trustScore + change));
}

function resolveNextCard(option) {
  if (option.routeByState) {
    const routeValue = state[option.routeByState.key];
    return option.routeByState.routes[routeValue] || option.routeByState.fallback;
  }
  return option.nextCard;
}

elements.restart.addEventListener("click", () => {
  state.sceneIndex = 0;
  state.trustScore = 5;
  showLanding();
});

elements.analysisClose.addEventListener("click", () => elements.analysisModal.close());
elements.analysisModal.addEventListener("click", (event) => {
  if (event.target === elements.analysisModal) elements.analysisModal.close();
});

start().catch((error) => {
  elements.cardTitle.textContent = "Could not load the game";
  elements.cardBody.textContent = error.message;
});
