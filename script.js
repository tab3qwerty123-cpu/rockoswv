// Translation Dictionary
const translations = {
    en: {
        top_bar_activities: "Applications",
        icon_welcome: "Welcome Screen",
        icon_installer: "Install OS",
        icon_terminal: "Konsole",
        icon_sysinfo: "System Monitor",
        icon_files: "Dolphin Files",
        welcome_window_title: "Welcome to ROCKos",
        welcome_subtitle: "Debian & KDE Plasma Based Experimental Operating System",
        card_specs_title: "System Specifications",
        spec_os_label: "Operating System:",
        spec_os_val: "ROCKos 1.0 (Tuff)",
        spec_kernel_label: "Kernel:",
        spec_de_label: "Desktop Environment:",
        spec_pm_label: "Package Manager:",
        card_quick_title: "Quick Start",
        card_quick_desc: "ROCKos has all essential tools preloaded for your convenience:",
        card_cmd_title: "Experimental Commands",
        card_cmd_desc: "Open terminal and install software to extend your ROCKos experience:",
        card_shortcut_title: "Keyboard Shortcuts",
        sc_term: "Open Terminal:",
        sc_launch: "Application Finder:",
        sc_close: "Close App:",
        sc_desktop: "Show Desktop:",
        btn_explore: "Start Exploring ROCKos",
        welcome_copyright: "ROCKos &copy; 2026. Developed by Mesut Ozan.",
        installer_title: "ROCKos Installation Wizard",
        inst_step_lang: "Language",
        inst_step_arch: "Architecture Test",
        inst_step_user: "User Account",
        inst_step_copy: "Copying Files",
        inst_step_done: "Installation Complete",
        inst_h1: "Welcome to ROCKos! 🚀",
        inst_desc1: "ROCKos is a high-performance, modern Linux distribution that is fully compatible with both ARM64 (Apple M-series) and x64 (AMD64) processors.",
        inst_h2: "Hardware and Processor Compatibility",
        inst_desc2: "Your hardware has been successfully verified. ROCKos will automatically install the best matching ISO kernel for your CPU architecture.",
        arch_detected_arm: "Compatible - Platform Detected (rockos-arm64.iso)",
        arch_detected_x64: "Compatible - Platform Detected (rockos-amd64.iso)",
        inst_h3: "User Credentials",
        inst_desc3: "Create the default administrator account for the system.",
        label_username: "Your Name:",
        label_pcname: "Computer Name:",
        label_password: "Password:",
        btn_back: "Back",
        btn_next: "Next",
        btn_install: "Start Installation",
        btn_reboot: "Reboot System",
        inst_h4: "Installing ROCKos...",
        inst_desc4: "Extracting system files, configuring English language packages, and setting up hardware drivers.",
        inst_h5: "Installation Complete! 🎉",
        inst_desc5: "The ROCKos simulation install finished successfully. You can now reboot the simulator to enjoy the system.",
        terminal_title: "ROCKos Terminal",
        term_welcome: "Welcome to ROCKos v1.0 LTS Terminal.\nType 'help' for command list. Try running: 'neofetch', 'uname -a', 'ls', 'cat info.txt'.",
        sysinfo_title: "System Resource Monitor",
        gauge_cpu: "CPU Usage",
        gauge_ram: "RAM Usage",
        specs_title: "System Specifications",
        spec_os: "Operating System:",
        spec_arch: "Architecture:",
        spec_lang: "Default Locale:",
        spec_kernel: "Kernel Status:",
        files_title: "File Manager",
        dir_home: "Home",
        dir_desktop: "Desktop",
        dir_docs: "Documents",
        browser_title: "Web Browser",
        welcome_file_content: "Welcome to the ROCKos Web Simulator!\n\nThis simulator is designed for you to test the basic functionalities of ROCKos in a web browser.\n\nYou can open the Terminal application and type 'neofetch' to view system specs, or open 'Install OS' to simulate the installation process.",
        info_file_content: "ROCKos DUAL ISO Specifications:\n\n- Architecture: ARM64 & AMD64 (x64) hybrid build.\n- Base System: Debian 12 (Bookworm) & KDE Plasma\n- Localization: en_US.UTF-8 (Full English locale support)\n- Drivers: Mesa, Nvidia 580/550/535 compatibility patches integrated.\n- Kernel: Linux 6.14.0 custom kernel.",
        install_log_1: "Verifying original ISO partition tables...",
        install_log_2: "Configuring virtual machine local disk partitions...",
        install_log_3: "Copying Casper OS files...",
        install_log_4: "Unpacking Squashfs filesystems...",
        install_log_5: "Installing English locale packages via chroot environment...",
        install_log_6: "Configuring GRUB EFI bootloader...",
        install_log_7: "Applying Nvidia graphics driver compatibility patches...",
        install_log_8: "Cleaning temporary VM build spaces...",
        install_log_9: "Installation completed successfully!"
    }
};

let currentLang = 'en';

// Top Bar Clock
function updateClock() {
    const clockEl = document.getElementById('top-bar-clock');
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}`;
}
setInterval(updateClock, 1000);
updateClock();

// Language Dropdown Toggle
const langBtn = document.getElementById('lang-btn');
const langDropdown = document.getElementById('lang-dropdown');
if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    });
    
    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });

    langDropdown.querySelectorAll('li').forEach(item => {
        item.addEventListener('click', () => {
            const lang = item.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
}

function switchLanguage(lang) {
    currentLang = lang;
    if (langBtn) {
        langBtn.textContent = lang === 'tr' ? '🇹🇷' : '🇬🇧';
    }
    const langIndicator = document.getElementById('top-bar-lang-indicator');
    if (langIndicator) {
        langIndicator.textContent = lang.toUpperCase();
    }
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update active step contents if installer is running
    updateInstallerLanguage();
    // Refresh File Manager
    renderFiles();
}

// Quick Settings Menu Toggle (GNOME style)
const statusPill = document.getElementById('status-pill');
const qsMenu = document.getElementById('quick-settings-menu');
if (statusPill && qsMenu) {
    statusPill.addEventListener('click', (e) => {
        e.stopPropagation();
        qsMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        qsMenu.classList.remove('show');
    });

    qsMenu.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Quick Settings Tiles Click Actions
    qsMenu.querySelectorAll('.qs-tile').forEach(tile => {
        tile.addEventListener('click', () => {
            tile.classList.toggle('active');
            
            // Simulating toggle consequences
            const statusText = tile.querySelector('.qs-tile-status');
            if (statusText) {
                const isActive = tile.classList.contains('active');
                if (tile.id === 'qs-wifi') {
                    statusText.textContent = isActive ? 'ROCKos-Net' : 'Off';
                } else if (tile.id === 'qs-bluetooth') {
                    statusText.textContent = isActive ? 'On' : 'Off';
                } else if (tile.id === 'qs-darkmode') {
                    statusText.textContent = isActive ? 'On' : 'Off';
                    document.getElementById('desktop').style.filter = isActive ? 'none' : 'invert(0.9) hue-rotate(180deg)';
                } else if (tile.id === 'qs-nightlight') {
                    statusText.textContent = isActive ? 'On' : 'Off';
                    document.getElementById('desktop').style.boxShadow = isActive ? 'inset 0 0 120px rgba(255, 120, 0, 0.25)' : 'none';
                }
            }
        });
    });
}

// Window Management (Drag & Drop, Z-Index)
let activeWindow = null;
let zIndexCounter = 20;

function bringToFront(win) {
    if (!win) return;
    zIndexCounter++;
    win.style.zIndex = zIndexCounter;
    
    // Highlight Active Taskbar Tab
    const appId = win.id.replace('win-', '');
    document.querySelectorAll('.taskbar-tab').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-app') === appId) {
            item.classList.add('active', 'open');
        }
    });
}

// Drag functionality
document.querySelectorAll('.window-header').forEach(header => {
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;
    const win = header.parentElement;

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        bringToFront(win);
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        let newX = e.clientX - offsetX;
        let newY = e.clientY - offsetY;
        
        // Boundaries checks
        newY = Math.max(38, newY); // top-bar block
        newX = Math.max(0, newX);
        
        win.style.left = `${newX}px`;
        win.style.top = `${newY}px`;
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });

    win.addEventListener('mousedown', () => {
        bringToFront(win);
    });
});

// App launcher mapping
function openApp(appId) {
    const win = document.getElementById(`win-${appId}`);
    const tabItem = document.querySelector(`.taskbar-tab[data-app="${appId}"]`);
    
    if (win) {
        win.style.display = 'flex';
        bringToFront(win);
        
        if (tabItem) {
            tabItem.classList.add('open', 'active');
        }

        if (appId === 'terminal') {
            setTimeout(focusTerminalInput, 50);
        }
    }
}

function closeApp(appId) {
    const win = document.getElementById(`win-${appId}`);
    const tabItem = document.querySelector(`.taskbar-tab[data-app="${appId}"]`);
    if (win) {
        win.style.display = 'none';
        if (tabItem) {
            tabItem.classList.remove('open', 'active');
        }
    }
}

// Window control buttons setup
document.querySelectorAll('.win-control-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const action = btn.getAttribute('data-action');
        const win = btn.closest('.window');
        const appId = win.id.replace('win-', '');
        
        if (action === 'close') {
            closeApp(appId);
        } else if (action === 'maximize') {
            if (win.classList.contains('maximized')) {
                win.classList.remove('maximized');
                win.style.width = '760px';
                win.style.height = '520px';
                win.style.top = '50px';
                win.style.left = '150px';
            } else {
                win.classList.add('maximized');
                win.style.width = '100%';
                win.style.height = 'calc(100% - 44px)';
                win.style.top = '0';
                win.style.left = '0';
            }
        } else if (action === 'minimize') {
            win.style.display = 'none';
            const tabItem = document.querySelector(`.taskbar-tab[data-app="${appId}"]`);
            if (tabItem) {
                tabItem.classList.remove('active');
            }
        }
    });
});

// Desktop and taskbar launchers click events
document.querySelectorAll('.desktop-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        const app = icon.getAttribute('data-app');
        openApp(app);
    });
});

document.querySelectorAll('.taskbar-tab').forEach(item => {
    item.addEventListener('click', () => {
        const app = item.getAttribute('data-app');
        if (!app) return;
        
        const win = document.getElementById(`win-${app}`);
        
        if (win && win.style.display !== 'none' && item.classList.contains('active')) {
            // If already open and active, minimize it
            win.style.display = 'none';
            item.classList.remove('active');
        } else {
            openApp(app);
        }
    });
});

const startMenuBtn = document.getElementById('start-menu-btn');
if (startMenuBtn) {
    startMenuBtn.addEventListener('click', () => {
        openApp('welcome');
    });
}

// SYSTEM MONITOR APP LOGIC
const cpuRing = document.getElementById('cpu-ring');
const ramRing = document.getElementById('ram-ring');
const cpuValue = document.getElementById('cpu-value');
const ramValue = document.getElementById('ram-value');
const ramDetails = document.getElementById('ram-details');

const ringRadius = 50;
const ringCircumference = 2 * Math.PI * ringRadius;

function setProgress(circle, percent) {
    const offset = ringCircumference - (percent / 100 * ringCircumference);
    circle.style.strokeDashoffset = offset;
}

function updateSystemMonitor() {
    // Fake fluctuations
    const cpuUsage = Math.floor(Math.random() * 15) + 5; // 5% - 20%
    const ramUsage = Math.floor(Math.random() * 5) + 35; // 35% - 40%
    
    if (cpuValue) cpuValue.textContent = `${cpuUsage}%`;
    if (ramValue) ramValue.textContent = `${ramUsage}%`;
    
    if (cpuRing) setProgress(cpuRing, cpuUsage);
    if (ramRing) setProgress(ramRing, ramUsage);
    
    const ramTotal = 8.0;
    const ramUsedVal = ((ramUsage / 100) * ramTotal).toFixed(1);
    if (ramDetails) ramDetails.textContent = `${ramUsedVal} GB / ${ramTotal} GB`;
}
setInterval(updateSystemMonitor, 2000);
updateSystemMonitor();


// INTERACTIVE TERMINAL APP LOGIC
const terminalOutput = document.getElementById('terminal-output');
const terminalInput = document.getElementById('terminal-input');

function focusTerminalInput() {
    if (terminalInput) terminalInput.focus();
}

if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = terminalInput.value.trim();
            terminalInput.value = '';
            handleTerminalCommand(cmd);
        }
    });
}

function handleTerminalCommand(cmd) {
    if (!terminalOutput) return;

    // Echo input
    const commandLine = document.createElement('div');
    commandLine.innerHTML = `<span class="prompt-text">rockos-user@rockos-pc:~$</span> ${cmd}`;
    terminalOutput.appendChild(commandLine);

    if (cmd.length === 0) {
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
        return;
    }

    const response = document.createElement('div');
    response.className = 'term-cmd-response';

    const cleanCmd = cmd.toLowerCase().split(' ')[0];
    const args = cmd.toLowerCase().split(' ').slice(1);

    switch (cleanCmd) {
        case 'help':
            response.textContent = "Available commands:\n  help        - Shows this help screen\n  neofetch    - Displays system logo and info\n  uname -a    - Prints kernel release info\n  ls          - Lists files\n  cat <file>  - Reads target file contents\n  sudo apt install <pkg>  - Simulates package install\n  ping <ip>   - Pings host\n  clear       - Clears terminal output";
            break;
            
        case 'clear':
            terminalOutput.innerHTML = '';
            return;
            
        case 'uname':
            response.textContent = "Linux rockos-pc 6.14.0-custom-dual #1 SMP PREEMPT_DYNAMIC Sat Jul 11 18:38:00 TRT 2026 aarch64/x86_64 GNU/Linux";
            break;
            
        case 'neofetch':
            response.innerHTML = `
<span style="color:#00d2ff; font-weight:bold;">
      _  _
    ( . \`/ )    ROCKos v1.0 LTS (Dual Hybrid)
     \\ __ /     Kernel: 6.14.0-custom-dual
     /    \\     Uptime: 4 hours, 12 mins
    (      )    Packages: 1540 (dpkg), 12 (flatpak)
     \`----'     Shell: bash 5.2.21
</span>
Host: QEMU virtualized builder / Native ARM64 & AMD64
Architecture: aarch64 / x86_64 Dual Support
Theme: Cosmic dark custom
Terminal: rockos-terminal-emulator
Memory: 3.1 GB / 8.0 GB (38%)
`;
            break;
            
        case 'ls':
            response.textContent = "welcome.txt    info.txt    system_reports/";
            break;
            
        case 'cat':
            if (args.length === 0) {
                response.textContent = "Usage: cat <filename>";
            } else if (args[0] === 'welcome.txt') {
                response.textContent = translations.en.welcome_file_content;
            } else if (args[0] === 'info.txt') {
                response.textContent = translations.en.info_file_content;
            } else {
                response.textContent = `Error: File '${args[0]}' not found.`;
            }
            break;
            
        case 'sudo':
            if (args[0] === 'apt' && args[1] === 'install') {
                if (!args[2]) {
                    response.textContent = "Usage: sudo apt install <package_name>";
                } else {
                    response.textContent = `[sudo] password for rockos-user: \nReading package lists... Done\nInstalling: ${args[2]} [===================>] 100%\nSuccessfully installed.`;
                }
            } else {
                response.textContent = "Error: Unknown command sequence.";
            }
            break;
            
        case 'ping':
            if (args.length === 0) {
                response.textContent = "Usage: ping <ip_or_domain>";
            } else {
                response.innerHTML = `PING ${args[0]} (192.168.1.100) 56(84) bytes of data.
64 bytes from ${args[0]}: icmp_seq=1 ttl=64 time=1.45 ms
64 bytes from ${args[0]}: icmp_seq=2 ttl=64 time=1.12 ms
64 bytes from ${args[0]}: icmp_seq=3 ttl=64 time=1.35 ms
--- ${args[0]} ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
rtt min/avg/max/mdev = 1.120/1.306/1.452/0.141 ms`;
            }
            break;
            
        default:
            response.textContent = `Error: Command '${cleanCmd}' not found. Type 'help' for support list.`;
            break;
    }

    terminalOutput.appendChild(response);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}


// FILE MANAGER LOGIC
const filesGrid = document.getElementById('files-grid');

const fileSystem = {
    home: [
        { name: "welcome.txt", type: "text", contentKey: "welcome_file_content" },
        { name: "info.txt", type: "text", contentKey: "info_file_content" },
        { name: "desktop", type: "folder", target: "desktop" },
        { name: "documents", type: "folder", target: "documents" }
    ],
    desktop: [
        { name: "Install OS.desktop", type: "launcher", appTarget: "installer" },
        { name: "Konsole.desktop", type: "launcher", appTarget: "terminal" },
        { name: "System Monitor.desktop", type: "launcher", appTarget: "sysinfo" }
    ],
    documents: [
        { name: "rockos_specs.txt", type: "text", contentKey: "info_file_content" }
    ]
};

let currentDir = "home";

function renderFiles() {
    if (!filesGrid) return;
    filesGrid.innerHTML = '';
    
    const items = fileSystem[currentDir];
    items.forEach(item => {
        const fileEl = document.createElement('div');
        fileEl.className = 'file-icon';
        
        let iconMarkup = '';
        if (item.type === 'folder') {
            iconMarkup = `<svg viewBox="0 0 24 24" width="40" height="40"><path fill="currentColor" d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>`;
            fileEl.addEventListener('dblclick', () => {
                navigateToFolder(item.target);
            });
        } else if (item.type === 'launcher') {
            iconMarkup = `<svg viewBox="0 0 24 24" width="40" height="40"><path fill="currentColor" d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`;
            fileEl.addEventListener('dblclick', () => {
                openApp(item.appTarget);
            });
        } else {
            // Text file
            fileEl.classList.add('text-file');
            iconMarkup = `<svg viewBox="0 0 24 24" width="40" height="40"><path fill="currentColor" d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`;
            fileEl.addEventListener('dblclick', () => {
                viewTextFile(item.name, translations[currentLang][item.contentKey]);
            });
        }
        
        fileEl.innerHTML = `
            ${iconMarkup}
            <span class="file-label">${item.name}</span>
        `;
        filesGrid.appendChild(fileEl);
    });
}

function navigateToFolder(dirKey) {
    currentDir = dirKey;
    document.querySelectorAll('.files-sidebar li').forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('data-dir') === dirKey) {
            li.classList.add('active');
        }
    });
    renderFiles();
}

document.querySelectorAll('.files-sidebar li').forEach(li => {
    li.addEventListener('click', () => {
        const dir = li.getAttribute('data-dir');
        navigateToFolder(dir);
    });
});

function viewTextFile(title, content) {
    const dialog = document.getElementById('file-viewer-dialog');
    const viewerTitle = document.getElementById('file-viewer-title');
    const viewerContent = document.getElementById('file-viewer-content');
    
    if (dialog && viewerTitle && viewerContent) {
        viewerTitle.textContent = title;
        viewerContent.textContent = content;
        dialog.showModal();
    }
}
renderFiles();


// OS INSTALLER WIZARD LOGIC
let installerActiveStep = 1;
let selectedInstallLang = 'tr';

const installLangBoxes = document.querySelectorAll('.lang-box');
installLangBoxes.forEach(box => {
    box.addEventListener('click', () => {
        installLangBoxes.forEach(b => b.classList.remove('active'));
        box.classList.add('active');
        selectedInstallLang = box.getAttribute('data-install-lang');
    });
});

function updateInstallerLanguage() {
    // If installer lang matches, sync it
    installLangBoxes.forEach(box => {
        const l = box.getAttribute('data-install-lang');
        box.classList.remove('active');
        if (l === selectedInstallLang) {
            box.classList.add('active');
        }
    });
}

function installerNextStep(step) {
    // Hide all steps
    document.querySelectorAll('.installer-content-step').forEach(el => el.classList.remove('active'));
    
    // Show target step
    const targetEl = document.getElementById(`inst-step-${step}`);
    if (targetEl) {
        targetEl.classList.add('active');
    }
    
    // Highlight step on sidebar
    document.querySelectorAll('.installer-steps li').forEach(li => {
        li.classList.remove('active', 'completed');
        const s = parseInt(li.getAttribute('data-step'));
        if (s === step) {
            li.classList.add('active');
        } else if (s < step) {
            li.classList.add('completed');
        }
    });
    
    installerActiveStep = step;
    
    // If step 1, apply the selected language to global selector too
    if (step === 2) {
        switchLanguage(selectedInstallLang);
    }
}

function startInstallation() {
    installerNextStep(4);
    
    const bar = document.getElementById('install-progress');
    const txt = document.getElementById('install-progress-text');
    const logs = document.getElementById('install-logs');
    if (!bar || !txt || !logs) return;
    
    logs.innerHTML = '';
    bar.style.width = '0%';
    txt.textContent = '0%';
    
    let progress = 0;
    const stepsConfig = [
        { p: 5, log: 'install_log_1' },
        { p: 15, log: 'install_log_2' },
        { p: 30, log: 'install_log_3' },
        { p: 45, log: 'install_log_4' },
        { p: 65, log: 'install_log_5' },
        { p: 78, log: 'install_log_6' },
        { p: 88, log: 'install_log_7' },
        { p: 95, log: 'install_log_8' },
        { p: 100, log: 'install_log_9' }
    ];
    
    const interval = setInterval(() => {
        progress += 1;
        bar.style.width = `${progress}%`;
        txt.textContent = `${progress}%`;
        
        // Log printing
        const stepMatch = stepsConfig.find(item => item.p === progress);
        if (stepMatch) {
            const line = document.createElement('div');
            line.textContent = `[info] ${translations[currentLang][stepMatch.log]}`;
            logs.appendChild(line);
            logs.scrollTop = logs.scrollHeight;
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                installerNextStep(5);
            }, 1000);
        }
    }, 100);
}

function rebootSimulator() {
    closeApp('installer');
    
    // Display cool boot transition logo overlay
    const overlay = document.createElement('div');
    overlay.className = 'glassmorphism';
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100dvw';
    overlay.style.height = '100dvh';
    overlay.style.zIndex = '9999';
    overlay.style.display = 'flex';
    overlay.style.flexDirection = 'column';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.background = '#030712';
    
    overlay.innerHTML = `
        <div style="font-size: 2.5rem; font-weight:800; margin-bottom: 24px; font-family: var(--font-sans);">
            <span style="color:var(--color-accent);">ROCK</span><span style="color:white;">os</span>
        </div>
        <div class="progress-bar-wrapper" style="width:200px; height:6px;">
            <div class="progress-bar" id="boot-progress" style="width: 0%; background: var(--color-accent);"></div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    const bootBar = document.getElementById('boot-progress');
    let p = 0;
    const interval = setInterval(() => {
        p += 2;
        if (bootBar) bootBar.style.width = `${p}%`;
        
        if (p >= 100) {
            clearInterval(interval);
            document.body.removeChild(overlay);
            
            // Re-welcome text to console
            if (terminalOutput) {
                terminalOutput.innerHTML = '';
                const response = document.createElement('div');
                response.className = 'term-cmd-response';
                response.innerHTML = "ROCKos v1.0 LTS System successfully rebooted!\nRoot access active. Type 'neofetch' to view specs.";
                terminalOutput.appendChild(response);
            }
            openApp('terminal');
        }
    }, 30);
}


// MOCK WEB BROWSER LOGIC
const browserViewport = document.getElementById('browser-viewport');
const browserUrl = document.getElementById('browser-url');

function loadBrowserUrl() {
    if (!browserViewport || !browserUrl) return;
    const url = browserUrl.value.trim().toLowerCase();
    
    if (url.includes('rockos-project.org') || url.includes('rockos.org')) {
        browserViewport.innerHTML = `
            <div style="max-width: 600px; margin: auto; padding-top: 10px;">
                <h1 style="color: #1e3a8a; font-weight:800; font-size:2rem; margin-bottom: 12px;">ROCKos Linux Project</h1>
                <p style="color: #475569; font-size: 0.9rem; line-height:1.6; margin-bottom: 20px;">
                    ROCKos is an independent, performance-oriented Linux distribution designed for modern hardware architectures. English language support is provided by default in the installation media.
                </p>
                <div style="background: #f1f5f9; border-radius:12px; padding: 16px; border:1px solid #cbd5e1; margin-bottom:24px;">
                    <h3 style="font-size:0.95rem; font-weight:700; margin-bottom:10px;">💾 DUAL ISO Download Links (v1.0):</h3>
                    <ul style="list-style:none; display:flex; flex-direction:column; gap:8px;">
                        <li>
                            <a href="#" style="color:#2563eb; text-decoration:none; font-weight:600; font-size:0.85rem;" onclick="alert('Simulation download: rockos-arm64.iso (4.4 GB)')">
                                📥 ROCKos v1.0 ARM64 (Apple Silicon / Mac) - [DOWNLOAD]
                            </a>
                        </li>
                        <li>
                            <a href="#" style="color:#2563eb; text-decoration:none; font-weight:600; font-size:0.85rem;" onclick="alert('Simulation download: rockos-amd64.iso (6.5 GB)')">
                                📥 ROCKos v1.0 AMD64 (x64 / PC) - [DOWNLOAD]
                            </a>
                        </li>
                    </ul>
                </div>
                <div style="font-size:0.75rem; color:#94a3b8; text-align:center;">
                    ROCKos Developer Group © 2026. All rights reserved.
                </div>
            </div>
        `;
    } else {
        browserViewport.innerHTML = `
            <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; height:200px; text-align:center;">
                <svg viewBox="0 0 24 24" width="48" height="48" style="color:#94a3b8; margin-bottom:12px;"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                <h3 style="font-size:1rem; color:#475569; font-weight:700;">Simulated Internet Connection Limit</h3>
                <p style="font-size:0.8rem; color:#94a3b8; margin-top:6px; max-width:300px;">Due to simulation limits, you can only visit 'https://rockos-project.org'.</p>
            </div>
        `;
    }
}

function browserBack() {
    if (browserUrl) {
        browserUrl.value = 'https://rockos-project.org';
        loadBrowserUrl();
    }
}

// Initial browser load
loadBrowserUrl();
switchLanguage('en');
openApp('welcome');
