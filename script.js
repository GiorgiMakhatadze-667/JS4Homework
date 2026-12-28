//11111111111111111111111111111111111111111111111111111111111111111111111111
console.warn("ნომერი 1")//მას ამეებით რომ გამოვყო კონსოლში??:)

let students = ["Ana", "Nika", "Gio", "Luka", "Mariam", "Saba"];
let scores = [95, 43, 78, 30, 88, 51];

let passed = []
let failed = []

let passedNum = 0
let failedNum = 0

for (let i = 0; i < students.length; i++) {
    console.log(students[i] + " - " + scores[i])

    if (scores[i] >= 51) {
        passed.push(students[i])
        passedNum++;
    } else {
        failed.push(students[i])
        failedNum++
    }
}

console.log("ჩაბარებული სტუდენტები", passed)
console.log("ჩაჭრილი სტუდენტები", failed)

console.log("ჩაბარებულების რაოდენობა", passedNum)
console.log("ჩაჭრილების რაოდენობა", failedNum)






console.warn("ნომერი 2")
//222222222222222222222222222222222222222222222222222222222222222222222

let products = ["Laptop", "Phone", "Mouse", "Keyboard", "Monitor"];

console.log(products.includes("phone"))

products.pop()
console.log(products)

products.push("tablet")
console.log(products)

products.shift()
console.log(products)

products.unshift("camera")
console.log(products)


let firstThree = products.slice(0, 3)
console.log(firstThree)


let newProducts = products.concat(["Headphones", "Charger"])

console.log(newProducts)

let finalString = newProducts.join(" - ");

console.log(finalString);




console.warn("ნომერი 3")
//333333333333333333333333333333333333333333333333333333333333333333333333333


let numbers = [12, -5, 0, 23, -8, 15, 4, -2, 30];

let positiveNumbers = []
let negativeNumbers = []
let zeroNumbers = []

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
        positiveNumbers.push(numbers[i])
    } else if (numbers[i] < 0) {
        negativeNumbers.push(numbers[i])
    } else {
        zeroNumbers.push(numbers[i])
    }
}

console.log(positiveNumbers)
console.log(negativeNumbers)
console.log(zeroNumbers)

console.log(positiveNumbers.length)
console.log(negativeNumbers.length)
console.log(zeroNumbers.length)

let doubledNumbers = []

for (let i = 0; i < positiveNumbers.length; i++) {
    doubledNumbers.push(positiveNumbers[i] * 2)
}

console.log(doubledNumbers)





console.warn("ნომერი 4")
//444444444444444444444444444444444444444444444444444444444444444

let names = ["Ana", "Nika", "Gio", "Anastasia", "Luka", "Anano"];

let newNames = []

for (let i = 0; i < names.length; i++) {
    if (names[i].includes("Ana")) {
        newNames.push(names[i])
    }
}

console.log(newNames)

console.log(newNames.length)

let namesString = newNames.join(", ")

console.log(namesString)

console.log(newNames.includes("Nika"))






console.warn("ნომერი 5")
//55555555555555555555555555555555555555555555555555555555555555555

let numeros = [10, 20, 30, 40, 50, 60];
console.log(numeros)

numeros.splice(2, 2, 35,45)
console.log(numeros)

let modified = numeros.slice(0, 3)
console.log(modified)

let dimodified = modified.concat([100, 200])
console.log(dimodified)

let NewestArr = dimodified.join(" | ")
console.log(NewestArr)


//console.log(numeros)------------ეს უბრალოდ მოცემული ერეია
//console.log(numeros)------------(მეორე), აქ მთლიანად ერეი არ შეცვლილა, უბრალოდ splice-ის საშუალებით შუა ორი წევრი ჩავანაცვლე მოცემული 35-ით და 45-ით
//console.log(modified)-----------ეს ახალი ერეია ბოლო სამი წევრი მოვჭერი, და დარჩენილი გამოვიტანე(უფრო სწორი იქნება პირველი სამი მოვჭერი და ეგენი გამოვიტანე)
//console.log(dimodified)---------modified-ს დავუმატე 100 და 200, ახალი ერეია
//console.log(NewestArr)----------ესეც ახალ მონაცემად ითვლება, dimodified array სტრინგად გადავაქციე და წევრებს შორის სიმბოლო ჩავამატე.