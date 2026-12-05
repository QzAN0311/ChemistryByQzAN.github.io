(() => {
  window.CHEM_CHAPTERS = window.CHEM_CHAPTERS || {};
  window.CHEM_CHAPTERS.ch5 = window.CHEM_CHAPTERS.ch5 || { sets: {} };

// Exam-Prep & Applied Exercise Set — บทที่ 5 สารละลาย (ชุดติวสอบและโจทย์ประยุกต์)
// Multi-step unit conversions, stock-room preparation, serial dilution, mixed ions, and colligative exam problems.

const RO = String.raw;

window.CHEM_CHAPTERS.ch5.sets = window.CHEM_CHAPTERS.ch5.sets || {};

window.CHEM_CHAPTERS.ch5.sets.exam = {
  id: "exam",
  label: "ชุดติวสอบและประยุกต์",
  badge: "ชุดติวสอบ & ประยุกต์ • แนวข้อสอบเคมี ม.4",
  sections: {
    "5.1.1": {
      exerciseHeading: "แนวข้อสอบที่ 5.1 ตอนที่ 1 เรื่อง ความเข้มข้นหน่วยร้อยละและการประยุกต์",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "ประยุกต์ความหนาแน่น",
          lines: 4,
          prompt: RO`ละลายแอมโมเนียมคลอไรด์ ($\text{NH}_4\text{Cl}$) จำนวน $25.0\text{ g}$ ในน้ำบริสุทธิ์ $100.0\text{ g}$ ได้สารละลายที่มีความหนาแน่น $1.05\text{ g/cm}^3$ จงหาความเข้มข้นของสารละลายในหน่วย $\%\text{ w/w}$ และ $\%\text{ w/v}$`,
          solution: RO`
            $$\text{มวลสารละลาย} = 25.0 + 100.0 = 125.0\text{ g}$$
            $$\%\text{ w/w} = \frac{25.0}{125.0} \times 100 = 20.0\%\text{ w/w}$$
            $$\%\text{ w/v} = (\%\text{ w/w}) \times D = 20.0 \times 1.05 = 21.0\%\text{ w/v}$$
            <strong>ตอบ:</strong> ความเข้มข้นเท่ากับ $20.0\%\text{ w/w}$ และ $21.0\%\text{ w/v}$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "ระเหยน้ำ",
          lines: 4,
          prompt: RO`สารละลายน้ำตาลทรายเข้มข้น $15.0\%\text{ w/w}$ มวล $400\text{ g}$ เมื่อนำไปต้มระเหยน้ำออกไป $100\text{ g}$ โดยไม่มีน้ำตาลตกผลึก สารละลายที่เหลือจะมีความเข้มข้นกี่ $\%\text{ w/w}$`,
          solution: RO`
            $$\text{มวลน้ำตาลที่มีอยู่} = \frac{15.0}{100} \times 400 = 60.0\text{ g}$$
            $$\text{มวลสารละลายหลังระเหยน้ำ} = 400 - 100 = 300.0\text{ g}$$
            $$\%\text{ w/w ใหม่} = \frac{60.0}{300.0} \times 100 = 20.0\%\text{ w/w}$$
            <strong>ตอบ:</strong> สารละลายที่เหลือมีความเข้มข้น $20.0\%\text{ w/w}$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "เติมตัวละลายเพิ่ม",
          lines: 5,
          prompt: RO`สารละลาย $\text{NaCl}$ เข้มข้น $10.0\%\text{ w/w}$ มวล $200\text{ g}$ จะต้องเติมเกลือ $\text{NaCl}$ บริสุทธิ์ลงไปอีกกี่กรัม เพื่อให้สารละลายมีความเข้มข้นเพิ่มขึ้นเป็น $20.0\%\text{ w/w}$`,
          solution: RO`
            เกลือ $\text{NaCl}$ เดิม $= \dfrac{10.0}{100} \times 200 = 20.0\text{ g}$ กำหนดให้เติมเกลือเพิ่ม $x\text{ g}$
            $$\frac{20.0 + x}{200 + x} \times 100 = 20.0 \;\Longrightarrow\; 20.0 + x = 0.20(200 + x) = 40.0 + 0.20x$$
            $$0.80x = 20.0 \;\Longrightarrow\; x = 25.0\text{ g}$$
            <strong>ตอบ:</strong> ต้องเติมเกลือ $\text{NaCl}$ เพิ่มอีก $25.0\text{ g}$
          `
        },
        {
          num: "4",
          type: "mcq",
          badge: "ปรนัย",
          lines: 2,
          prompt: RO`น้ำส้มสายชูกลั่นฉลากระบุกรดแอซิติกเข้มข้น $5.0\%\text{ w/v}$ บรรจุในขวดปริมาตร $700\text{ cm}^3$ อยากทราบว่าน้ำส้มสายชูขวดนี้มีเนื้อกรดแอซิติกอยู่กี่กรัม`,
          choices: [
            RO`ก. $14.0\text{ g}$`,
            RO`ข. $25.0\text{ g}$`,
            RO`ค. $35.0\text{ g}$`,
            RO`ง. $50.0\text{ g}$`
          ],
          solution: RO`
            <strong>ตอบ ข้อ ค.</strong> $m_{\text{กรด}} = \dfrac{5.0}{100} \times 700 = 35.0\text{ g}$
          `
        }
      ]
    },
    "5.1.2": {
      exerciseHeading: "แนวข้อสอบที่ 5.1 ตอนที่ 2 เรื่อง การประยุกต์หน่วย ppm และ ppb",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "แปลงหน่วย",
          lines: 4,
          prompt: RO`น้ำทิ้งจากโรงงานชุบโลหะตรวจพบคอปเปอร์(II)ไอออน ($\text{Cu}^{2+}$, มวลอะตอม $63.5$) เข้มข้น $6.35\text{ ppm}$ (กำหนดความหนาแน่นน้ำทิ้ง $D = 1.00\text{ g/cm}^3$) จงคำนวณหาความเข้มข้นในหน่วย $\text{mol/dm}^3$`,
          solution: RO`
            ความเข้มข้น $6.35\text{ ppm} \approx 6.35\text{ mg/dm}^3 = 6.35 \times 10^{-3}\text{ g/dm}^3$
            $$C = \frac{6.35 \times 10^{-3}\text{ g/dm}^3}{63.5\text{ g/mol}} = 1.00 \times 10^{-4}\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> ความเข้มข้นของ $\text{Cu}^{2+}$ เท่ากับ $1.00 \times 10^{-4}\text{ mol/dm}^3$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RO`หากต้องการเตรียมสารละลายมาตรฐานปรอท ($\text{Hg}^{2+}$) เข้มข้น $20\text{ ppb}$ ปริมาตร $5.0\text{ dm}^3$ (กำหนด $D = 1.0\text{ g/cm}^3$) จะต้องมี $\text{Hg}^{2+}$ อยู่ในสารละลายนี้กี่ไมโครกรัม และคิดเป็นกี่มิลลิกรัม`,
          solution: RO`
            $20\text{ ppb} \approx 20\text{ }\mu\text{g/dm}^3$
            $$m_{\text{Hg}^{2+}} = 20\text{ }\mu\text{g/dm}^3 \times 5.0\text{ dm}^3 = 100\text{ }\mu\text{g} = 0.10\text{ mg}$$
            <strong>ตอบ:</strong> มี $\text{Hg}^{2+}$ อยู่ $100\text{ }\mu\text{g}$ หรือ $0.10\text{ mg}$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "เจือจางเป็น ppm",
          lines: 4,
          prompt: RO`น้ำยาฆ่าเชื้อชนิดหนึ่งมีสารออกฤทธิ์เข้มข้น $2.0\%\text{ w/v}$ หากนำน้ำยานี้มา $5.0\text{ cm}^3$ เติมน้ำกลั่นเจือจางจนได้ปริมาตร $10.0\text{ dm}^3$ ($10{,}000\text{ cm}^3$) สารละลายเจือจางที่ได้จะมีความเข้มข้นกี่ $\text{ppm}$`,
          solution: RO`
            $$C_1 V_1 = C_2 V_2 \;\Longrightarrow\; (2.0\%)(5.0) = C_2 (10{,}000) \;\Longrightarrow\; C_2 = 1.0 \times 10^{-3}\%\text{ w/v}$$
            เนื่องจาก $1\% = 10^4\text{ ppm}$:
            $$\text{ppm} = (1.0 \times 10^{-3}) \times 10^4 = 10.0\text{ ppm}$$
            <strong>ตอบ:</strong> สารละลายเจือจางมีความเข้มข้น $10.0\text{ ppm}$
          `
        },
        {
          num: "4",
          type: "mcq",
          badge: "ปรนัย",
          lines: 2,
          prompt: RO`วิเคราะห์ตัวอย่างดินเกษตรมวล $250\text{ g}$ ตรวจพบสารหนู ($\text{As}$) ปนเปื้อนอยู่ $0.05\text{ mg}$ ความเข้มข้นของสารหนูในดินตัวอย่างนี้ตรงกับข้อใด`,
          choices: [
            RO`ก. $0.20\text{ ppm}$ หรือ $200\text{ ppb}$`,
            RO`ข. $0.02\text{ ppm}$ หรือ $20\text{ ppb}$`,
            RO`ค. $2.00\text{ ppm}$ หรือ $2000\text{ ppb}$`,
            RO`ง. $0.50\text{ ppm}$ หรือ $500\text{ ppb}$`
          ],
          solution: RO`
            <strong>ตอบ ข้อ ก.</strong> $\text{ppm} = \dfrac{0.05 \times 10^{-3}\text{ g}}{250\text{ g}} \times 10^6 = 0.20\text{ ppm} = 0.20 \times 1000 = 200\text{ ppb}$
          `
        }
      ]
    },
    "5.1.3": {
      exerciseHeading: "แนวข้อสอบที่ 5.1 ตอนที่ 3 เรื่อง โมลาริตีและไอออนในสารละลาย",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "แปลงย้อนกลับ",
          lines: 4,
          prompt: RO`สารละลายกรดไนทริก ($\text{HNO}_3$, $M_w = 63$) เข้มข้น $10.0\text{ mol/dm}^3$ มีความหนาแน่น $1.26\text{ g/cm}^3$ จงคำนวณหาความเข้มข้นในหน่วย $\%\text{ w/w}$`,
          solution: RO`
            $$C = \frac{10 \times (\%\text{ w/w}) \times D}{M_w} \;\Longrightarrow\; 10.0 = \frac{10 \times (\%\text{ w/w}) \times 1.26}{63}$$
            $$\%\text{ w/w} = \frac{10.0 \times 63}{10 \times 1.26} = \frac{63}{1.26} = 50.0\%\text{ w/w}$$
            <strong>ตอบ:</strong> กรดไนทริกมีความเข้มข้น $50.0\%\text{ w/w}$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "เชื่อมโยงบทที่ 4",
          lines: 4,
          prompt: RO`นำแก๊สแอมโมเนีย ($\text{NH}_3$) ปริมาตร $5.60\text{ dm}^3$ ที่ STP มาละลายในน้ำจนได้สารละลายปริมาตร $500\text{ cm}^3$ สารละลายที่ได้จะมีความเข้มข้นกี่ $\text{mol/dm}^3$`,
          solution: RO`
            $$n_{\text{NH}_3} = \frac{V_{\text{STP}}}{22.4} = \frac{5.60}{22.4} = 0.25\text{ mol}$$
            $$C = \frac{n}{V_{\text{dm}^3}} = \frac{0.25\text{ mol}}{0.500\text{ dm}^3} = 0.50\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> สารละลายแอมโมเนียมีความเข้มข้น $0.50\text{ mol/dm}^3$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "ไอออนร่วม",
          lines: 5,
          prompt: RO`ผสมสารละลาย $\text{NaCl}$ เข้มข้น $0.20\text{ mol/dm}^3$ ปริมาตร $100\text{ cm}^3$ กับสารละลาย $\text{MgCl}_2$ เข้มข้น $0.30\text{ mol/dm}^3$ ปริมาตร $100\text{ cm}^3$ จงหาความเข้มข้นของคลอไรด์ไอออน ($\text{Cl}^-$) ในสารละลายผสม`,
          solution: RO`
            จำนวนโมล $\text{Cl}^-$ จาก $\text{NaCl}$: $n_1 = 1 \times \dfrac{0.20 \times 100}{1000} = 0.02\text{ mol}$<br/>
            จำนวนโมล $\text{Cl}^-$ จาก $\text{MgCl}_2$: $n_2 = 2 \times \dfrac{0.30 \times 100}{1000} = 0.06\text{ mol}$
            $$n_{\text{Cl}^- \text{ รวม}} = 0.02 + 0.06 = 0.08\text{ mol}, \qquad V_{\text{รวม}} = 100 + 100 = 200\text{ cm}^3 = 0.200\text{ dm}^3$$
            $$[\text{Cl}^-] = \frac{0.08}{0.200} = 0.40\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> ความเข้มข้นของ $\text{Cl}^-$ เท่ากับ $0.40\text{ mol/dm}^3$
          `
        },
        {
          num: "4",
          type: "calc",
          badge: "ผลึกไฮเดรต",
          lines: 4,
          prompt: RO`ละลายผลึกโซดาซักผ้า ($\text{Na}_2\text{CO}_3 \cdot 10\text{H}_2\text{O}$, $M_w = 286$) จำนวน $14.3\text{ g}$ ในน้ำกลั่นจนได้สารละลายปริมาตร $250\text{ cm}^3$ จงหาความเข้มข้นของสารละลาย $\text{Na}_2\text{CO}_3$ และความเข้มข้นของ $\text{Na}^+$`,
          solution: RO`
            $$n_{\text{Na}_2\text{CO}_3} = \frac{14.3}{286} = 0.05\text{ mol} \;\Longrightarrow\; C_{\text{Na}_2\text{CO}_3} = \frac{0.05}{0.250} = 0.20\text{ mol/dm}^3$$
            $$\text{Na}_2\text{CO}_3 \longrightarrow 2\text{Na}^+ + \text{CO}_3^{2-} \;\Longrightarrow\; [\text{Na}^+] = 2 \times 0.20 = 0.40\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> $[\text{Na}_2\text{CO}_3] = 0.20\text{ M}$ และ $[\text{Na}^+] = 0.40\text{ M}$
          `
        },
        {
          num: "5",
          type: "mcq",
          badge: "แนวข้อสอบ A-Level",
          lines: 3,
          prompt: RO`สารละลายในข้อใดต่อไปนี้มีจำนวนโมลของโซเดียมไอออน ($\text{Na}^+$) <strong>มากที่สุด</strong>`,
          choices: [
            RO`ก. $\text{NaCl}$ $0.50\text{ M}$ ปริมาตร $200\text{ cm}^3$`,
            RO`ข. $\text{Na}_2\text{SO}_4$ $0.30\text{ M}$ ปริมาตร $250\text{ cm}^3$`,
            RO`ค. $\text{Na}_3\text{PO}_4$ $0.20\text{ M}$ ปริมาตร $300\text{ cm}^3$`,
            RO`ง. $\text{NaOH}$ $0.40\text{ M}$ ปริมาตร $400\text{ cm}^3$`
          ],
          solution: RO`
            <strong>ตอบ ข้อ ค.</strong> คำนวณโมล $\text{Na}^+$ แต่ละข้อ: ก. $1(0.50)(0.20) = 0.10\text{ mol}$, ข. $2(0.30)(0.25) = 0.15\text{ mol}$, ค. $3(0.20)(0.30) = \mathbf{0.18\text{ mol}}$, ง. $1(0.40)(0.40) = 0.16\text{ mol}$
          `
        }
      ]
    },
    "5.1.4": {
      exerciseHeading: "แนวข้อสอบที่ 5.1 ตอนที่ 4 เรื่อง การแปลงหน่วยโมแลลิตี โมลาริตี และเศษส่วนโมล",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "แปลง M → m",
          lines: 5,
          prompt: RO`สารละลายโซเดียมไฮดรอกไซด์ ($\text{NaOH}$, $M_w = 40$) เข้มข้น $2.00\text{ mol/dm}^3$ มีความหนาแน่น $1.08\text{ g/cm}^3$ จงคำนวณหาความเข้มข้นในหน่วยโมแลลิตี ($\text{mol/kg}$)`,
          solution: RO`
            พิจารณาสารละลายปริมาตร $1000\text{ cm}^3$ ($1.00\text{ dm}^3$):<br/>
            $\text{มวลสารละลาย} = D \times V = 1.08 \times 1000 = 1080\text{ g}$<br/>
            $\text{มี }\text{NaOH} = 2.00\text{ mol} = 2.00 \times 40 = 80.0\text{ g}$<br/>
            $\text{มวลน้ำ (ตัวทำละลาย)} = 1080 - 80.0 = 1000\text{ g} = 1.00\text{ kg}$
            $$m = \frac{2.00\text{ mol}}{1.00\text{ kg}} = 2.00\text{ mol/kg}$$
            <strong>ตอบ:</strong> ความเข้มข้นเท่ากับ $2.00\text{ mol/kg}$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "แปลง m → M",
          lines: 5,
          prompt: RO`สารละลายกรดซัลฟิวริก ($\text{H}_2\text{SO}_4$, $M_w = 98$) เข้มข้น $5.00\text{ mol/kg}$ มีความหนาแน่น $1.24\text{ g/cm}^3$ จงคำนวณหาความเข้มข้นในหน่วยโมลาริตี ($\text{mol/dm}^3$)`,
          solution: RO`
            สารละลาย $5.00\text{ mol/kg}$ มี $\text{H}_2\text{SO}_4 = 5.00\text{ mol} = 5.00 \times 98 = 490\text{ g}$ ในน้ำ $1000\text{ g}$<br/>
            $\text{มวลสารละลายรวม} = 490 + 1000 = 1490\text{ g}$
            $$V_{\text{สารละลาย}} = \frac{m}{D} = \frac{1490\text{ g}}{1.24\text{ g/cm}^3} = 1201.61\text{ cm}^3 = 1.2016\text{ dm}^3$$
            $$C = \frac{5.00\text{ mol}}{1.2016\text{ dm}^3} \approx 4.16\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> ความเข้มข้นเท่ากับ $4.16\text{ mol/dm}^3$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "แปลง X → m",
          lines: 4,
          prompt: RO`สารละลายกลีเซอรอล ($\text{C}_3\text{H}_8\text{O}_3$) ในน้ำ มีเศษส่วนโมลของกลีเซอรอลเท่ากับ $0.10$ จงคำนวณหาความเข้มข้นของสารละลายนี้ในหน่วยโมแลลิตี ($\text{mol/kg}$)`,
          solution: RO`
            ให้โมลรวมของสารละลาย $= 1.00\text{ mol}$ จะได้กลีเซอรอล $0.10\text{ mol}$ และน้ำ $0.90\text{ mol}$
            $$\text{มวลน้ำ} = 0.90\text{ mol} \times 18\text{ g/mol} = 16.2\text{ g} = 0.0162\text{ kg}$$
            $$m = \frac{0.10\text{ mol}}{0.0162\text{ kg}} \approx 6.17\text{ mol/kg}$$
            <strong>ตอบ:</strong> ความเข้มข้นเท่ากับ $6.17\text{ mol/kg}$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RO`สารละลายกรดแอซิติก ($\text{CH}_3\text{COOH}$, $M_w = 60$) เข้มข้น $60.0\%\text{ w/w}$ ในน้ำ จงคำนวณหาเศษส่วนโมลของกรดแอซิติกและเศษส่วนโมลของน้ำ`,
          solution: RO`
            ในสารละลาย $100\text{ g}$ มีกรดแอซิติก $60.0\text{ g}$ และน้ำ $40.0\text{ g}$
            $$n_{\text{กรด}} = \frac{60.0}{60} = 1.00\text{ mol}, \qquad n_{\text{น้ำ}} = \frac{40.0}{18} \approx 2.22\text{ mol}$$
            $$X_{\text{กรด}} = \frac{1.00}{1.00 + 2.22} \approx 0.31, \qquad X_{\text{น้ำ}} = 1 - 0.31 = 0.69$$
            <strong>ตอบ:</strong> $X_{\text{กรดแอซิติก}} \approx 0.31$ และ $X_{\text{น้ำ}} \approx 0.69$
          `
        },
        {
          num: "5",
          type: "mcq",
          badge: "ทฤษฎีสำคัญ",
          lines: 2,
          prompt: RO`เมื่อนำสารละลายในน้ำที่บรรจุในภาชนะปิดสนิทไปเพิ่มอุณหภูมิจาก $25^\circ\text{C}$ เป็น $60^\circ\text{C}$ (ปริมาตรสารละลายขยายตัวขึ้นเล็กน้อย) หน่วยความเข้มข้นคู่ใดที่<strong>ไม่เปลี่ยนแปลงตามอุณหภูมิ</strong>`,
          choices: [
            RO`ก. โมลาริตี ($M$) และร้อยละโดยมวลต่อปริมาตร ($\%\text{ w/v}$)`,
            RO`ข. โมแลลิตี ($m$) และเศษส่วนโมล ($X$)`,
            RO`ค. โมลาริตี ($M$) และโมแลลิตี ($m$)`,
            RO`ง. ร้อยละโดยปริมาตร ($\%\text{ v/v}$) และเศษส่วนโมล ($X$)`
          ],
          solution: RO`
            <strong>ตอบ ข้อ ข.</strong> โมแลลิตีและเศษส่วนโมลนิยามจากมวลและจำนวนโมลเท่านั้น ไม่เกี่ยวข้องกับปริมาตร จึงไม่เปลี่ยนแปลงเมื่ออุณหภูมิเปลี่ยน
          `
        }
      ]
    },
    "5.2.1": {
      exerciseHeading: "แนวข้อสอบที่ 5.2 ตอนที่ 1 เรื่อง การเตรียมสารละลายในห้องปฏิบัติการ",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "สถานการณ์ห้องแล็บ",
          lines: 4,
          prompt: RO`ครูผู้สอนต้องการเตรียมสารละลายซิลเวอร์ไนเทรต ($\text{AgNO}_3$, $M_w = 170$) เข้มข้น $0.05\text{ mol/dm}^3$ เพื่อแจกให้นักเรียนทำแล็บ $20$ กลุ่ม กลุ่มละ $50\text{ cm}^3$ ต้องเตรียมสารละลายรวมปริมาตรเท่าใด และต้องชั่งผลึก $\text{AgNO}_3$ กี่กรัม`,
          solution: RO`
            $$V_{\text{รวม}} = 20 \times 50 = 1000\text{ cm}^3 = 1.00\text{ dm}^3$$
            $$g = \frac{C \times M_w \times V_{\text{cm}^3}}{1000} = \frac{0.05 \times 170 \times 1000}{1000} = 8.50\text{ g}$$
            <strong>ตอบ:</strong> ต้องเตรียมรวม $1000\text{ cm}^3$ ($1.00\text{ dm}^3$) โดยชั่ง $\text{AgNO}_3$ จำนวน $8.50\text{ g}$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "เปรียบเทียบผลึกไฮเดรต",
          lines: 4,
          prompt: RO`ต้องการเตรียมสารละลายแมกนีเซียมซัลเฟต ($\text{MgSO}_4$) เข้มข้น $0.25\text{ mol/dm}^3$ ปริมาตร $400\text{ cm}^3$ หากห้องแล็บมีเฉพาะดีเกลือ ($\text{MgSO}_4 \cdot 7\text{H}_2\text{O}$, $M_w = 246$) ต้องชั่งดีเกลือกี่กรัม และต่างจากการใช้ $\text{MgSO}_4$ ปราศจากน้ำ ($M_w = 120$) กี่กรัม`,
          solution: RO`
            $$n = \frac{0.25 \times 400}{1000} = 0.10\text{ mol}$$
            $$g_{\text{ดีเกลือ}} = 0.10 \times 246 = 24.6\text{ g}, \qquad g_{\text{ปราศจากน้ำ}} = 0.10 \times 120 = 12.0\text{ g}$$
            $$\text{ผลต่างของมวล} = 24.6 - 12.0 = 12.6\text{ g} \text{ (เป็นมวลของน้ำผลึก)}$$
            <strong>ตอบ:</strong> ต้องชั่งดีเกลือ $24.6\text{ g}$ ซึ่งมากกว่าแบบปราศจากน้ำอยู่ $12.6\text{ g}$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "สารดูดความชื้น",
          lines: 4,
          prompt: RO`เกล็ด $\text{KOH}$ ($M_w = 56$) ในขวดเก่าดูดความชื้นจนเหลือความบริสุทธิ์ $87.5\%$ โดยมวล หากต้องการเตรียมสารละลาย $\text{KOH}$ เข้มข้น $0.25\text{ mol/dm}^3$ ปริมาตร $500\text{ cm}^3$ ต้องชั่งเกล็ด $\text{KOH}$ กี่กรัม`,
          solution: RO`
            $$g_{\text{KOH บริสุทธิ์}} = \frac{0.25 \times 56 \times 500}{1000} = 7.0\text{ g}$$
            $$g_{\text{ที่ต้องชั่ง}} = 7.0 \times \frac{100}{87.5} = 8.0\text{ g}$$
            <strong>ตอบ:</strong> ต้องชั่งเกล็ด $\text{KOH}$ จำนวน $8.0\text{ g}$
          `
        },
        {
          num: "4",
          type: "mcq",
          badge: "เครื่องแก้วห้องแล็บ",
          lines: 2,
          prompt: RO`ในการเตรียมสารละลายมาตรฐานโพแทสเซียมไดโครเมต ($\text{K}_2\text{Cr}_2\text{O}_7$) เข้มข้น $0.100\text{ mol/dm}^3$ ปริมาตร $250.0\text{ cm}^3$ จากของแข็งบริสุทธิ์ ชุดอุปกรณ์ใดเหมาะสมและให้ความแม่นยำสูงสุด`,
          choices: [
            RO`ก. ช้อนตักสาร และกระบอกตวงขนาด $250\text{ cm}^3$`,
            RO`ข. เครื่องชั่งดิจิทัล และขวดกำหนดปริมาตรขนาด $250\text{ cm}^3$`,
            RO`ค. เครื่องชั่งดิจิทัล และบีกเกอร์ขนาด $250\text{ cm}^3$`,
            RO`ง. ปิเปตต์ขนาด $25\text{ cm}^3$ และขวดรูปชมพู่ขนาด $250\text{ cm}^3$`
          ],
          solution: RO`
            <strong>ตอบ ข้อ ข.</strong> การเตรียมสารละลายมาตรฐานจากของแข็งต้องใช้เครื่องชั่งดิจิทัลความละเอียดสูงร่วมกับ<strong>ขวดกำหนดปริมาตร (Volumetric Flask)</strong> ขนาดตรงตามปริมาตรที่ต้องการ
          `
        }
      ]
    },
    "5.2.2": {
      exerciseHeading: "แนวข้อสอบที่ 5.2 ตอนที่ 2 เรื่อง การเจือจางสารละลายเข้มข้นและการเจือจางต่อเนื่อง",
      problems: [
        {
          num: "1",
          type: "calc",
          badge: "กรดเข้มข้น",
          lines: 5,
          prompt: RO`ขวดกรดไนทริกเข้มข้น ($\text{HNO}_3$, $M_w = 63$) มีความเข้มข้น $63.0\%\text{ w/w}$ และความหนาแน่น $1.40\text{ g/cm}^3$ หากต้องการเตรียมสารละลาย $\text{HNO}_3$ เข้มข้น $0.70\text{ mol/dm}^3$ ปริมาตร $400\text{ cm}^3$ จะต้องปิเปตต์กรดเข้มข้นมากี่ลูกบาศก์เซนติเมตร`,
          solution: RO`
            $$C_1 = \frac{10 \times 63.0 \times 1.40}{63} = 14.0\text{ mol/dm}^3$$
            $$C_1 V_1 = C_2 V_2 \;\Longrightarrow\; (14.0) V_1 = (0.70)(400) \;\Longrightarrow\; V_1 = \frac{280}{14.0} = 20.0\text{ cm}^3$$
            <strong>ตอบ:</strong> ต้องปิเปตต์กรดไนทริกเข้มข้นมา $20.0\text{ cm}^3$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "เจือจาง 2 ขั้น",
          lines: 5,
          prompt: RO`ปิเปตต์สารละลาย $\text{CuSO}_4$ เข้มข้น $2.00\text{ M}$ ปริมาตร $25.0\text{ cm}^3$ ใส่ขวดกำหนดปริมาตรขนาด $250\text{ cm}^3$ แล้วปรับปริมาตรด้วยน้ำกลั่นจนถึงขีด (ได้สารละลาย A) จากนั้นปิเปตต์สารละลาย A มา $50.0\text{ cm}^3$ เจือจางในขวดกำหนดปริมาตร $200\text{ cm}^3$ (ได้สารละลาย B) จงหาความเข้มข้นของสารละลาย A และ B`,
          solution: RO`
            ขั้นที่ 1 (สารละลาย A): $(2.00)(25.0) = C_A (250) \;\Longrightarrow\; C_A = 0.20\text{ mol/dm}^3$<br/>
            ขั้นที่ 2 (สารละลาย B): $(0.20)(50.0) = C_B (200) \;\Longrightarrow\; C_B = 0.05\text{ mol/dm}^3$
            <strong>ตอบ:</strong> สารละลาย A เข้มข้น $0.20\text{ M}$ และสารละลาย B เข้มข้น $0.05\text{ M}$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RO`ในห้องแล็บมีสารละลายสต็อก $\text{HCl}$ เข้มข้น $6.0\text{ mol/dm}^3$ เหลืออยู่เพียง $75.0\text{ cm}^3$ สามารถนำมาเจือจางเป็นสารละลาย $\text{HCl}$ เข้มข้น $0.30\text{ mol/dm}^3$ ได้ปริมาตรสูงสุดกี่ลูกบาศก์เดซิเมตร`,
          solution: RO`
            $$(6.0)(75.0) = (0.30) V_2 \;\Longrightarrow\; V_2 = \frac{450}{0.30} = 1500\text{ cm}^3 = 1.50\text{ dm}^3$$
            <strong>ตอบ:</strong> เจือจางได้ปริมาตรสูงสุด $1.50\text{ dm}^3$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RO`ต้องการเตรียมสารละลายไฮโดรเจนเปอร์ออกไซด์ ($\text{H}_2\text{O}_2$) เข้มข้น $3.0\%\text{ w/w}$ มวล $500\text{ g}$ จากสารละลาย $\text{H}_2\text{O}_2$ เข้มข้น $30.0\%\text{ w/w}$ ต้องชั่งสารละลายเข้มข้นมากี่กรัม และต้องเติมน้ำกลั่นกี่กรัม`,
          solution: RO`
            $$(\%_1)(m_1) = (\%_2)(m_2) \;\Longrightarrow\; (30.0) m_1 = (3.0)(500) \;\Longrightarrow\; m_1 = 50.0\text{ g}$$
            $$m_{\text{น้ำกลั่น}} = 500 - 50.0 = 450.0\text{ g}$$
            <strong>ตอบ:</strong> ชั่งสารละลายเข้มข้น $50.0\text{ g}$ และเติมน้ำกลั่น $450.0\text{ g}$
          `
        },
        {
          num: "5",
          type: "mcq",
          badge: "ปรนัย",
          lines: 2,
          prompt: RO`เมื่อนำสารละลายกลูโคสเข้มข้น $0.80\text{ mol/dm}^3$ ปริมาตร $100\text{ cm}^3$ มาเติมน้ำกลั่นจนมีปริมาตรเป็น $4$ เท่าของปริมาตรเดิม ข้อใดกล่าวถูกต้อง`,
          choices: [
            RO`ก. ความเข้มข้นลดลงเหลือ $0.20\text{ M}$ และจำนวนโมลกลูโคสลดลงเหลือ $0.02\text{ mol}$`,
            RO`ข. ความเข้มข้นลดลงเหลือ $0.20\text{ M}$ และจำนวนโมลกลูโคสคงเดิมเท่ากับ $0.08\text{ mol}$`,
            RO`ค. ความเข้มข้นลดลงเหลือ $0.40\text{ M}$ และจำนวนโมลกลูโคสคงเดิมเท่ากับ $0.08\text{ mol}$`,
            RO`ง. ความเข้มข้นเพิ่มขึ้นเป็น $3.20\text{ M}$ และจำนวนโมลกลูโคสเพิ่มขึ้น $4$ เท่า`
          ],
          solution: RO`
            <strong>ตอบ ข้อ ข.</strong> ปริมาตรเพิ่มเป็น $4$ เท่า ($400\text{ cm}^3$) ทำให้ความเข้มข้นลดลง $4$ เท่าเหลือ $0.80 / 4 = 0.20\text{ M}$ แต่จำนวนโมลกลูโคสไม่เปลี่ยน คือ $n = 0.80 \times 0.100 = 0.08\text{ mol}$
          `
        }
      ]
    },
    "5.2.3": {
      exerciseHeading: "แนวข้อสอบที่ 5.2 ตอนที่ 3 เรื่อง การผสมสารละลายและปรับความเข้มข้น",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 4,
          prompt: RO`นำสารละลาย $\text{H}_2\text{SO}_4$ เข้มข้น $0.40\text{ mol/dm}^3$ ปริมาตร $300\text{ cm}^3$ ผสมกับสารละลาย $\text{H}_2\text{SO}_4$ เข้มข้น $x\text{ mol/dm}^3$ ปริมาตร $200\text{ cm}^3$ พบว่าได้สารละลายผสมเข้มข้น $0.64\text{ mol/dm}^3$ จงหาค่า $x$`,
          solution: RO`
            $$(0.40)(300) + x(200) = (0.64)(300 + 200)$$
            $$120 + 200x = 320 \;\Longrightarrow\; 200x = 200 \;\Longrightarrow\; x = 1.00\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> $x = 1.00\text{ mol/dm}^3$
          `
        },
        {
          num: "2",
          type: "calc",
          badge: "ผสม + เติมน้ำ",
          lines: 4,
          prompt: RO`ผสมสารละลาย $\text{NaOH}$ เข้มข้น $0.50\text{ M}$ ปริมาตร $200\text{ cm}^3$ กับสารละลาย $\text{NaOH}$ เข้มข้น $1.50\text{ M}$ ปริมาตร $200\text{ cm}^3$ จากนั้นต้องการเติมน้ำกลั่นเพิ่มลงไปจนความเข้มข้นสุดท้ายเท่ากับ $0.80\text{ M}$ จะต้องเติมน้ำกลั่นกี่ลูกบาศก์เซนติเมตร`,
          solution: RO`
            $$C_{\text{รวม}} V_{\text{รวม}} = (0.50)(200) + (1.50)(200) = 100 + 300 = 400$$
            $$(0.80) V_{\text{รวม}} = 400 \;\Longrightarrow\; V_{\text{รวม}} = 500\text{ cm}^3$$
            $$V_{\text{น้ำที่ต้องเติม}} = 500 - (200 + 200) = 100\text{ cm}^3$$
            <strong>ตอบ:</strong> ต้องเติมน้ำกลั่นลงไปอีก $100\text{ cm}^3$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "ผสมร้อยละโดยมวล",
          lines: 4,
          prompt: RO`ผสมน้ำเชื่อมเข้มข้น $12.0\%\text{ w/w}$ มวล $300\text{ g}$ กับน้ำเชื่อมเข้มข้น $28.0\%\text{ w/w}$ มวล $500\text{ g}$ สารละลายผสมที่ได้จะมีความเข้มข้นกี่ $\%\text{ w/w}$`,
          solution: RO`
            $$\%_{\text{รวม}} (300 + 500) = (12.0)(300) + (28.0)(500) = 3600 + 14000 = 17600$$
            $$\%_{\text{รวม}} = \frac{17600}{800} = 22.0\%\text{ w/w}$$
            <strong>ตอบ:</strong> น้ำเชื่อมผสมมีความเข้มข้น $22.0\%\text{ w/w}$
          `
        },
        {
          num: "4",
          type: "calc",
          badge: "ระเหยน้ำให้เข้มข้น",
          lines: 4,
          prompt: RO`สารละลาย $\text{KCl}$ เข้มข้น $0.60\text{ mol/dm}^3$ ปริมาตร $250\text{ cm}^3$ ต้องนำไปต้มระเหยน้ำออกไปกี่ลูกบาศก์เซนติเมตร เพื่อให้ความเข้มข้นเพิ่มขึ้นเป็น $1.00\text{ mol/dm}^3$`,
          solution: RO`
            $$(0.60)(250) = (1.00) V_2 \;\Longrightarrow\; V_2 = 150\text{ cm}^3$$
            $$V_{\text{น้ำที่ต้องระเหย}} = 250 - 150 = 100\text{ cm}^3$$
            <strong>ตอบ:</strong> ต้องระเหยน้ำออกไป $100\text{ cm}^3$
          `
        }
      ]
    },
    "5.3": {
      exerciseHeading: "แนวข้อสอบที่ 5.3 เรื่อง สมบัติคอลลิเกทีฟ (จุดเดือดและจุดเยือกแข็ง)",
      problems: [
        {
          num: "1",
          type: "exp-table-calc",
          badge: "วิเคราะห์ตารางทดลอง",
          prompt: RO`ตารางแสดงผลการเตรียมสารละลายของสารไม่แตกตัว $3$ ชนิด ในตัวทำละลาย<strong>น้ำบริสุทธิ์ $500\text{ g}$</strong> ($T_b^\circ = 100.00^\circ\text{C}$, $K_b = 0.51$, $T_f^\circ = 0.00^\circ\text{C}$, $K_f = 1.86$) จงเติมข้อมูลในตารางให้สมบูรณ์และตอบคำถามด้านล่าง`,
          headers: [
            RO`ตัวละลาย ($M_w$)`,
            RO`มวลตัวละลาย ($\text{g}$)`,
            RO`โมแลลิตี ($m$)`,
            RO`จุดเดือด $T_b$ ($^\circ\text{C}$)`,
            RO`จุดเยือกแข็ง $T_f$ ($^\circ\text{C}$)`
          ],
          rows: [
            [
              { given: true, text: RO`สาร A ($60$)` },
              { given: true, text: RO`$15.0$` },
              { given: false, text: RO`$0.50$` },
              { given: false, text: RO`$100.26$` },
              { given: false, text: RO`$-0.93$` }
            ],
            [
              { given: true, text: RO`สาร B ($180$)` },
              { given: true, text: RO`$90.0$` },
              { given: false, text: RO`$1.00$` },
              { given: false, text: RO`$100.51$` },
              { given: false, text: RO`$-1.86$` }
            ],
            [
              { given: true, text: RO`สาร C ($342$)` },
              { given: true, text: RO`$342.0$` },
              { given: false, text: RO`$2.00$` },
              { given: false, text: RO`$101.02$` },
              { given: false, text: RO`$-3.72$` }
            ]
          ],
          subItems: [
            {
              label: RO`1) สารละลายใดมีช่วงอุณหภูมิของสถานะของเหลว ($T_b - T_f$) กว้างที่สุด และกว้างกี่องศาเซลเซียส`,
              lines: 2,
              solution: RO`สารละลาย<strong>สาร C</strong> กว้างที่สุด โดยมีช่วงอุณหภูมิ $= 101.02 - (-3.72) = 104.74^\circ\text{C}$`
            },
            {
              label: RO`2) หากเพิ่มมวลสาร A เป็น $30.0\text{ g}$ ในน้ำ $500\text{ g}$ จะมีจุดเดือดเท่ากับสารละลายใดในตาราง เพราะเหตุใด`,
              lines: 2,
              solution: RO`มี $m = \dfrac{30.0 \times 1000}{60 \times 500} = 1.00\text{ m}$ ซึ่งเท่ากับ<strong>สารละลายสาร B</strong> จึงมีจุดเดือดเท่ากันที่ $100.51^\circ\text{C}$ (สมบัติคอลลิเกทีฟขึ้นกับโมแลลิตี ไม่ขึ้นกับชนิดตัวละลาย)`
            }
          ]
        },
        {
          num: "2",
          type: "calc",
          badge: "เชื่อมโยงบทที่ 4 + 5",
          lines: 5,
          prompt: RO`สารอินทรีย์ $X$ (ไม่ระเหยและไม่แตกตัว) มีสูตรอย่างง่ายเป็น $\text{CH}_2\text{O}$ เมื่อนำสาร $X$ จำนวน $9.0\text{ g}$ ละลายในน้ำ $100\text{ g}$ พบว่าสารละลายมีจุดเดือด $100.255^\circ\text{C}$ จงหาสูตรโมเลกุลของสาร $X$ ($K_b\text{ น้ำ} = 0.51\ ^\circ\text{C}\cdot\text{kg/mol}$)`,
          solution: RO`
            $$\Delta T_b = 100.255 - 100.000 = 0.255^\circ\text{C}$$
            $$0.255 = 0.51 \left(\frac{9.0 \times 1000}{M_1 \times 100}\right) \;\Longrightarrow\; M_1 = \frac{0.51 \times 90}{0.255} = 180\text{ g/mol}$$
            มวลสูตรอย่างง่าย $\text{CH}_2\text{O} = 12 + 2 + 16 = 30 \;\Longrightarrow\; k = \dfrac{180}{30} = 6$<br/>
            <strong>ตอบ:</strong> สูตรโมเลกุลของสาร $X$ คือ $(\text{CH}_2\text{O})_6 = \text{C}_6\text{H}_{12}\text{O}_6$
          `
        },
        {
          num: "3",
          type: "calc",
          badge: "ตัวทำละลายอินทรีย์",
          lines: 4,
          prompt: RO`ละลายสาร $Y$ (ไม่แตกตัว, $M_w = 150$) จำนวน $15.0\text{ g}$ ในกรดแอซิติก $250\text{ g}$ จงคำนวณหาจุดเยือกแข็งและจุดเดือดของสารละลายนี้ (กรดแอซิติก: $T_f^\circ = 16.60^\circ\text{C}$, $K_f = 3.90$, $T_b^\circ = 118.10^\circ\text{C}$, $K_b = 3.07$)`,
          solution: RO`
            $$m = \frac{15.0 \times 1000}{150 \times 250} = 0.40\text{ mol/kg}$$
            $$T_f = 16.60 - (3.90 \times 0.40) = 16.60 - 1.56 = 15.04^\circ\text{C}$$
            $$T_b = 118.10 + (3.07 \times 0.40) = 118.10 + 1.228 = 119.33^\circ\text{C}$$
            <strong>ตอบ:</strong> จุดเยือกแข็ง $15.04^\circ\text{C}$ และจุดเดือด $119.33^\circ\text{C}$
          `
        },
        {
          num: "4",
          type: "calc",
          badge: "หาค่า Kb",
          lines: 4,
          prompt: RO`เมื่อละลายสาร $Z$ (ไม่แตกตัว, $M_w = 100$) จำนวน $5.0\text{ g}$ ในตัวทำละลาย $L$ จำนวน $200\text{ g}$ พบว่าจุดเดือดเพิ่มขึ้นจาก $61.20^\circ\text{C}$ เป็น $62.1075^\circ\text{C}$ จงหาค่า $K_b$ ของตัวทำละลาย $L$`,
          solution: RO`
            $$m = \frac{5.0 \times 1000}{100 \times 200} = 0.25\text{ mol/kg}, \qquad \Delta T_b = 62.1075 - 61.20 = 0.9075^\circ\text{C}$$
            $$K_b = \frac{\Delta T_b}{m} = \frac{0.9075}{0.25} = 3.63\ ^\circ\text{C}\cdot\text{kg/mol}$$
            <strong>ตอบ:</strong> ตัวทำละลาย $L$ มีค่า $K_b = 3.63\ ^\circ\text{C}\cdot\text{kg/mol}$
          `
        },
        {
          num: "5",
          type: "mcq",
          badge: "แนวข้อสอบ A-Level",
          lines: 2,
          prompt: RO`นำสารไม่แตกตัว $4$ ชนิด มาชั่งชนิดละ $10.0\text{ g}$ แล้วละลายในน้ำบริสุทธิ์ $100\text{ g}$ เท่ากันทุกขวด สารละลายในข้อใดจะมี<strong>จุดเยือกแข็งต่ำที่สุด</strong>`,
          choices: [
            RO`ก. ยูเรีย ($M_w = 60$)`,
            RO`ข. กลีเซอรอล ($M_w = 92$)`,
            RO`ค. กลูโคส ($M_w = 180$)`,
            RO`ง. ซูโครส ($M_w = 342$)`
          ],
          solution: RO`
            <strong>ตอบ ข้อ ก.</strong> เมื่อมวลตัวละลาย ($10.0\text{ g}$) และมวลน้ำ ($100\text{ g}$) เท่ากัน สารที่มี<strong>มวลโมเลกุล ($M_w$) น้อยที่สุด</strong> (ยูเรีย $= 60$) จะมีจำนวนโมลและโมแลลิตี ($m$) สูงที่สุด ส่งผลให้ $\Delta T_f$ มากที่สุดและมีจุดเยือกแข็งต่ำที่สุด
          `
        }
      ]
    }
  }
};
})();
