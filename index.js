// Q 1 ) 

function convert(string) {

    console.log(Number(string) + 7);

}
convert("123");

//---------------------------------------------

// Q2)

function check(y) {


    if (Boolean(y) == false) {

        console.log("Invalid");

    }
    else {
        console.log("True");

    }
}
check(0)

//-------------------------------------------------

// Q3)

for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue
    }
    console.log(i);

}

//---------------------------------------------------

// Q4)

function even(f) {
    console.log(f.filter(m => m % 2 == 0));

}
even([1, 2, 3, 4, 5, 6])
//----------------------------------------------------

// Q5)
function merge(h, z) {

    console.log([...h, ...z]);


}
merge([1, 2, 3], [4, 5, 6]);

//--------------------------------------------------

// Q6)

function week(g) {
    switch (g) {
        case 1:
            console.log("Sunday");
            break
        case 2:
            console.log("Monday");
            break

        case 3:
            console.log("Tuesday");
            break
        case 4:
            console.log("Wednesday");
            break
        case 5:
            console.log("Thursday");
            break
        case 6:
            console.log("Friday");
            break

        case 7:
            console.log("Saturday");
            break

        default:
            console.log("Error");

    }
}
week(2)

//----------------------------------------------

//Q7)
function lengths(d) {
    console.log(d.map(n => n.length))
}
lengths(["a", "ab", "abc"])

//----------------------------------------------

//   Q8)

function divisible(b) {
    if (b % 3 == 0 && b % 5 == 0) {
        console.log("Divisible by both");

    }
    else {
        console.log("invalid");

    }
}
divisible(60)

//-------------------------------------------

// Q9)

let s = (w) => {
    return w ** 2
}
console.log(s(5));

//--------------------------------------------

// Q10)


function person(person) {

    person = {
        name: person.name,
        age: person.age


    }
    console.log(person.name + " is " + person.age + " years old");

}

person({ name: 'John', age: 25 })

//------------------------------------------

// Q11)
function sum(n1, n2, n3, n4, n5) {


    console.log(n1 + n2 + n3 + n4 + n5);

}
sum(1, 2, 3, 4, 5)

//--------------------------------------------

// Q12)
function success(seconds) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, seconds * 1000);
    });
}
success(3).then(message => {
    console.log(message);
});


//--------------------------------------------

// Q13)

function max(arr) {


    console.log(Math.max(...arr));

}
max([1, 3, 7, 2, 4])

//------------------------------------------

// Q14) 
function object(person) {

    person = {
        name: person.name,
        age: person.age


    }
    console.log(Object.keys(person));

}

object({ name: 'John', age: 25 })


//-----------------------------------------

// Q15)

function bebo(statement) {
    console.log(statement.split(" "));

}
bebo("The quick brown fox")