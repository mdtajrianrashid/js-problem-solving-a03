// Problem - 01  Divide the Asset

var area = 800;

var EachSonGet = area / 2;

console.log(EachSonGet);



// Problem - 02  Cycle or  Laptop

var money = 10000;

if(money>=25000){
    console.log('Laptop');
}
else if(money>=10000){
    console.log('Cycle');
}
else{console.log('Chocolate')}



// Problem 03 - Medicine Planner

var lastDay = 30 ;

for(var Day = 1; Day <= lastDay; Day++){
    if(Day % 3 === 0){
        console.log(Day, '- medicine');
    }
    else{console.log(Day, '- rest')}
}



// Problem 04 - Delete / Store

var fileName= "pdfData.jpg";

if(fileName[0] === '#'){
    console.log('Store');
}
else if(fileName.endsWith('.pdf')){
    console.log('Store');
}
else if(fileName.endsWith('.docx')){
    console.log('Store');
}
else{console.log('Delete')}



// Problem 05 - PH Email Generator

var student= { name: "jhankar" , roll: 1014 ,department: "cse" };

var Email = student.name + student.roll + '.' + student.department + '@ph.ac.bd';

console.log(Email);



// Problem 06 :  Current Salary ( Challenge Problem )

var experience = 30;
var startingSalary = 45000;
var CurrentSalary = startingSalary

for(var Year = 1; Year <=experience; Year++){
    var increase =  CurrentSalary * 0.05;
    CurrentSalary = CurrentSalary + increase;
}
console.log(CurrentSalary.toFixed(2));