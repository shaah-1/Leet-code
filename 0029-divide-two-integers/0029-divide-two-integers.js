var divide = function (dividend, divisor) {
    const retIsNegative = (dividend < 0) !== (divisor < 0);
    dividend = Math.abs(dividend);
    divisor = Math.abs(divisor);

    let ret = 0;

    while (divisor <= dividend) {
        let value = divisor;
        let multiple = 1;

        while (value + value <= dividend) {
            value += value;
            multiple += multiple;
        }

        dividend -= value;
        ret += multiple;
    }

    const result = retIsNegative ? -ret : ret;
    return Math.min(result, 2147483647);
};