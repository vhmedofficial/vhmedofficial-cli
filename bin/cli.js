#!/usr/bin/env node
const readline = require('readline');
const { exec } = require('child_process');

const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  amber: '\x1b[33m',
  dim: '\x1b[2m'
};

const LINKS = {
  '1': { label: 'Live Portfolio', url: 'https://vhmedofficial.github.io/' },
  '2': { label: 'GitHub Profile', url: 'https://github.com/vhmedofficial' },
  '3': { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vhmedofficial1' },
  '4': { label: 'Download CV (PDF)', url: 'https://vhmedofficial.github.io/CV.pdf' },
  '5': { label: 'Email Me', url: 'mailto:ahmedmontasermohamed@graduate.utm.my' }
};

function openUrl(url) {
  const cmd = process.platform === 'win32' ? `start "" "${url}"`
    : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(cmd);
}

console.log(`
${C.cyan}╭──────────────────────────────────────────────────────────────────╮${C.reset}
${C.cyan}│${C.reset}  ${C.bold}AHMED MONTASER MOHAMED OSMAN${C.reset}  ${C.green}● Junior EE @ A2TECH | EE @ UTM${C.reset}   ${C.cyan}│${C.reset}
${C.cyan}├──────────────────────────────────────────────────────────────────┤${C.reset}
${C.cyan}│${C.reset}  ${C.amber}Hardware:${C.reset}  KiCad PCBs, ESP32-S3/C3, STM32, 24V AMR, OTDR FYP  ${C.cyan}│${C.reset}
${C.cyan}│${C.reset}  ${C.amber}Robotics:${C.reset}  ROS 2 Humble/Jazzy, A2Bot Fleet, Gazebo, SolidWorks ${C.cyan}│${C.reset}
${C.cyan}│${C.reset}  ${C.amber}AI / API:${C.reset}  Python, FastAPI, MCP SDK v2, Google Gemini, SQLite  ${C.cyan}│${C.reset}
${C.cyan}├──────────────────────────────────────────────────────────────────┤${C.reset}
${C.cyan}│${C.reset}  ${C.green}[1]${C.reset} Portfolio  https://vhmedofficial.github.io/               ${C.cyan}│${C.reset}
${C.cyan}│${C.reset}  ${C.green}[2]${C.reset} GitHub     https://github.com/vhmedofficial                ${C.cyan}│${C.reset}
${C.cyan}│${C.reset}  ${C.green}[3]${C.reset} LinkedIn   https://linkedin.com/in/vhmedofficial1          ${C.cyan}│${C.reset}
${C.cyan}│${C.reset}  ${C.green}[4]${C.reset} Resume     https://vhmedofficial.github.io/CV.pdf          ${C.cyan}│${C.reset}
${C.cyan}│${C.reset}  ${C.green}[5]${C.reset} Email      ahmedmontasermohamed@graduate.utm.my            ${C.cyan}│${C.reset}
${C.cyan}╰──────────────────────────────────────────────────────────────────╯${C.reset}
`);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question(`${C.dim}Press 1–5 to open a link (or Enter to exit): ${C.reset}`, (ans) => {
  const pick = LINKS[ans.trim()];
  if (pick) {
    console.log(`${C.green}Opening ${pick.label}...${C.reset}`);
    openUrl(pick.url);
  }
  rl.close();
});
