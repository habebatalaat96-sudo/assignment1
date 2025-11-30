// Q 10 )


const person = {
    name: 'John', 
    age: 25}

    function extract (person){
        console.log(person.name + " is " + person.age + " years old");
        
    }

    extract(person)



// Q 11 )

function sum (...x){
    console.log(x.reduce((total , elm)=>{
        return total + elm
    }))
}
sum(1,2,3,4,5)