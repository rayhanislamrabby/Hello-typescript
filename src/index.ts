// array

let arr: number[] = [12, 12, 121, 34, 34];

arr.push(550);

console.log(arr);

// objects

let user: { name: string; age: number; isStudent: boolean } = {
  name: "rabby",
  age: 21,
  isStudent: true,
};

console.log(user);

// normal function

function greet(name: string) {
  console.log("hello" + name);
}

greet(" Rabby");

const mutiple = (a: number, b: number) => {
  return a * b;
};

console.log(5 + 10);

// Arrow function

let fun = (name: string, age: number) => {
  console.log(`hello iam ${name} am boys ${age} !`);

  return ["Rabby", "rakib", "fahim"];
};

console.log(fun("Rabby", 21));

// objects function

let funn = (name: string, age: number) => {
  return { name: "Rabby", age: 21 };
};
let result = funn("Rabby", 21);

console.log(result, [0]);

// optional ? redonly

type user2 = { readonly name: string; age: number };

const user2 = {
  name: "Abir ",
  age: 21,
};

user2.age = 25;

console.log("hello", user2);

// eneric Identity Function

function identity<T>(value: T): T {
  return value;
}

console.log(identity<string>("Rabby"));
console.log(identity<number>(21));
console.log(identity<boolean>(true));
