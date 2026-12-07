const promptThemes = {
  sweater: [
    { value: "disaster", label: "The AI Christmas Disaster", description: "Create 'The AI Christmas Disaster', a spectacularly ugly, funny, original holiday sweater. Knit the entrant's own recognizable face into a large circular portrait cameo at the center of the chest, with the face naturally formed from yarn stitches. Place a dimensional, ornament-covered Christmas tree on the viewer-left and two goofy reindeer in scarves on the viewer-right. Wind chunky multicolored lights across the chest and sleeves. Fill every remaining space with snowflakes, candy canes, tiny Santa hats, baubles, zigzags, and intentionally clashing knit patterns. Use vivid red, pine green, icy blue, and surprising neon accents; make the absurd abundance feel deliberate, readable, and unmistakably knitted." },
    { value: "retro", label: "Retro holiday chaos", description: "Create an original, deliberately over-the-top retro holiday sweater with a playful 1980s-inspired color story: cherry red, teal, cream, and electric pink. Build the chest around bold geometric bands, chunky zigzags, pixel-like snowflakes, tiny dancing gingerbread people, and a comically oversized knit bow. Add a few deliberately mismatched motifs on the sleeves and a large central knit portrait cameo of the entrant. Give the garment a cozy, tactile, hand-knit wool appearance with clear stitch definition and exuberant festive chaos." },
    { value: "candy", label: "Candy-cane maximalist", description: "Create an original candy-shop holiday sweater with the entrant's recognizable face as a central peppermint-medallion knit cameo. Surround it with oversized candy-cane stripes, peppermint pinwheels, gumdrop shapes, wrapped sweets, tiny gingerbread cookies, and looping licorice-like knit lines. Use punchy red, snowy white, mint green, and pink in intentionally busy, clashing bands across the body and sleeves. Make the wool stitches, raised candy motifs, and playful maximalist layout easy to see; keep the portrait recognizable and integrated into the knitted design." },
    { value: "woodland", label: "Festive forest creature", description: "Create an original, charmingly ridiculous woodland holiday sweater featuring the entrant's recognizable face in a central woven knit cameo. Add a mischievous fictional forest creature, such as a fox or owl in an oversized scarf, among tiny snow-dusted fir trees, mushrooms, pinecones, and curious woodland animals wearing tiny winter accessories. Arrange the motifs in busy Nordic-inspired bands with snowflakes and crooked little stars. Use deep forest green, cranberry, warm cream, and copper; emphasize soft wool fibers, raised embroidery-like stitches, and humorous handmade detail." },
    { value: "space", label: "Intergalactic Christmas", description: "Create an original intergalactic Christmas sweater with the entrant's recognizable face as a central circular knit portrait patch. On one side, show a tiny saucer-shaped UFO playfully beaming up a surprised reindeer in a scarf; surround the scene with knitted planets, orbit lines, comets, cosmic snowflakes, and miniature fir trees in space helmets. Use midnight blue, violet, icy turquoise, silver, and bright holiday red in boldly clashing color bands. Make the whole design read as soft, tactile knitted wool, funny and festive rather than realistic science fiction." },
    { value: "custom", label: "My own idea", description: "Turn the entrant's extra details into a distinctive original ugly holiday sweater concept. Make the entrant's recognizable face a central knit cameo, then build a clear visual hierarchy around the requested subject, motifs, colors, mood, and placement. Add complementary small seasonal knit details to fill the garment without obscuring the main idea. If no extra details are supplied, invent a funny original gingerbread-and-snowflake sweater concept. Use intentionally excessive festive pattern mixing, tactile wool stitches, and a memorable handmade look." }
  ],
  background: [
    { value: "premium", label: "Premium Christmas card", description: "Create a premium, elegant Christmas-card backdrop with a rich deep-evergreen base, warm ivory highlights, restrained antique-gold details, and small cranberry-red accents. Frame the outer edges with layered fir branches, delicate baubles, tiny warm-white lights, and softly drifting snow. Add subtle paper grain and refined depth, like a luxurious printed greeting card, while keeping the central area calm and softly illuminated." },
    { value: "snowy", label: "Snowy alpine", description: "Create an original alpine winter-card backdrop with distant snow-covered mountain silhouettes, a quiet evergreen forest, and a soft twilight sky shifting from icy blue to pale rose. Add delicate falling snow, a few warm cabin-window glows near the outer edges, and frosted pine boughs as a restrained border. Use atmospheric depth and gentle light; keep the center open, bright enough for a sweater overlay, and free of busy scenery." },
    { value: "cozy", label: "Cozy holiday living room", description: "Create an original cozy living-room holiday-card backdrop in warm amber, evergreen, and soft cream. Suggest a softly glowing fireplace, twinkling tree lights, and a few wrapped gifts only toward the far edges, with gentle bokeh and inviting lamplight. Keep furniture and decorations low-contrast or outside the center so a separate sweater remains the focal point. Give the scene a polished, welcoming, premium-card finish without people or readable text." },
    { value: "candy", label: "Candy-colour celebration", description: "Create an original joyful candy-colour holiday-card backdrop using peppermint red, snowy white, mint, and touches of cheerful pink. Arrange candy-cane stripes, glossy baubles, peppermint swirls, ribbons, and tiny star-shaped lights as a lively frame around the perimeter. Use crisp graphic shapes with a little dimensional shine and paper texture; leave a spacious, uncluttered central panel so the sweater artwork stays clear and dominant." },
    { value: "night", label: "Winter night sky", description: "Create an original elegant winter-night card backdrop with a deep navy-to-indigo sky, fine glowing stars, a delicate crescent moon, and snow-covered fir silhouettes along the lower and outer edges. Add a restrained trail of warm golden lights and subtle falling snow for depth. Keep the central sky smooth, dark, and uncluttered for the sweater overlay; balance the luminous details so the design feels magical, refined, and readable." },
    { value: "custom", label: "My own idea", description: "Create a polished, original holiday-card backdrop from the entrant's extra details. Turn the requested setting, colors, mood, and decorations into a coherent art direction with a clear foreground-to-background sense of depth. If no details are supplied, create a frosted evergreen-and-starlight design in deep green, ivory, and warm gold. Place decorative elements as a thoughtful perimeter frame and preserve a broad, calm central area for the separate sweater artwork. Make it festive, visually balanced, and suitable for a premium greeting card." }
  ]
};

const promptPackVariations = [
  { type: "sweater", theme: "disaster", title: "Twinkling-light tangle", direction: "Give the lights oversized, softly glowing knitted bulbs and add a crooked garland winding from one cuff across the chest." },
  { type: "sweater", theme: "retro", title: "Retro ski-lodge bands", direction: "Add angular ski-lodge stripes, tiny mitten motifs, and an intentionally lopsided row of colorful knitted stars." },
  { type: "sweater", theme: "candy", title: "Peppermint parade", direction: "Make the candy motifs form a swirling parade around the portrait cameo, with alternating ribbed candy-cane borders on the sleeves." },
  { type: "sweater", theme: "woodland", title: "Mischief in the forest", direction: "Show the original forest creature tangled in a string of lights, with tiny knitted tracks winding between snowy trees." },
  { type: "background", theme: "premium", title: "Gilded evergreen frame", direction: "Use fine gold-foil-like line accents, a symmetrical evergreen corner frame, and a soft ivory glow behind the open center." },
  { type: "background", theme: "snowy", title: "Aurora over the village", direction: "Add a subtle mint-and-lavender aurora above distant alpine rooftops, keeping the foreground and central overlay area uncluttered." },
  { type: "background", theme: "cozy", title: "Fireplace bokeh", direction: "Use a softly blurred fireplace glow, restrained pine garlands near the top corners, and a quiet, open center with warm light." },
  { type: "background", theme: "night", title: "Starlit fir border", direction: "Arrange sparse constellations and snow-dusted fir branches around the perimeter, with a clear midnight-blue center and a delicate gold glow." }
];

const promptText = document.querySelector("#promptText");
const projectFileInput = document.querySelector("#projectFileInput");
const artworkType = document.querySelector("#artworkType");
const themeSelect = document.querySelector("#themeSelect");
const themeLabel = document.querySelector("#themeLabel");
const themeNotes = document.querySelector("#themeNotes");
const featuredPerson = document.querySelector("#featuredPerson");
const likenessPermission = document.querySelector("#likenessPermission");
const featuredPersonSection = document.querySelector("#featuredPersonSection");
const personStatus = document.querySelector("#personStatus");
const portraitInput = document.querySelector("#portraitUpload");
const artworkInput = document.querySelector("#artworkUpload");
const backgroundInput = document.querySelector("#backgroundUpload");
const portraitPreview = document.querySelector("#portraitPreview");
const artworkImage = document.querySelector("#artworkImage");
const artworkPlaceholder = document.querySelector("#artworkPlaceholder");
const backgroundImage = document.querySelector("#backgroundImage");
const backgroundPlaceholder = document.querySelector("#backgroundPlaceholder");
const cardTitleInput = document.querySelector("#cardTitleInput");
const cardMessageInput = document.querySelector("#cardMessageInput");
const artworkScale = document.querySelector("#artworkScale");
const toast = document.querySelector("#toast");
const promptPackButton = document.querySelector("#downloadPromptPackButton");

let portraitData = "";
let artworkData = "";
let backgroundData = "";
let portraitName = "";
let artworkName = "";
let backgroundName = "";
let toastTimer;
let backgroundTouched = false;
let activePromptType = artworkType.value;
const promptState = {
  sweater: { theme: themeSelect.value, notes: themeNotes.value },
  background: { theme: "premium", notes: "" }
};

function updateThemeOptions(preferredTheme) {
  const options = promptThemes[artworkType.value];
  const currentValue = preferredTheme || themeSelect.value;
  themeLabel.textContent = artworkType.value === "sweater" ? "Sweater theme" : "Background theme";
  themeSelect.replaceChildren(...options.map(({ value, label }) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    return option;
  }));
  themeSelect.value = options.some(({ value }) => value === currentValue) ? currentValue : options[0].value;
}

function composePrompt(type, theme, extraDetails = "", featuredLine = "") {
  const notesLine = extraDetails.trim()
    ? ` User's extra creative direction: ${extraDetails.trim()}. Integrate these details into the composition without hiding the main subject or weakening the card layout.`
    : "";
  return type === "sweater"
    ? `${theme.description} Use the entrant's supplied portrait as the likeness reference. Preserve their identity, natural facial features, skin tone, and expression; do not turn them into another person or a fictional character. Integrate the portrait cameo into the sweater knit so yarn stitches, garment texture, perspective, shadows, and lighting feel consistent, never like a pasted photo or flat sticker. Show one person wearing the complete sweater, front-facing, with the chest design and both sleeves clearly visible against a simple unobtrusive background. Keep the composition centered, sharply detailed, original, and funny. Do not add words, numbers, logos, or brand marks. In Adobe Photoshop, create this new artwork with Nano Banana through Generative Fill, using your portrait as the reference.${featuredLine}${notesLine}`
    : `${theme.description} Create background artwork only: no sweater, people, avatar, greeting, lettering, logo, or brand mark. Compose a vertical 2:3 greeting-card image with clear visual depth, polished lighting, and crisp, high-quality details. Preserve a broad, calm, uncluttered central area for the separately created sweater, and keep the main decorations around the perimeter so they do not compete with or sit behind its central design. Coordinate the colors with the sweater theme and use a balanced border that remains attractive when cropped slightly. In Adobe Photoshop, create this new background with Nano Banana through Generative Fill.${notesLine}`;
}

function buildPrompt() {
  const theme = promptThemes[artworkType.value].find(({ value }) => value === themeSelect.value);
  const featuredName = featuredPerson.value.trim();
  const featuredLine = artworkType.value === "sweater" && featuredName
    ? likenessPermission.checked
      ? ` Add a small cameo of ${featuredName}, using only a likeness you are authorized to use.`
      : " Add a wholly original, non-identifiable festive side character that does not resemble a real person or a protected fictional character."
    : "";
  promptText.textContent = composePrompt(artworkType.value, theme, themeNotes.value, featuredLine);
}

function updateFeaturedStatus() {
  const hasName = Boolean(featuredPerson.value.trim());
  if (!hasName) {
    personStatus.textContent = "";
  } else if (likenessPermission.checked) {
    personStatus.textContent = "The name will be included in the prompt. Confirm the contest rules allow this likeness.";
  } else {
    personStatus.textContent = "The name is not included unless you confirm you have permission.";
  }
}

artworkType.addEventListener("change", () => {
  promptState[activePromptType] = { theme: themeSelect.value, notes: themeNotes.value };
  activePromptType = artworkType.value;
  featuredPersonSection.hidden = activePromptType !== "sweater";
  updateThemeOptions(promptState[activePromptType].theme);
  themeNotes.value = promptState[activePromptType].notes;
  buildPrompt();
});
themeSelect.addEventListener("change", () => {
  promptState[activePromptType].theme = themeSelect.value;
  buildPrompt();
});
themeNotes.addEventListener("input", () => {
  promptState[activePromptType].notes = themeNotes.value;
  buildPrompt();
});
featuredPerson.addEventListener("input", () => {
  updateFeaturedStatus();
  buildPrompt();
});
likenessPermission.addEventListener("change", () => {
  updateFeaturedStatus();
  buildPrompt();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

function loadImageFile(file, callback) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    showToast("Choose a PNG, JPG, or WebP image.");
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    if (typeof reader.result === "string") callback(reader.result, file.name);
  });
  reader.addEventListener("error", () => showToast("The image could not be read. Please try another file."));
  reader.readAsDataURL(file);
}

function setPortrait(data, name) {
  portraitData = data;
  portraitName = name;
  document.querySelector("#portraitFileName").textContent = name || "Choose your photo";
  portraitPreview.replaceChildren();
  if (!data) {
    portraitPreview.textContent = "Portrait preview";
    return;
  }
  const image = document.createElement("img");
  image.src = data;
  image.alt = "Your uploaded portrait";
  portraitPreview.append(image);
}

function setSweaterArtwork(data, name) {
  artworkData = data;
  artworkName = name;
  document.querySelector("#artworkFileName").textContent = name || "Upload finished sweater";
  artworkImage.hidden = !data;
  artworkPlaceholder.hidden = Boolean(data);
  artworkImage.removeAttribute("src");
  if (data) artworkImage.src = data;
}

function setCardBackground(data, name) {
  backgroundTouched = true;
  backgroundData = data;
  backgroundName = name;
  document.querySelector("#backgroundFileName").textContent = name || "Upload card background";
  backgroundImage.hidden = !data;
  backgroundPlaceholder.hidden = Boolean(data);
  backgroundImage.removeAttribute("src");
  if (data) backgroundImage.src = data;
  document.querySelector("#backgroundStatus").textContent = data ? "· BACKGROUND IMAGE ADDED" : "· ADD BACKGROUND IMAGE";
}

async function loadSharedCardBackground() {
  try {
    const response = await fetch("assets/attached-living-room.png");
    if (!response.ok) throw new Error("The shared card background could not be loaded.");
    const imageBlob = await response.blob();
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("load", () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("The shared card background could not be read.")));
      reader.addEventListener("error", () => reject(new Error("The shared card background could not be read.")));
      reader.readAsDataURL(imageBlob);
    });
    if (!backgroundTouched) setCardBackground(data, "attached-living-room.png");
  } catch (error) {
    console.error(error);
    showToast(`${error.message} Upload a background in step 02.`);
  }
}

async function loadSharedSweaterArtwork() {
  try {
    const response = await fetch("assets/attached-holiday-sweater.png");
    if (!response.ok) throw new Error("The shared sweater artwork could not be loaded.");
    const imageBlob = await response.blob();
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("load", () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("The shared sweater artwork could not be read.")));
      reader.addEventListener("error", () => reject(new Error("The shared sweater artwork could not be read.")));
      reader.readAsDataURL(imageBlob);
    });
    setSweaterArtwork(data, "attached-holiday-sweater.png");
  } catch (error) {
    console.error(error);
  }
}

portraitInput.addEventListener("change", () => {
  loadImageFile(portraitInput.files[0], (data, name) => {
    setPortrait(data, name);
    showToast("Portrait ready to add as a reference in Photoshop.");
  });
});

artworkInput.addEventListener("change", () => {
  loadImageFile(artworkInput.files[0], (data, name) => {
    setSweaterArtwork(data, name);
    showToast("Photoshop sweater artwork added to your card preview.");
  });
});

backgroundInput.addEventListener("change", () => {
  loadImageFile(backgroundInput.files[0], (data, name) => {
    setCardBackground(data, name);
    showToast("Card background image added to your preview.");
  });
});

document.querySelector("#copyPromptButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptText.textContent);
    showToast("Prompt copied. Paste it into Nano Banana in Photoshop.");
  } catch (error) {
    const range = document.createRange();
    range.selectNodeContents(promptText);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    showToast("Select and copy the prompt, then use it in Photoshop.");
  }
});

document.querySelector("#downloadPromptButton").addEventListener("click", () => {
  const promptFile = [
    artworkType.value === "sweater" ? "Nano Banana ugly sweater prompt for Adobe Photoshop" : "Nano Banana holiday card background prompt for Adobe Photoshop",
    "",
    promptText.textContent,
    "",
    artworkType.value === "sweater"
      ? "Photoshop handoff: Open your portrait in Photoshop and use Nano Banana through Generative Fill with this prompt."
      : "Photoshop handoff: Use Nano Banana through Generative Fill in Photoshop with this prompt to create and export the original background."
  ].join("\n");
  const url = URL.createObjectURL(new Blob([promptFile], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.download = artworkType.value === "sweater" ? "nano-banana-ugly-sweater-prompt.txt" : "nano-banana-holiday-background-prompt.txt";
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Prompt saved for your Photoshop project.");
});

promptPackButton.addEventListener("click", () => {
  const prompts = [];
  for (const type of ["sweater", "background"]) {
    for (const theme of promptThemes[type]) {
      prompts.push({
        title: `${type === "sweater" ? "Sweater" : "Background"} — ${theme.label}`,
        prompt: composePrompt(type, theme, promptState[type].notes)
      });
    }
  }
  for (const variation of promptPackVariations) {
    const theme = promptThemes[variation.type].find(({ value }) => value === variation.theme);
    prompts.push({
      title: `${variation.type === "sweater" ? "Sweater" : "Background"} — ${theme.label}: ${variation.title}`,
      prompt: composePrompt(variation.type, theme, [promptState[variation.type].notes, variation.direction].filter(Boolean).join(" "))
    });
  }

  const promptFile = [
    "20 detailed Nano Banana prompts for Adobe Photoshop",
    "Each prompt is for one separate original image. Generate the artwork in Photoshop with Nano Banana; this prompt pack does not create image files.",
    "",
    prompts.map(({ title, prompt }, index) => `${String(index + 1).padStart(2, "0")}. ${title}\n\n${prompt}`).join("\n\n" + "=".repeat(72) + "\n\n")
  ].join("\n");
  const url = URL.createObjectURL(new Blob([promptFile], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.download = "nano-banana-20-holiday-art-prompts.txt";
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("20 detailed prompts saved. Generate each image in Photoshop.");
});

document.querySelectorAll(".step").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".step.active")?.classList.remove("active");
    document.querySelector(".panel-view.active")?.classList.remove("active");
    button.classList.add("active");
    document.querySelector(`#${button.dataset.panel}`).classList.add("active");
  });
});

cardTitleInput.addEventListener("input", () => {
  document.querySelector("#previewTitle").textContent = cardTitleInput.value || " ";
});
cardMessageInput.addEventListener("input", () => {
  document.querySelector("#previewMessage").textContent = cardMessageInput.value || " ";
});

artworkScale.addEventListener("input", () => {
  document.querySelector("#scaleLabel").textContent = `${artworkScale.value}%`;
  artworkImage.style.transform = `scale(${artworkScale.value / 100})`;
});

document.querySelector("#resetLayoutButton").addEventListener("click", () => {
  artworkScale.value = "100";
  artworkImage.style.transform = "";
  document.querySelector("#scaleLabel").textContent = "100%";
  showToast("Card layout reset.");
});

const examplesDialog = document.querySelector("#examplesDialog");
document.querySelector("#examplesButton").addEventListener("click", () => examplesDialog.showModal());
document.querySelector("#closeExamplesButton").addEventListener("click", () => examplesDialog.close());
examplesDialog.addEventListener("click", (event) => {
  if (event.target === examplesDialog) examplesDialog.close();
});

const walkthroughDialog = document.querySelector("#walkthroughDialog");
const walkthroughVideo = document.querySelector("#walkthroughVideo");
document.querySelector("#watchWalkthroughButton").addEventListener("click", () => walkthroughDialog.showModal());
document.querySelector("#closeWalkthroughButton").addEventListener("click", () => {
  walkthroughVideo.pause();
  walkthroughDialog.close();
});
walkthroughDialog.addEventListener("click", (event) => {
  if (event.target === walkthroughDialog) {
    walkthroughVideo.pause();
    walkthroughDialog.close();
  }
});

function drawImageContain(context, image, x, y, width, height) {
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function drawImageCover(context, image, x, y, width, height) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function drawWrappedText(context, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  const visibleLines = lines.slice(0, maxLines);
  if (lines.length > maxLines) {
    const last = visibleLines[maxLines - 1];
    visibleLines[maxLines - 1] = `${last.replace(/[.,!?;:]?$/, "")}…`;
  }
  visibleLines.forEach((textLine, index) => {
    context.fillText(textLine, x, y + index * lineHeight, maxWidth);
  });
}

function loadImageData(data) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("An uploaded image could not be loaded for export."));
    image.src = data;
  });
}

function drawPlaque(context, x, y, width, height) {
  context.fillStyle = "rgba(20, 35, 40, .52)";
  context.fillRect(x, y, width, height);
}

document.querySelector("#exportButton").addEventListener("click", async () => {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 1500;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not create the card export.");

    context.fillStyle = "#e7edef";
    context.fillRect(0, 0, canvas.width, canvas.height);
    if (backgroundData) {
      const background = await loadImageData(backgroundData);
      drawImageCover(context, background, 0, 0, canvas.width, canvas.height);
    } else {
      context.fillStyle = "#54676b";
      context.textAlign = "center";
      context.font = "600 30px DM Sans, sans-serif";
      context.fillText("Upload your Photoshop card background", 600, 750, 900);
    }

    drawPlaque(context, 90, 60, 1020, 170);
    context.textAlign = "center";
    context.fillStyle = "#fff8e6";
    context.font = "700 54px Fredoka, sans-serif";
    context.fillText((cardTitleInput.value || " ").toUpperCase(), 600, 165, 960);

    if (artworkData) {
      const image = await loadImageData(artworkData);
      context.save();
      context.beginPath();
      context.rect(120, 250, 960, 850);
      context.clip();
      const scale = Number(artworkScale.value) / 100;
      const boxWidth = 900 * scale;
      const boxHeight = 800 * scale;
      drawImageContain(context, image, 600 - boxWidth / 2, 675 - boxHeight / 2, boxWidth, boxHeight);
      context.restore();
    } else {
      drawPlaque(context, 150, 500, 900, 150);
      context.fillStyle = "#fff";
      context.font = "600 30px DM Sans, sans-serif";
      context.fillText("Upload your Photoshop sweater artwork", 600, 585, 850);
    }

    drawPlaque(context, 90, 1170, 1020, 270);
    context.fillStyle = "#fff";
    context.textAlign = "center";
    context.font = "500 27px DM Sans, sans-serif";
    drawWrappedText(context, cardMessageInput.value || " ", 600, 1260, 930, 38, 3);
    context.font = "700 20px DM Sans, sans-serif";
    context.fillText("HAPPY HOLIDAYS", 600, 1385);

    const link = document.createElement("a");
    link.download = "ugly-sweater-holiday-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Card preview downloaded as a PNG.");
  } catch (error) {
    console.error(error);
    showToast(error.message || "The card export failed.");
  }
});

function isValidProjectImage(asset) {
  if (asset == null) return true;
  return typeof asset.name === "string"
    && typeof asset.dataUrl === "string"
    && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(asset.dataUrl);
}

function restoreProject(project) {
  if (!project || project.app !== "Ugly Sweater AI Studio" || !project.files || typeof project.files !== "object") {
    throw new Error("That file isn't an Ugly Sweater AI Studio project.");
  }
  const portrait = project.files.portraitReference || project.files.portrait || null;
  const sweater = project.files.sweaterWithAvatar || project.files.photoshopArtwork || null;
  const background = project.files.holidayCardBackground || null;
  if (![portrait, sweater, background].every(isValidProjectImage)) {
    throw new Error("This project contains an invalid or unsupported image. Use a project file saved by this studio.");
  }

  const target = promptThemes[project.promptFor] ? project.promptFor : "sweater";
  const savedPromptSettings = project.promptSettings && typeof project.promptSettings === "object" ? project.promptSettings : {};
  for (const type of ["sweater", "background"]) {
    const saved = savedPromptSettings[type];
    const validTheme = saved && promptThemes[type].some(({ value }) => value === saved.theme);
    promptState[type] = {
      theme: validTheme ? saved.theme : promptThemes[type][0].value,
      notes: saved && typeof saved.extraDetails === "string" ? saved.extraDetails.slice(0, 2000) : ""
    };
  }
  const savedActiveSettings = savedPromptSettings[target];
  if (!savedActiveSettings) {
    if (promptThemes[target].some(({ value }) => value === project.theme)) promptState[target].theme = project.theme;
    promptState[target].notes = typeof project.extraDetails === "string" ? project.extraDetails.slice(0, 2000) : "";
  }
  activePromptType = target;
  artworkType.value = target;
  featuredPersonSection.hidden = target !== "sweater";
  updateThemeOptions(promptState[target].theme);
  themeNotes.value = promptState[target].notes;
  featuredPerson.value = typeof project.featuredPerson === "string" ? project.featuredPerson.slice(0, 100) : "";
  likenessPermission.checked = project.hasLikenessPermission === true;
  updateFeaturedStatus();
  cardTitleInput.value = typeof project.greeting === "string" ? project.greeting.slice(0, 32) : "MERRY CHRISTMAS";
  cardMessageInput.value = typeof project.message === "string" ? project.message.slice(0, 120) : "";
  document.querySelector("#previewTitle").textContent = cardTitleInput.value || " ";
  document.querySelector("#previewMessage").textContent = cardMessageInput.value || " ";
  const requestedScale = Number(project.artworkScale);
  artworkScale.value = String(Number.isFinite(requestedScale) ? Math.max(65, Math.min(120, requestedScale)) : 100);
  artworkScale.dispatchEvent(new Event("input", { bubbles: true }));
  buildPrompt();
  setPortrait(portrait ? portrait.dataUrl : "", portrait ? portrait.name : "");
  setSweaterArtwork(sweater ? sweater.dataUrl : "", sweater ? sweater.name : "");
  setCardBackground(background ? background.dataUrl : "", background ? background.name : "");
  showToast("Project reopened with its saved settings and images.");
}

document.querySelector("#openProjectButton").addEventListener("click", () => projectFileInput.click());
projectFileInput.addEventListener("change", () => {
  const file = projectFileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      if (typeof reader.result !== "string") throw new Error("The project file could not be read.");
      restoreProject(JSON.parse(reader.result));
    } catch (error) {
      showToast(error instanceof SyntaxError ? "That project file is not valid JSON." : error.message);
    } finally {
      projectFileInput.value = "";
    }
  });
  reader.addEventListener("error", () => showToast("The project file could not be read."));
  reader.readAsText(file);
});

document.querySelector("#saveProjectButton").addEventListener("click", () => {
  const project = {
    app: "Ugly Sweater AI Studio",
    version: 1,
    projectName: "The AI Christmas Disaster – World's Ugliest Sweater",
    savedAt: new Date().toISOString(),
    promptFor: artworkType.value,
    theme: themeSelect.value,
    extraDetails: themeNotes.value,
    featuredPerson: featuredPerson.value,
    hasLikenessPermission: likenessPermission.checked,
    promptSettings: {
      sweater: { theme: promptState.sweater.theme, extraDetails: promptState.sweater.notes },
      background: { theme: promptState.background.theme, extraDetails: promptState.background.notes }
    },
    prompt: promptText.textContent,
    greeting: cardTitleInput.value,
    message: cardMessageInput.value,
    artworkScale: Number(artworkScale.value),
    files: {
      portraitReference: portraitData ? { name: portraitName, dataUrl: portraitData } : null,
      sweaterWithAvatar: artworkData ? { name: artworkName, dataUrl: artworkData } : null,
      holidayCardBackground: backgroundData ? { name: backgroundName, dataUrl: backgroundData } : null
    }
  };
  const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = "ugly-sweater-project.json";
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Project file saved, including uploaded image data.");
});

updateThemeOptions();
buildPrompt();
loadSharedCardBackground();
loadSharedSweaterArtwork();
