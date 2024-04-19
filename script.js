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
