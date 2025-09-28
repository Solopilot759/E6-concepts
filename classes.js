// Class example
class Person {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    info(){
        return this.name + " is " + this.age + " years old.";
    }
}

let p1 = new Person("Solomon", 17);
console.log(p1.info());