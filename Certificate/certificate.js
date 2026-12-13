const username=document.querySelector("#username")
const roman=document.querySelector("#roman")
const num1=document.querySelector("#num1")
const num2=document.querySelector("#num2")
const num3=document.querySelector("#num3")
const result=document.querySelector("#result")
const certificate = document.querySelector("#certificate")

result.addEventListener("click",()=>{
    let studentName = username.value.trim()
    let studentClass = roman.value.trim()

    if (studentName === "") {
        alert("Please enter your name!")
        return
    }

    if (studentClass === "") {
        alert("Please enter you Class!")
        return
    }

    if (num1.value === "" || num2.value === "" || num3.value === "") {
    alert("Please enter all subject marks!")
    return
    }

    let physics = Number(num1.value)
    let chemistry = Number(num2.value)
    let math = Number(num3.value)

    if (
    physics < 0 || physics > 100 ||
    chemistry < 0 || chemistry > 100 ||
    math < 0 || math > 100
    ) {
        alert("Please enter valid marks between 0 and 100!")
        return
    }

    let total=physics+chemistry+math
    let percentage=(total/300)*100

    let grade
    if (percentage>80 && percentage<=100){
        grade="A"
    }else if(percentage>60 && percentage<=80){
        grade="B"
    }else if(percentage>40 && percentage<=60){
        grade="C"
    }else if(percentage>=0 && percentage<=40){
        grade="Fail"
    }else{
        grade="Enter the valid number"
    }

    certificate.innerHTML = `
        <h2>Student Certificate</h2>
        <p><strong>Name:</strong> ${studentName}</p>
        <p><strong>Class:</strong> ${studentClass}</p>
        <p><strong>Physics:</strong> ${physics}</p>
        <p><strong>Chemistry:</strong> ${chemistry}</p>
        <p><strong>Math:</strong> ${math}</p>
        <p><strong>Total:</strong> ${total}/300</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p><strong>Grade:</strong> ${grade}</p>
    `;
});

