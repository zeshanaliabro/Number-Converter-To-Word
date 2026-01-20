const numberToWords = (e) => {
  e.preventDefault();

  let addNum = parseInt(document.querySelector("#inputNum").value);
  let result = "";
if(addNum == 0){
    document.getElementById("result").innerHTML =
      "<p>Zero</p>";
    return;
}
  if (isNaN(addNum) || addNum < 0) {
    document.getElementById("result").innerHTML =
      "<p>Please enter a non-negative number.</p>";
    return;
  }



  const numbers = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];

  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];


  function number100(numm) {
    if (numm < 20) return numbers[numm];

    return ` ${tens[Math.floor(numm / 10)]} ${numbers[numm % 10]}`.trim();
  }

  function number1000(numm) {

    if (numm < 100) return number100(numm);

    return `${numbers[Math.floor(numm / 100)]} Hundred and ${number100(
      numm % 100
    )}`.trim();
  }

  function numberMillion(numm) {

    if (numm < 1000) return number1000(numm);

    return `${number1000(Math.floor(numm / 1000))} Thousand and ${number1000(
      numm % 1000
    )}`.trim();
  }

  if (addNum < 1000000) {
    result = `<p>${numberMillion(addNum)}</p>`;
  } else if (addNum === 1000000) {

    result = `<p>One Million</p>`;
  } else if (addNum > 1000000) {

    result = `<p>Number too large. Please enter a number less than or equal to 1,000,000.</p>`;
  }





  document.getElementById("result").innerHTML = result;
};

document.getElementById("numForm").addEventListener("submit", numberToWords);
