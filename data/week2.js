addWeek({
id: 2, title: "ชนิดข้อมูลพื้นฐาน", sub: "ชื่อ, ตัวแปรในหน่วยความจำ, type, ค่าคงที่, printf และ scanf",
sections: [
 { h: "Keywords และชื่อที่ใช้ได้", p: ["C89 มี 32 keywords, C99 เพิ่มอีก 5 ห้ามใช้เป็นชื่อตัวแปร เช่น `int`, `float`, `for`, `long`, `double`"],
   table: [["ใช้ได้", "ใช้ไม่ได้", "เหตุผล"], ["`total_count`", "`2nd`", "ขึ้นต้นด้วยตัวเลข"], ["`score2`", "`my-name`", "มีเครื่องหมายลบ"], ["`_x` (ไม่แนะนำ)", "`money$`", "ตามกฎของวิชานี้ ห้ามใช้ `$`"], ["`avg_salary`", "`long`", "เป็น keyword"]] },
 { h: "ตัวแปร = ชื่อ + ที่อยู่ + ค่า", p: ["หน่วยความจำคือช่องเรียงยาว ช่องละ 1 byte มีเลขที่อยู่", "`=` คือการ **คัดลอกค่า** เข้าไปในกล่อง ค่าเดิมหายไป", "`&x` คือที่อยู่ของ x"], code: "int x = 10, y = 10;   // ถูก\n// int x = y = 10;    // ผิด: y ยังไม่ได้ประกาศ" },
 { h: "ชนิดข้อมูล 4 แบบ", table: [["type", "เก็บ", "ขนาดบนเครื่องแล็บ"], ["`char`", "อักขระ 1 ตัว", "1 byte"], ["`int`", "จำนวนเต็ม", "4 bytes"], ["`float`", "ทศนิยม ~7 หลัก", "4 bytes"], ["`double`", "ทศนิยม ~15 หลัก", "8 bytes"]],
   p: ["qualifier: `short`, `long`, `long long`, `signed`, `unsigned` มาตรฐานรับประกันแค่ `short ≤ int ≤ long ≤ long long`", "`long` เป็น 4 bytes บนเครื่องแล็บและ Windows 64-bit แต่เป็น 8 bytes บน Linux 64-bit ใช้ `sizeof` ตรวจได้"] },
 { h: "ช่วงค่าและ overflow", table: [["type", "ช่วง"], ["`char` (signed)", "-128 ถึง 127"], ["`short`", "-32768 ถึง 32767"], ["`int`", "-2147483648 ถึง 2147483647"], ["`unsigned char`", "0 ถึง 255"], ["`unsigned int`", "0 ถึง 4294967295"]],
   p: ["`unsigned` เกินค่าสูงสุดจะวนกลับ 0 (กำหนดไว้ในมาตรฐาน) ส่วน `int` แบบ signed ล้นเป็น **undefined behavior**"] },
 { h: "float ไม่แม่นเป๊ะ", p: ["`0.1` เก็บในฐานสองได้แค่ใกล้เคียง ดังนั้น `0.1 + 0.2 == 0.3` เป็น **เท็จ** อย่าเทียบทศนิยมด้วย `==`"] },
 { h: "ค่าคงที่", table: [["เขียน", "ความหมาย"], ["`012`", "ฐานแปด = 10"], ["`0x12`", "ฐานสิบหก = 18"], ["`3L`, `3.14F`", "long, float"], ["`'A'`", "ตัวเลข 65 (`'0'` = 48)"], ["`\"C\"`", "string ใช้ 2 bytes: `C` กับ `\\0`"], ["`\\n \\t \\\\ \\0`", "ขึ้นบรรทัด, tab, backslash, จบ string"]],
   code: "#define PI 3.1415926\nconst double G = 9.81;\nenum color { R = 1, G2, B, Y = 10 };   // 1, 2, 3, 10" },
 { h: "printf และ scanf", table: [["code", "type"], ["`%d`", "int"], ["`%u`", "unsigned int"], ["`%ld`", "long"], ["`%f`", "float/double ใน printf, float ใน scanf"], ["`%lf`", "**double ใน scanf**"], ["`%c` / `%s`", "อักขระ / string"], ["`%x` `%o` `%e` `%%`", "ฐาน 16, ฐาน 8, scientific, เครื่องหมาย %"]],
   code: String.raw`printf("[%5d]\n", 125);     // [  125]  กว้าง 5 ชิดขวา
printf("[%-5d]\n", 125);    // [125  ]  ชิดซ้าย
printf("[%05d]\n", 125);    // [00125]
printf("[%7.2f]\n", 3.14159); // [   3.14]

int n; double x;
scanf("%d %lf", &n, &x);    // scanf ต้องมี &
scanf(" %c", &c);           // เว้นวรรคหน้า %c เพื่อข้าม Enter` }
],
traps: ["ลืม `&` ใน `scanf` อาจทำให้โปรแกรมพัง", "อ่าน `double` ด้วย `%f` ต้องใช้ `%lf`", "`scanf(\"%c\")` หลังอ่านตัวเลขจะได้ปุ่ม Enter", "format ไม่ตรง type เช่น `printf(\"%d\", 3.5)` ได้ค่ามั่ว", "`'C'` ไม่เหมือน `\"C\"`"],
cheat: [["`char 1, int 4, double 8`", "ขนาด (bytes) บนเครื่องแล็บ"], ["`%d %f %c %s`", "int, ทศนิยม, อักขระ, string"], ["`scanf(\"%lf\", &x)`", "อ่าน double"], ["`'A'=65, '0'=48`", "ASCII"], ["`255u8 + 1 → 0`", "unsigned วนกลับ"]],
traces: [
 { title: "กล่องเดียว กำหนดค่า 4 ครั้ง", code: String.raw`#include <stdio.h>
int main(void)
{
    int x;
    x = 10;
    x = 20;
    x = x + 1;
    x = x * 5;
    printf("x = %d\n", x);
    return 0;
}`, run(step) { let x = "?"; step(4, { x }, "ประกาศแล้วยังไม่กำหนดค่า = ค่าขยะ");
   x = 10; step(5, { x }, "ใส่ 10"); x = 20; step(6, { x }, "ใส่ 20 ค่า 10 หายไป");
   x += 1; step(7, { x }, "คิดด้านขวาก่อน: 20 + 1"); x *= 5; step(8, { x }, "21 * 5");
   step(9, { x }, "พิมพ์", "x = " + x + "\n"); } },
 { title: "unsigned char ล้น", code: String.raw`#include <stdio.h>
int main(void)
{
    unsigned char c = 253;
    for (int i = 0; i < 4; i++) {
        c = c + 1;
        printf("%d\n", c);
    }
    return 0;
}`, run(step) { let c = 253; const bin = v => v.toString(2).padStart(8, "0");
   step(4, { c, "บิต": bin(c) }, "เริ่มที่ 253");
   for (let i = 0; i < 4; i++) { c = (c + 1) % 256; step(6, { i, c, "บิต": bin(c) }, c === 0 ? "256 ต้องใช้ 9 บิต บิตบนสุดหายไป เหลือ 0" : "บวก 1"); step(7, { i, c, "บิต": bin(c) }, "พิมพ์ c", c + "\n"); } } }
],
quiz: [
 { q: "ชื่อตัวแปรใดใช้ได้", options: ["max_speed2", "max-speed", "2max_speed", "float"], why: "ใช้ได้เฉพาะตัวอักษร ตัวเลข _ ไม่ขึ้นต้นด้วยเลข ไม่ใช่ keyword" },
 { q: "`int a = 5, b; b = a; a = 9;` ตอนนี้ b เป็น", options: ["5", "9", "14", "ค่าขยะ"], why: "b = a คัดลอกค่า ณ ตอนนั้น" },
 { q: "ข้อใดถูก บนเครื่องที่ `char` 8 บิต", options: ["unsigned char 255 + 1 เก็บกลับได้ 0", "long มีขนาด 8 bytes บนทุกเครื่อง", "float เก็บค่า 0.1 ได้ตรงเป๊ะทุกบิต", "char มีขนาด 2 bytes สำหรับ Unicode"], why: "8 บิตเก็บ 256 ไม่ได้" },
 { q: "`printf(\"%d\", 0x1F);` พิมพ์อะไร", options: ["31", "1F", "15", "0x1F"], why: "1×16 + 15 = 31" },
 { q: "`double price;` บรรทัดใดอ่านถูก", options: ["scanf(\"%lf\", &price);", "scanf(\"%f\", &price);", "scanf(\"%lf\", price);", "scanf(\"%d\", &price);"], why: "double ใช้ %lf และต้องส่งที่อยู่" },
 { q: "`sizeof(\"C\")` ได้เท่าไร", options: ["2", "1", "4", "3"], why: "มีตัว C และ \\0" },
 { q: "`int x = 017;` x มีค่าฐานสิบเท่าไร", options: ["15", "17", "23", "7"], why: "ขึ้นต้นด้วย 0 คือฐานแปด: 1×8+7" },
 { q: "`enum sz {S = 0, L = 3, XL};` XL คือ", options: ["4", "1", "2", "3"], why: "ค่าถัดจาก L คือ L + 1" },
 { q: "โค้ดนี้พิมพ์อะไร", code: String.raw`printf("[%05d][%.1f]", 42, 2.25 * 2);`, options: ["[00042][4.5]", "[   42][4.5]", "[42000][4.5]", "[00042][4.50]"], why: "05 เติมศูนย์ให้กว้าง 5, .1 ทศนิยม 1 ตำแหน่ง" },
 { q: "`'A' + 2` เมื่อพิมพ์ด้วย `%c` ได้อะไร", options: ["C", "A2", "67", "B"], why: "65 + 2 = 67 ซึ่งคือ C" }
],
challenges: [
 { title: "รหัสของตัวอักษร", task: "อ่านอักขระ 1 ตัว พิมพ์รหัสฐานสิบและฐานสิบหก", input: "A", output: "65 41", hint: "อ่านด้วย `%c` พิมพ์ด้วย `%d` และ `%x`", solution: String.raw`#include <stdio.h>
int main(void)
{
    char c;
    scanf("%c", &c);
    printf("%d %x\n", c, c);
    return 0;
}` },
 { title: "เฉลี่ยคะแนน 3 วิชา", task: "อ่าน `int` 3 ตัว พิมพ์ค่าเฉลี่ยทศนิยม 2 ตำแหน่ง", input: "70 80 85", output: "78.33", hint: "หารด้วย `3.0` ไม่ใช่ `3`", solution: String.raw`#include <stdio.h>
int main(void)
{
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%.2f\n", (a + b + c) / 3.0);
    return 0;
}` },
 { title: "เซลเซียสเป็นฟาเรนไฮต์", task: "อ่านองศาเซลเซียสแบบ `double` พิมพ์ฟาเรนไฮต์ 2 ตำแหน่ง", input: "37", output: "98.60", hint: "F = C × 9.0 / 5.0 + 32", solution: String.raw`#include <stdio.h>
int main(void)
{
    double c;
    scanf("%lf", &c);
    printf("%.2f\n", c * 9.0 / 5.0 + 32);
    return 0;
}` },
 { title: "อ่าน 3 ชนิดพร้อมกัน", task: "อ่าน อายุ (int) ส่วนสูง (double) เกรด (char) แล้วพิมพ์ตามตัวอย่าง", input: "19 1.72 A", output: "Age 19, height 1.72 m, grade A", hint: "`\"%d %lf %c\"` ช่องว่างหน้า `%c` สำคัญ", solution: String.raw`#include <stdio.h>
int main(void)
{
    int age;
    double h;
    char g;
    scanf("%d %lf %c", &age, &h, &g);
    printf("Age %d, height %.2f m, grade %c\n", age, h, g);
    return 0;
}` }
]});
