addWeek({
id: 1, title: "พื้นฐานการพัฒนาโปรแกรม", sub: "คอมพิวเตอร์, เลขฐานสอง, flowchart, โปรแกรม C แรก",
sections: [
 { h: "คอมพิวเตอร์ 5 ส่วน", table: [["ส่วน", "หน้าที่"], ["CPU", "วนทำ fetch → decode → execute"], ["Main memory (RAM)", "ที่ทำงานของ CPU โปรแกรมต้องถูกโหลดมาที่นี่ก่อนรัน"], ["Input", "รับข้อมูล เช่น คีย์บอร์ด"], ["Output", "แสดงผล เช่น จอ"], ["Storage", "เก็บถาวร เช่น SSD"]],
   p: ["**Stored program idea:** โปรแกรมถูกเก็บเป็นข้อมูลในหน่วยความจำ CPU ดึงคำสั่งออกมาทำทีละคำสั่ง", "ซอฟต์แวร์มี 2 แบบ: **Application** แก้ปัญหาของผู้ใช้ และ **System** ช่วยให้โปรแกรมอื่นรันได้"] },
 { h: "Binary", p: ["เลขฐานสองแต่ละหลักมีค่า 8, 4, 2, 1, ... เช่น `1110` = 8+4+2 = 14", "k บิต เก็บเลขไม่ติดลบได้ `0` ถึง `2^k - 1` ดังนั้น 8 บิต (1 byte) ได้ 0–255", "1K = 2^10, 1M = 2^20, 1G = 2^30, 1T = 2^40"] },
 { h: "แก้ปัญหา: คิดบนกระดาษก่อน", p: ["**Algorithm / flowchart / pseudocode** คือแผนทีละขั้น ไม่ผูกกับภาษา ส่วน **program** คือแผนที่แปลเป็นภาษาคอมพิวเตอร์แล้ว"],
   table: [["สัญลักษณ์", "ใช้ทำ"], ["วงรี", "Start / Stop"], ["สี่เหลี่ยมด้านขนาน", "Input / Output"], ["สี่เหลี่ยมผืนผ้า", "คำนวณ"], ["ข้าวหลามตัด", "ตัดสินใจ yes / no"], ["ลูกศร", "ลำดับการทำงาน"], ["วงกลม", "ตัวเชื่อม (connector)"]] },
 { h: "โครง loop ที่ใช้ได้หลายโจทย์", p: ["loop = ลูกศรย้อนขึ้น + การตัดสินใจ เปลี่ยนแค่บรรทัดสะสมค่า"],
   table: [["โจทย์", "ค่าเริ่ม", "ในลูป"], ["1+2+...+N", "`sum = 0`", "`sum = sum + i`"], ["1²+2²+...+N²", "`sum = 0`", "`sum = sum + i*i`"], ["N!", "`prod = 1`", "`prod = prod * i`"], ["อนุกรม eˣ", "`term = 1, sum = 0`", "`sum += term; term = term*x/i`"]] },
 { h: "จาก hello.c ถึงโปรแกรมที่รันได้", p: ["**Compiler** แปลงโค้ดเป็น object code แล้ว **Linker** รวมกับ library (เช่นโค้ดของ `printf`) เป็นไฟล์ที่รันได้", "ประวัติ: Dennis Ritchie สร้าง C ที่ Bell Labs ปี 1972 วิชานี้ใช้มาตรฐาน **C99**"],
   code: "gcc -std=c99 -Wall -c hello.c     // compile ได้ hello.o\ngcc hello.o -o hello              // link ได้โปรแกรม\n./hello                           // run (Windows พิมพ์ hello)" },
 { h: "โครงสร้างโปรแกรม C", code: String.raw`#include <stdio.h>          // ใช้ printf, scanf
#define PI 3.1415926        // ค่าคงที่มีชื่อ

int main(void)              // จุดเริ่มทำงาน
{
    float r, area;
    scanf("%f", &r);
    area = PI * r * r;
    printf("Area is %f\n", area);
    return 0;               // จบปกติ
}` },
 { h: "กฎการตั้งชื่อและสไตล์", list: ["ใช้ตัวอักษร ตัวเลข และ `_` ห้ามเว้นวรรค", "ขึ้นต้นด้วยตัวอักษรหรือ `_`", "ตัวพิมพ์เล็กใหญ่ต่างกัน: `area` กับ `Area` คนละชื่อ", "สไตล์ดี 4 ข้อ: อ่านเข้าใจง่าย, ชื่อสื่อความหมาย, comment อธิบายว่าทำไม, ย่อหน้าให้เห็นโครงสร้าง"] }
],
traps: ["ตั้ง `prod = 0` ตอนหาผลคูณ ทำให้ได้ 0 ตลอด ต้องเริ่มที่ 1", "ลืมตั้ง `sum = 0` จะได้ค่าขยะ", "1 byte มี 256 ค่า แต่ค่ามากสุดคือ **255**", "ย่อหน้าไม่ได้กำหนดว่า `else` เป็นของ `if` ตัวไหน"],
cheat: [["`0..2^k-1`", "ช่วงของ k บิตแบบไม่ติดลบ"], ["ข้าวหลามตัด", "ตัดสินใจ"], ["compile → link → run", "ขั้นตอนสร้างโปรแกรม"], ["`sum=0`, `prod=1`", "ค่าเริ่มของการสะสม"]],
traces: [
 { title: "หาผลรวม 1 ถึง N (N = 3)", code: String.raw`#include <stdio.h>
int main(void)
{
    int n = 3, sum = 0, count = 1;
    do {
        sum = sum + count;
        count = count + 1;
    } while (count <= n);
    printf("%d\n", sum);
    return 0;
}`, run(step) { const n = 3; let sum = 0, count = 1;
   step(4, { n, sum, count }, "ตั้งค่าเริ่มต้น");
   do { sum += count; step(6, { n, sum, count }, "บวก " + count + " เข้า sum");
        count++; step(7, { n, sum, count }, "เพิ่ม count");
        step(8, { n, sum, count }, count + " <= 3 ? " + (count <= n ? "จริง วนต่อ" : "เท็จ ออกจากลูป"));
   } while (count <= n);
   step(9, { n, sum, count }, "พิมพ์ผล", sum + "\n"); } },
 { title: "หาค่ามากกว่าจากสองจำนวน", code: String.raw`#include <stdio.h>
int main(void)
{
    int x = 7, y = 12;
    if (x > y)
        printf("%d\n", x);
    else
        printf("%d\n", y);
    return 0;
}`, run(step) { const x = 7, y = 12;
   step(4, { x, y }, "กำหนดค่า"); step(5, { x, y }, "7 > 12 เป็นเท็จ ไปทาง else"); step(8, { x, y }, "พิมพ์ y", "12\n"); } }
],
quiz: [
 { q: "โปรแกรมต้องอยู่ที่ไหนขณะ CPU รัน", options: ["Main memory (RAM)", "Hard disk เท่านั้น", "Keyboard buffer", "หน้าจอ"], why: "โปรแกรมเก็บในดิสก์ แต่ต้องโหลดเข้า RAM ก่อนรัน" },
 { q: "1 byte เก็บเลขไม่ติดลบได้มากสุดเท่าไร", options: ["255", "256", "128", "1023"], why: "8 บิต: 0 ถึง 2^8 - 1" },
 { q: "`1011` ฐานสอง เท่ากับเท่าไรในฐานสิบ", options: ["11", "13", "9", "14"], why: "8 + 0 + 2 + 1 = 11" },
 { q: "สัญลักษณ์ flowchart ใดใช้ถาม yes/no", options: ["ข้าวหลามตัด", "สี่เหลี่ยมผืนผ้า", "สี่เหลี่ยมด้านขนาน", "วงรี"], why: "ข้าวหลามตัดมีทางออก 2 ทาง" },
 { q: "โปรแกรมใดรวม object code กับ library", options: ["Linker", "Compiler", "Assembler", "Editor"], why: "compiler สร้าง object code แล้ว linker รวมกับ library" },
 { q: "ทำไมการหา factorial ต้องเริ่ม `prod = 1`", options: ["เพราะเริ่มที่ 0 แล้วผลคูณจะเป็น 0 ตลอด", "เพราะ count ตัวแรกมีค่าเท่ากับ 1 เสมอ", "เพราะตัวแปร int เก็บค่า 0 ไม่ได้", "เพราะทำให้ลูปวนน้อยลงหนึ่งรอบ"], why: "1 คือค่าเอกลักษณ์ของการคูณ" },
 { q: "มาตรฐานภาษา C ที่วิชานี้ใช้คือ", options: ["C99", "C89", "C11", "C23"], why: "สไลด์ระบุ C99" },
 { q: "ชื่อใดเป็นคนละตัวแปรกับ `area`", options: ["ทั้ง AREA และ Area", "เฉพาะ AREA", "เฉพาะ Area", "ไม่มีเลย"], why: "C แยกตัวพิมพ์เล็กใหญ่" }
],
challenges: [
 { title: "พื้นที่วงกลม", task: "อ่านรัศมีแบบ `double` แล้วพิมพ์พื้นที่ทศนิยม 2 ตำแหน่ง ใช้ `#define PI 3.1415926`", input: "2.5", output: "19.63", hint: "อ่าน `double` ต้องใช้ `%lf`", solution: String.raw`#include <stdio.h>
#define PI 3.1415926
int main(void)
{
    double r;
    scanf("%lf", &r);
    printf("%.2f\n", PI * r * r);
    return 0;
}` },
 { title: "มากสุดในสามจำนวน", task: "อ่านจำนวนเต็ม 3 ตัว พิมพ์ค่ามากสุดเพียงครั้งเดียว", input: "4 9 6", output: "9", hint: "ให้ `max = a` ก่อน แล้วเทียบกับ b และ c", solution: String.raw`#include <stdio.h>
int main(void)
{
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    printf("%d\n", max);
    return 0;
}` },
 { title: "ผลรวมกำลังสอง", task: "อ่าน N แล้วหา 1² + 2² + ... + N²", input: "4", output: "30", hint: "โครงเดียวกับผลรวม เปลี่ยนสิ่งที่บวกเป็น `i*i`", solution: String.raw`#include <stdio.h>
int main(void)
{
    int n, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++)
        sum += i * i;
    printf("%d\n", sum);
    return 0;
}` },
 { title: "ตัดเกรด", task: "อ่านคะแนน: ≥90 `Ex`, 80–89 `A`, 70–79 `B`, 60–69 `C`, 50–59 `D`, 35–49 `P`, ต่ำกว่านั้น `F`", input: "72", output: "B", hint: "ใช้ `else if` เรียงจากเกณฑ์สูงลงต่ำ", solution: String.raw`#include <stdio.h>
int main(void)
{
    int m;
    scanf("%d", &m);
    if (m >= 90) printf("Ex\n");
    else if (m >= 80) printf("A\n");
    else if (m >= 70) printf("B\n");
    else if (m >= 60) printf("C\n");
    else if (m >= 50) printf("D\n");
    else if (m >= 35) printf("P\n");
    else printf("F\n");
    return 0;
}` }
]});
