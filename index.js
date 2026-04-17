
/* ************************************************************** */
/* Ejercicios de Estructuras Repetitivas en JavaScript */
/* ************************************************************** */

/* Ejercicio 1: for clásico
Utiliza un for para mostrar por consola los números del 1 al 5. */

for (let i = 1; i <= 5; i++) {
    console.log(i);
}
       
/* Ejercicio 2: while
Usa un while para mostrar por consola los números del 5 al 1 (en orden descendente). */

let n = 5;
while (n >= 1) {
    console.log(n);
    n--;
}
      
/* Ejercicio 3: do...while
Usa un do...while para mostrar por consola los números del 1 al 3. */

let x = 1;
do {
    console.log(x);
    x++;
} while (x <= 3);
      
/* Ejercicio 4: Recorrer un array con for...of
Crea un array animales con "perro", "gato" y "loro".Usa for...of para mostrar cada animal por consola. */

let animalesA = ["perro", "gato", "loro"];
for (let animal of animalesA) {
    console.log(animal);
}
       
/* ************************************************************** */
/* Ejercicios de Arrays en JavaScript */
/* ************************************************************** */

/* Ejercicio 1: Acceder y modificar elementos
Crea un array llamado frutas con los valores "manzana", "banana" y "pera". Cambia el valor "banana" por "naranja" y muestra el array por consola. */

let frutas = ["manzana", "banana", "pera"];
frutas[1] = "naranja";
console.log(frutas); 

/* Ejercicio 2: Métodos push y pop
Crea un array numeros con los valores 1, 2 y 3. Agrega el número 4 al final y luego elimina el último elemento. Muestra el array final por consola. */

let numeros = [1, 2, 3];
numeros.push(4);
numeros.pop();
console.log(numeros); 

/* Ejercicio 3: Concatenar arrays
Crea dos arrays: animales1 con "perro" y "gato", y animales2 con "loro" y "pez". Une ambos arrays en uno solo llamado animales y muéstralo por consola. */

let animales1 = ["perro", "gato"];
let animales2 = ["loro", "pez"];
let animales = animales1.concat(animales2);
console.log(animales);

/* Ejercicio 4: Dar vuelta un array
Crea un array numeros con los valores 1, 2, 3, 4, 5. Usa un método para invertir el orden de los elementos y muestra el resultado por consola. */

let numerosA = [1, 2, 3, 4, 5];
numerosA.reverse();
console.log(numerosA); 

/* Ejercicio 5: Extraer una parte de un array
Crea un array colores con "rojo", "verde", "azul", "amarillo", "violeta". Usa slice para obtener un nuevo array con los elementos del índice 1 al 3 (sin incluir el 3) y muéstralo por consola. */

let colores = ["rojo", "verde", "azul", "amarillo", "violeta"];
let seleccion = colores.slice(1, 3);
console.log(seleccion); 

/* Ejercicio 6: Recorrer un array y crear uno nuevo
Crea un array edades con los valores 10, 15, 20, 25. Usa map para crear un nuevo array llamado mayores que contenga true si la edad es mayor o igual a 18, y false si no. Muestra el resultado por consola. */

let edades = [10, 15, 20, 25];
let mayores = edades.map(e => e >= 18);
console.log(mayores); 

/* Ejercicio 7: mostrar el doble de cada elemento de un array (forEach)
Crea un array numeros con los valores 2, 4, 6, 8. Usa forEach para mostrar el doble de cada número por consola. */

let numerosF = [2, 4, 6, 8];
numerosF.forEach(function(num) {
    console.log(num * 2);
});


/* ************************************************************** */
/* Ejercicios de Objetos en JavaScript */
/* ************************************************************** */

/* Ejercicio 1: Acceder a propiedades de un objeto
Crea un objeto llamado auto con las propiedades marca, modelo y año. Muestra por consola el modelo del auto. */

const auto = {
    marca: "chevrolet",
    modelo: "safira",
    año: 2017
};
console.log(auto.modelo);

/* Ejercicio 2: Modificar propiedades de un objeto
Crea un objeto persona con las propiedades nombre y edad. Cambia el valor de la edad y agrega una nueva propiedad profesion. */

let persona = {
    nombre: "lucas",
    edad: 22
};
persona.edad = 24;
persona.profesion = "programador";
console.log(persona);
        

/* Ejercicio 3: Destructuring de objetos
Dado el siguiente objeto libro, usa destructuring para extraer las propiedades titulo y autor en variables independientes. */

const libro = {
    titulo: "Orgullo y prejuicio",
    autor: "Jane Austen",
    año: 1813
};
const { titulo, autor } = libro;
console.log(titulo); 
console.log(autor);  


/* Ejercicio 4: Array de objetos
Crea un array llamado alumnos que contenga tres objetos, cada uno con las propiedades nombre y nota. Muestra por consola el nombre del alumno con la nota más alta. */

const alumnos = [
    { nombre: "Lucas", nota: 8 },
    { nombre: "Jesus", nota: 10 },
    { nombre: "Juan", nota: 9 }
];
let mejor = alumnos[0];
for (let alumno of alumnos) {
    if (alumno.nota > mejor.nota) {
        mejor = alumno;
    }
}
console.log(mejor.nombre);
