(() => {
  window.CHEM_CHAPTERS = window.CHEM_CHAPTERS || {};
  window.CHEM_CHAPTERS.ch4 = window.CHEM_CHAPTERS.ch4 || { sets: {} };

// Original Reference Set (ชุดเอกสารต้นฉบับพิมพ์ใหม่สะอาดจาก เคมี (1).pdf พร้อมเฉลยที่ตรวจสอบถูกต้อง 100%)
// All 18 pages digitized cleanly with LaTeX and verified solutions (fixing student errors in the scanned copy).

const RO = String.raw;

window.CHEM_CHAPTERS.ch4.sets = window.CHEM_CHAPTERS.ch4.sets || {};

window.CHEM_CHAPTERS.ch4.sets.original = {
  id: "original",
  label: "ชุดเอกสารต้นฉบับ (พิมพ์ใหม่)",
  badge: "ชุดทบทวนตามเอกสารต้นฉบับ เคมี (1).pdf • แก้ไขสมบูรณ์",
  sections: {
    "4.1": {
      exerciseHeading: "โจทย์ตัวอย่างและแบบฝึกหัดที่ 4.1 เรื่อง มวลอะตอม",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 4,
          prompt: RO`ธาตุแมกนีเซียม ($\text{Mg}$) $5$ อะตอม มีมวล $2.015 \times 10^{-22}\text{ g}$ มวลอะตอมสัมพัทธ์ของธาตุแมกนีเซียมมีค่าเท่าใด`,
          solution: RO`
            $$\text{มวลของ }\text{Mg}\; 1\text{ อะตอม} = \frac{2.015 \times 10^{-22}\text{ g}}{5} = 4.03 \times 10^{-23}\text{ g}$$
            $$\text{มวลอะตอมสัมพัทธ์} = \frac{4.03 \times 10^{-23}\text{ g}}{1.66 \times 10^{-24}\text{ g}} \approx 24.28$$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 4,
          prompt: RO`จงหามวลอะตอมสัมพัทธ์ของ $^{32}\text{S}$ เมื่อ $^{32}\text{S}$ จำนวน $1$ อะตอม มีมวล $53.05 \times 10^{-24}\text{ g}$ และค่าที่คำนวณได้มากกว่าหรือน้อยกว่าค่าที่ปรากฏในตารางธาตุ อธิบายได้อย่างไร`,
          solution: RO`
            $$\text{มวลอะตอมสัมพัทธ์ของ }{}^{32}\text{S} = \frac{53.05 \times 10^{-24}\text{ g}}{1.66 \times 10^{-24}\text{ g}} \approx 31.96$$
            <strong>อธิบาย:</strong> ค่าที่คำนวณได้ ($31.96$) <strong>น้อยกว่า</strong>ค่าในตารางธาตุ ($32.06$) เพราะในตารางธาตุแสดง<strong>มวลอะตอมเฉลี่ย</strong>ของทุกไอโซโทปในธรรมชาติของธาตุกำมะถัน
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 4,
          prompt: RO`ธาตุยูโรเพียม ($\text{Eu}$) พบในธรรมชาติ $2$ ไอโซโทป คือ $^{151}\text{Eu}$ มีมวลอะตอมเท่ากับ $150.92$ และ $^{153}\text{Eu}$ มีมวลอะตอมเท่ากับ $152.92$ ถ้ามวลอะตอมเฉลี่ยของธาตุยูโรเพียมเท่ากับ $151.96$ จงหาปริมาณร้อยละของธาตุยูโรเพียมแต่ละไอโซโทป`,
          solution: RO`
            กำหนด $^{151}\text{Eu} = x\%$ และ $^{153}\text{Eu} = (100 - x)\%$
            $$151.96 = \frac{150.92x + 152.92(100 - x)}{100} \;\Longrightarrow\; 15196 = 15292 - 2.00x \;\Longrightarrow\; x = 48.0\%$$
            <strong>ตอบ:</strong> $^{151}\text{Eu} = 48.0\%$ และ $^{153}\text{Eu} = 52.0\%$
          `
        },
        {
          num: "4",
          type: "calc",
          badge: "แบบฝึกหัด 4.1",
          lines: 3,
          prompt: RO`ธาตุฟอสฟอรัส ($_{15}\text{P}$) มีมวลอะตอม $5.14 \times 10^{-23}\text{ g}$ มวลอะตอมสัมพัทธ์ของธาตุฟอสฟอรัสมีค่าเท่าใด`,
          solution: RO`
            $$\text{มวลอะตอมสัมพัทธ์} = \frac{5.14 \times 10^{-23}\text{ g}}{1.66 \times 10^{-24}\text{ g}} \approx 30.96$$
          `
        },
        {
          num: "5",
          type: "calc",
          badge: "แบบฝึกหัด 4.1",
          lines: 4,
          prompt: RO`ธาตุซิลิคอน ($\text{Si}$) ที่พบในธรรมชาติมี $3$ ไอโซโทป มีมวลอะตอมของแต่ละไอโซโทปเท่ากับ $27.98$, $28.98$ และ $29.97$ โดยมีปริมาณร้อยละเป็น $92.21$, $4.70$ และ $3.09$ ตามลำดับ จงหามวลอะตอมเฉลี่ยของธาตุซิลิคอน`,
          solution: RO`
            $$\text{มวลอะตอมเฉลี่ย} = \frac{(27.98 \times 92.21) + (28.98 \times 4.70) + (29.97 \times 3.09)}{100} = \frac{2808.8491}{100} \approx 28.09$$
          `
        },
        {
          num: "6",
          type: "calc",
          badge: "แบบฝึกหัด 4.1",
          lines: 4,
          prompt: RO`ธาตุเงิน ($\text{Ag}$) ที่พบในธรรมชาติมี $2$ ไอโซโทป คือ $^{107}\text{Ag}$ มีมวลอะตอมเท่ากับ $106.91$ และ $^{109}\text{Ag}$ พบในธรรมชาติร้อยละ $48.16$ ถ้าธาตุเงินมีมวลอะตอมเฉลี่ยเท่ากับ $107.87$ จงคำนวณมวลอะตอมของ $^{109}\text{Ag}$`,
          solution: RO`
            ร้อยละของ $^{107}\text{Ag} = 100 - 48.16 = 51.84\%$
            $$107.87 = \frac{(106.91 \times 51.84) + (48.16x)}{100} \;\Longrightarrow\; 48.16x = 5244.7856 \;\Longrightarrow\; x \approx 108.90$$
          `
        }
      ]
    },
    "4.2": {
      exerciseHeading: "ตัวอย่างและแบบฝึกหัดที่ 4.1 เรื่อง มวลโมเลกุลและมวลสูตร",
      problems: [
        {
          num: "1",
          type: "inline-list",
          prompt: RO`จงหามวลโมเลกุลของสารต่อไปนี้`,
          items: [
            { label: RO`1) ไฮโดรเจนซัลไฟด์ ($\text{H}_2\text{S}$)`, answer: RO`$2(1) + 32 = 34$` },
            { label: RO`2) ไนโตรเจนไดออกไซด์ ($\text{NO}_2$)`, answer: RO`$14 + 2(16) = 46$` },
            { label: RO`3) กรดซัลฟิวริก ($\text{H}_2\text{SO}_4$)`, answer: RO`$2(1) + 32 + 4(16) = 98$` },
            { label: RO`4) กรดไนทริก ($\text{HNO}_3$)`, answer: RO`$1 + 14 + 3(16) = 63$` },
            { label: RO`5) แอสไพริน ($\text{C}_9\text{H}_8\text{O}_4$)`, answer: RO`$9(12) + 8(1) + 4(16) = 180$` },
            { label: RO`6) กรดคาร์บอนิก ($\text{H}_2\text{CO}_3$)`, answer: RO`$2(1) + 12 + 3(16) = 62$` },
            { label: RO`7) น้ำตาลกลูโคส ($\text{C}_6\text{H}_{12}\text{O}_6$)`, answer: RO`$6(12) + 12(1) + 6(16) = 180$` },
            { label: RO`8) กรดแอซิติก ($\text{CH}_3\text{COOH}$)`, answer: RO`$2(12) + 4(1) + 2(16) = 60$` },
            { label: RO`9) เอทิลแอลกอฮอล์ ($\text{CH}_3\text{CH}_2\text{OH}$)`, answer: RO`$2(12) + 6(1) + 16 = 46$` },
            { label: RO`10) ไดคลอโรมีเทน ($\text{CH}_2\text{Cl}_2$)`, answer: RO`$12 + 2(1) + 2(35.5) = 85$` }
          ]
        },
        {
          num: "2",
          type: "inline-list",
          prompt: RO`จงหามวลสูตรของสารต่อไปนี้`,
          items: [
            { label: RO`1) โพแทสเซียมคาร์บอเนต ($\text{K}_2\text{CO}_3$)`, answer: RO`$2(39) + 12 + 3(16) = 138$` },
            { label: RO`2) โซเดียมฟอสเฟต ($\text{Na}_3\text{PO}_4$)`, answer: RO`$3(23) + 31 + 4(16) = 164$` },
            { label: RO`3) แบเรียมคลอไรด์ ($\text{BaCl}_2$)`, answer: RO`$137 + 2(35.5) = 208$` },
            { label: RO`4) แคลเซียมไนเทรต ($\text{Ca(NO}_3)_2$)`, answer: RO`$40 + 2(14 + 48) = 164$` },
            { label: RO`5) แมกนีเซียมซัลเฟต ($\text{MgSO}_4$)`, answer: RO`$24 + 32 + 4(16) = 120$` },
            { label: RO`6) คอปเปอร์(II)ซัลไฟด์ ($\text{CuS}$)`, answer: RO`$63.5 + 32 = 95.5$` },
            { label: RO`7) อะลูมิเนียมออกไซด์ ($\text{Al}_2\text{O}_3$)`, answer: RO`$2(27) + 3(16) = 102$` },
            { label: RO`8) แคลเซียมไฮดรอกไซด์ ($\text{Ca(OH)}_2$)`, answer: RO`$40 + 2(16 + 1) = 74$` },
            { label: RO`9) โซเดียมไฮโดรเจนคาร์บอเนต ($\text{NaHCO}_3$)`, answer: RO`$23 + 1 + 12 + 48 = 84$` },
            { label: RO`10) โพแทสเซียมเปอร์แมงกาเนต ($\text{KMnO}_4$)`, answer: RO`$39 + 55 + 4(16) = 158$` }
          ]
        }
      ]
    },
    "4.3.1": {
      exerciseHeading: "ตัวอย่างและแบบฝึกหัดที่ 4.2 เรื่อง ความสัมพันธ์ระหว่างโมล มวล และจำนวนอนุภาค",
      problems: [
        {
          num: "1",
          type: "inline-list",
          cols: 1,
          badge: "ตัวอย่าง",
          prompt: RO`จงตอบคำถามเกี่ยวกับแก๊สคาร์บอนไดออกไซด์ ($\text{CO}_2$) จำนวน $1.0\text{ mol}$`,
          items: [
            { label: RO`1) มวลต่อโมล`, answer: RO`$44\text{ g/mol}$` },
            { label: RO`2) จำนวนอนุภาคต่อโมล`, answer: RO`$6.02 \times 10^{23}\text{ โมเลกุล}$` },
            { label: RO`3) จำนวนโมลของอะตอมคาร์บอน ($\text{C}$)`, answer: RO`$1.0\text{ mol}$` },
            { label: RO`4) จำนวนโมลของอะตอมออกซิเจน ($\text{O}$)`, answer: RO`$2.0\text{ mol}$` },
            { label: RO`5) จำนวนอนุภาคของอะตอมคาร์บอน ($\text{C}$)`, answer: RO`$6.02 \times 10^{23}\text{ อะตอม}$` },
            { label: RO`6) จำนวนอนุภาคของอะตอมออกซิเจน ($\text{O}$)`, answer: RO`$2 \times 6.02 \times 10^{23} = 1.204 \times 10^{24}\text{ อะตอม}$` }
          ]
        },
        {
          num: "2",
          type: "sub-calc",
          badge: "แบบฝึกหัด 4.2",
          prompt: RO`จงคำนวณจำนวนโมลของสารที่กำหนดให้ต่อไปนี้`,
          subItems: [
            {
              label: RO`1) เหล็ก ($\text{Fe}$) $10.54 \times 10^{25}$ อะตอม`,
              lines: 2,
              solution: RO`$$n = \frac{10.54 \times 10^{25}}{6.02 \times 10^{23}} \approx 175.08\text{ mol}$$`
            },
            {
              label: RO`2) โซเดียมไอออน ($\text{Na}^+$) $3.01 \times 10^{21}$ ไอออน`,
              lines: 2,
              solution: RO`$$n = \frac{3.01 \times 10^{21}}{6.02 \times 10^{23}} = 5.0 \times 10^{-3}\text{ mol} \; (0.005\text{ mol})$$`
            },
            {
              label: RO`3) น้ำ ($\text{H}_2\text{O}$) $0.72\text{ g}$`,
              lines: 2,
              solution: RO`$$n = \frac{0.72}{18} = 0.04\text{ mol}$$`
            }
          ]
        },
        {
          num: "3",
          type: "sub-calc",
          badge: "แบบฝึกหัด 4.2",
          prompt: RO`จงคำนวณจำนวนอนุภาคของสารที่กำหนดให้ต่อไปนี้`,
          subItems: [
            {
              label: RO`1) อาร์กอน ($\text{Ar}$) $3.00\text{ mol}$`,
              lines: 2,
              solution: RO`$$N = 3.00 \times 6.02 \times 10^{23} = 1.806 \times 10^{24}\text{ อะตอม}$$`
            },
            {
              label: RO`2) เหล็ก ($\text{Fe}$) $148.40\text{ g}$`,
              lines: 2,
              solution: RO`$$n = \frac{148.40}{56} = 2.65\text{ mol} \;\Longrightarrow\; N = 2.65 \times 6.02 \times 10^{23} = 1.595 \times 10^{24}\text{ อะตอม}$$`
            }
          ]
        },
        {
          num: "4",
          type: "sub-calc",
          badge: "แบบฝึกหัด 4.2",
          prompt: RO`จงระบุมวลของสารที่กำหนดให้ต่อไปนี้`,
          subItems: [
            {
              label: RO`1) คาร์บอน ($\text{C}$) $1.80\text{ mol}$`,
              lines: 2,
              solution: RO`$$g = 1.80 \times 12 = 21.60\text{ g}$$`
            },
            {
              label: RO`2) ฟอสฟอรัส ($\text{P}$) $6.02 \times 10^{22}$ อะตอม`,
              lines: 2,
              solution: RO`$$n = \frac{6.02 \times 10^{22}}{6.02 \times 10^{23}} = 0.10\text{ mol} \;\Longrightarrow\; g = 0.10 \times 31 = 3.10\text{ g}$$`
            },
            {
              label: RO`3) แก๊สคลอรีน ($\text{Cl}_2$) $1.505 \times 10^{23}$ โมเลกุล`,
              lines: 2,
              solution: RO`$$n = \frac{1.505 \times 10^{23}}{6.02 \times 10^{23}} = 0.25\text{ mol} \;\Longrightarrow\; g = 0.25 \times 71 = 17.75\text{ g}$$`
            }
          ]
        },
        {
          num: "5",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 4,
          prompt: RO`แคลเซียมฟอสเฟต ($\text{Ca}_3(\text{PO}_4)_2$) $0.50\text{ mol}$ ประกอบด้วยแคลเซียมไอออน ($\text{Ca}^{2+}$) และฟอสเฟตไอออน ($\text{PO}_4^{3-}$) อย่างละกี่ไอออน`,
          solution: RO`
            $$\text{Ca}^{2+}: \; 3 \times 0.50 \times 6.02 \times 10^{23} = 9.03 \times 10^{23}\text{ ไอออน}$$
            $$\text{PO}_4^{3-}: \; 2 \times 0.50 \times 6.02 \times 10^{23} = 6.02 \times 10^{23}\text{ ไอออน}$$
          `
        },
        {
          num: "6",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 4,
          prompt: RO`จะต้องใช้อะลูมิเนียมซัลเฟต ($\text{Al}_2(\text{SO}_4)_3$) กี่กรัม ที่สามารถแตกตัวให้อะลูมิเนียมไอออน ($\text{Al}^{3+}$) จำนวน $6.02 \times 10^{22}$ ไอออน`,
          solution: RO`
            $M(\text{Al}_2(\text{SO}_4)_3) = 2(27) + 3(32 + 64) = 342\text{ g/mol}$
            $$\frac{g}{342} = \frac{6.02 \times 10^{22}}{2 \times (6.02 \times 10^{23})} = 0.05 \;\Longrightarrow\; g = 0.05 \times 342 = 17.1\text{ g}$$
          `
        },
        {
          num: "7",
          type: "calc",
          badge: "แบบฝึกหัด 4.2",
          lines: 4,
          prompt: RO`ต้องใช้โพแทสเซียมซัลเฟต ($\text{K}_2\text{SO}_4$) กี่กรัม ที่แตกตัวให้ซัลเฟตไอออน ($\text{SO}_4^{2-}$) จำนวน $3.01 \times 10^{23}$ ไอออน`,
          solution: RO`
            $M(\text{K}_2\text{SO}_4) = 2(39) + 32 + 64 = 174\text{ g/mol}$ และ $1\text{ mol}$ แตกตัวให้ $\text{SO}_4^{2-}$ $1\text{ mol}$
            $$\frac{g}{174} = \frac{3.01 \times 10^{23}}{1 \times (6.02 \times 10^{23})} = 0.50 \;\Longrightarrow\; g = 0.50 \times 174 = 87.0\text{ g}$$
          `
        }
      ]
    },
    "4.3.2": {
      exerciseHeading: "ตัวอย่างและแบบฝึกหัดที่ 4.3 เรื่อง โมลกับปริมาตรของแก๊ส",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "แบบฝึกหัด 4.3",
          lines: 4,
          prompt: RO`แก๊สไนโตรเจนไดออกไซด์ ($\text{NO}_2$) จำนวน $11.50\text{ g}$ มีจำนวนโมเลกุล และปริมาตรเท่าใดที่ STP`,
          solution: RO`
            $M(\text{NO}_2) = 14 + 32 = 46\text{ g/mol} \;\Longrightarrow\; n = \frac{11.50}{46} = 0.25\text{ mol}$
            $$N = 0.25 \times 6.02 \times 10^{23} = 1.505 \times 10^{23}\text{ โมเลกุล}, \qquad V_{\text{STP}} = 0.25 \times 22.4 = 5.60\text{ L}$$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "แบบฝึกหัด 4.3",
          lines: 3,
          prompt: RO`คำนวณมวลโมเลกุลของแก๊สชนิดหนึ่ง ที่มีความหนาแน่นที่ STP เป็น $1.79\text{ g/L}$`,
          solution: RO`
            $$M = D_{\text{STP}} \times 22.4 = 1.79 \times 22.4 \approx 40.10\text{ g/mol}$$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "แบบฝึกหัด 4.3",
          lines: 4,
          prompt: RO`แก๊สไนโตรเจน ($\text{N}_2$) $84.0\text{ g}$ มีความหนาแน่นเท่าใดที่ STP`,
          solution: RO`
            $M(\text{N}_2) = 28\text{ g/mol}$ (หรือ $n = 3.0\text{ mol}$, $V = 67.2\text{ L}$)
            $$D_{\text{STP}} = \frac{M}{22.4} = \frac{28}{22.4} = 1.25\text{ g/L}$$
          `
        },
        {
          num: "4",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 4,
          prompt: RO`แอมเฟตามีน (amphetamine) มีสูตร $\text{C}_9\text{H}_{13}\text{N}$ มีความหนาแน่น $0.949\text{ g/mL}$ จงคำนวณปริมาตรของแอมเฟตามีนที่ $1.25\text{ mol}$`,
          solution: RO`
            $M(\text{C}_9\text{H}_{13}\text{N}) = 9(12) + 13(1) + 14 = 135\text{ g/mol}$
            $$m = 1.25 \times 135 = 168.75\text{ g} \;\Longrightarrow\; V = \frac{168.75}{0.949} \approx 177.82\text{ mL}\; (0.178\text{ L})$$
          `
        },
        {
          num: "5",
          type: "fill-table",
          badge: "แบบฝึกหัด 4.3",
          prompt: RO`จงเติมข้อมูลของแก๊สให้สมบูรณ์จากตารางที่กำหนดให้ต่อไปนี้`,
          headers: ["แก๊ส", "จำนวนโมล (mol)", "จำนวนอนุภาค", "มวล (g)", "ปริมาตรที่ STP (L)"],
          rows: [
            [
              { text: RO`นีออน ($\text{Ne}$)`, given: true },
              { text: RO`$2.00$`, given: false },
              { text: RO`$1.204 \times 10^{24}$`, given: false },
              { text: RO`$40.00$`, given: true },
              { text: RO`$44.80$`, given: false }
            ],
            [
              { text: RO`ออกซิเจน ($\text{O}_2$)`, given: true },
              { text: RO`$0.50$`, given: true },
              { text: RO`$3.01 \times 10^{23}$`, given: false },
              { text: RO`$16.00$`, given: true },
              { text: RO`$11.20$`, given: false }
            ],
            [
              { text: RO`แอมโมเนีย ($\text{NH}_3$)`, given: true },
              { text: RO`$2.50$`, given: true },
              { text: RO`$1.505 \times 10^{24}$`, given: true },
              { text: RO`$42.50$`, given: false },
              { text: RO`$56.00$`, given: false }
            ],
            [
              { text: RO`ไฮโดรเจนคลอไรด์ ($\text{HCl}$)`, given: true },
              { text: RO`$0.02$`, given: false },
              { text: RO`$1.204 \times 10^{22}$`, given: true },
              { text: RO`$0.73$`, given: false },
              { text: RO`$0.448$`, given: false }
            ],
            [
              { text: RO`ซัลเฟอร์ไดออกไซด์ ($\text{SO}_2$)`, given: true },
              { text: RO`$1.50$`, given: false },
              { text: RO`$9.03 \times 10^{23}$`, given: false },
              { text: RO`$96.00$`, given: false },
              { text: RO`$33.60$`, given: true }
            ],
            [
              { text: RO`คาร์บอนไดออกไซด์ ($\text{CO}_2$)`, given: true },
              { text: RO`$0.50$`, given: false },
              { text: RO`$3.01 \times 10^{23}$`, given: true },
              { text: RO`$22.00$`, given: false },
              { text: RO`$11.20$`, given: false }
            ],
            [
              { text: RO`ไดคลอรีนมอนอกไซด์ ($\text{Cl}_2\text{O}$)`, given: true },
              { text: RO`$0.40$`, given: false },
              { text: RO`$2.408 \times 10^{23}$`, given: false },
              { text: RO`$34.80$`, given: true },
              { text: RO`$8.96$`, given: false }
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
          badge: "ตัวอย่าง",
          prompt: RO`พิจารณาข้อมูลการนำทองแดง ($\text{Cu}$) มาเผาร่วมกับกำมะถัน ($\text{S}$) ดังตาราง แล้วตอบคำถาม`,
          headers: ["การทดลองที่", "มวลของทองแดง (g)", "มวลของกำมะถัน (g)", "อัตราส่วนโดยมวล Cu : S"],
          rows: [
            [{ text: "1", given: true }, { text: "$1.0$", given: true }, { text: "$0.5$", given: true }, { text: "$2.00 : 1$", given: false }],
            [{ text: "2", given: true }, { text: "$1.9$", given: true }, { text: "$1.0$", given: true }, { text: "$1.90 : 1$", given: false }],
            [{ text: "3", given: true }, { text: "$2.9$", given: true }, { text: "$1.5$", given: true }, { text: "$1.93 : 1$", given: false }],
            [{ text: "4", given: true }, { text: "$4.0$", given: true }, { text: "$2.0$", given: true }, { text: "$2.00 : 1$", given: false }],
            [{ text: "5", given: true }, { text: "$4.9$", given: true }, { text: "$2.5$", given: true }, { text: "$1.96 : 1$", given: false }]
          ],
          subItems: [
            {
              label: RO`1) อัตราส่วนระหว่างมวลของทองแดงต่อมวลของกำมะถันมีค่าเฉลี่ยเท่ากับเท่าใด`,
              lines: 2,
              solution: RO`$$\text{ค่าเฉลี่ย } = \frac{2.00 + 1.90 + 1.93 + 2.00 + 1.96}{5} \approx 1.96 : 1 \; (\approx 2 : 1)$$`
            },
            {
              label: RO`2) อัตราส่วนโดยโมลของทองแดงต่อกำมะถันที่ทำปฏิกิริยาพอดีกันเป็นสารประกอบคอปเปอร์(II)ซัลไฟด์มีค่าเท่าใด`,
              lines: 2,
              solution: RO`$$\text{โมล }\text{Cu}:\text{S} = \frac{1.96}{63.5} : \frac{1.00}{32} = 0.0309 : 0.0313 \approx 1 : 1 \;\;(\text{สูตรเคมี }\text{CuS})$$`
            }
          ]
        },
        {
          num: "2",
          type: "calc",
          badge: "แบบฝึกหัด 4.4",
          lines: 5,
          prompt: RO`ในการเผาเหล็ก ($\text{Fe}$) $11.17\text{ g}$ กับกำมะถัน ($\text{S}$) $9.00\text{ g}$ พบว่ามีกำมะถันเหลืออยู่ $2.59\text{ g}$ จงคำนวณอัตราส่วนโดยมวล และอัตราส่วนโดยโมลของสารประกอบที่เกิดขึ้น`,
          solution: RO`
            มวลของ $\text{S}$ ที่ใช้จริง $= 9.00 - 2.59 = 6.41\text{ g}$
            $$\text{อัตราส่วนโดยมวล }\text{Fe}:\text{S} = \frac{11.17}{6.41} : 1 \approx 1.74 : 1$$
            $$\text{อัตราส่วนโดยโมล }\text{Fe}:\text{S} = \frac{11.17}{56} : \frac{6.41}{32} = 0.199 : 0.200 \approx 1 : 1 \;\;(\text{สูตรเคมี }\text{FeS})$$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "แบบฝึกหัด 4.4",
          lines: 5,
          prompt: RO`โซเดียม ($\text{Na}$) มวล $2.30\text{ g}$ ทำปฏิกิริยาพอดีกับแก๊สคลอรีน ($\text{Cl}_2$) $3.55\text{ g}$ ได้โซเดียมคลอไรด์ ($\text{NaCl}$) และถ้านำโซเดียมคลอไรด์ $1.17\text{ g}$ มาวิเคราะห์ พบว่ามีคลอรีนประกอบอยู่หนัก $0.71\text{ g}$ จงแสดงให้เห็นว่าการเกิดโซเดียมคลอไรด์จากโซเดียมและคลอรีนนี้เป็นไปตามกฎสัดส่วนคงที่`,
          solution: RO`
            <strong>วิธีที่ 1:</strong> อัตราส่วนโดยมวล $\text{Na}:\text{Cl} = \dfrac{2.30}{2.30} : \dfrac{3.55}{2.30} = 1 : 1.54$<br/>
            <strong>วิธีที่ 2:</strong> มวลของ $\text{Na} = 1.17 - 0.71 = 0.46\text{ g}$ $\;\Longrightarrow\;$ $\text{Na}:\text{Cl} = \dfrac{0.46}{0.46} : \dfrac{0.71}{0.46} = 1 : 1.54$<br/>
            <strong>สรุป:</strong> อัตราส่วนโดยมวลเท่ากันทั้งสองวิธี จึง<strong>เป็นไปตามกฎสัดส่วนคงที่</strong>
          `
        },
        {
          num: "4",
          type: "calc",
          badge: "แบบฝึกหัด 4.4",
          lines: 5,
          prompt: RO`คาร์บอน ($\text{C}$) $1.20\text{ g}$ ทำปฏิกิริยาพอดีกับแก๊สออกซิเจน ($\text{O}_2$) $3.20\text{ g}$ ได้แก๊สไม่มีสีชนิดหนึ่ง แก๊สชนิดเดียวกันนี้สามารถเตรียมได้จากปฏิกิริยาระหว่างกรดไฮโดรคลอริก ($\text{HCl}$) กับแคลเซียมคาร์บอเนต ($\text{CaCO}_3$) ซึ่งวิเคราะห์แล้วพบว่าแก๊สที่เกิดขึ้น $100\text{ g}$ ประกอบด้วยคาร์บอน $27.25\text{ g}$ ข้อมูลเหล่านี้เป็นไปตามกฎสัดส่วนคงที่หรือไม่ เพราะเหตุใด`,
          solution: RO`
            <strong>วิธีที่ 1:</strong> ร้อยละของ $\text{C} = \dfrac{1.20}{1.20 + 3.20} \times 100 = 27.27\%$ (อัตราส่วน $\text{C}:\text{O} = 1 : 2.67$)<br/>
            <strong>วิธีที่ 2:</strong> ร้อยละของ $\text{C} = 27.25\%$, $\text{O} = 72.75\%$ (อัตราส่วน $\text{C}:\text{O} = 1 : 2.67$)<br/>
            <strong>สรุป:</strong> <strong>เป็นไปตามกฎสัดส่วนคงที่</strong> เพราะอัตราส่วนโดยมวลของ $\text{C}:\text{O}$ จากทั้งสองวิธีมีค่าใกล้เคียง/เท่ากันคือ $1 : 2.67$
          `
        }
      ]
    },
    "4.4.2": {
      exerciseHeading: "ตัวอย่างเรื่อง ร้อยละโดยมวลของธาตุ และแนวข้อสอบเพิ่มเติม",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 3,
          prompt: RO`จงคำนวณร้อยละโดยมวลของผลึกน้ำที่มีอยู่ในผลึกจุนสี ($\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$)`,
          solution: RO`
            $M(\text{CuSO}_4 \cdot 5\text{H}_2\text{O}) = 159.5 + 90 = 249.5\text{ g/mol}$
            $$\%\text{H}_2\text{O} = \frac{90}{249.5} \times 100 \approx 36.07\%$$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 3,
          prompt: RO`จงคำนวณมวลเป็นกรัมของออกซิเจนในแร่ควอตซ์ ($\text{SiO}_2$) $1.50\text{ kg}$`,
          solution: RO`
            $M(\text{SiO}_2) = 28 + 32 = 60\text{ g/mol}$
            $$m_{\text{O}} = 1500\text{ g SiO}_2 \times \frac{32\text{ g O}}{60\text{ g SiO}_2} = 800\text{ g O}$$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 5,
          prompt: RO`สารประกอบแก๊สชนิดหนึ่งประกอบด้วยธาตุไนโตรเจนและออกซิเจน เมื่อนำสารประกอบนี้มา $3.24\text{ g}$ ทำให้สลายตัวจนหมดพบว่าได้แก๊สไนโตรเจน ($\text{N}_2$) $672.00\text{ mL}$ ที่ STP ที่เหลือเป็นแก๊สออกซิเจน จงคำนวณร้อยละโดยมวลของแก๊สออกซิเจนในสารประกอบนี้`,
          solution: RO`
            หามวล $\text{N}_2$: $\dfrac{g}{28} = \dfrac{0.672}{22.4} \;\Longrightarrow\; g_{\text{N}} = 0.84\text{ g}$
            $$\%\text{N} = \frac{0.84}{3.24} \times 100 \approx 25.93\% \;\Longrightarrow\; \%\text{O} = 100 - 25.93 = 74.07\%$$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 5,
          prompt: RO`สารประกอบชนิดหนึ่งมวล $19.00\text{ g}$ สลายตัวจนหมดได้แก๊สออกซิเจน ($\text{O}_2$) $8.40\text{ L}$ ที่ STP ที่เหลือเป็นแก๊สไนโตรเจน ($\text{N}_2$) สารประกอบนี้มีปริมาณไนโตรเจนเป็นองค์ประกอบร้อยละเท่าใด`,
          solution: RO`
            หามวล $\text{O}_2$: $\dfrac{g}{32} = \dfrac{8.40}{22.4} \;\Longrightarrow\; g_{\text{O}} = 12.0\text{ g}$
            $$\%\text{O} = \frac{12.0}{19.0} \times 100 \approx 63.16\% \;\Longrightarrow\; \%\text{N} = 100 - 63.16 = 36.84\%$$
          `
        },
        {
          num: "5",
          type: "calc",
          badge: "แนวข้อสอบเพิ่มเติม",
          lines: 5,
          prompt: RO`สารตัวอย่าง $0.500\text{ g}$ ประกอบด้วยธาตุคาร์บอน ($\text{C}$) ไฮโดรเจน ($\text{H}$) และออกซิเจน ($\text{O}$) เมื่อเผาไหม้อย่างสมบูรณ์พบว่าเกิดแก๊สคาร์บอนไดออกไซด์ ($\text{CO}_2$) $0.687\text{ g}$ และไอน้ำ ($\text{H}_2\text{O}$) $0.140\text{ g}$ จงคำนวณร้อยละโดยมวลของคาร์บอน ไฮโดรเจน และออกซิเจนในสารตัวอย่าง`,
          solution: RO`
            $$m_{\text{C}} = 0.687 \times \frac{12}{44} \approx 0.1874\text{ g} \;\Longrightarrow\; \%\text{C} = \frac{0.1874}{0.500} \times 100 \approx 37.47\%$$
            $$m_{\text{H}} = 0.140 \times \frac{2}{18} \approx 0.0156\text{ g} \;\Longrightarrow\; \%\text{H} = \frac{0.0156}{0.500} \times 100 \approx 3.11\%$$
            $$\%\text{O} = 100 - (37.47 + 3.11) = 59.42\%$$
          `
        },
        {
          num: "6",
          type: "mcq",
          badge: "แนวข้อสอบเพิ่มเติม",
          lines: 3,
          prompt: RO`ฟอร์มาลดีไฮด์ ($\text{CH}_2\text{O}$), กรดซิตริก ($\text{C}_6\text{H}_8\text{O}_7$), กรดบอริก ($\text{H}_3\text{BO}_3$) และกรดอาร์เซนิก ($\text{H}_3\text{AsO}_4$) ข้อใดเปรียบเทียบร้อยละโดยมวลของธาตุ $\text{O}$ ในสารประกอบทั้ง $4$ ชนิดได้ถูกต้อง (กำหนดมวลโมเลกุล $\text{CH}_2\text{O}=30, \text{C}_6\text{H}_8\text{O}_7=192, \text{H}_3\text{BO}_3=62, \text{H}_3\text{AsO}_4=142$)`,
          choices: [
            RO`1. $\text{C}_6\text{H}_8\text{O}_7 > \text{H}_3\text{AsO}_4 > \text{H}_3\text{BO}_3 > \text{CH}_2\text{O}$`,
            RO`2. $\text{H}_3\text{BO}_3 > \text{C}_6\text{H}_8\text{O}_7 > \text{CH}_2\text{O} > \text{H}_3\text{AsO}_4$`,
            RO`3. $\text{CH}_2\text{O} > \text{H}_3\text{BO}_3 > \text{H}_3\text{AsO}_4 > \text{C}_6\text{H}_8\text{O}_7$`,
            RO`4. $\text{H}_3\text{AsO}_4 > \text{CH}_2\text{O} > \text{C}_6\text{H}_8\text{O}_7 > \text{H}_3\text{BO}_3$`,
            RO`5. $\text{H}_3\text{BO}_3 > \text{H}_3\text{AsO}_4 > \text{C}_6\text{H}_8\text{O}_7 > \text{CH}_2\text{O}$`
          ],
          solution: RO`
            • $\text{H}_3\text{BO}_3: \frac{48}{62}\times 100 = 77.42\%$ &nbsp;|&nbsp; • $\text{C}_6\text{H}_8\text{O}_7: \frac{112}{192}\times 100 = 58.33\%$<br/>
            • $\text{CH}_2\text{O}: \frac{16}{30}\times 100 = 53.33\%$ &nbsp;|&nbsp; • $\text{H}_3\text{AsO}_4: \frac{64}{142}\times 100 = 45.07\%$<br/>
            <strong>ตอบข้อ 2:</strong> $\text{H}_3\text{BO}_3 > \text{C}_6\text{H}_8\text{O}_7 > \text{CH}_2\text{O} > \text{H}_3\text{AsO}_4$
          `
        },
        {
          num: "7",
          type: "mcq",
          badge: "แนวข้อสอบเพิ่มเติม",
          lines: 4,
          prompt: RO`สารประกอบชนิดหนึ่งของธาตุสมมติ $A$ มีสูตรเคมีคือ $\text{H}_{10}A_2\text{O}_5$ หากสารประกอบนี้มีธาตุออกซิเจนอยู่ร้อยละ $50.0$ โดยมวล ธาตุ $A$ มีมวลต่อโมลกี่กรัมต่อโมล`,
          choices: [
            RO`1. $35.0$`,
            RO`2. $40.0$`,
            RO`3. $50.0$`,
            RO`4. $70.0$`,
            RO`5. $80.0$`
          ],
          solution: RO`
            มวลของ $\text{O} = 5 \times 16 = 80\text{ g/mol}$ $\;\Longrightarrow\;$ $50.0 = \dfrac{80}{M} \times 100 \;\Longrightarrow\; M = 160\text{ g/mol}$
            $$10(1) + 2A + 80 = 160 \;\Longrightarrow\; 2A = 70 \;\Longrightarrow\; A = 35.0\text{ g/mol}$$
            <strong>ตอบข้อ 1:</strong> $35.0\text{ g/mol}$
          `
        }
      ]
    },
    "4.4.3": {
      exerciseHeading: "โจทย์ตัวอย่างและแบบฝึกหัดที่ 4.5 เรื่อง สูตรเคมี",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 5,
          prompt: RO`กรดซอร์บิก (sorbic acid) ใช้ผสมในอาหารเพื่อยับยั้งการเจริญเติบโตของจุลินทรีย์บางชนิด สารนี้มีมวลโมเลกุล $112.13$ ประกอบด้วยคาร์บอน ($\text{C}$) ร้อยละ $64.3$ ไฮโดรเจน ($\text{H}$) ร้อยละ $7.2$ และออกซิเจน ($\text{O}$) ร้อยละ $28.5$ โดยมวล จงหาสูตรโมเลกุลของกรดซอร์บิก`,
          solution: RO`
            $$\text{C} : \text{H} : \text{O} = \frac{64.3}{12} : \frac{7.2}{1} : \frac{28.5}{16} = 5.36 : 7.20 : 1.78 \;\xrightarrow{\div 1.78}\; 3 : 4 : 1$$
            สูตรเอมพิริคัลคือ $\text{C}_3\text{H}_4\text{O}$ ($M_{\text{emp}} = 56$) $\;\Longrightarrow\;$ $k = \dfrac{112.13}{56} \approx 2 \;\Longrightarrow\; \text{สูตรโมเลกุลคือ }\text{C}_6\text{H}_8\text{O}_2$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 5,
          prompt: RO`แก๊สไฮโดรคาร์บอนชนิดหนึ่งประกอบด้วยธาตุคาร์บอน ($\text{C}$) $82.70\%$ และที่เหลือเป็นธาตุไฮโดรเจน ($\text{H}$) โดยมวล ถ้าแก๊สชนิดนี้มีความหนาแน่น $2.59\text{ g/L}$ ที่ STP จงคำนวณสูตรโมเลกุลของแก๊สนี้`,
          solution: RO`
            $\%\text{H} = 17.30\%$ $\;\Longrightarrow\;$ $\text{C}:\text{H} = \frac{82.70}{12} : \frac{17.30}{1} = 6.89 : 17.30 = 1 : 2.5 \;\xrightarrow{\times 2}\; \text{C}_2\text{H}_5$ ($M_{\text{emp}} = 29$)<br/>
            $M = 2.59 \times 22.4 = 58.0\text{ g/mol} \;\Longrightarrow\; k = \frac{58}{29} = 2 \;\Longrightarrow\; \text{สูตรโมเลกุลคือ }\text{C}_4\text{H}_{10}$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 5,
          prompt: RO`แก๊สชนิดหนึ่งประกอบด้วยคาร์บอน ($\text{C}$) ร้อยละ $79.89$ และไฮโดรเจน ($\text{H}$) ร้อยละ $20.11$ โดยมวล และมีความหนาแน่น $1.34\text{ g/L}$ ที่ STP จงหาสูตรโมเลกุลของแก๊สนี้`,
          solution: RO`
            $$\text{C} : \text{H} = \frac{79.89}{12} : \frac{20.11}{1} = 6.66 : 20.11 \approx 1 : 3 \;\Longrightarrow\; \text{CH}_3 \; (M_{\text{emp}} = 15)$$
            $M = 1.34 \times 22.4 \approx 30.0\text{ g/mol} \;\Longrightarrow\; k = \frac{30}{15} = 2 \;\Longrightarrow\; \text{สูตรโมเลกุลคือ }\text{C}_2\text{H}_6$
          `
        },
        {
          num: "4",
          type: "calc",
          badge: "ตัวอย่าง",
          lines: 5,
          prompt: RO`ฟอสฟอรัส ($\text{P}$) $9.29\text{ g}$ เกิดการเผาไหม้ได้สารประกอบออกไซด์หนัก $21.29\text{ g}$ จงหาสูตรเอมพิริคัลและสูตรโมเลกุลของสารประกอบออกไซด์ถ้าสารประกอบนี้มีมวลโมเลกุล $142$`,
          solution: RO`
            มวลของ $\text{O} = 21.29 - 9.29 = 12.00\text{ g}$
            $$\text{P} : \text{O} = \frac{9.29}{31} : \frac{12.00}{16} = 0.30 : 0.75 = 1 : 2.5 \;\xrightarrow{\times 2}\; \text{P}_2\text{O}_5 \; (M_{\text{emp}} = 142)$$
            $k = \frac{142}{142} = 1 \;\Longrightarrow\; \text{สูตรเอมพิริคัลและสูตรโมเลกุลคือ }\text{P}_2\text{O}_5$
          `
        },
        {
          num: "5",
          type: "mcq",
          badge: "ตัวอย่าง",
          lines: 5,
          prompt: RO`สารอินทรีย์ชนิดหนึ่งมี $\text{C, H, N}$ และ $\text{O}$ เป็นองค์ประกอบ มวลโมเลกุลเท่ากับ $292$ เมื่อนำไปวิเคราะห์พบว่ามี $\text{C } 41.1\%$, $\text{H } 5.5\%$ และ $\text{N } 9.6\%$ โดยมวล สูตรโมเลกุลของสารชนิดนี้คือข้อใด`,
          choices: [
            RO`1. $\text{C}_5\text{H}_8\text{NO}_4$`,
            RO`2. $\text{C}_8\text{H}_8\text{N}_2\text{O}_{10}$`,
            RO`3. $\text{C}_9\text{H}_{14}\text{N}_3\text{O}_8$`,
            RO`4. $\text{C}_{10}\text{H}_{16}\text{N}_2\text{O}_8$`,
            RO`5. $\text{C}_{10}\text{H}_{20}\text{N}_4\text{O}_6$`
          ],
          solution: RO`
            $\%\text{O} = 100 - (41.1 + 5.5 + 9.6) = 43.8\%$
            $$\text{C} : \text{H} : \text{N} : \text{O} = \frac{41.1}{12} : \frac{5.5}{1} : \frac{9.6}{14} : \frac{43.8}{16} = 3.43 : 5.50 : 0.686 : 2.74 \;\xrightarrow{\div 0.686}\; 5 : 8 : 1 : 4$$
            สูตรเอมพิริคัลคือ $\text{C}_5\text{H}_8\text{NO}_4$ ($M_{\text{emp}} = 146$) $\;\Longrightarrow\;$ $k = \frac{292}{146} = 2 \;\Longrightarrow\; \text{C}_{10}\text{H}_{16}\text{N}_2\text{O}_8$ <strong>(ตอบข้อ 4)</strong>
          `
        },
        {
          num: "6",
          type: "calc",
          badge: "แบบฝึกหัด 4.5",
          lines: 4,
          prompt: RO`ฟอร์มาลดีไฮด์ประกอบด้วยธาตุ $\text{C, H}$ และ $\text{O}$ ถ้าฟอร์มาลดีไฮด์ $300\text{ g}$ มีคาร์บอนและไฮโดรเจนเป็นองค์ประกอบ $120\text{ g}$ และ $20\text{ g}$ ตามลำดับ จงคำนวณร้อยละโดยมวลของธาตุองค์ประกอบแต่ละชนิดในฟอร์มาลดีไฮด์`,
          solution: RO`
            มวลของ $\text{O} = 300 - (120 + 20) = 160\text{ g}$
            $$\%\text{C} = \frac{120}{300}\times 100 = 40.00\%, \quad \%\text{H} = \frac{20}{300}\times 100 = 6.67\%, \quad \%\text{O} = \frac{160}{300}\times 100 = 53.33\%$$
          `
        },
        {
          num: "7",
          type: "calc",
          badge: "แบบฝึกหัด 4.5",
          lines: 5,
          prompt: RO`สารประกอบชนิดหนึ่งประกอบด้วยกำมะถัน ($\text{S}$) และไนโตรเจน ($\text{N}$) เท่านั้น ถ้าสารประกอบนี้มีกำมะถันเป็นองค์ประกอบร้อยละ $69.60$ โดยมวล และมีมวลโมเลกุลเท่ากับ $184$ จงหาสูตรโมเลกุลของสารประกอบนี้`,
          solution: RO`
            $\%\text{N} = 100 - 69.60 = 30.40\%$
            $$\text{S} : \text{N} = \frac{69.60}{32} : \frac{30.40}{14} = 2.175 : 2.171 \approx 1 : 1 \;\Longrightarrow\; \text{SN}\; (M_{\text{emp}} = 46)$$
            $$k = \frac{184}{46} = 4 \;\Longrightarrow\; \text{สูตรโมเลกุลคือ }\text{S}_4\text{N}_4$$
          `
        },
        {
          num: "8",
          type: "calc",
          badge: "แบบฝึกหัด 4.5",
          lines: 5,
          prompt: RO`สารประกอบเหล็กออกไซด์ชนิดหนึ่ง มวล $12.00\text{ g}$ เมื่อนำมาวิเคราะห์ธาตุองค์ประกอบพบว่ามีปริมาณธาตุออกซิเจน $3.315\text{ g}$ จงคำนวณหาสูตรเอมพิริคัลของเหล็กออกไซด์นี้`,
          solution: RO`
            มวลของ $\text{Fe} = 12.00 - 3.315 = 8.685\text{ g}$
            $$\text{Fe} : \text{O} = \frac{8.685}{56} : \frac{3.315}{16} = 0.1551 : 0.2072 \approx 1 : \frac{4}{3} \;\xrightarrow{\times 3}\; 3 : 4$$
            <strong>ตอบ:</strong> สูตรเอมพิริคัลคือ $\text{Fe}_3\text{O}_4$
          `
        }
      ]
    },
    "4.5": {
      exerciseHeading: "ตัวอย่างการคำนวณแบบแฟกเตอร์เปลี่ยนหน่วย",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 3,
          prompt: RO`แก๊สคาร์บอนไดออกไซด์ ($\text{CO}_2$) มวล $13.20\text{ g}$ มีปริมาตรเท่าใดที่ STP`,
          solution: RO`
            $$13.20\text{ g CO}_2 \times \frac{1\text{ mol CO}_2}{44\text{ g CO}_2} \times \frac{22.4\text{ L CO}_2}{1\text{ mol CO}_2} = 6.72\text{ L CO}_2$$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 3,
          prompt: RO`แก๊สคาร์บอนไดออกไซด์ ($\text{CO}_2$) $2.408 \times 10^{25}$ โมเลกุล มีมวลกี่กรัม`,
          solution: RO`
            $$2.408 \times 10^{25}\text{ molecule CO}_2 \times \frac{44\text{ g CO}_2}{6.02 \times 10^{23}\text{ molecule CO}_2} = 1760\text{ g CO}_2$$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 3,
          prompt: RO`จงหามวลของคาร์บอนที่มีในแก๊สคาร์บอนไดออกไซด์ ($\text{CO}_2$) ปริมาตร $800.00\text{ mL}$ ที่ STP`,
          solution: RO`
            $$800.00\text{ mL CO}_2 \times \frac{1\text{ L CO}_2}{1000\text{ mL CO}_2} \times \frac{1\text{ mol CO}_2}{22.4\text{ L CO}_2} \times \frac{12\text{ g C}}{1\text{ mol CO}_2} \approx 0.43\text{ g C}$$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 3,
          prompt: RO`แก๊สซัลเฟอร์ไดออกไซด์ ($\text{SO}_2$) จำนวน $24.00\text{ g}$ มีปริมาตรเท่าใดที่ STP`,
          solution: RO`
            $$24.00\text{ g SO}_2 \times \frac{1\text{ mol SO}_2}{64\text{ g SO}_2} \times \frac{22.4\text{ L SO}_2}{1\text{ mol SO}_2} = 8.40\text{ L SO}_2$$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 3,
          prompt: RO`จงหาจำนวนอนุภาคของแก๊สไซโคลโพรเพน ($\text{C}_3\text{H}_6$) ปริมาตร $1.00\text{ L}$ ที่ STP`,
          solution: RO`
            $$1.00\text{ L C}_3\text{H}_6 \times \frac{1\text{ mol C}_3\text{H}_6}{22.4\text{ L C}_3\text{H}_6} \times \frac{6.02 \times 10^{23}\text{ molecule C}_3\text{H}_6}{1\text{ mol C}_3\text{H}_6} \approx 2.69 \times 10^{22}\text{ molecule C}_3\text{H}_6$$
          `
        },
        {
          num: "6",
          type: "calc",
          lines: 3,
          prompt: RO`ตะกั่ว ($\text{Pb}$) มีมวลอะตอม $207.2$ มีความหนาแน่น $11.4\text{ g/mL}$ จงคำนวณปริมาตรของตะกั่ว $1\text{ mol}$`,
          solution: RO`
            $$1\text{ mol Pb} \times \frac{207.2\text{ g Pb}}{1\text{ mol Pb}} \times \frac{1\text{ mL Pb}}{11.4\text{ g Pb}} \approx 18.18\text{ mL Pb}$$
          `
        },
        {
          num: "7",
          type: "calc",
          lines: 4,
          prompt: RO`จงหามวลของธาตุโซเดียม ($\text{Na}$) ที่มีจำนวนอะตอมเท่ากับธาตุโพแทสเซียม ($\text{K}$) $8.00\text{ g}$`,
          solution: RO`
            $$8.00\text{ g K} \times \frac{1\text{ mol K}}{39\text{ g K}} \times \frac{6.02 \times 10^{23}\text{ atom}}{1\text{ mol K}} \times \frac{23\text{ g Na}}{6.02 \times 10^{23}\text{ atom}} \approx 4.72\text{ g Na}$$
          `
        }
      ]
    }
  }
};
})();
