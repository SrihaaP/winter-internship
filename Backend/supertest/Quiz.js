let x=12
// console.log(x++ + ++x);
// console.log(0==false)
// console.log(0===false)

// console.log('5'+2);
// console.log('5'-2);
// console.log('5'*2);

// const a={name:"user"}
// const b={name:"user"}
// console.log(a==b)
// console.log(a===b)

// console.log("hello"||"world");
// console.log(0||100);
// console.log(null && "javascript");
// console.log("React" && "Javascript");

console.log('A');
const test=async()=>{
    console.log('B');
    await Promise.resolve();
    console.log('c');
}
test()
console.log('D');
