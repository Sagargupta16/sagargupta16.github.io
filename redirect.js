// Where both pages send visitors. The same address is also in the HTML of
// index.html and 404.html and in sitemap.xml: change them together.
const PORTFOLIO_URL = "https://sagargupta.online/portfolio-react/";

// Read data-redirect from <html> element to determine behavior:
//   "instant"  redirect at once and keep ?query and #hash (index.html)
//   "5"        redirect after 5 seconds (404.html)
(function () {
  const mode = document.documentElement.dataset.redirect;
  if (!mode) return;

  if (mode === "instant") {
    window.location.replace(PORTFOLIO_URL + window.location.search + window.location.hash);
  } else {
    const seconds = Number.parseInt(mode, 10);
    if (seconds > 0) {
      setTimeout(() => window.location.replace(PORTFOLIO_URL), seconds * 1000);
    }
  }
})();
