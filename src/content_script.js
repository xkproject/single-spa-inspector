import browser from "webextension-polyfill";

window.addEventListener("single-spa:routing-event", () => {
  browser.runtime.sendMessage({
    from: "single-spa",
    type: "routing-event",
  });
});
