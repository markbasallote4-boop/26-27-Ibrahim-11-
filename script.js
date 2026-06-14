document.addEventListener("DOMContentLoaded", () => {
    
    function generateAiResponse(inputStr) {
    const query = inputStr.toLowerCase().trim();
    
    // Map of answers (Mas malinis na paraan)
    const responses = {
        "monday": "Monday: CGAP (1:30), Gen Science (2:20), Mabisang Kom (3:10), Recess (4:00), Kasaysayan (4:20).",
        "tuesday": "Tuesday: Subjects will be posted in the announcement board.",
        "math requirements": "Yellow Notebook, Crown Name Tag, and 2x2 picture.",
        "adviser": "Your adviser is Ma'am Kyle Nicole Arellano.",
        "recess": "Recess is from 4:00 PM - 4:20 PM.",
        "rules": "Be on time, wear your ID, and keep the classroom clean!"
    };

    // Auto-search logic
    let found = false;
    for (let key in responses) {
        if (query.includes(key)) {
            appendMessage(responses[key], "ai");
            found = true;
            break;
        }
    }

    if (!found) {
        appendMessage("Pasensya na, wala pa akong info dyan. Try mo magtanong tungkol sa schedule o requirements.", "ai");
    }
}

    
    // Function para sa mga clickable buttons (Chips)
function quickAsk(question) {
    const chatInput = document.getElementById("chat-input");
    chatInput.value = question;
    // I-trigger ang submission
    document.getElementById("chat-form").dispatchEvent(new Event('submit'));
}

// I-update ang loob ng iyong generateAiResponse function:
function generateAiResponse(inputStr) {
    // DITO ANG MAGIC: Lahat ng input ay gagawin nating lowercase
    const query = inputStr.toLowerCase().trim();
    let reply = "I'm not sure about that. Try asking about 'schedule', 'adviser', or 'requirements'.";

    // Halimbawa ng Case-Insensitive Logic
    if (query.includes("adviser") || query.includes("teacher")) {
        reply = "Your Class Adviser is Ma'am Kyle Nicole Arellano.";
    } 
    else if (query.includes("math")) {
        reply = "Math classes are on Mon, Tue, and Wed. Bring your Yellow Notebook!";
    }
    // ... ilagay dito ang lahat ng dati mong conditions ...

    appendMessage(reply, "ai");
}

    
        // ==========================================
    // 5. SYSTEM SIDEBAR CONTROLS
    // ==========================================
    const sidebarToggleBtn = document.getElementById('sidebar-toggle');
    const closeSidebarBtn = document.getElementById('close-sidebar');
    const systemSidebar = document.getElementById('system-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const sidebarThemeToggle = document.getElementById('sidebar-theme-toggle');

    // Function para buksan ang sidebar
    function openSidebar() {
        if(systemSidebar && sidebarOverlay) {
            systemSidebar.classList.add('open');
            sidebarOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Pigilan ang pag-scroll ng background
        }
    }

    // Function para isara ang sidebar
    function closeSidebar() {
        if(systemSidebar && sidebarOverlay) {
            systemSidebar.classList.remove('open');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Ibalik ang pag-scroll
        }
    }

    // Event Listeners
    if (sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', openSidebar);
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

    // Ikonekta ang Sidebar Theme button sa existing Theme Logic mo
    if (sidebarThemeToggle) {
        sidebarThemeToggle.addEventListener('click', () => {
            // Ito ay magti-trigger ng click sa main theme button na ginawa natin kanina
            const mainThemeBtn = document.getElementById("theme-toggle");
            if (mainThemeBtn) mainThemeBtn.click();
        });
    }

    // Isara ang sidebar kapag may kinlik na navigation link sa loob nito
    const sidebarLinks = document.querySelectorAll('.sidebar-links a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });

    
    // ==========================================
    // 1. THEME MANAGEMENT SYSTEM (LOCALSTORAGE)
    // ==========================================
    const themeToggleBtn = document.getElementById("theme-toggle");
    const modeIcon = themeToggleBtn ? themeToggleBtn.querySelector(".mode-icon") : null;
    
    const currentTheme = localStorage.getItem("theme") || "light";
    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        if (modeIcon) modeIcon.textContent = "☀️";
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            let theme = document.documentElement.getAttribute("data-theme");
            if (theme === "dark") {
                document.documentElement.setAttribute("data-theme", "light");
                localStorage.setItem("theme", "light");
                if (modeIcon) modeIcon.textContent = "🌙";
            } else {
                document.documentElement.setAttribute("data-theme", "dark");
                localStorage.setItem("theme", "dark");
                if (modeIcon) modeIcon.textContent = "☀️";
            }
        });
    }

    // ==========================================
    // 2. CHAT POPUP WINDOW DISPLAY TOGGLES
    // ==========================================
    const chatTrigger = document.getElementById("chat-trigger");
    const chatWindow = document.getElementById("chat-window");
    const chatClose = document.getElementById("chat-close");

    if (chatTrigger && chatWindow) {
        chatTrigger.addEventListener("click", () => {
            chatWindow.classList.toggle("hidden");
            scrollToBottom();
        });
    }

    if (chatClose && chatWindow) {
        chatClose.addEventListener("click", () => {
            chatWindow.classList.add("hidden");
        });
    }

    // ==========================================
    // 3. CHAT LOGIC AND ACCURATE KNOWLEDGE ENGINE
    // ==========================================
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");

    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;
            processUserMessage(text);
            chatInput.value = "";
        });
    }

    function processUserMessage(messageText) {
        appendMessage(messageText, "user");
        
        if (messageText.length > 15) {
            const loadingId = appendLoadingBubble();
            setTimeout(() => {
                removeLoadingBubble(loadingId);
                generateAiResponse(messageText);
            }, 1000);
        } else {
            generateAiResponse(messageText);
        }
    }

    function appendMessage(text, sender) {
        if (!chatMessages) return;
        const msgDiv = document.createElement("div");
        msgDiv.className = `msg msg-${sender}`;
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        scrollToBottom();
    }

    function appendLoadingBubble() {
        if (!chatMessages) return null;
        const id = "loading-" + Date.now();
        const bubble = document.createElement("div");
        bubble.className = "msg msg-ai typing-bubble";
        bubble.id = id;
        bubble.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        chatMessages.appendChild(bubble);
        scrollToBottom();
        return id;
    }

    function removeLoadingBubble(id) {
        if (!id) return;
        const bubble = document.getElementById(id);
        if (bubble) bubble.remove();
    }

    function scrollToBottom() {
        if (chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }

    function generateAiResponse(inputStr) {
        const query = inputStr.toLowerCase().trim();
        let reply = "I want to give you the most accurate answer. Please try asking about specific days (e.g., 'Monday schedule'), 'adviser', 'recess', or a specific subject like 'Gen Math'!";

        if (query.includes("adviser") || query.includes("teacher") || query.includes("kyle") || query.includes("arellano")) {
            reply = "Your official Class Adviser for Grade 11 - Ibrahim is Ma'am Kyle Nicole Arellano.";
        }
        else if (query.includes("section") || query.includes("track") || query.includes("program") || query.includes("ibrahim")) {
            reply = "You are in Grade 11 - Ibrahim, under the TechPro - Programming 2 track (First Semester).";
        }
        else if (query.includes("recess") || query.includes("break")) {
            reply = "Recess is scheduled every single day from 4:00 PM to 4:20 PM, right after your 3rd period class.";
        }
        else if (query.includes("what time") || query.includes("timetable") || query.includes("dismissal")) {
            reply = "Regular classes start daily at 1:30 PM. Dismissal is at 6:50 PM every day, EXCEPT on Wednesdays when classes end early at 6:00 PM.";
        }
        else if (query.includes("monday")) {
            reply = "Monday Schedule:\n- 1:30 PM - 2:20 PM: CGAP\n- 2:20 PM - 3:10 PM: General Science\n- 3:10 PM - 4:00 PM: Mabisang Komunikasyon\n- 4:00 PM - 4:20 PM: RECESS\n- 4:20 PM - 5:10 PM: Pag-aaral ng Kasaysayan at Lipunang Pilipino\n- 5:10 PM - 6:50 PM: General Math (2 contiguous periods)";
        }
        else if (query.includes("tuesday")) {
            reply = "Tuesday Schedule:\n- 1:30 PM - 2:20 PM: Life Skills\n- 2:20 PM - 3:10 PM: Effective Communication\n- 3:10 PM - 4:00 PM: General Math\n- 4:00 PM - 4:20 PM: RECESS\n- 4:20 PM - 6:00 PM: Pag-aaral ng Kasaysayan at Lipunang Pilipino (2 contiguous periods)\n- 6:00 PM - 6:50 PM: Effective Communication";
        }
        else if (query.includes("wednesday")) {
            reply = "Wednesday Schedule:\n- 1:30 PM - 2:20 PM: Life Skills\n- 2:20 PM - 3:10 PM: General Science\n- 3:10 PM - 4:00 PM: Mabisang Komunikasyon\n- 4:00 PM - 4:20 PM: RECESS\n- 4:20 PM - 5:10 PM: Pag-aaral ng Kasaysayan at Lipunang Pilipino\n- 5:10 PM - 6:00 PM: General Math\n- 6:00 PM - 6:50 PM: No more classes (Early Dismissal)";
        }
        else if (query.includes("thursday")) {
            reply = "Thursday Schedule:\n- 1:30 PM - 2:20 PM: Life Skills\n- 2:20 PM - 3:10 PM: General Science\n- 3:10 PM - 4:00 PM: Specialization\n- 4:00 PM - 4:20 PM: RECESS\n- 4:20 PM - 6:50 PM: Specialization blocks continuous until dismissal";
        }
        else if (query.includes("friday")) {
            reply = "Friday Schedule:\n- 1:30 PM - 2:20 PM: Life Skills\n- 2:20 PM - 3:10 PM: General Science\n- 3:10 PM - 4:00 PM: Specialization\n- 4:00 PM - 4:20 PM: RECESS\n- 4:20 PM - 6:50 PM: Specialization blocks continuous until dismissal";
        }
        else if (query.includes("math") || query.includes("mathematics") || query.includes("gen math")) {
            reply = "General Math is held on:\n- Monday: 5:10 PM - 6:50 PM\n- Tuesday: 3:10 PM - 4:00 PM\n- Wednesday: 5:10 PM - 6:00 PM\n\nRequirements: Yellow Notebook (Calligraphy prayer on 1st page), 2x2 Picture on front, and a Crown Name Tag.";
        }
        else if (query.includes("life skills") || query.includes("skills")) {
            reply = "Life Skills runs at the very first period (1:30 PM - 2:20 PM) from Tuesday to Friday.\n\nRequirements: Large Brown Notebook with a Plastic Cover and a 2x2 picture.";
        }
        else if (query.includes("communication") || query.includes("comm") || query.includes("komunikasyon") || query.includes("mabisang")) {
            reply = "Communication classes occur on:\n- Monday: 3:10 PM - 4:00 PM\n- Tuesday: 2:20 PM - 3:10 PM & 6:00 PM - 6:50 PM\n- Wednesday: 3:10 PM - 4:00 PM\n\nRequirements: Purple Cover Notebook, Index Card, and a 2x2 Picture.";
        }
        else if (query.includes("specialization") || query.includes("programming") || query.includes("techpro")) {
            reply = "Your TechPro Specialization blocks run extensively on Thursday and Friday afternoons from 3:10 PM all the way until 6:50 PM dismissal.";
        }
        else if (query.includes("science")) {
            reply = "General Science occurs from 2:20 PM to 3:10 PM on Monday, Wednesday, Thursday, and Friday.";
        }
        else if (query.includes("kasaysayan") || query.includes("lipunan") || query.includes("history")) {
            reply = "Pag-aaral ng Kasaysayan at Lipunang Pilipino occurs on:\n- Monday: 4:20 PM - 5:10 PM\n- Tuesday: 4:20 PM - 6:00 PM\n- Wednesday: 4:20 PM - 5:10 PM";
        }
        else if (query.includes("notebook") || query.includes("material") || query.includes("requirement") || query.includes("bring")) {
            reply = "Here is your verified subject material checklist:\n1. General Math: Yellow Notebook (Calligraphy prayer on page 1), Crown Name Tag, 2x2 picture.\n2. Effective Comm: Purple Cover Notebook, Index card, 2x2 picture.\n3. Life Skills: Large Brown Notebook with plastic cover, 2x2 picture.";
        }
        else if (query.includes("schedule") || query.includes("classes") || query.includes("subjects")) {
            reply = "Your classes run from Monday to Friday starting at 1:30 PM. Dismissal is at 6:50 PM (6:00 PM on Wednesdays). Type a specific day (like 'Monday') to get the detailed exact subject periods!";
        }
        else if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
            reply = "Hello! I am your audited ClassHub assistant for Grade 11 - Ibrahim. Ask me about your schedule, subjects, or adviser details anytime!";
        }

        appendMessage(reply, "ai");
    }
});

// ==========================================
// 4. GAIN KNOWLEDGE TABS (GLOBAL SCOPE)
// ==========================================
// Explicit parameter binding configuration fixes cross-browser action trigger drops.
window.switchKnowledgeSubject = function(btnElement, subjectId) {
    if (!subjectId) return;

    // 1. Hide all text content blocks
    const contents = document.querySelectorAll('.subject-content');
    contents.forEach(content => content.classList.remove('active'));

    // 2. Remove the active color states from all buttons
    const tabs = document.querySelectorAll('.knowledge-tabs .tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));

    // 3. Show the correct text block that matches the requested subject ID
    const targetContent = document.getElementById(subjectId);
    if (targetContent) {
        targetContent.classList.add('active');
    }

    // 4. Highlight the targeted clicked element safely
    if (btnElement) {
        btnElement.classList.add('active');
    }
};