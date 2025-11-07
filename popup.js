document.getElementById("run").addEventListener("click", async () => {
  console.log("Button clicked");
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => alert("Hello from your extension!")
  });
});
