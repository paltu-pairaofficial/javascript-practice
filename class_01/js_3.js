function makeAdder(n) {
    return function(num) {
        return n + num;
    };
}
const add5 = makeAdder(5);
console.log(add5(10));
