// Memunculkan string "Koda"
const we = {
  are: { the: { best: "Koda" } },
};
console.log(we.are.the.best);

//Memunculkan string "Hello World"
const hello = {
  world: "Hello World",
};
console.log(hello.world);

//memunculkan string "Tech Academy"
const obj = {
  hello: {
    str: [
      null,
      null,
      null,
      [
        null,
        [
          null,
          null,
          {
            man: [{ tech: { academy: "Tech Academy" } }],
          },
        ],
      ],
    ],
  },
};
console.log(obj.hello.str[3][1][2].man[0].tech.academy);

//memunculkan string "Apple"
const my = [
  {
    favourite: [
      null,
      null,
      null,
      {
        fruit: {
          is: "Apple",
        },
      },
    ],
  },
];
console.log(my[0].favourite[3].fruit.is);

//memunculkan number 32
const num = {
  first: [0, 30, 60],
  second: [1, 3, 2],
};
console.log(num.first[1] + num.second[2]);
