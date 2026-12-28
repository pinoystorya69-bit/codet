// CODETECH PRO - Main JavaScript

// App Storage
const STORAGE_KEY = "codetech_files";

// Default project files
let files = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    "index.html": "<h1>CODETECH PRO</h1>",
    "style.css": "body { background: #070a17; color: #00ff88; }",
    "script.js": "// Welcome to CODETECH PRO"
};

// Save project
function saveProject() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
    console.log("Project saved!");
}

// Open file
function openFile(filename) {
    if (files[filename] !== undefined) {
        document.getElementById("editor").value = files[filename];
        console.log("Opened: " + filename);
    }
}

// Run project preview
function runProject() {
    const html = files["index.html"] || "";
    const css = files["style.css"] || "";
    const js = files["script.js"] || "";

    const preview = document.getElementById("preview");

    preview.srcdoc = `
        ${html}
        <style>${css}</style>
        <script>${js}<\/script>
    `;
}

// Update current file
function updateFile(filename, content) {
    files[filename] = content;
    saveProject();
}

// Terminal commands
function terminalCommand(command) {
    switch (command.trim()) {
        case "help":
            return "help, ls, pwd, clear, save, run";
        case "ls":
            return Object.keys(files).join("\n");
        case "pwd":
            return "/codetech";
        case "save":
            saveProject();
            return "Saved successfully!";
        case "run":
            runProject();
            return "Preview started!";
        default:
            return "Command not found.";
    }
}

console.log("CODETECH PRO loaded.");