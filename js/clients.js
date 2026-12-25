/* Client logos shown at the bottom of every page. To add one: put its logo in
   images/clients/ and add a line here. To remove one, delete its line. */
const CLIENTS = [
  ["Microsoft", "microsoft.svg"], ["Cloudflare", "cloudflare.svg"], ["European Commission", "ec.svg"],
  ["Santander", "santander.svg"], ["BNP Paribas", "bnp.svg"], ["PwC", "pwc.svg"], ["Nova SBE", "nova.png"],
  ["Católica", "catolica.png"], ["GS1", "gs1.svg"], ["Dashlane", "dashlane.png"]
];
const CLIENTS_PT = document.documentElement.lang === "pt-PT";
document.querySelector(".clients").innerHTML = CLIENTS.map(([name, file]) =>
  `<li><img src="${CLIENTS_PT ? "../" : ""}images/clients/${file}" alt="">${CLIENTS_PT && name === "European Commission" ? "Comissão Europeia" : name}</li>`).join("");

/* Online, links to the home pages are folders (/ and /pt/). When the site is opened
   from the computer by double-click, folders need the file name. */
if (location.protocol === "file:") {
  document.querySelectorAll('a[href$="/"]').forEach((a) => { if (!/^https?:/.test(a.getAttribute("href"))) a.href = a.getAttribute("href") + "index.html"; });
}
