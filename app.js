// szám gombok
const btnNumber_zero = document.getElementById("btn_num-0");
const btnNumber_1 = document.getElementById("btn_num-1");
const btnNumber_2 = document.getElementById("btn_num-2");
const btnNumber_3 = document.getElementById("btn_num-3");
const btnNumber_4 = document.getElementById("btn_num-4");
const btnNumber_5 = document.getElementById("btn_num-5");
const btnNumber_6 = document.getElementById("btn_num-6");
const btnNumber_7 = document.getElementById("btn_num-7");
const btnNumber_8 = document.getElementById("btn_num-8");
const btnNumber_9 = document.getElementById("btn_num-9");

// műveleti gombok
const btnOperation_Add = document.getElementById("btn_op-add");

const btnOperation_Sub = document.getElementById("btn_op-sub");
const btnOperation_Multi = document.getElementById("btn_op-multi");
const btnOperation_Div = document.getElementById("btn_op-div");
const btnOperation_Equal = document.getElementById("btn_op-equal");

// egyéb gombok
const btnPoint = document.getElementById("btn_point");
const btnClear = document.getElementById("btn_clear");

// infó kijelző
const displayContainer = document.getElementById("szamsor");

// szám beviteli mező
const calculationField = document.querySelector("#calculation");

// gyűjtő tömb, amelybe a számokat és műveleteket gyűjtöm
let myArray = [];

// függvény, amelyet a szám és műveleti gombok megnyomásakor futtatok
function pressButton(myValue) {
  let error = 0;
  if (
    myArray.length == 0 &&  calculationField.value.length == 0 &&
    (myValue == "+" || myValue == "-" || myValue == "*" || myValue == "÷")
  ) {
    displayContainer.innerHTML = "Hiba!";
    error = 1;
  }
  if (error == 0) {
    // ha a myValue valamely művelet:
    if (myValue == "+" || myValue == "-" || myValue == "*" || myValue == "÷") {
      myArray.push(calculationField.value); // beleteszem a tömbbe a képernyőn látható számot
      myArray.push(myValue); // beleteszem a tömbbe a műveletet is
      calculationField.value = "0"; // lenullázom a kijelzőt

      // ha a myValue egy szám:
    } else {
      // ha ez a szám 0 ...
      if (calculationField.value == "0") {
        // akkor lecserélem a 0-t a beírt számra
        calculationField.value = myValue;

        // ha ez a szám nem 0 ...
      } else {
        // akkor pedig kibővítem, hozzáírom a beírt számot a már benne levő mögé
        calculationField.value += myValue;
      }
    }
    // a kicsi kijelzőre kiírom a tömbben levő elemeket szóközzel elválasztva, így látom a teljes műveleti sort.
    displayContainer.textContent = myArray.join(" ");
  }
}



// lefuttatandó függvény arra az esetre, ha az "=" gombot nyomjuk meg:

let evaluation = "";
function pressEqual() {
  myArray.push(calculationField.value);

  let tempArray = [...myArray];
  displayContainer.textContent = myArray.join(" ");
  evaluation = eval(tempArray.join(" "));

  calculationField.value = evaluation;
}

// Gondold át alaposan, hogy itt mit érdemes elvégezni! Milyen esetekkel találkozhatsz, mit kell megoldani, stb!

function pressClear() {
  displayContainer.textContent = "";
  myArray = [];
  calculationField.value = "";
}

// próba függvény, amelyet a "." gomb megnyomására kötöttünk be a html kódban
// ez csak egy példa ennek a módszernek az alkalmazására, élesben nem így használjuk majd
//function test(inputValue) {
//console.log(inputValue);
//}

// Eseményfigyelők, amelyek a gombok kattintásait figyelik és cselekszenek valamit:

btnNumber_zero.addEventListener("click", () => {
  pressButton("0");
});
btnNumber_1.addEventListener("click", () => {
  pressButton("1");
});
btnNumber_2.addEventListener("click", () => {
  pressButton("2");
});
btnNumber_3.addEventListener("click", () => {
  pressButton("3");
});
btnNumber_4.addEventListener("click", () => {
  pressButton("4");
});
btnNumber_5.addEventListener("click", () => {
  pressButton("5");
});
btnNumber_6.addEventListener("click", () => {
  pressButton("6");
});
btnNumber_7.addEventListener("click", () => {
  pressButton("7");
});
btnNumber_8.addEventListener("click", () => {
  pressButton("8");
});
btnNumber_9.addEventListener("click", () => {
  pressButton("9");
});

btnOperation_Add.addEventListener("click", () => {
  pressButton("+");
});
btnOperation_Sub.addEventListener("click", () => {
  pressButton("-");
});
btnOperation_Multi.addEventListener("click", () => {
  pressButton("*");
});
btnOperation_Div.addEventListener("click", () => {
  pressButton("÷");
});

btnPoint.addEventListener("click", () => {
  pressButton(".");
});

btnClear.addEventListener("click", pressClear);

// Eseményfigyelő az egyenlőség gombhoz.
// Ide szándékosan egy olyan külön függvényt készítettem (pressEqual), amelynek nincs paramétere.
// Látható, hogy az eseményfigyelőben két paraméter szerepel,
// - az első az esemény, amelyet figyelünk
// - a második pedig egy függvény neve, vagy meghatározása
// Mivel ennek a függvénynek nem kell paraméter, nem kell trükközzünk hogy kitehessük a ()-t, mert nem kell. Csak a nevét adjuk meg.
btnOperation_Equal.addEventListener("click", pressEqual);

/*
Készíthetsz az eseményfigyelőben is függvényt, amelyet akkor futtat le, amikor az esemény bekövetkezik,
de célszerűbb az előre definiált függvényt használni, mert az így újrahasznosul bármennyiszer.
Különösen most, hogy látjuk már, hogy a pressButton függvény mekkorára hízott. Egy ekkora függvényt itt nem érdemes megírni!
Példa arra, ha itt készíted el a függvényt:

    btnNumber_4.addEventListener('click', () => {  console.log('4')} )

*/
