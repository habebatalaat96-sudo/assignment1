
var createCounter = function(init) {


    let number = init
    return{

           increment:function(){

            number+=1
           return number            
    } ,

    decrement:function(){

        number-=1
 
        return number
    },

    reset:function(){

        number = init
        return number

    }
   }
    
};

// case 1 )

const counter = createCounter(5)
console.log(counter.increment()); 
console.log(counter.reset());     
console.log(counter.decrement()); 



// case 2 )

const Counters = createCounter(0)
console.log(Counters.increment()); 
console.log(Counters.increment()); 
console.log(Counters.decrement()); 
console.log(Counters.reset());     
console.log(Counters.reset());     

