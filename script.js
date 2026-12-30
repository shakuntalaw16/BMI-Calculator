function calculateBMI() {
  var weight = Number(document.getElementById("weight").value);
  var height = Number(document.getElementById("height").value) / 100;
  var result = document.getElementById("result");
  var bmi = (weight / (height * height)).toFixed(1);

  if (bmi < 18.5) {
    result.innerHTML = "Your BMI is " + bmi + " · Underweight";
    result.style.color = "#2563eb";
  } else if (bmi < 25) {
    result.innerHTML = "Your BMI is " + bmi + " · Normal";
    result.style.color = "#047857";
  } else if (bmi < 30) {
    result.innerHTML = "Your BMI is " + bmi + " · Overweight";
    result.style.color = "#b45309";
  } else {
    result.innerHTML = "Your BMI is " + bmi + " · Obese";
    result.style.color = "#dc2626";
  }
}
