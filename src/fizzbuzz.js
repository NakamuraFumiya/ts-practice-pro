fizzBuzzOfOneline();
// 1~100までの数値に対してFizzBuzzの出力を行う
function fizzBuzz() {
    for (var i = 1; i <= 100; i++) {
        if (i % 15 === 0) {
            console.log('FizzBuzz');
        }
        else if (i % 5 === 0) {
            console.log('Buzz');
        }
        else if (i % 3 === 0) {
            console.log('Fizz');
        }
        else {
            console.log(i);
        }
    }
}
function fizzBuzzOfOneline() {
    var res = '';
    for (var i = 1; i <= 100; i++) {
        if (i > 1) {
            res += ' ';
        }
        if (i % 3 === 0 && i % 5 === 0) {
            res += 'FizzBuzz';
        }
        else if (i % 3 === 0) {
            res += 'Fizz';
        }
        else if (i % 3 === 0) {
            res += 'Buzz';
        }
        else {
            res += String(i);
        }
    }
    console.log(res);
}
