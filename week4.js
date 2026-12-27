addWeek({
id: 4, title: "คำสั่งควบคุม", sub: "if, else, switch, while, do-while, for, break, continue",
sections: [
 { h: "if / else if / else", p: ["`0` คือเท็จ ค่าอื่นคือจริง วงเล็บรอบเงื่อนไขจำเป็น", "ไม่ใส่ `{ }` จะมีแค่ **คำสั่งเดียว** ที่อยู่ใน if การย่อหน้าไม่มีผล", "C ไม่มี `elif` ให้เขียน `else if` และเงื่อนไขแรกที่จริงชนะ"],
   code: String.raw`if (marks >= 80)      printf("A\n");
else if (marks >= 70) printf("B\n");
else                  printf("F\n");` },
 { h: "Dangling else", p: ["`else` จับคู่กับ `if` ที่ **ใกล้ที่สุด** ซ้อน if เมื่อไรให้ใส่ `{ }`"], code: "if (a > 0) {\n    if (b > 0) printf(\"both\");\n} else {\n    printf(\"a is not positive\");\n}" },
 { h: "?:", p: ["ให้ **ค่า** กลับมา ส่วน if-else ใช้สั่งงาน"], code: "interest = (balance > 5000) ? balance*0.2 : balance*0.1;" },
 { h: "switch", p: ["ใช้กับค่า `int` หรือ `char` แต่ละ `case` ต้องเป็นค่าคงที่", "ไม่มี `break` จะ **ไหลต่อ** ไป case ถัดไป (ใช้รวมหลาย case ได้)"],
   code: String.raw`switch (choice) {
case 'g':
case 'G': printf("GREEN\n"); break;
case 'R': printf("RED\n");   break;
default:  printf("Invalid\n");
}` },
 { h: "Loop 3 แบบ", table: [["แบบ", "ตรวจเงื่อนไข", "ใช้เมื่อ"], ["`while`", "ก่อนทำ (อาจ 0 รอบ)", "ไม่รู้จำนวนรอบ"], ["`do { } while ();`", "หลังทำ (อย่างน้อย 1 รอบ)", "ต้องทำก่อนค่อยถาม"], ["`for`", "ก่อนทำ", "รู้จำนวนรอบ"]],
   p: ["loop แบบนับต้องมี 4 อย่าง: ตัวนับ, ค่าเริ่ม, เงื่อนไข, การเปลี่ยนค่า", "คุม loop ได้ 3 แบบ: **counter** (นับรอบ), **condition**, **sentinel** (ค่าหยุด เช่น -1)", "ลำดับของ `for (เริ่ม; ตรวจ; เปลี่ยน)`: เริ่มครั้งเดียว → ตรวจ → ตัวลูป → เปลี่ยน → ตรวจ ..."],
   code: "scanf(\"%lf\", &next);          // อ่านก่อนลูป\nwhile (next != -1.0) {\n    if (next > max) max = next;\n    scanf(\"%lf\", &next);      // และอ่านท้ายลูป\n}" },
 { h: "break และ continue", table: [["คำสั่ง", "ผล"], ["`break`", "ออกจาก loop (หรือ switch) ทันที"], ["`continue`", "ข้ามส่วนที่เหลือของรอบนี้ ใน `for` ยังทำ `i++` ก่อนตรวจ"]] },
 { h: "Loop ซ้อน", p: ["ลูปในพิมพ์ 1 แถว ลูปนอกนับแถว"], code: String.raw`for (row = 1; row <= 5; row++) {
    for (col = 1; col <= row; col++)
        printf("* ");
    printf("\n");
}` },
 { h: "อัลกอริทึมที่ต้องเขียนได้", p: ["**จำนวนเฉพาะ:** ลองหารถึง `i * i <= n` พอ เพราะตัวหารมาเป็นคู่", "**ผลรวมหลัก:** `n % 10` ได้หลักท้าย, `n / 10` ตัดหลักท้าย", "**ฐานสอง:** เศษจาก `% 2` ออกมา **กลับหลัง** ต้องพิมพ์จากกำลังสองตัวใหญ่สุด"],
   code: String.raw`int isPrime = (n >= 2);
for (int i = 2; i * i <= n; i++)
    if (n % i == 0) { isPrime = 0; break; }

// GCD (Euclid)
while (b % a != 0) { temp = b % a; b = a; a = temp; }
// คำตอบคือ a` }
],
traps: ["`;` หลัง `for (...)` ทำให้ตัวลูปว่าง", "ลืมเปลี่ยนตัวนับ = วนไม่จบ", "ลืม `break` ใน switch", "`do-while` ต้องมี `;` หลัง `while (...)`", "`exit;` ไม่ได้ออกจากโปรแกรม ต้อง `exit(0);` (จาก `stdlib.h`)", "off by one: เช็ก `<` กับ `<=` ด้วยค่าทดสอบเล็ก ๆ"],
cheat: [["`for(i=0;i<n;i++)`", "วน n รอบ"], ["`do{}while(c);`", "ทำอย่างน้อย 1 รอบ"], ["`break` / `continue`", "ออกจากลูป / ข้ามรอบ"], ["`i*i <= n`", "ขอบเขตตรวจจำนวนเฉพาะ"], ["`n%10`, `n/10`", "แยกหลัก"]],
traces: [
 { title: "for: factorial ของ 4", code: String.raw`#include <stdio.h>
int main(void)
{
    int fact = 1, i, n = 4;
    for (i = 1; i <= n; i++)
        fact = fact * i;
    printf("%d\n", fact);
    return 0;
}`, run(step) { let fact = 1, i = "?"; const n = 4; step(4, { n, i, fact }, "เตรียมตัวแปร");
   for (i = 1; i <= n; i++) { step(5, { n, i, fact }, i + " <= 4 จริง เข้าลูป"); fact *= i; step(6, { n, i, fact }, "คูณด้วย " + i); }
   step(5, { n, i, fact }, "5 <= 4 เท็จ ออกจากลูป"); step(7, { n, i, fact }, "พิมพ์", fact + "\n"); } },
 { title: "while: ผลรวมหลักของ 472", code: String.raw`#include <stdio.h>
int main(void)
{
    int n = 472, sum = 0;
    while (n != 0) {
        sum = sum + n % 10;
        n = n / 10;
    }
    printf("%d\n", sum);
    return 0;
}`, run(step) { let n = 472, sum = 0; step(4, { n, sum }, "เริ่มต้น");
   while (n !== 0) { step(5, { n, sum }, n + " != 0 เข้าลูป"); const d = n % 10; sum += d; step(6, { n, sum }, "บวกหลักท้าย " + d); n = Math.floor(n / 10); step(7, { n, sum }, "ตัดหลักท้ายออก"); }
   step(5, { n, sum }, "n เป็น 0 ออกจากลูป"); step(9, { n, sum }, "พิมพ์", sum + "\n"); } }
],
quiz: [
 { q: "พิมพ์อะไร", code: "int x = 0; if (x = 0) printf(\"zero\"); else printf(\"not zero\");", options: ["not zero", "zero", "ไม่พิมพ์เลย", "compile ไม่ผ่าน"], why: "ค่าของ x = 0 คือ 0 = เท็จ" },
 { q: "พิมพ์อะไร", code: "int k = 2; switch (k) { case 1: printf(\"A\"); case 2: printf(\"B\"); case 3: printf(\"C\"); break; default: printf(\"D\"); }", options: ["BC", "B", "BCD", "D"], why: "ไม่มี break หลัง B จึงไหลไป C" },
 { q: "พิมพ์ x กี่ตัว", code: "int n = 10; do { printf(\"x\"); } while (n < 5);", options: ["1", "0", "5", "10"], why: "do-while ทำก่อนตรวจ" },
 { q: "count เป็นเท่าไร", code: "int i, count = 0; for (i = 0; i < 10; i += 3) count++; printf(\"%d\", count);", options: ["4", "3", "9", "10"], why: "i = 0, 3, 6, 9" },
 { q: "พิมพ์อะไร", code: "int i, fact = 1; for (i = 1; i <= 10; i++); fact = fact * i; printf(\"%d\", fact);", options: ["11", "3628800", "10", "1"], why: "; ทำให้ลูปว่าง จบที่ i = 11 แล้วคูณครั้งเดียว" },
 { q: "พิมพ์อะไร", code: "for (int i = 1; i <= 7; i++) { if (i % 3 == 0) continue; printf(\"%d \", i); }", options: ["1 2 4 5 7 ", "1 2 ", "3 6 ", "1 2 3 4 5 6 7 "], why: "continue ข้าม 3 กับ 6" },
 { q: "ตรวจจำนวนเฉพาะแบบ `i = 3; i < sqrt(n); i += 2` ตอบผิดกับ n ใด", options: ["49", "15", "21", "27"], why: "7 < 7 เป็นเท็จ จึงไม่ได้ลองหารด้วย 7" },
 { q: "a = 5, b = -7 พิมพ์อะไร", code: "int a = 5, b = -7; if (a > 0) if (b > 0) printf(\"P\"); else printf(\"Q\");", options: ["Q", "P", "PQ", "ไม่พิมพ์เลย"], why: "else เป็นของ if (b > 0) ที่ใกล้ที่สุด" },
 { q: "`while (1)` คืออะไร", options: ["ลูปไม่รู้จบ จนกว่าจะ break", "ลูปที่ทำงานเพียงหนึ่งรอบ", "ลูปที่ไม่ทำงานเลยสักรอบ", "คำสั่งผิด คอมไพล์ไม่ผ่าน"], why: "1 เป็นจริงเสมอ" },
 { q: "`for (i = 1; i <= n; i++)` ส่วน `i++` ทำเมื่อไร", options: ["หลังจบตัวลูปแต่ละรอบ", "ก่อนเข้าตัวลูปรอบแรก", "ก่อนตรวจเงื่อนไขครั้งแรก", "ครั้งเดียวตอนออกจากลูป"], why: "เริ่ม → ตรวจ → ตัวลูป → เปลี่ยน" }
],
challenges: [
 { title: "เครื่องคิดเลข", task: "อ่าน `a op b` รองรับ `+ - * / %` และกันหารด้วย 0 (พิมพ์ `error`)", input: "17 % 5", output: "2", hint: "`scanf(\"%d %c %d\")` แล้ว `switch (op)`", solution: String.raw`#include <stdio.h>
int main(void)
{
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);
    if ((op == '/' || op == '%') && b == 0) {
        printf("error\n");
        return 0;
    }
    switch (op) {
    case '+': printf("%d\n", a + b); break;
    case '-': printf("%d\n", a - b); break;
    case '*': printf("%d\n", a * b); break;
    case '/': printf("%d\n", a / b); break;
    case '%': printf("%d\n", a % b); break;
    default:  printf("error\n");
    }
    return 0;
}` },
 { title: "สามเหลี่ยมกลับหัว", task: "อ่านจำนวนแถว พิมพ์สามเหลี่ยมดาวกลับหัว", input: "4", output: "****\n***\n**\n*", hint: "ลูปนอกนับถอยจาก n ลงมา 1", solution: String.raw`#include <stdio.h>
int main(void)
{
    int n;
    scanf("%d", &n);
    for (int row = n; row >= 1; row--) {
        for (int col = 1; col <= row; col++)
            printf("*");
        printf("\n");
    }
    return 0;
}` },
 { title: "นับจำนวนเฉพาะ", task: "นับจำนวนเฉพาะตั้งแต่ 2 ถึง n", input: "100", output: "25", hint: "เอาโค้ดตรวจจำนวนเฉพาะใส่ในลูปนอก และรีเซ็ต flag ทุกรอบ", solution: String.raw`#include <stdio.h>
int main(void)
{
    int n, count = 0;
    scanf("%d", &n);
    for (int k = 2; k <= n; k++) {
        int isPrime = 1;
        for (int i = 2; i * i <= k; i++)
            if (k % i == 0) { isPrime = 0; break; }
        count += isPrime;
    }
    printf("%d\n", count);
    return 0;
}` },
 { title: "หา ห.ร.ม.", task: "อ่าน 2 จำนวนบวก หา GCD", input: "12 45", output: "3", hint: "วนขณะ `b != 0`: `t = a % b; a = b; b = t;`", solution: String.raw`#include <stdio.h>
int main(void)
{
    int a, b;
    scanf("%d %d", &a, &b);
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    printf("%d\n", a);
    return 0;
}` }
]});
