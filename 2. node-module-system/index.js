//module.exports ->export
//require ->import


const firstmodule=require('./first-module')

console.log(firstmodule.add(10,20));
console.log(firstmodule.substract(10, 5));  
console.log(firstmodule.divide(10, 2));    

try{
    console.log('trying to didvide by zero');
    let result=firstmodule.divide(0,10)
    console.log(result);
} catch(error){

    console.log('caught an error',error.message);

}

