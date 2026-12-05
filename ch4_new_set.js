(() => {
  window.CHEM_CHAPTERS = window.CHEM_CHAPTERS || {};
  window.CHEM_CHAPTERS.ch4 = window.CHEM_CHAPTERS.ch4 || { sets: {} };

// New Practice Exercise Set (ชุดแบบฝึกหัดใหม่ — แนะนำสำหรับฝึกทำและสอนพิเศษ)
// Covers 100% of every topic, format, table, and exam-style problem in เคมี (1).pdf in exact sequential order.

const RN = String.raw;

window.CHEM_CHAPTERS.ch4.sets = window.CHEM_CHAPTERS.ch4.sets || {};

window.CHEM_CHAPTERS.ch4.sets.new = {
  id: "new",
  label: "ชุดแบบฝึกหัดใหม่ (ติวสอบ)",
  badge: "ชุดฝึกฝนใหม่ • ครบทุกหัวข้อตามรูปแบบเอกสาร",
  sections: {
    "4.1": {
      exerciseHeading: "แบบฝึกหัดที่ 4.1 ตอนที่ 1 เรื่อง มวลอะตอมสัมพัทธ์และมวลอะตอมเฉลี่ย",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 4,
          prompt: RN`ธาตุแคลเซียม ($\text{Ca}$) จำนวน $4$ อะตอม มีมวล $2.656 \times 10^{-22}\text{ g}$ จงคำนวณหามวลอะตอมสัมพัทธ์ของธาตุแคลเซียม`,
          solution: RN`
            $$\text{มวลของ }\text{Ca}\; 1\text{ อะตอม} = \frac{2.656 \times 10^{-22}\text{ g}}{4} = 6.64 \times 10^{-23}\text{ g}$$
            $$\text{มวลอะตอมสัมพัทธ์ของ }\text{Ca} = \frac{6.64 \times 10^{-23}\text{ g}}{1.66 \times 10^{-24}\text{ g}} = 40.00$$
            <strong>ตอบ:</strong> มวลอะตอมสัมพัทธ์ของธาตุแคลเซียมเท่ากับ $40.00$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`จงหามวลอะตอมสัมพัทธ์ของ $^{35}\text{Cl}$ เมื่อ $^{35}\text{Cl}$ จำนวน $1$ อะตอม มีมวล $5.805 \times 10^{-23}\text{ g}$ และค่าที่คำนวณได้มากกว่าหรือน้อยกว่าค่าที่ปรากฏในตารางธาตุ ($35.45$) จงอธิบายเหตุผล`,
          solution: RN`
            $$\text{มวลอะตอมสัมพัทธ์ของ }{}^{35}\text{Cl} = \frac{5.805 \times 10^{-23}\text{ g}}{1.66 \times 10^{-24}\text{ g}} \approx 34.97$$
            <strong>ตอบ:</strong> มวลอะตอมสัมพัทธ์ของ $^{35}\text{Cl}$ เท่ากับ $34.97$ ซึ่ง<strong>น้อยกว่า</strong>ค่าในตารางธาตุ ($35.45$) เพราะค่าในตารางธาตุเป็น<strong>มวลอะตอมเฉลี่ย</strong>ของไอโซโทปทุกชนิดในธรรมชาติ (ซึ่งมี $^{37}\text{Cl}$ ที่มีมวลมากกว่าปนอยู่ด้วย)
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 5,
          prompt: RN`ธาตุโบรอน ($\text{B}$) พบในธรรมชาติ $2$ ไอโซโทป คือ $^{10}\text{B}$ มีมวลอะตอมเท่ากับ $10.01$ และ $^{11}\text{B}$ มีมวลอะตอมเท่ากับ $11.01$ ถ้ามวลอะตอมเฉลี่ยของธาตุโบรอนเท่ากับ $10.81$ จงหาปริมาณร้อยละในธรรมชาติของธาตุโบรอนแต่ละไอโซโทป`,
          solution: RN`
            กำหนดให้ปริมาณร้อยละของ $^{10}\text{B} = x\%$ และ $^{11}\text{B} = (100 - x)\%$
            $$10.81 = \frac{10.01x + 11.01(100 - x)}{100}$$
            $$1081 = 10.01x + 1101 - 11.01x \;\Longrightarrow\; 1.00x = 20 \;\Longrightarrow\; x = 20.0\%$$
            <strong>ตอบ:</strong> $^{10}\text{B} = 20.0\%$ และ $^{11}\text{B} = 80.0\%$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RN`ธาตุแมกนีเซียม ($\text{Mg}$) พบในธรรมชาติ $3$ ไอโซโทป มีมวลอะตอมเท่ากับ $23.99$, $24.99$ และ $25.98$ โดยมีปริมาณร้อยละเป็น $78.99\%$, $10.00\%$ และ $11.01\%$ ตามลำดับ จงคำนวณหามวลอะตอมเฉลี่ยของธาตุแมกนีเซียม`,
          solution: RN`
            $$\text{มวลอะตอมเฉลี่ย} = \frac{(23.99 \times 78.99) + (24.99 \times 10.00) + (25.98 \times 11.01)}{100}$$
            $$= \frac{1894.9701 + 249.9000 + 286.0398}{100} = \frac{2430.9099}{100} \approx 24.31$$
            <strong>ตอบ:</strong> มวลอะตอมเฉลี่ยของธาตุแมกนีเซียมเท่ากับ $24.31$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 5,
          prompt: RN`ธาตุคอปเปอร์ ($\text{Cu}$) พบในธรรมชาติ $2$ ไอโซโทป คือ $^{63}\text{Cu}$ มีมวลอะตอมเท่ากับ $62.93$ และ $^{65}\text{Cu}$ พบในธรรมชาติร้อยละ $30.85$ ถ้าธาตุคอปเปอร์มีมวลอะตอมเฉลี่ยเท่ากับ $63.55$ จงคำนวณหามวลอะตอมของ $^{65}\text{Cu}$`,
          solution: RN`
            ปริมาณร้อยละของ $^{63}\text{Cu} = 100 - 30.85 = 69.15\%$ และกำหนดมวลอะตอมของ $^{65}\text{Cu} = x$
            $$63.55 = \frac{(62.93 \times 69.15) + (x \times 30.85)}{100}$$
            $$6355 = 4351.6095 + 30.85x \;\Longrightarrow\; 30.85x = 2003.3905 \;\Longrightarrow\; x \approx 64.94$$
            <strong>ตอบ:</strong> มวลอะตอมของ $^{65}\text{Cu}$ เท่ากับ $64.94$
          `
        }
      ]
    },
    "4.2": {
      exerciseHeading: "แบบฝึกหัดที่ 4.1 ตอนที่ 2 เรื่อง มวลโมเลกุลและมวลสูตร",
      problems: [
        {
          num: "1",
          type: "inline-list",
          prompt: RN`จงคำนวณหามวลโมเลกุลของสารโคเวเลนต์ต่อไปนี้`,
          items: [
            { label: RN`1) แอมโมเนีย ($\text{NH}_3$)`, answer: RN`$14 + 3(1) = 17$` },
            { label: RN`2) ซัลเฟอร์ไตรออกไซด์ ($\text{SO}_3$)`, answer: RN`$32 + 3(16) = 80$` },
            { label: RN`3) กรดฟอสฟอริก ($\text{H}_3\text{PO}_4$)`, answer: RN`$3(1) + 31 + 4(16) = 98$` },
            { label: RN`4) กรดออกซาลิก ($\text{H}_2\text{C}_2\text{O}_4$)`, answer: RN`$2(1) + 2(12) + 4(16) = 90$` },
            { label: RN`5) ยูเรีย ($\text{CO(NH}_2)_2$)`, answer: RN`$12 + 16 + 2(14 + 2) = 60$` },
            { label: RN`6) น้ำตาลซูโครส ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$)`, answer: RN`$12(12) + 22(1) + 11(16) = 342$` },
            { label: RN`7) วิตามินซี ($\text{C}_6\text{H}_8\text{O}_6$)`, answer: RN`$6(12) + 8(1) + 6(16) = 176$` },
            { label: RN`8) อะซิโตน ($\text{CH}_3\text{COCH}_3$)`, answer: RN`$3(12) + 6(1) + 16 = 58$` },
            { label: RN`9) คลอโรฟอร์ม ($\text{CHCl}_3$)`, answer: RN`$12 + 1 + 3(35.5) = 119.5$` },
            { label: RN`10) กรดโพรพาโนอิก ($\text{CH}_3\text{CH}_2\text{COOH}$)`, answer: RN`$3(12) + 6(1) + 2(16) = 74$` }
          ]
        },
        {
          num: "2",
          type: "inline-list",
          prompt: RN`จงคำนวณหามวลสูตรของสารประกอบไอออนิกต่อไปนี้`,
          items: [
            { label: RN`1) โซเดียมคาร์บอเนต ($\text{Na}_2\text{CO}_3$)`, answer: RN`$2(23) + 12 + 3(16) = 106$` },
            { label: RN`2) โพแทสเซียมฟอสเฟต ($\text{K}_3\text{PO}_4$)`, answer: RN`$3(39) + 31 + 4(16) = 212$` },
            { label: RN`3) แมกนีเซียมคลอไรด์ ($\text{MgCl}_2$)`, answer: RN`$24 + 2(35.5) = 95$` },
            { label: RN`4) อะลูมิเนียมไนเทรต ($\text{Al(NO}_3)_3$)`, answer: RN`$27 + 3(14 + 48) = 213$` },
            { label: RN`5) แคลเซียมซัลเฟต ($\text{CaSO}_4$)`, answer: RN`$40 + 32 + 4(16) = 136$` },
            { label: RN`6) ไอร์ออน(III)ออกไซด์ ($\text{Fe}_2\text{O}_3$)`, answer: RN`$2(56) + 3(16) = 160$` },
            { label: RN`7) แบเรียมไฮดรอกไซด์ ($\text{Ba(OH)}_2$)`, answer: RN`$137 + 2(16 + 1) = 171$` },
            { label: RN`8) แอมโมเนียมซัลเฟต ($(\text{NH}_4)_2\text{SO}_4$)`, answer: RN`$2(14 + 4) + 32 + 64 = 132$` },
            { label: RN`9) โพแทสเซียมไดโครเมต ($\text{K}_2\text{Cr}_2\text{O}_7$)`, answer: RN`$2(39) + 2(52) + 7(16) = 294$` },
            { label: RN`10) จุนสี ($\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$)`, answer: RN`$63.5 + 32 + 64 + 5(18) = 249.5$` }
          ]
        }
      ]
    },
    "4.3.1": {
      exerciseHeading: "แบบฝึกหัดที่ 4.2 เรื่อง ความสัมพันธ์ระหว่างโมล มวล และจำนวนอนุภาค",
      problems: [
        {
          num: "1",
          type: "inline-list",
          cols: 1,
          prompt: RN`จงตอบคำถามเกี่ยวกับแก๊สแอมโมเนีย ($\text{NH}_3$) จำนวน $2.00\text{ mol}$`,
          items: [
            { label: RN`1) มวลต่อโมลของ $\text{NH}_3$`, answer: RN`$17\text{ g/mol}$` },
            { label: RN`2) มวลทั้งหมดของ $\text{NH}_3$ จำนวน $2.00\text{ mol}$`, answer: RN`$2.00 \times 17 = 34.0\text{ g}$` },
            { label: RN`3) จำนวนโมเลกุลของ $\text{NH}_3$`, answer: RN`$2.00 \times 6.02 \times 10^{23} = 1.204 \times 10^{24}\text{ โมเลกุล}$` },
            { label: RN`4) จำนวนโมลของอะตอมไนโตรเจน ($\text{N}$)`, answer: RN`$1 \times 2.00 = 2.00\text{ mol}$` },
            { label: RN`5) จำนวนโมลของอะตอมไฮโดรเจน ($\text{H}$)`, answer: RN`$3 \times 2.00 = 6.00\text{ mol}$` },
            { label: RN`6) จำนวนอะตอมของไฮโดรเจน ($\text{H}$)`, answer: RN`$6.00 \times 6.02 \times 10^{23} = 3.612 \times 10^{24}\text{ อะตอม}$` }
          ]
        },
        {
          num: "2",
          type: "sub-calc",
          prompt: RN`จงคำนวณจำนวนโมลของสารที่กำหนดให้ต่อไปนี้`,
          subItems: [
            {
              label: RN`1) ทองแดง ($\text{Cu}$) $1.806 \times 10^{24}$ อะตอม`,
              lines: 2,
              solution: RN`$$n = \frac{1.806 \times 10^{24}}{6.02 \times 10^{23}} = 3.00\text{ mol}$$`
            },
            {
              label: RN`2) แมกนีเซียมไอออน ($\text{Mg}^{2+}$) $1.204 \times 10^{22}$ ไอออน`,
              lines: 2,
              solution: RN`$$n = \frac{1.204 \times 10^{22}}{6.02 \times 10^{23}} = 0.02\text{ mol}$$`
            },
            {
              label: RN`3) กรดซัลฟิวริก ($\text{H}_2\text{SO}_4$) $4.90\text{ g}$`,
              lines: 2,
              solution: RN`$$M(\text{H}_2\text{SO}_4) = 98\text{ g/mol} \;\Longrightarrow\; n = \frac{4.90}{98} = 0.05\text{ mol}$$`
            }
          ]
        },
        {
          num: "3",
          type: "sub-calc",
          prompt: RN`จงคำนวณจำนวนอนุภาคของสารที่กำหนดให้ต่อไปนี้`,
          subItems: [
            {
              label: RN`1) แก๊สฮีเลียม ($\text{He}$) $2.50\text{ mol}$`,
              lines: 2,
              solution: RN`$$N = 2.50 \times 6.02 \times 10^{23} = 1.505 \times 10^{24}\text{ อะตอม}$$`
            },
            {
              label: RN`2) แคลเซียมคาร์บอเนต ($\text{CaCO}_3$) $25.00\text{ g}$`,
              lines: 3,
              solution: RN`$$M(\text{CaCO}_3) = 40 + 12 + 48 = 100\text{ g/mol} \;\Longrightarrow\; N = \frac{25.00}{100} \times 6.02 \times 10^{23} = 1.505 \times 10^{23}\text{ หน่วยสูตร}$$`
            }
          ]
        },
        {
          num: "4",
          type: "sub-calc",
          prompt: RN`จงระบุมวลเป็นกรัมของสารที่กำหนดให้ต่อไปนี้`,
          subItems: [
            {
              label: RN`1) กลูโคส ($\text{C}_6\text{H}_{12}\text{O}_6$) $0.40\text{ mol}$`,
              lines: 2,
              solution: RN`$$M = 180\text{ g/mol} \;\Longrightarrow\; g = 0.40 \times 180 = 72.0\text{ g}$$`
            },
            {
              label: RN`2) อะลูมิเนียม ($\text{Al}$) $3.01 \times 10^{22}$ อะตอม`,
              lines: 2,
              solution: RN`$$n = \frac{3.01 \times 10^{22}}{6.02 \times 10^{23}} = 0.05\text{ mol} \;\Longrightarrow\; g = 0.05 \times 27 = 1.35\text{ g}$$`
            },
            {
              label: RN`3) แก๊สมีเทน ($\text{CH}_4$) $1.505 \times 10^{24}$ โมเลกุล`,
              lines: 2,
              solution: RN`$$n = \frac{1.505 \times 10^{24}}{6.02 \times 10^{23}} = 2.50\text{ mol} \;\Longrightarrow\; g = 2.50 \times 16 = 40.0\text{ g}$$`
            }
          ]
        },
        {
          num: "5",
          type: "calc",
          lines: 4,
          prompt: RN`โซเดียมฟอสเฟต ($\text{Na}_3\text{PO}_4$) จำนวน $0.40\text{ mol}$ ประกอบด้วยโซเดียมไอออน ($\text{Na}^+$) และฟอสเฟตไอออน ($\text{PO}_4^{3-}$) อย่างละกี่โมล และคิดเป็นอย่างละกี่ไอออน`,
          solution: RN`
            $\text{Na}_3\text{PO}_4$ $1\text{ mol}$ แตกตัวให้ $\text{Na}^+$ $3\text{ mol}$ และ $\text{PO}_4^{3-}$ $1\text{ mol}$
            $$\text{Na}^+: \; n = 3 \times 0.40 = 1.20\text{ mol}, \quad N = 1.20 \times 6.02 \times 10^{23} = 7.224 \times 10^{23}\text{ ไอออน}$$
            $$\text{PO}_4^{3-}: \; n = 1 \times 0.40 = 0.40\text{ mol}, \quad N = 0.40 \times 6.02 \times 10^{23} = 2.408 \times 10^{23}\text{ ไอออน}$$
          `
        },
        {
          num: "6",
          type: "calc",
          lines: 4,
          prompt: RN`จะต้องใช้แมกนีเซียมคลอไรด์ ($\text{MgCl}_2$) กี่กรัม ที่สามารถแตกตัวให้คลอไรด์ไอออน ($\text{Cl}^-$) จำนวน $1.204 \times 10^{23}$ ไอออน`,
          solution: RN`
            $M(\text{MgCl}_2) = 24 + 2(35.5) = 95\text{ g/mol}$ และ $\text{MgCl}_2$ $1\text{ mol}$ แตกตัวให้ $\text{Cl}^-$ $2\text{ mol}$
            $$\frac{g}{95} = \frac{1.204 \times 10^{23}}{2 \times (6.02 \times 10^{23})} = \frac{0.20}{2} = 0.10 \;\Longrightarrow\; g = 0.10 \times 95 = 9.50\text{ g}$$
            <strong>ตอบ:</strong> ต้องใช้แมกนีเซียมคลอไรด์ $9.50\text{ g}$
          `
        }
      ]
    },
    "4.3.2": {
      exerciseHeading: "แบบฝึกหัดที่ 4.3 เรื่อง โมลกับปริมาตรของแก๊สที่ STP",
      problems: [
        {
          num: "1",
          type: "inline-list",
          cols: 1,
          prompt: RN`จงตอบคำถามเกี่ยวกับแก๊สออกซิเจน ($\text{O}_2$) จำนวน $1.00\text{ mol}$ ที่ STP`,
          items: [
            { label: RN`1) แก๊สออกซิเจน $32\text{ g}$ มีจำนวนอนุภาคเท่าใด`, answer: RN`$6.02 \times 10^{23}\text{ โมเลกุล}$` },
            { label: RN`2) แก๊สออกซิเจน $32\text{ g}$ มีปริมาตรเท่าใดที่ STP`, answer: RN`$22.4\text{ L}$` },
            { label: RN`3) แก๊สออกซิเจน $22.4\text{ L}$ ที่ STP มีมวลกี่กรัม`, answer: RN`$32\text{ g}$` },
            { label: RN`4) แก๊สออกซิเจน $6.02 \times 10^{23}$ โมเลกุล มีปริมาตรเท่าใดที่ STP`, answer: RN`$22.4\text{ L}$` }
          ]
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`แก๊สซัลเฟอร์ไดออกไซด์ ($\text{SO}_2$) จำนวน $16.00\text{ g}$ มีจำนวนโมล จำนวนโมเลกุล และปริมาตรที่ STP เท่าใด`,
          solution: RN`
            $M(\text{SO}_2) = 32 + 2(16) = 64\text{ g/mol}$
            $$n = \frac{16.00}{64} = 0.25\text{ mol}$$
            $$N = 0.25 \times 6.02 \times 10^{23} = 1.505 \times 10^{23}\text{ โมเลกุล}$$
            $$V_{\text{STP}} = 0.25 \times 22.4 = 5.60\text{ L}$$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RN`แก๊สโพรเพน ($\text{C}_3\text{H}_8$) มีปริมาตร $6.72\text{ L}$ ที่ STP จะมีจำนวนโมล จำนวนโมเลกุล และมวลกี่กรัม`,
          solution: RN`
            $M(\text{C}_3\text{H}_8) = 3(12) + 8(1) = 44\text{ g/mol}$
            $$n = \frac{6.72}{22.4} = 0.30\text{ mol}, \quad N = 0.30 \times 6.02 \times 10^{23} = 1.806 \times 10^{23}\text{ โมเลกุล}$$
            $$g = 0.30 \times 44 = 13.20\text{ g}$$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RN`แก๊สชนิดหนึ่งมีมวล $1.50\text{ g}$ และมีปริมาตร $560.0\text{ mL}$ ที่ STP จงคำนวณหามวลโมเลกุลของแก๊สชนิดนี้`,
          solution: RN`
            เปลี่ยนปริมาตรเป็นลิตร: $V = \frac{560.0}{1000} = 0.560\text{ L}$
            $$\frac{g}{M} = \frac{V}{22.4} \;\Longrightarrow\; \frac{1.50}{M} = \frac{0.560}{22.4} \;\Longrightarrow\; M = \frac{1.50 \times 22.4}{0.560} = 60.0\text{ g/mol}$$
            <strong>ตอบ:</strong> มวลโมเลกุลของแก๊สชนิดนี้เท่ากับ $60.0$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 3,
          prompt: RN`จงคำนวณหามวลโมเลกุลของแก๊สชนิดหนึ่งที่มีความหนาแน่นที่ STP เท่ากับ $1.25\text{ g/L}$`,
          solution: RN`
            $$D_{\text{STP}} = \frac{M}{22.4} \;\Longrightarrow\; M = 1.25 \times 22.4 = 28.0\text{ g/mol}$$
            <strong>ตอบ:</strong> มวลโมเลกุลเท่ากับ $28.0$
          `
        },
        {
          num: "6",
          type: "calc",
          lines: 4,
          prompt: RN`แก๊สคาร์บอนไดออกไซด์ ($\text{CO}_2$) จำนวน $66.0\text{ g}$ มีความหนาแน่นที่ STP เท่าใด (หน่วย $\text{g/L}$)`,
          solution: RN`
            $M(\text{CO}_2) = 44\text{ g/mol}$ ดังนั้น $n = \frac{66.0}{44} = 1.50\text{ mol}$ และ $V_{\text{STP}} = 1.50 \times 22.4 = 33.6\text{ L}$
            $$D = \frac{m}{V} = \frac{66.0\text{ g}}{33.6\text{ L}} = \frac{44}{22.4} \approx 1.96\text{ g/L}$$
            <strong>ตอบ:</strong> ความหนาแน่นของแก๊ส $\text{CO}_2$ ที่ STP เท่ากับ $1.96\text{ g/L}$
          `
        },
        {
          num: "7",
          type: "calc",
          lines: 4,
          prompt: RN`เอทานอล ($\text{C}_2\text{H}_5\text{OH}$) เป็นของเหลวที่มีความหนาแน่น $0.789\text{ g/mL}$ จงคำนวณปริมาตร (หน่วย $\text{mL}$) ของเอทานอลจำนวน $1.50\text{ mol}$`,
          solution: RN`
            $M(\text{C}_2\text{H}_5\text{OH}) = 2(12) + 6(1) + 16 = 46\text{ g/mol}$
            $$m = n \times M = 1.50 \times 46 = 69.0\text{ g}$$
            $$V = \frac{m}{D} = \frac{69.0\text{ g}}{0.789\text{ g/mL}} \approx 87.45\text{ mL}$$
            <strong>ตอบ:</strong> ปริมาตรของเอทานอลเท่ากับ $87.45\text{ mL}$ (หรือ $0.0875\text{ L}$)
          `
        },
        {
          num: "8",
          type: "fill-table",
          prompt: RN`จงเติมข้อมูลของแก๊สที่ STP ลงในตารางต่อไปนี้ให้สมบูรณ์`,
          headers: ["แก๊ส", "จำนวนโมล (mol)", "จำนวนอนุภาค", "มวล (g)", "ปริมาตรที่ STP (L)"],
          rows: [
            [
              { text: RN`ฮีเลียม ($\text{He}$)`, given: true },
              { text: RN`$3.00$`, given: false },
              { text: RN`$1.806 \times 10^{24}$`, given: false },
              { text: RN`$12.00$`, given: true },
              { text: RN`$67.20$`, given: false }
            ],
            [
              { text: RN`ไนโตรเจน ($\text{N}_2$)`, given: true },
              { text: RN`$0.25$`, given: true },
              { text: RN`$1.505 \times 10^{23}$`, given: false },
              { text: RN`$7.00$`, given: false },
              { text: RN`$5.60$`, given: false }
            ],
            [
              { text: RN`มีเทน ($\text{CH}_4$)`, given: true },
              { text: RN`$1.50$`, given: true },
              { text: RN`$9.03 \times 10^{23}$`, given: true },
              { text: RN`$24.00$`, given: false },
              { text: RN`$33.60$`, given: false }
            ],
            [
              { text: RN`ไฮโดรเจนซัลไฟด์ ($\text{H}_2\text{S}$)`, given: true },
              { text: RN`$0.05$`, given: false },
              { text: RN`$3.01 \times 10^{22}$`, given: true },
              { text: RN`$1.70$`, given: false },
              { text: RN`$1.12$`, given: false }
            ],
            [
              { text: RN`คาร์บอนมอนอกไซด์ ($\text{CO}$)`, given: true },
              { text: RN`$0.50$`, given: false },
              { text: RN`$3.01 \times 10^{23}$`, given: false },
              { text: RN`$14.00$`, given: false },
              { text: RN`$11.20$`, given: true }
            ],
            [
              { text: RN`ไนโตรเจนมอนอกไซด์ ($\text{NO}$)`, given: true },
              { text: RN`$2.00$`, given: false },
              { text: RN`$1.204 \times 10^{24}$`, given: true },
              { text: RN`$60.00$`, given: false },
              { text: RN`$44.80$`, given: false }
            ],
            [
              { text: RN`คลอรีน ($\text{Cl}_2$)`, given: true },
              { text: RN`$0.20$`, given: false },
              { text: RN`$1.204 \times 10^{23}$`, given: false },
              { text: RN`$14.20$`, given: true },
              { text: RN`$4.48$`, given: false }
            ]
          ]
        }
      ]
    },
    "4.4.1": {
      exerciseHeading: "แบบฝึกหัดที่ 4.4 เรื่อง กฎสัดส่วนคงที่",
      problems: [
        {
          num: "1",
          type: "exp-table-calc",
          prompt: RN`พิจารณาข้อมูลการเผาโลหะแมกนีเซียม ($\text{Mg}$) ร่วมกับแก๊สออกซิเจน ($\text{O}_2$) ได้สารประกอบแมกนีเซียมออกไซด์ ดังตาราง แล้วตอบคำถาม`,
          headers: ["การทดลองที่", "มวลของแมกนีเซียม (g)", "มวลของออกซิเจน (g)", "อัตราส่วนโดยมวล Mg : O"],
          rows: [
            [{ text: "1", given: true }, { text: "$1.20$", given: true }, { text: "$0.80$", given: true }, { text: "$1.50 : 1$", given: false }],
            [{ text: "2", given: true }, { text: "$1.80$", given: true }, { text: "$1.20$", given: true }, { text: "$1.50 : 1$", given: false }],
            [{ text: "3", given: true }, { text: "$2.40$", given: true }, { text: "$1.60$", given: true }, { text: "$1.50 : 1$", given: false }],
            [{ text: "4", given: true }, { text: "$3.00$", given: true }, { text: "$2.00$", given: true }, { text: "$1.50 : 1$", given: false }],
            [{ text: "5", given: true }, { text: "$3.60$", given: true }, { text: "$2.40$", given: true }, { text: "$1.50 : 1$", given: false }]
          ],
          subItems: [
            {
              label: RN`1) อัตราส่วนโดยมวลของแมกนีเซียมต่อออกซิเจนมีค่าเฉลี่ยเท่าใด`,
              lines: 2,
              solution: RN`$$\text{อัตราส่วนโดยมวล }\text{Mg}:\text{O} = \frac{1.20}{0.80} : \frac{0.80}{0.80} = 1.50 : 1$$`
            },
            {
              label: RN`2) อัตราส่วนโดยโมลของแมกนีเซียมต่อออกซิเจนในสารประกอบนี้มีค่าเท่าใด และเขียนสูตรเคมีได้อย่างไร`,
              lines: 2,
              solution: RN`$$\text{โมล }\text{Mg}:\text{O} = \frac{1.50}{24} : \frac{1.00}{16} = 0.0625 : 0.0625 = 1 : 1 \;\Longrightarrow\; \text{สูตรเคมีคือ }\text{MgO}$$`
            }
          ]
        },
        {
          num: "2",
          type: "calc",
          lines: 5,
          prompt: RN`ในการเผาสังกะสี ($\text{Zn}$) $16.25\text{ g}$ กับกำมะถัน ($\text{S}$) $10.00\text{ g}$ พบว่ามีกำมะถันเหลืออยู่ $2.00\text{ g}$ จงคำนวณอัตราส่วนโดยมวล และอัตราส่วนโดยโมลของสารประกอบที่เกิดขึ้น`,
          solution: RN`
            มวลของกำมะถัน ($\text{S}$) ที่ทำปฏิกิริยาจริง $= 10.00 - 2.00 = 8.00\text{ g}$
            $$\text{อัตราส่วนโดยมวล }\text{Zn}:\text{S} = \frac{16.25}{8.00} : \frac{8.00}{8.00} \approx 2.03 : 1$$
            $$\text{อัตราส่วนโดยโมล }\text{Zn}:\text{S} = \frac{16.25}{65} : \frac{8.00}{32} = 0.25 : 0.25 = 1 : 1 \;\;(\text{สูตรเคมี }\text{ZnS})$$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 5,
          prompt: RN`โพแทสเซียม ($\text{K}$) มวล $3.90\text{ g}$ ทำปฏิกิริยาพอดีกับแก๊สคลอรีน ($\text{Cl}_2$) $3.55\text{ g}$ ได้โพแทสเซียมคลอไรด์ ($\text{KCl}$) และถ้านำโพแทสเซียมคลอไรด์จากอีกแหล่งหนึ่งมวล $14.90\text{ g}$ มาวิเคราะห์ พบว่ามีคลอรีนเป็นองค์ประกอบอยู่ $7.10\text{ g}$ จงแสดงให้เห็นว่าการเกิดโพแทสเซียมคลอไรด์นี้เป็นไปตามกฎสัดส่วนคงที่`,
          solution: RN`
            <strong>วิธีที่ 1:</strong> อัตราส่วนโดยมวล $\text{K}:\text{Cl} = \dfrac{3.90}{3.55} : \dfrac{3.55}{3.55} = 1.10 : 1$<br/>
            <strong>วิธีที่ 2:</strong> มวลของ $\text{K} = 14.90 - 7.10 = 7.80\text{ g}$ $\;\Longrightarrow\;$ อัตราส่วนโดยมวล $\text{K}:\text{Cl} = \dfrac{7.80}{7.10} : \dfrac{7.10}{7.10} = 1.10 : 1$<br/>
            <strong>สรุป:</strong> อัตราส่วนโดยมวลของ $\text{K}:\text{Cl}$ จากทั้งสองวิธีเท่ากันคือ $1.10 : 1$ จึง<strong>เป็นไปตามกฎสัดส่วนคงที่</strong>
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 5,
          prompt: RN`กำมะถัน ($\text{S}$) $1.60\text{ g}$ ทำปฏิกิริยาพอดีกับแก๊สออกซิเจน ($\text{O}_2$) $1.60\text{ g}$ ได้แก๊สชนิดหนึ่ง เมื่อเตรียมแก๊สชนิดเดียวกันด้วยอีกวิธีหนึ่งแล้วนำมาวิเคราะห์ $20.0\text{ g}$ พบว่าประกอบด้วยกำมะถัน $10.0\text{ g}$ ข้อมูลเหล่านี้เป็นไปตามกฎสัดส่วนคงที่หรือไม่ เพราะเหตุใด`,
          solution: RN`
            <strong>วิธีที่ 1:</strong> อัตราส่วนโดยมวล $\text{S}:\text{O} = 1.60 : 1.60 = 1 : 1$ (คิดเป็น $\text{S} = 50.0\%$, $\text{O} = 50.0\%$)<br/>
            <strong>วิธีที่ 2:</strong> มวลของ $\text{O} = 20.0 - 10.0 = 10.0\text{ g}$ $\;\Longrightarrow\;$ อัตราส่วนโดยมวล $\text{S}:\text{O} = 10.0 : 10.0 = 1 : 1$<br/>
            <strong>สรุป:</strong> <strong>เป็นไปตามกฎสัดส่วนคงที่</strong> เพราะอัตราส่วนโดยมวลของ $\text{S}:\text{O}$ จากทั้งสองการทดลองมีค่าคงที่เท่ากับ $1 : 1$
          `
        }
      ]
    },
    "4.4.2": {
      exerciseHeading: "แบบฝึกหัดเรื่อง ร้อยละโดยมวลของธาตุ และแนวข้อสอบเพิ่มเติม",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 4,
          prompt: RN`จงคำนวณร้อยละโดยมวลของผลึกน้ำที่มีอยู่ในดีเกลือฝรั่ง ($\text{MgSO}_4 \cdot 7\text{H}_2\text{O}$)`,
          solution: RN`
            มวลสูตร $\text{MgSO}_4 \cdot 7\text{H}_2\text{O} = (24 + 32 + 64) + 7(18) = 120 + 126 = 246\text{ g/mol}$
            $$\%\text{H}_2\text{O} = \frac{126}{246} \times 100 \approx 51.22\%$$
            <strong>ตอบ:</strong> ร้อยละโดยมวลของน้ำผลึกเท่ากับ $51.22\%$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`จงคำนวณมวลเป็นกรัมของธาตุเหล็ก ($\text{Fe}$) ที่มีอยู่ในแร่ฮีมาไทต์ ($\text{Fe}_2\text{O}_3$) มวล $2.00\text{ kg}$`,
          solution: RN`
            มวลสูตร $\text{Fe}_2\text{O}_3 = 2(56) + 3(16) = 160\text{ g/mol}$ และ $2.00\text{ kg} = 2000\text{ g}$
            $$m_{\text{Fe}} = 2000\text{ g Fe}_2\text{O}_3 \times \frac{112\text{ g Fe}}{160\text{ g Fe}_2\text{O}_3} = 1400\text{ g}$$
            <strong>ตอบ:</strong> มีธาตุเหล็กอยู่ $1400\text{ g}$ (หรือ $1.40\text{ kg}$)
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 5,
          prompt: RN`สารประกอบแก๊สชนิดหนึ่งประกอบด้วยธาตุไนโตรเจนและออกซิเจน เมื่อนำสารประกอบนี้มา $4.60\text{ g}$ ทำให้สลายตัวจนหมด พบว่าได้แก๊สไนโตรเจน ($\text{N}_2$) ปริมาตร $1120\text{ mL}$ ที่ STP ที่เหลือเป็นแก๊สออกซิเจน จงคำนวณร้อยละโดยมวลของธาตุออกซิเจนในสารประกอบนี้`,
          solution: RN`
            หามวลของ $\text{N}_2$: $V = 1.12\text{ L}$ $\;\Longrightarrow\;$ $\dfrac{g}{28} = \dfrac{1.12}{22.4} \;\Longrightarrow\; g_{\text{N}} = 1.40\text{ g}$
            $$\%\text{N} = \frac{1.40}{4.60} \times 100 \approx 30.43\% \;\Longrightarrow\; \%\text{O} = 100 - 30.43 = 69.57\%$$
            <strong>ตอบ:</strong> ร้อยละโดยมวลของออกซิเจนเท่ากับ $69.57\%$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 5,
          prompt: RN`สารประกอบแก๊สชนิดหนึ่งมวล $8.80\text{ g}$ สลายตัวจนหมดได้แก๊สออกซิเจน ($\text{O}_2$) ปริมาตร $2.24\text{ L}$ ที่ STP ที่เหลือเป็นแก๊สไนโตรเจน ($\text{N}_2$) สารประกอบนี้มีปริมาณไนโตรเจนเป็นองค์ประกอบร้อยละเท่าใดโดยมวล`,
          solution: RN`
            หามวลของ $\text{O}_2$: $\dfrac{g}{32} = \dfrac{2.24}{22.4} \;\Longrightarrow\; g_{\text{O}} = 3.20\text{ g}$
            $$m_{\text{N}} = 8.80 - 3.20 = 5.60\text{ g} \;\Longrightarrow\; \%\text{N} = \frac{5.60}{8.80} \times 100 \approx 63.64\%$$
            <strong>ตอบ:</strong> มีไนโตรเจนเป็นองค์ประกอบร้อยละ $63.64$ โดยมวล
          `
        },
        {
          num: "5",
          type: "calc",
          badge: "แนวข้อสอบเพิ่มเติม",
          lines: 5,
          prompt: RN`สารอินทรีย์ตัวอย่างมวล $0.600\text{ g}$ ประกอบด้วยธาตุคาร์บอน ($\text{C}$) ไฮโดรเจน ($\text{H}$) และออกซิเจน ($\text{O}$) เมื่อเผาไหม้อย่างสมบูรณ์พบว่าเกิดแก๊สคาร์บอนไดออกไซด์ ($\text{CO}_2$) $0.880\text{ g}$ และไอน้ำ ($\text{H}_2\text{O}$) $0.360\text{ g}$ จงคำนวณร้อยละโดยมวลของคาร์บอน ไฮโดรเจน และออกซิเจนในสารตัวอย่าง`,
          solution: RN`
            $$m_{\text{C}} = 0.880 \times \frac{12}{44} = 0.240\text{ g} \;\Longrightarrow\; \%\text{C} = \frac{0.240}{0.600} \times 100 = 40.00\%$$
            $$m_{\text{H}} = 0.360 \times \frac{2}{18} = 0.040\text{ g} \;\Longrightarrow\; \%\text{H} = \frac{0.040}{0.600} \times 100 \approx 6.67\%$$
            $$\%\text{O} = 100 - (40.00 + 6.67) = 53.33\%$$
            <strong>ตอบ:</strong> $\text{C} = 40.00\%$, $\text{H} = 6.67\%$ และ $\text{O} = 53.33\%$
          `
        },
        {
          num: "6",
          type: "mcq",
          badge: "แนวข้อสอบเพิ่มเติม",
          lines: 3,
          prompt: RN`กำหนดสารประกอบ $4$ ชนิด ได้แก่ $\text{CO}$ ($M=28$), $\text{CO}_2$ ($M=44$), $\text{SO}_2$ ($M=64$) และ $\text{H}_2\text{O}$ ($M=18$) ข้อใดเปรียบเทียบร้อยละโดยมวลของธาตุออกซิเจน ($\text{O}$) ได้ถูกต้อง`,
          choices: [
            RN`1. $\text{CO}_2 > \text{H}_2\text{O} > \text{SO}_2 > \text{CO}$`,
            RN`2. $\text{H}_2\text{O} > \text{CO}_2 > \text{CO} > \text{SO}_2$`,
            RN`3. $\text{H}_2\text{O} > \text{SO}_2 > \text{CO}_2 > \text{CO}$`,
            RN`4. $\text{CO} > \text{CO}_2 > \text{H}_2\text{O} > \text{SO}_2$`,
            RN`5. $\text{SO}_2 > \text{CO}_2 > \text{CO} > \text{H}_2\text{O}$`
          ],
          solution: RN`
            คำนวณ $\%\text{O}$ ของแต่ละสาร:<br/>
            • $\text{H}_2\text{O} = \frac{16}{18}\times 100 = 88.89\%$ &nbsp;|&nbsp; • $\text{CO}_2 = \frac{32}{44}\times 100 = 72.73\%$<br/>
            • $\text{CO} = \frac{16}{28}\times 100 = 57.14\%$ &nbsp;|&nbsp; • $\text{SO}_2 = \frac{32}{64}\times 100 = 50.00\%$<br/>
            <strong>ตอบข้อ 2:</strong> $\text{H}_2\text{O} > \text{CO}_2 > \text{CO} > \text{SO}_2$
          `
        },
        {
          num: "7",
          type: "mcq",
          badge: "แนวข้อสอบเพิ่มเติม",
          lines: 4,
          prompt: RN`สารประกอบชนิดหนึ่งของธาตุสมมติ $X$ มีสูตรเคมีคือ $\text{H}_4X_2\text{O}_7$ หากสารประกอบนี้มีธาตุออกซิเจนอยู่ร้อยละ $62.92$ โดยมวล ธาตุ $X$ มีมวลต่อโมลกี่กรัมต่อโมล`,
          choices: [
            RN`1. $28.0$`,
            RN`2. $31.0$`,
            RN`3. $32.0$`,
            RN`4. $35.5$`,
            RN`5. $40.0$`
          ],
          solution: RN`
            มวลของ $\text{O}$ ในสูตร $= 7 \times 16 = 112\text{ g/mol}$
            $$62.92 = \frac{112}{M_{\text{สารประกอบ}}} \times 100 \;\Longrightarrow\; M_{\text{สารประกอบ}} = \frac{11200}{62.92} \approx 178.0\text{ g/mol}$$
            $$4(1) + 2X + 112 = 178.0 \;\Longrightarrow\; 2X = 62.0 \;\Longrightarrow\; X = 31.0\text{ g/mol}$$
            <strong>ตอบข้อ 2:</strong> $31.0\text{ g/mol}$
          `
        }
      ]
    },
    "4.4.3": {
      exerciseHeading: "แบบฝึกหัดที่ 4.5 เรื่อง สูตรอย่างง่ายและสูตรโมเลกุล",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 6,
          prompt: RN`กรดซักซินิก (succinic acid) มีมวลโมเลกุลเท่ากับ $118$ ประกอบด้วยคาร์บอน ($\text{C}$) ร้อยละ $40.68$ ไฮโดรเจน ($\text{H}$) ร้อยละ $5.08$ และออกซิเจน ($\text{O}$) ร้อยละ $54.24$ โดยมวล จงหาสูตรเอมพิริคัลและสูตรโมเลกุลของกรดซักซินิก`,
          solution: RN`
            $$\text{C} : \text{H} : \text{O} = \frac{40.68}{12} : \frac{5.08}{1} : \frac{54.24}{16} = 3.39 : 5.08 : 3.39$$
            หารด้วย $3.39$: $\;1 : 1.50 : 1 \;\xrightarrow{\times 2}\; 2 : 3 : 2 \;\Longrightarrow\; \text{สูตรเอมพิริคัลคือ }\text{C}_2\text{H}_3\text{O}_2$ ($M_{\text{emp}} = 59$)
            $$k = \frac{118}{59} = 2 \;\Longrightarrow\; \text{สูตรโมเลกุล} = (\text{C}_2\text{H}_3\text{O}_2)_2 = \text{C}_4\text{H}_6\text{O}_4$$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 6,
          prompt: RN`แก๊สไฮโดรคาร์บอนชนิดหนึ่งประกอบด้วยธาตุคาร์บอน ($\text{C}$) ร้อยละ $85.71$ และที่เหลือเป็นธาตุไฮโดรเจน ($\text{H}$) โดยมวล ถ้าแก๊สชนิดนี้มีความหนาแน่น $1.875\text{ g/L}$ ที่ STP จงคำนวณหาสูตรโมเลกุลของแก๊สนี้`,
          solution: RN`
            ร้อยละของ $\text{H} = 100 - 85.71 = 14.29\%$
            $$\text{C} : \text{H} = \frac{85.71}{12} : \frac{14.29}{1} = 7.14 : 14.29 = 1 : 2 \;\Longrightarrow\; \text{สูตรเอมพิริคัลคือ }\text{CH}_2 \; (M_{\text{emp}} = 14)$$
            หามวลโมเลกุลจากความหนาแน่นที่ STP: $M = 1.875 \times 22.4 = 42.0\text{ g/mol}$
            $$k = \frac{42.0}{14} = 3 \;\Longrightarrow\; \text{สูตรโมเลกุลคือ }\text{C}_3\text{H}_6$$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 5,
          prompt: RN`อะลูมิเนียม ($\text{Al}$) มวล $5.40\text{ g}$ เผาไหม้กับแก๊สออกซิเจนได้สารประกอบออกไซด์หนัก $10.20\text{ g}$ จงหาสูตรเอมพิริคัลของสารประกอบออกไซด์นี้`,
          solution: RN`
            มวลของออกซิเจน $= 10.20 - 5.40 = 4.80\text{ g}$
            $$\text{Al} : \text{O} = \frac{5.40}{27} : \frac{4.80}{16} = 0.20 : 0.30 = 1 : 1.5 \;\xrightarrow{\times 2}\; 2 : 3$$
            <strong>ตอบ:</strong> สูตรเอมพิริคัลคือ $\text{Al}_2\text{O}_3$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 5,
          prompt: RN`ไนโตรเจน ($\text{N}$) มวล $2.80\text{ g}$ รวมตัวกับออกซิเจนได้สารประกอบออกไซด์หนัก $9.20\text{ g}$ ถ้าสารประกอบนี้มีมวลโมเลกุลเท่ากับ $92$ จงหาสูตรเอมพิริคัลและสูตรโมเลกุล`,
          solution: RN`
            มวลของออกซิเจน $= 9.20 - 2.80 = 6.40\text{ g}$
            $$\text{N} : \text{O} = \frac{2.80}{14} : \frac{6.40}{16} = 0.20 : 0.40 = 1 : 2 \;\Longrightarrow\; \text{สูตรเอมพิริคัลคือ }\text{NO}_2 \; (M_{\text{emp}} = 46)$$
            $$k = \frac{92}{46} = 2 \;\Longrightarrow\; \text{สูตรโมเลกุลคือ }\text{N}_2\text{O}_4$$
          `
        },
        {
          num: "5",
          type: "mcq",
          lines: 5,
          prompt: RN`คาเฟอีนประกอบด้วยธาตุ $\text{C, H, N}$ และ $\text{O}$ มีมวลโมเลกุลเท่ากับ $194$ เมื่อนำไปวิเคราะห์พบว่ามี $\text{C } 49.48\%$, $\text{H } 5.15\%$ และ $\text{N } 28.87\%$ โดยมวล สูตรโมเลกุลของคาเฟอีนคือข้อใด`,
          choices: [
            RN`1. $\text{C}_4\text{H}_5\text{N}_2\text{O}$`,
            RN`2. $\text{C}_6\text{H}_8\text{N}_4\text{O}_3$`,
            RN`3. $\text{C}_8\text{H}_{10}\text{N}_4\text{O}_2$`,
            RN`4. $\text{C}_8\text{H}_{12}\text{N}_2\text{O}_3$`,
            RN`5. $\text{C}_9\text{H}_{10}\text{N}_2\text{O}_3$`
          ],
          solution: RN`
            ร้อยละของ $\text{O} = 100 - (49.48 + 5.15 + 28.87) = 16.50\%$
            $$\text{C} : \text{H} : \text{N} : \text{O} = \frac{49.48}{12} : \frac{5.15}{1} : \frac{28.87}{14} : \frac{16.50}{16} = 4.12 : 5.15 : 2.06 : 1.03$$
            หารด้วย $1.03$ ได้ $4 : 5 : 2 : 1 \;\Longrightarrow\; \text{C}_4\text{H}_5\text{N}_2\text{O}$ ($M_{\text{emp}} = 97$)<br/>
            $k = \frac{194}{97} = 2 \;\Longrightarrow\; \text{สูตรโมเลกุลคือ }\text{C}_8\text{H}_{10}\text{N}_4\text{O}_2$ <strong>(ตอบข้อ 3)</strong>
          `
        },
        {
          num: "6",
          type: "calc",
          lines: 5,
          prompt: RN`สารประกอบแมงกานีสออกไซด์ชนิดหนึ่งมวล $22.90\text{ g}$ เมื่อนำมาวิเคราะห์ธาตุองค์ประกอบพบว่ามีปริมาณธาตุออกซิเจน $6.40\text{ g}$ จงคำนวณหาสูตรเอมพิริคัลของแมงกานีสออกไซด์นี้ (กำหนด $\text{Mn} = 55$)`,
          solution: RN`
            มวลของ $\text{Mn} = 22.90 - 6.40 = 16.50\text{ g}$
            $$\text{Mn} : \text{O} = \frac{16.50}{55} : \frac{6.40}{16} = 0.30 : 0.40 = 1 : \frac{4}{3} \;\xrightarrow{\times 3}\; 3 : 4$$
            <strong>ตอบ:</strong> สูตรเอมพิริคัลคือ $\text{Mn}_3\text{O}_4$
          `
        }
      ]
    },
    "4.5": {
      exerciseHeading: "แบบฝึกหัดที่ 4.6 เรื่อง การคำนวณปริมาณสารด้วยวิธีแฟกเตอร์เปลี่ยนหน่วย",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 3,
          prompt: RN`แก๊สแอมโมเนีย ($\text{NH}_3$) มวล $8.50\text{ g}$ มีปริมาตรเท่าใดที่ STP (แสดงวิธีทำแบบแฟกเตอร์เปลี่ยนหน่วย)`,
          solution: RN`
            $$8.50\text{ g NH}_3 \times \frac{1\text{ mol NH}_3}{17\text{ g NH}_3} \times \frac{22.4\text{ L NH}_3}{1\text{ mol NH}_3} = 11.20\text{ L NH}_3$$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 3,
          prompt: RN`แก๊สมีเทน ($\text{CH}_4$) จำนวน $3.01 \times 10^{24}$ โมเลกุล มีมวลกี่กรัม`,
          solution: RN`
            $$3.01 \times 10^{24}\text{ molecule CH}_4 \times \frac{16\text{ g CH}_4}{6.02 \times 10^{23}\text{ molecule CH}_4} = 80.0\text{ g CH}_4$$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 3,
          prompt: RN`จงหามวลของกำมะถัน ($\text{S}$) ที่มีอยู่ในแก๊สซัลเฟอร์ไดออกไซด์ ($\text{SO}_2$) ปริมาตร $560.0\text{ mL}$ ที่ STP`,
          solution: RN`
            $$560.0\text{ mL SO}_2 \times \frac{1\text{ L SO}_2}{1000\text{ mL SO}_2} \times \frac{1\text{ mol SO}_2}{22.4\text{ L SO}_2} \times \frac{32\text{ g S}}{1\text{ mol SO}_2} = 0.80\text{ g S}$$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 3,
          prompt: RN`แก๊สไนโตรเจนไดออกไซด์ ($\text{NO}_2$) จำนวน $23.00\text{ g}$ มีปริมาตรเท่าใดที่ STP`,
          solution: RN`
            $$23.00\text{ g NO}_2 \times \frac{1\text{ mol NO}_2}{46\text{ g NO}_2} \times \frac{22.4\text{ L NO}_2}{1\text{ mol NO}_2} = 11.20\text{ L NO}_2$$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 3,
          prompt: RN`จงหาจำนวนอนุภาคของแก๊สอีเทน ($\text{C}_2\text{H}_6$) ปริมาตร $2.24\text{ L}$ ที่ STP`,
          solution: RN`
            $$2.24\text{ L C}_2\text{H}_6 \times \frac{1\text{ mol C}_2\text{H}_6}{22.4\text{ L C}_2\text{H}_6} \times \frac{6.02 \times 10^{23}\text{ molecule C}_2\text{H}_6}{1\text{ mol C}_2\text{H}_6} = 6.02 \times 10^{22}\text{ molecule C}_2\text{H}_6$$
          `
        },
        {
          num: "6",
          type: "calc",
          lines: 3,
          prompt: RN`ทองแดง ($\text{Cu}$) มีมวลอะตอม $63.5$ มีความหนาแน่น $8.96\text{ g/mL}$ จงคำนวณปริมาตรของทองแดง $1.00\text{ mol}$`,
          solution: RN`
            $$1.00\text{ mol Cu} \times \frac{63.5\text{ g Cu}}{1\text{ mol Cu}} \times \frac{1\text{ mL Cu}}{8.96\text{ g Cu}} \approx 7.09\text{ mL Cu}$$
          `
        },
        {
          num: "7",
          type: "calc",
          lines: 4,
          prompt: RN`จงหามวลของธาตุแมกนีเซียม ($\text{Mg}$) ที่มีจำนวนอะตอมเท่ากับธาตุแคลเซียม ($\text{Ca}$) มวล $10.00\text{ g}$`,
          solution: RN`
            $$10.00\text{ g Ca} \times \frac{1\text{ mol Ca}}{40\text{ g Ca}} \times \frac{6.02 \times 10^{23}\text{ atom}}{1\text{ mol Ca}} \times \frac{24\text{ g Mg}}{6.02 \times 10^{23}\text{ atom}} = 6.00\text{ g Mg}$$
          `
        }
      ]
    }
  }
};
})();
