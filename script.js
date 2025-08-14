const display = document.getElementById("display");

function appendValue(value) {
    // جلوگیری از شروع ورودی با عملگر بجز "-" و "."
    const operators = ['+', '-', '*', '/', '%'];
    const current = display.value;
    if (
        operators.includes(value) && 
        (current === '' || operators.includes(current.slice(-1)))
    ) {
        return;
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        // تغییر نماد تقسیم و ضرب به نمادهای جاوااسکریپت
        let expression = display.value.replace(/÷/g, '/').replace(/×/g, '*');

        // جایگزینی درصد: فرض کنیم 10% = 0.1
        expression = expression.replace(/(\d+)%/g, '($1/100)');

        const result = eval(expression);
        display.value = result !== undefined ? result : '';
    } catch (e) {
        display.value = "خطا";
    }
}
