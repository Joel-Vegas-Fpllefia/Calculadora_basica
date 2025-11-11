console.log("HOLA")
const btnSumar = document.querySelector("button") // Cogemos el boton
btnSumar.addEventListener("click", sumar)   // añadimos evento al boton la cual llama a la funcion sumar
const divMain = document.querySelector("#resultado")

function sumar(){
    console.log("Sumando ....")
    console.log(parseInt(document.querySelector("#num1").value) + parseInt(document.querySelector("#num2").value)) 

    divMain.innerHTML = `<p> ${parseInt(document.querySelector("#num1").value) + parseInt(document.querySelector("#num2").value)}"</p>`   
    resetNumber()
}

function    resetNumber(){
    document.querySelector("#num1").value = null
    document.querySelector("#num2").value = null
}

const btnMultiply = document.querySelector("#tableMultiply > button");
btnMultiply.addEventListener("click", multyplay)

function multyplay(){
    const addTable = document.querySelector("#table")
    addTable.innerHTML =  `<table> </table>` 

    let numberMulti = parseInt(document.querySelector("#numberMultiply").value)
    console.log(numberMulti)
    
    let table = "" 

    if (validateNumber(numberMulti)){
         table  += 
            `
                <td> 
                    <th> El numero no puede ser mas grande q 10 ni mas pequeño que 0  </th>
                </td>
                
            `
        document.querySelector("#numberMultiply").value = null
    }
    else{
        for (i = 0; i <= 10; i ++){
            res = numberMulti * i
            table  += 
            `
                <td> 
                    <th> ${numberMulti} * ${i} = ${res} </th>                
                </td>
            `
        } 
    }
    addTable.innerHTML  += `<table>`+ table + `</table>`
}

function validateNumber(number){
    if (number > 10  || number < 0){ return true}
    else{return false}
}
