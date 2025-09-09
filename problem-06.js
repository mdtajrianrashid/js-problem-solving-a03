// Problem 06 :  Current Salary ( Challenge Problem )

var experience = 30;
var startingSalary = 45000;
var CurrentSalary = startingSalary

for(var Year = 1; Year <=experience; Year++){
    var increase =  CurrentSalary * 0.05;
    CurrentSalary = CurrentSalary + increase;
}
console.log(CurrentSalary.toFixed(2));