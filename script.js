function init() {
  updateCakeIcon();
  calculate();
}

function updateCakeIcon() {
  const icons = ["🎂", "🍰", "🧁"];
  const icon = icons[Math.floor(Math.random() * icons.length)];
  console.log(icon);
  document.getElementById("cake-icon").innerHTML = icon;
  changeFavicon(`data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${icon}</text></svg>`);
}

function changeFavicon(src) {
  var link = document.querySelector("link[rel*='icon']") || document.createElement("link");
  link.rel = "icon";
  link.href = src;
  document.getElementsByTagName('head')[0].appendChild(link);
}

function calculate() {
  const decimalPlaces = 0;
  let requiredCakeFlour = parseInt(document.getElementById("flour").value);
  if (isNaN(requiredCakeFlour)) {
    requiredCakeFlour = 0;
  }
  // According to most recipes, to make one cup of baking flour, we need to add: 110g of all-purpose, and 16g of cornstarch
  const allPurpose = (requiredCakeFlour * 110) / 126;
  const cornflour = (requiredCakeFlour * 16) / 126;
  document.getElementById("ap-flour").innerHTML =
    allPurpose.toFixed(decimalPlaces);
  document.getElementById("cornflour").innerHTML =
    cornflour.toFixed(decimalPlaces);
}
