//let firstName = prompt("Digite seu primeiro nome");
//let greeting = "Bom dia ";

//let friends = ["Alanzoka", "Souzones", "Douglassola", "Mago Davy Jones"];
//let lastName = prompt("Digite seu ultimo nome");
//let age = parseInt(prompt("Digite sua idade"));
//const age2 = 2;

//document.getElementById("greeting").innerHTML = greeting +firstName;

//age = age + age2;

//let celsius = parseFloat(prompt("Digite a temperatura em Celsius: "));
//let fahrenheit = celsius * 1.8 + 32;

//alert("A temperatura em Fahrenheit é: " + fahrenheit.toFixed(2));

//console.log(resultado);

/*
let idade = 0;
let temTitulo = false;

idade = parseInt(prompt("Digite sua idade: "));
temTitulo = confirm("Você tem titulo de eleitor?");

if (idade >= 18 && temTitulo)
{
    alert("Você pode votar!");
}
else if(idade >= 18 && !temTitulo)
{
    alert("Você não pode votar!");
}
else
{
    alert("Você não tem idade para votar!");
}
*/ 
/*
let colorList = [];

for (let i = 1; i <= 3; i++)
{
    let userColor = prompt(("Digite a cor: "));
    colorList.push(userColor);
}
document.getElementById("listaCores").innerHTML = colorList;
*/

let friends = ["Alanzoka", "Souzones", "Douglassola", "Mago Davy Jones", "VoidAppend"];
let numberList = document.getElementById("itemList");

for (let i = 0; i < 5; i++)
{
    let listItem = document.createElement("li");
    listItem.textContent = friends[i];
    numberList.appendChild(listItem);
}

function changeColor()
{
    let trocarCor = document.getElementById("changeColor");
    trocarCor.style.color = "red";
}
function changeBackgroundColor()
{
    let colors = ['red', 'green', 'blue', 'yellow', 'orange', 'black', 'gray'];
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}