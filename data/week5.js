addWeek({
id: 5, title: "อาเรย์", sub: "หลายค่าในชื่อเดียว: ประกาศ, เติมค่า, วนลูป, ตาราง 2 มิติ",
sections: [
 { h: "อาเรย์คืออะไร", p: ["กล่องชนิดเดียวกันเรียงติดกันภายใต้ชื่อเดียว `int x[10];`", "**n ช่อง ใช้ index 0 ถึง n-1** และ index เป็นนิพจน์จำนวนเต็มได้"],
   table: [["เรื่อง", "Python list", "C array"], ["ขนาด", "โตได้", "คงที่หลังประกาศ"], ["ชนิด", "ปนได้", "ชนิดเดียว"], ["index เกิน", "IndexError", "ไม่ตรวจ"], ["ความยาว", "`len(a)`", "จำ n เอง หรือ `sizeof`"]] },
 { h: "ในหน่วยความจำ", p: ["`a[i]` อยู่ที่ จุดเริ่ม + i × ขนาดของชนิด", "ชื่ออาเรย์เมื่อพิมพ์ด้วย `%p` ได้ที่อยู่ของ `a[0]`"] },
 { h: "ค่าเริ่มต้น", table: [["เขียน", "ได้"], ["`int a[5];` (ใน main)", "ค่าขยะ"], ["`int a[5] = {7, 3};`", "7 3 0 0 0"], ["`int a[] = {1, 2, 3};`", "ขนาด 3"], ["`int a[] = {[0]=5, [8]=1};`", "ขนาด 9 ที่เหลือ 0"]] },
 { h: "ทำทีละช่องเสมอ", code: "for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\nfor (int i = 0; i < n; i++) b[i] = a[i];          // คัดลอก\nfor (int i = n - 1; i >= 0; i--) printf(\"%d \", a[i]);  // พิมพ์ถอยหลัง" },
 { h: "แพตเทิร์นสำคัญ", code: "int min = a[0];                  // ไม่ใช่ 99999\nfor (int i = 1; i < n; i++)\n    if (a[i] < min) min = a[i];\n\ndouble avg = (double) sum / n;   // ต้อง cast\n\n// อาเรย์คู่ขนาน (GPA)\ngp_sum   += grade[i] * cred[i];\ncred_sum += cred[i];" },
 { h: "ขอบเขต, sizeof, VLA", p: ["C **ไม่ตรวจขอบเขต** เขียนเกินคือ undefined behavior อาจทับตัวแปรอื่นโดยไม่มีคำเตือน", "VLA (C99) กำหนดขนาดตอนรันได้ ต้องมากกว่า 0 และเปลี่ยนขนาดไม่ได้"],
   code: "int n = sizeof(a) / sizeof(a[0]);   // ใช้ตรงที่ประกาศอาเรย์" },
 { h: "อาเรย์ 2 มิติ", p: ["`g[row][col]` เก็บแบบ **row-major** (หมดแถว 0 แล้วต่อแถว 1)", "ละได้เฉพาะขนาดแรก: `int a[][3]` ได้, `int a[2][]` ไม่ได้", "3 มิติคือเพิ่ม `[ ]` อีกชั้น เช่น `[row][col][rgb]`"],
   code: String.raw`for (int i = 0; i < 3; i++) {
    int total = 0;                 // รีเซ็ตทุกแถว
    for (int j = 0; j < 4; j++)
        total += score[i][j];
    printf("Student %d: %d\n", i + 1, total);
}` }
],
traps: ["`i <= n` เกินขอบ ต้อง `i < n`", "`a = b` compile ไม่ผ่าน และ `a == b` เทียบที่อยู่", "ลืม `&` ตอน `scanf(\"%d\", &a[i])`", "`sum / n` เมื่อเป็น int ทั้งคู่จะตัดเศษ", "ลืมรีเซ็ตผลรวมแต่ละแถว"],
cheat: [["`0 .. n-1`", "ช่วง index"], ["`= {0}`", "ล้างทุกช่องเป็น 0"], ["`sizeof(a)/sizeof(a[0])`", "จำนวนช่อง"], ["`min = a[0]`", "ค่าเริ่มหา min/max"], ["row-major", "`g[i][j]` = ตัวที่ i×คอลัมน์+j"]],
traces: [
 { title: "หาค่าน้อยสุด", code: String.raw`#include <stdio.h>
int main(void)
{
    int a[6] = {7, 3, 9, 1, 8, 4};
    int min = a[0];
    for (int i = 1; i < 6; i++)
        if (a[i] < min)
            min = a[i];
    printf("%d\n", min);
    return 0;
}`, run(step) { const a = [7, 3, 9, 1, 8, 4]; step(4, { a }, "สร้างอาเรย์"); let min = a[0]; step(5, { min, a }, "เริ่มด้วย a[0]");
   for (let i = 1; i < 6; i++) { const yes = a[i] < min; step(7, { i, min, a }, a[i] + " < " + min + " ? " + (yes ? "จริง" : "เท็จ")); if (yes) { min = a[i]; step(8, { i, min, a }, "เปลี่ยน min"); } }
   step(9, { min, a }, "พิมพ์", min + "\n"); } },
 { title: "คัดลอกอาเรย์ทีละช่อง", code: String.raw`#include <stdio.h>
int main(void)
{
    int b[4] = {8, 3, 6, 1};
    int a[4] = {0};
    for (int j = 0; j < 4; j++)
        a[j] = b[j];
    for (int j = 0; j < 4; j++)
        printf("%d ", a[j]);
    return 0;
}`, run(step) { const b = [8, 3, 6, 1], a = [0, 0, 0, 0]; step(5, { b, a }, "b มีค่า ส่วน a เป็น 0 ทั้งหมด");
   for (let j = 0; j < 4; j++) { a[j] = b[j]; step(7, { j, b, a }, "a[" + j + "] = b[" + j + "]"); }
   for (let j = 0; j < 4; j++) step(9, { j, b, a }, "พิมพ์ a[" + j + "]", a[j] + " "); } }
],
quiz: [
 { q: "`int a[5];` ข้อใดจริง", options: ["มี int 5 ช่อง คือ a[0] ถึง a[4]", "เขียน a[5] แล้วอาเรย์จะขยายให้", "เก็บ int ปนกับ float ได้ในก้อนเดียว", "เรียก len(a) แล้วได้ค่าเท่ากับ 5"], why: "ขนาดคงที่ ชนิดเดียว ไม่มี len" },
 { q: "`int v[6] = {5, 7};` v[4] คือ", options: ["0", "7", "ค่าขยะ", "compile ไม่ผ่าน"], why: "ช่องที่เหลือเป็น 0" },
 { q: "ทำไม `min = a[0]` ดีกว่า `min = 99999`", options: ["ถูกเสมอแม้ทุกค่าจะมากกว่า 99999", "ทำให้โปรแกรมทำงานเร็วขึ้นมาก", "ใช้หน่วยความจำน้อยกว่าอย่างชัดเจน", "เพราะ 99999 เกินช่วงของชนิด int"], why: "คำตอบต้องเป็นหนึ่งในข้อมูล" },
 { q: "`double t[25];` (double 8 bytes) `sizeof(t)/sizeof(t[0])`", options: ["25", "8", "200", "compile ไม่ผ่าน"], why: "200 / 8 = 25" },
 { q: "`char s[2][3]` ตัวถัดจาก `s[0][2]` ในหน่วยความจำคือ", options: ["s[1][0]", "s[0][1]", "s[1][2]", "s[1][1]"], why: "row-major" },
 { q: "`int a[] = {[1] = 5, [6] = 2};` มีกี่ช่อง", options: ["7", "2", "6", "8"], why: "index มากสุด 6 + 1" },
 { q: "พิมพ์อะไร", code: "int a[5] = {1}; for (int i = 1; i < 5; i++) a[i] = a[i-1] * 2; printf(\"%d\", a[4]);", options: ["16", "8", "32", "0"], why: "1 2 4 8 16" },
 { q: "พิมพ์อะไร", code: "int m[3][4] = { {0,1}, {4,5}, {8,9} }; printf(\"%d %d\", m[1][3], m[2][1]);", options: ["0 9", "5 8", "0 8", "7 9"], why: "ช่องที่ไม่กำหนดเป็น 0" },
 { q: "`if (a == b)` เมื่อ a, b เป็นอาเรย์ค่าเหมือนกัน", options: ["เป็นเท็จ เพราะเทียบที่อยู่", "เป็นจริง เพราะค่าทุกช่องตรง", "compile ไม่ผ่านเพราะห้ามเทียบ", "สุ่ม เพราะค่าในช่องเป็นขยะ"], why: "ต้องเทียบทีละช่อง" },
 { q: "`int a[5]; a[5] = 10;`", options: ["ผลไม่แน่นอน เพราะเขียนเกินขอบ", "อาเรย์ขยายเป็น 6 ช่องให้เอง", "โปรแกรมหยุดพร้อม IndexError เสมอ", "คำสั่งถูกข้ามไปโดยไม่มีผลใด ๆ"], why: "undefined behavior" }
],
challenges: [
 { title: "กลับลำดับ 10 ตัว", task: "อ่าน int 10 ตัว พิมพ์ถอยหลัง", input: "2 3 5 7 11 13 17 19 23 29", output: "29 23 19 17 13 11 7 5 3 2", hint: "เริ่มที่ `N - 1` จบหลัง `0`", solution: String.raw`#include <stdio.h>
#define N 10
int main(void)
{
    int a[N];
    for (int i = 0; i < N; i++)
        scanf("%d", &a[i]);
    for (int i = N - 1; i >= 0; i--)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}` },
 { title: "สูงกว่าค่าเฉลี่ย", task: "อ่านคะแนน 5 ค่า พิมพ์ค่าเฉลี่ยและจำนวนคนที่สูงกว่า", input: "70 85 60 90 75", output: "Average 76.00, 2 above it", hint: "ต้องเก็บในอาเรย์ เพราะใช้ข้อมูลสองรอบ", solution: String.raw`#include <stdio.h>
int main(void)
{
    int s[5], sum = 0, above = 0;
    for (int i = 0; i < 5; i++) {
        scanf("%d", &s[i]);
        sum += s[i];
    }
    double avg = (double) sum / 5;
    for (int i = 0; i < 5; i++)
        if (s[i] > avg) above++;
    printf("Average %.2f, %d above it\n", avg, above);
    return 0;
}` },
 { title: "วันที่เท่าไรของปี", task: "อ่านเดือนและวัน (ปีปกติ) บอกว่าเป็นวันที่เท่าไรของปี", input: "3 1", output: "Day 60 of the year", hint: "บวกจำนวนวันของเดือนก่อนหน้าทั้งหมด (มกราคมคือ index 0)", solution: String.raw`#include <stdio.h>
int main(void)
{
    int days[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    int month, day, total = 0;
    scanf("%d %d", &month, &day);
    for (int m = 0; m < month - 1; m++)
        total += days[m];
    printf("Day %d of the year\n", total + day);
    return 0;
}` },
 { title: "คะแนนรวมรายคน", task: "อ่านคะแนน 3 คน คนละ 4 ค่า พิมพ์หมายเลขคนที่ได้รวมสูงสุดและคะแนน", input: "7 8 6 9\n5 9 8 7\n10 6 7 8", output: "3 31", hint: "เก็บ `best` และ `who` แล้วอัปเดตหลังจบแต่ละแถว", solution: String.raw`#include <stdio.h>
int main(void)
{
    int score[3][4], best = 0, who = 0;
    for (int i = 0; i < 3; i++) {
        int total = 0;
        for (int j = 0; j < 4; j++) {
            scanf("%d", &score[i][j]);
            total += score[i][j];
        }
        if (i == 0 || total > best) {
            best = total;
            who = i + 1;
        }
    }
    printf("%d %d\n", who, best);
    return 0;
}` }
]});
