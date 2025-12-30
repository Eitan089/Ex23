function DrawLink() {
  var div = document.getElementById("el");
  var a = document.createElement("a");
  a.href = "1.html";
  a.textContent = "Go to 1.html";
  div.appendChild(a);
}

function DrawImage() {
  var div = document.getElementById("el");
  var img = document.createElement("img");
  img.src = "img/1.png";
  img.alt = "img1";
  img.width = 200;
  img.height = 200;
  div.appendChild(img);
}
function DrawImage3(imgIndex) {
  var div = document.getElementById("el");
  var img = document.createElement("img");
  img.src = "img/" + imgIndex + ".png";
  img.alt = "img" + imgIndex;
  img.width = 200;
  img.height = 200;
  div.appendChild(img);
}
function DrawImage4(imgHeight, imgWidth, el, imgIndex) {
  var img = document.createElement("img");
  img.src = "img/" + imgIndex + ".png";
  img.alt = "img" + imgIndex;
  img.width = imgWidth;
  img.height = imgHeight;
  el.appendChild(img);
}
function DrawSomeImages(num) {
  var div = document.getElementById("el");
  for (var i = 1; i <= num; i++) {
    var img = document.createElement("img");
    var br = document.createElement("br");
    div.appendChild(br);
    img.src = "img/" + i + ".png";
    img.alt = "img" + i;
    img.width = 200;
    img.height = 200;
    div.appendChild(img);
  }
}
function DrawLink6(linkIndex, el) {
  var a = document.createElement("a");
  var br = document.createElement("br");
  a.href = linkIndex + ".html";
  a.textContent = "Go to " + linkIndex + ".html";
  el.appendChild(a);
  el.appendChild(br);
}
function DrawSomeLinks() {
  var div = document.getElementById("el");
  for (var i = 1; i <= 5; i++) {
    DrawLink6(i, div);
  }
}
function DrawRow(rowIndex, imgHeight, imgWidth, el) {
  var tr = document.createElement("tr");
  var td1 = document.createElement("td");
  var td2 = document.createElement("td");
  DrawImage4(imgHeight, imgWidth, td1, rowIndex);
  DrawLink6(rowIndex, td2);
  tr.appendChild(td1);
  tr.appendChild(td2);
  el.appendChild(tr);
}
function DrawTable(rows) {
  var div = document.getElementById("el");
  var table = document.createElement("table");
  table.border = 1;
  for (var i = 1; i <= rows; i++) {
    DrawRow(i, 100, 100, table);
  }
  div.appendChild(table);
}
function SumTwoValues(x, y) {
  return x + y;
}
function IsEven(x) {
  if (x % 2 == 0) {
    return true;
  } else {
    return false;
  }
}
function IsAInEnd(str) {
  if ("a" == str[str.length - 1]) {
    return true;
  } else {
    return false;
  }
}
function FindDifference(x, y) {
  return Math.abs(x - y);
}
function SumEvenValuesUpToX(x) {
  var sum = 0;
  for (var i = 0; i < x; i++) {
    if (i % 2 == 0) {
      sum += i;
    }
  }
  return sum;
}
function FindMaxValue(x) {
  var max = -Infinity;
  for (var i = 1; i <= x; i++) {
    var currentNum = parseInt(prompt("Enter number" + i + ":"));
    if (currentNum > max) {
      max = currentNum;
    }
  }
  return max;
}
function FindExtremesDifference(x) {
  var max = -Infinity;
  var min = Infinity;
  for (var i = 1; i <= x; i++) {
    var currentNum = parseInt(prompt("Enter number" + i + ":"));
    if (currentNum > max) {
      max = currentNum;
    }
    if (currentNum < min) {
      min = currentNum;
    }
  }
  return max - min;
}
function ConcatStrings(x) {
  var sumStr = "";
  for (var i = 1; i <= x; i++) {
    var currentStr = prompt("Enter string" + i + ":");
    sumStr += currentStr;
  }
  return sumStr;
}

var div = document.getElementById("el");

DrawLink();
DrawImage();
DrawImage3(1);
DrawImage3(2);
DrawImage4(100, 200, div, 2);
DrawImage4(200, 300, div, 3);
DrawSomeImages(5);
DrawSomeLinks();
DrawRow(1, 100, 200, div);
DrawTable(4);

var num1 = parseInt(prompt("Enter a number"));
var num2 = parseInt(prompt("Enter second number"));
var totalSum = SumTwoValues(num1, num2);
el.innerHTML += "<p>The sum is: " + totalSum + "</p>";

var numEven = parseInt(prompt("Enter a number"));
var Even = IsEven(numEven);
el.innerHTML += "<p>" + numEven + " is even: " + Even + "</p>";

var str = prompt("Enter a string");
var aInEnd = IsAInEnd(str);
el.innerHTML += "<p>" + str + " ends with a: " + aInEnd + "</p>";

var num1 = parseInt(prompt("Enter a number"));
var num2 = parseInt(prompt("Enter second number"));
var diff = FindDifference(num1, num2);
el.innerHTML += "<p>The difference is: " + diff + "</p>";

var num = parseInt(prompt("Enter a number"));
var sum = SumEvenValuesUpToX(num);
el.innerHTML += "<p>The sum of even numbers up to x is:" + sum + "</p>";

var count = parseInt(prompt("How many numbers do you want to enter?"));
var maxValue = FindMaxValue(count);
el.innerHTML += "<p>The max value is: " + maxValue + "</p>";

var count1 = parseInt(prompt("How many numbers do you want to enter?"));
var diff = FindExtremesDifference(count1);
el.innerHTML += "<p>The extreme difference is: " + diff + "</p>";

var count2 = parseInt(prompt("How many strings do you want to enter?"));
var sumStr = ConcatStrings(count2);
el.innerHTML += "<p>All of the strings combined are: " + sumStr + "</p>";
