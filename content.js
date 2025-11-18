const paths = [
  // "/analytics/dashboards/cada722870be4dc0ad0fa84718a235d2",
  // "/analytics/dashboards/73046fb6586e4a84abed65a5bfdb9616",
  // "/analytics/dashboards/60feb375868342228888134954efa2b4",
  // "/analytics/dashboards/cf32a3cdc0e34cfb8ac0fa495fe0c238",

  "/analytics/dashboards/a657e38fae6a4f059832ba5eb628be9b",
  "/analytics/dashboards/aa3478bd65374a5a9de833b2ec6e8ebc",
  "/analytics/dashboards/8c10267ab9d7418d9d542b3684f4f0bb",
  "/analytics/dashboards/52bc33b41a78413288f4f8afc45d0c71",
  "/analytics/dashboards/b9b65401ecd849beb89030afdc348908",
];

const website = 'https://manufacturing.apple.com'

let index = 0;

// Restore previous index if available
const storedIndex = localStorage.getItem("pathIndex");
if (storedIndex !== null) {
  index = parseInt(storedIndex, 10);
}

function navigate(path) {
  window.onbeforeunload = () => { };
  // window.location.href = path;
  window.location.replace(website + path);
}

// Rotate every 10 minutes (600,000 ms)
setInterval(() => {
  index = (index + 1) % paths.length;
  localStorage.setItem("pathIndex", index);
  const nextPath = paths[index];

  if (window.location.pathname !== nextPath) {
    navigate(nextPath);
  }

  function injectStyle() {
    const style = document.createElement('style');
    style.textContent = `
    .auiFlexItem > div:nth-child(1), .customAccordionContainer {
      display: none !important;
    }
  `;
    document.head.appendChild(style);
  }

  const observer = new MutationObserver(() => { if (document.querySelector('.auiFlexItem')) { injectStyle(); observer.disconnect(); } }); observer.observe(document.body, { childList: true, subtree: true });

}, 30 * 1000); // 10 minutes
