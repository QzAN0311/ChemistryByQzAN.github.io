(() => {
  window.CHEM_CHAPTERS = window.CHEM_CHAPTERS || {};
  window.CHEM_CHAPTERS.ch5 = window.CHEM_CHAPTERS.ch5 || { sets: {} };

// Standard Practice Exercise Set — บทที่ 5 สารละลาย (ชุดแบบฝึกหัดพื้นฐานตามหลักสูตร สสวท.)
// Covers 100% of every topic, unit, table, lab procedure, and colligative concept in sequential order.

const RN = String.raw;

window.CHEM_CHAPTERS.ch5.sets = window.CHEM_CHAPTERS.ch5.sets || {};

window.CHEM_CHAPTERS.ch5.sets.practice = {
  id: "practice",
  label: "ชุดแบบฝึกหัดพื้นฐาน (สสวท.)",
  badge: "ชุดพื้นฐาน สสวท. • ครบทุกหัวข้อบทที่ 5",
  sections: {
    "5.1.1": {
      exerciseHeading: "แบบฝึกหัดที่ 5.1 ตอนที่ 1 เรื่อง ความเข้มข้นหน่วยร้อยละ (% w/w, % v/v, % w/v)",
      problems: [
        {
          num: "1",
          type: "inline-list",
          cols: 1,
          prompt: RN`จงระบุ <strong>ตัวละลาย</strong> <strong>ตัวทำละลาย</strong> และความหมายของความเข้มข้นในสารละลายต่อไปนี้`,
          items: [
            {
              label: RN`1) น้ำเกลือเข้มข้น $5\%\text{ w/w}$`,
              answer: RN`ตัวละลาย $\text{NaCl}$ $5\text{ g}$ ในสารละลาย $100\text{ g}$ (น้ำ $95\text{ g}$)`
            },
            {
              label: RN`2) แอลกอฮอล์ล้างแผล $70\%\text{ v/v}$`,
              answer: RN`ตัวทำละลายเอทานอล $70\text{ cm}^3$ และตัวละลายน้ำในสารละลาย $100\text{ cm}^3$`
            },
            {
              label: RN`3) น้ำเชื่อมเข้มข้น $20\%\text{ w/v}$`,
              answer: RN`ตัวละลายน้ำตาล $20\text{ g}$ ในสารละลายปริมาตร $100\text{ cm}^3$ (ตัวทำละลายคือน้ำ)`
            },
            {
              label: RN`4) ทองเหลือง ($\text{Cu } 70\%$, $\text{Zn } 30\%$ โดยมวล)`,
              answer: RN`ตัวทำละลาย $\text{Cu}$ ($70\text{ g}$) และตัวละลาย $\text{Zn}$ ($30\text{ g}$) ในทองเหลือง $100\text{ g}$`
            }
          ]
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`เมื่อละลายเกลือแกง ($\text{NaCl}$) จำนวน $15.0\text{ g}$ ในน้ำกลั่น $135.0\text{ g}$ สารละลายที่ได้จะมีความเข้มข้นร้อยละโดยมวล ($\%\text{ w/w}$) เท่าใด`,
          solution: RN`
            $$\text{มวลสารละลาย} = m_{\text{NaCl}} + m_{\text{น้ำ}} = 15.0 + 135.0 = 150.0\text{ g}$$
            $$\%\text{ w/w} = \frac{15.0\text{ g}}{150.0\text{ g}} \times 100 = 10.0\%\text{ w/w}$$
            <strong>ตอบ:</strong> สารละลายมีความเข้มข้น $10.0\%\text{ w/w}$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 3,
          prompt: RN`นำเอทานอลปริมาตร $35.0\text{ cm}^3$ มาเติมน้ำกลั่นจนได้สารละลายปริมาตร $250.0\text{ cm}^3$ สารละลายนี้มีความเข้มข้นร้อยละโดยปริมาตร ($\%\text{ v/v}$) เท่าใด`,
          solution: RN`
            $$\%\text{ v/v} = \frac{V_{\text{ตัวละลาย}}}{V_{\text{สารละลาย}}} \times 100 = \frac{35.0\text{ cm}^3}{250.0\text{ cm}^3} \times 100 = 14.0\%\text{ v/v}$$
            <strong>ตอบ:</strong> สารละลายมีความเข้มข้น $14.0\%\text{ v/v}$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 3,
          prompt: RN`หากต้องการเตรียมสารละลายกลูโคสเข้มข้น $5.0\%\text{ w/v}$ ปริมาตร $400\text{ cm}^3$ สำหรับใช้ในห้องปฏิบัติการ จะต้องชั่งกลูโคสมากี่กรัม`,
          solution: RN`
            $$\%\text{ w/v} = \frac{m_{\text{กลูโคส}}}{V_{\text{สารละลาย}}} \times 100 \;\Longrightarrow\; 5.0 = \frac{m_{\text{กลูโคส}}}{400} \times 100$$
            $$m_{\text{กลูโคส}} = \frac{5.0 \times 400}{100} = 20.0\text{ g}$$
            <strong>ตอบ:</strong> ต้องชั่งกลูโคส $20.0\text{ g}$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 4,
          prompt: RN`สารละลายโซเดียมไฮดรอกไซด์ ($\text{NaOH}$) เข้มข้น $20.0\%\text{ w/w}$ มีความหนาแน่น $1.22\text{ g/cm}^3$ จงหาความเข้มข้นในหน่วย $\%\text{ w/v}$ และหามวลของ $\text{NaOH}$ ที่มีอยู่ในสารละลายปริมาตร $250\text{ cm}^3$`,
          solution: RN`
            $$\%\text{ w/v} = (\%\text{ w/w}) \times D = 20.0 \times 1.22 = 24.4\%\text{ w/v}$$
            $$\text{มวล }\text{NaOH}\text{ ใน } 250\text{ cm}^3 = \frac{24.4\text{ g}}{100\text{ cm}^3} \times 250\text{ cm}^3 = 61.0\text{ g}$$
            <strong>ตอบ:</strong> เข้มข้น $24.4\%\text{ w/v}$ และมี $\text{NaOH}$ อยู่ $61.0\text{ g}$
          `
        },
        {
          num: "6",
          type: "fill-table",
          prompt: RN`จงคำนวณและเติมข้อมูลลงในตารางความเข้มข้นหน่วยร้อยละให้สมบูรณ์`,
          headers: [
            RN`ตัวละลาย`,
            RN`ปริมาณตัวละลาย`,
            RN`ปริมาณน้ำ (ตัวทำละลาย)`,
            RN`ปริมาณสารละลาย`,
            RN`ความเข้มข้นร้อยละ`
          ],
          rows: [
            [
              { given: true, text: RN`$\text{KNO}_3$` },
              { given: true, text: RN`$25.0\text{ g}$` },
              { given: true, text: RN`$75.0\text{ g}$` },
              { given: false, text: RN`$100.0\text{ g}$` },
              { given: false, text: RN`$25.0\%\text{ w/w}$` }
            ],
            [
              { given: true, text: RN`$\text{C}_6\text{H}_{12}\text{O}_6$` },
              { given: false, text: RN`$18.0\text{ g}$` },
              { given: false, text: RN`$182.0\text{ g}$` },
              { given: true, text: RN`$200.0\text{ g}$` },
              { given: true, text: RN`$9.0\%\text{ w/w}$` }
            ],
            [
              { given: true, text: RN`$\text{CH}_3\text{COOH}$` },
              { given: true, text: RN`$12.0\text{ cm}^3$` },
              { given: true, text: RN`$-$` },
              { given: true, text: RN`$240.0\text{ cm}^3$` },
              { given: false, text: RN`$5.0\%\text{ v/v}$` }
            ],
            [
              { given: true, text: RN`$\text{Na}_2\text{CO}_3$` },
              { given: true, text: RN`$15.0\text{ g}$` },
              { given: true, text: RN`$-$` },
              { given: false, text: RN`$300.0\text{ cm}^3$` },
              { given: true, text: RN`$5.0\%\text{ w/v}$` }
            ]
          ]
        }
      ]
    },
    "5.1.2": {
      exerciseHeading: "แบบฝึกหัดที่ 5.1 ตอนที่ 2 เรื่อง ความเข้มข้นหน่วย ppm และ ppb",
      problems: [
        {
          num: "1",
          type: "inline-list",
          prompt: RN`จงแปลงหน่วยความเข้มข้นต่อไปนี้ให้ถูกต้อง (กำหนดสารละลายในน้ำเจือจาง $D \approx 1.0\text{ g/cm}^3$)`,
          items: [
            { label: RN`1) $0.05\%\text{ w/w}$ เท่ากับกี่ $\text{ppm}$`, answer: RN`$0.05 \times 10^4 = 500\text{ ppm}$` },
            { label: RN`2) $2.5\text{ ppm}$ เท่ากับกี่ $\text{ppb}$`, answer: RN`$2.5 \times 1000 = 2500\text{ ppb}$` },
            { label: RN`3) $400\text{ ppb}$ เท่ากับกี่ $\text{ppm}$`, answer: RN`$400 \div 1000 = 0.40\text{ ppm}$` },
            { label: RN`4) $15\text{ mg/L}$ เท่ากับกี่ $\text{ppm}$`, answer: RN`$15\text{ ppm}$` }
          ]
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`จากการวิเคราะห์น้ำดื่มตัวอย่างมวล $500\text{ g}$ ตรวจพบฟลูออไรด์ไอออน ($\text{F}^-$) ละลายอยู่ $0.45\text{ mg}$ จงคำนวณหาความเข้มข้นของฟลูออไรด์ไอออนในหน่วย $\text{ppm}$`,
          solution: RN`
            เปลี่ยนหน่วยให้ตรงกัน: $0.45\text{ mg} = 0.45 \times 10^{-3}\text{ g}$
            $$\text{ppm} = \frac{0.45 \times 10^{-3}\text{ g}}{500\text{ g}} \times 10^6 = \frac{450}{500} = 0.90\text{ ppm}$$
            <strong>ตอบ:</strong> ความเข้มข้นของฟลูออไรด์ไอออนเท่ากับ $0.90\text{ ppm}$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RN`น้ำบาดาลมวล $2.0\text{ kg}$ ตรวจพบตะกั่วไอออน ($\text{Pb}^{2+}$) ปนเปื้อน $30\text{ }\mu\text{g}$ จงหาความเข้มข้นในหน่วย $\text{ppb}$ และพิจารณาว่าเกินเกณฑ์มาตรฐานน้ำดื่มปลอดภัย ($10\text{ ppb}$) หรือไม่`,
          solution: RN`
            เนื่องจาก $1\text{ ppb} = 1\text{ }\mu\text{g/kg}$ (หรือ $30\text{ }\mu\text{g} = 30 \times 10^{-6}\text{ g}$ ใน $2000\text{ g}$)
            $$\text{ppb} = \frac{30\text{ }\mu\text{g}}{2.0\text{ kg}} = 15.0\text{ ppb}$$
            <strong>ตอบ:</strong> ความเข้มข้นเท่ากับ $15.0\text{ ppb}$ ซึ่ง<strong>เกินเกณฑ์มาตรฐาน</strong>น้ำดื่มปลอดภัย ($10\text{ ppb}$)
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RN`น้ำในสระว่ายน้ำปริมาตร $50\text{ m}^3$ (กำหนด $1\text{ m}^3 = 1000\text{ L}$ และ $D = 1.0\text{ g/cm}^3$) มีคลอรีนเข้มข้น $2.0\text{ ppm}$ อยากทราบว่าในสระนี้มีคลอรีนละลายอยู่ทั้งหมดกี่กรัม`,
          solution: RN`
            ปริมาตรน้ำในสระ $V = 50 \times 1000 = 50{,}000\text{ L}$ และ $2.0\text{ ppm} \approx 2.0\text{ mg/L}$
            $$\text{มวลคลอรีน} = 2.0\text{ mg/L} \times 50{,}000\text{ L} = 100{,}000\text{ mg} = 100.0\text{ g}$$
            <strong>ตอบ:</strong> มีคลอรีนละลายอยู่ทั้งหมด $100.0\text{ g}$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 4,
          prompt: RN`อากาศภายในลานจอดรถใต้ดินปริมาตร $400\text{ m}^3$ ตรวจพบแก๊สคาร์บอนมอนอกไซด์ ($\text{CO}$) ปนเปื้อนอยู่ $2.0\text{ dm}^3$ จงหาความเข้มข้นของแก๊ส $\text{CO}$ ในหน่วย $\text{ppm}$ โดยปริมาตร`,
          solution: RN`
            แปลงปริมาตรอากาศ: $400\text{ m}^3 = 400 \times 1000\text{ dm}^3 = 4.0 \times 10^5\text{ dm}^3$
            $$\text{ppm (โดยปริมาตร)} = \frac{2.0\text{ dm}^3}{4.0 \times 10^5\text{ dm}^3} \times 10^6 = 5.0\text{ ppm}$$
            <strong>ตอบ:</strong> แก๊ส $\text{CO}$ มีความเข้มข้น $5.0\text{ ppm}$ โดยปริมาตร
          `
        }
      ]
    },
    "5.1.3": {
      exerciseHeading: "แบบฝึกหัดที่ 5.1 ตอนที่ 3 เรื่อง โมลาริตี (mol/dm³ หรือ Molar)",
      problems: [
        {
          num: "1",
          type: "sub-calc",
          prompt: RN`จงคำนวณความเข้มข้นของสารละลายต่อไปนี้ในหน่วยโมลต่อลูกบาศก์เดซิเมตร ($\text{mol/dm}^3$)`,
          subItems: [
            {
              label: RN`1) โซเดียมไฮดรอกไซด์ ($\text{NaOH}$) $8.0\text{ g}$ ในสารละลาย $250\text{ cm}^3$`,
              lines: 2,
              solution: RN`$$M_w(\text{NaOH}) = 40\text{ g/mol} \;\Longrightarrow\; C = \frac{8.0 \times 1000}{40 \times 250} = 0.80\text{ mol/dm}^3$$`
            },
            {
              label: RN`2) กลูโคส ($\text{C}_6\text{H}_{12}\text{O}_6$) $36.0\text{ g}$ ในสารละลาย $500\text{ cm}^3$`,
              lines: 2,
              solution: RN`$$M_w(\text{C}_6\text{H}_{12}\text{O}_6) = 180\text{ g/mol} \;\Longrightarrow\; C = \frac{36.0 \times 1000}{180 \times 500} = 0.40\text{ mol/dm}^3$$`
            },
            {
              label: RN`3) โซเดียมคาร์บอเนต ($\text{Na}_2\text{CO}_3$) $5.30\text{ g}$ ในสารละลาย $200\text{ cm}^3$`,
              lines: 2,
              solution: RN`$$M_w(\text{Na}_2\text{CO}_3) = 106\text{ g/mol} \;\Longrightarrow\; C = \frac{5.30 \times 1000}{106 \times 200} = 0.25\text{ mol/dm}^3$$`
            }
          ]
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`สารละลายโพแทสเซียมเปอร์แมงกาเนต ($\text{KMnO}_4$, $M_w = 158\text{ g/mol}$) เข้มข้น $0.20\text{ mol/dm}^3$ ปริมาตร $250\text{ cm}^3$ มี $\text{KMnO}_4$ ละลายอยู่กี่โมล และคิดเป็นกี่กรัม`,
          solution: RN`
            $$n = \frac{C \times V_{\text{cm}^3}}{1000} = \frac{0.20 \times 250}{1000} = 0.05\text{ mol}$$
            $$g = n \times M_w = 0.05 \times 158 = 7.90\text{ g}$$
            <strong>ตอบ:</strong> มี $\text{KMnO}_4$ อยู่ $0.05\text{ mol}$ คิดเป็นมวล $7.90\text{ g}$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RN`จะต้องตวงสารละลายกรดซัลฟิวริก ($\text{H}_2\text{SO}_4$) เข้มข้น $0.50\text{ mol/dm}^3$ ปริมาตรกี่ลูกบาศก์เซนติเมตร จึงจะมีเนื้อกรด $\text{H}_2\text{SO}_4$ อยู่ $4.90\text{ g}$`,
          solution: RN`
            $M_w(\text{H}_2\text{SO}_4) = 2(1) + 32 + 4(16) = 98\text{ g/mol}$
            $$n = \frac{4.90}{98} = 0.05\text{ mol} \;\Longrightarrow\; V_{\text{cm}^3} = \frac{n \times 1000}{C} = \frac{0.05 \times 1000}{0.50} = 100.0\text{ cm}^3$$
            <strong>ตอบ:</strong> ต้องตวงสารละลายปริมาตร $100.0\text{ cm}^3$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RN`ขวดกรดไฮโดรคลอริกเข้มข้น ($\text{HCl}$) ระบุความเข้มข้น $36.5\%\text{ w/w}$ และความหนาแน่น $1.20\text{ g/cm}^3$ จงคำนวณหาความเข้มข้นในหน่วย $\text{mol/dm}^3$`,
          solution: RN`
            $M_w(\text{HCl}) = 1 + 35.5 = 36.5\text{ g/mol}$
            $$C = \frac{10 \times (\%\text{ w/w}) \times D}{M_w} = \frac{10 \times 36.5 \times 1.20}{36.5} = 12.0\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> กรดไฮโดรคลอริกมีความเข้มข้น $12.0\text{ mol/dm}^3$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 4,
          prompt: RN`สารละลายอะลูมิเนียมซัลเฟต ($\text{Al}_2(\text{SO}_4)_3$) เข้มข้น $0.15\text{ mol/dm}^3$ ปริมาตร $400\text{ cm}^3$ แตกตัวสมบูรณ์ในน้ำ จงหาความเข้มข้น ($\text{mol/dm}^3$) และจำนวนโมลของ $\text{Al}^{3+}$ และ $\text{SO}_4^{2-}$`,
          solution: RN`
            สมการการแตกตัว: $\text{Al}_2(\text{SO}_4)_3(aq) \longrightarrow 2\text{Al}^{3+}(aq) + 3\text{SO}_4^{2-}(aq)$
            $$[\text{Al}^{3+}] = 2 \times 0.15 = 0.30\text{ mol/dm}^3, \qquad n_{\text{Al}^{3+}} = \frac{0.30 \times 400}{1000} = 0.12\text{ mol}$$
            $$[\text{SO}_4^{2-}] = 3 \times 0.15 = 0.45\text{ mol/dm}^3, \qquad n_{\text{SO}_4^{2-}} = \frac{0.45 \times 400}{1000} = 0.18\text{ mol}$$
          `
        },
        {
          num: "6",
          type: "fill-table",
          prompt: RN`จงคำนวณและเติมค่าที่หายไปลงในตารางสารละลายหน่วยโมลาริตีให้ถูกต้อง`,
          headers: [
            RN`ตัวละลาย ($M_w$)`,
            RN`มวลตัวละลาย ($\text{g}$)`,
            RN`จำนวนโมล ($\text{mol}$)`,
            RN`ปริมาตรสารละลาย ($\text{cm}^3$)`,
            RN`ความเข้มข้น ($\text{mol/dm}^3$)`
          ],
          rows: [
            [
              { given: true, text: RN`$\text{NaCl}\;(58.5)$` },
              { given: true, text: RN`$11.7$` },
              { given: false, text: RN`$0.20$` },
              { given: true, text: RN`$500$` },
              { given: false, text: RN`$0.40$` }
            ],
            [
              { given: true, text: RN`$\text{KOH}\;(56)$` },
              { given: false, text: RN`$14.0$` },
              { given: false, text: RN`$0.25$` },
              { given: true, text: RN`$250$` },
              { given: true, text: RN`$1.00$` }
            ],
            [
              { given: true, text: RN`$\text{HNO}_3\;(63)$` },
              { given: true, text: RN`$12.6$` },
              { given: false, text: RN`$0.20$` },
              { given: false, text: RN`$400$` },
              { given: true, text: RN`$0.50$` }
            ],
            [
              { given: true, text: RN`$\text{CaCl}_2\;(111)$` },
              { given: false, text: RN`$33.3$` },
              { given: true, text: RN`$0.30$` },
              { given: true, text: RN`$200$` },
              { given: false, text: RN`$1.50$` }
            ]
          ]
        }
      ]
    },
    "5.1.4": {
      exerciseHeading: "แบบฝึกหัดที่ 5.1 ตอนที่ 4 เรื่อง โมแลลิตี (mol/kg) และเศษส่วนโมล",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 4,
          prompt: RN`เมื่อละลายยูเรีย ($\text{CO(NH}_2)_2$, $M_w = 60\text{ g/mol}$) จำนวน $15.0\text{ g}$ ในน้ำบริสุทธิ์ $500\text{ g}$ จงคำนวณหาความเข้มข้นในหน่วยโมแลลิตี ($\text{mol/kg}$)`,
          solution: RN`
            $$n_{\text{ยูเรีย}} = \frac{15.0}{60} = 0.25\text{ mol}, \qquad \text{มวลน้ำ} = 500\text{ g} = 0.500\text{ kg}$$
            $$m = \frac{0.25\text{ mol}}{0.500\text{ kg}} = 0.50\text{ mol/kg}$$
            <strong>ตอบ:</strong> ความเข้มข้นเท่ากับ $0.50\text{ mol/kg}$ (หรือ $0.50\text{ m}$)
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`สารละลายกลูโคส ($\text{C}_6\text{H}_{12}\text{O}_6$, $M_w = 180\text{ g/mol}$) เข้มข้น $10.0\%\text{ w/w}$ มีความเข้มข้นในหน่วยโมแลลิตีเท่าใด`,
          solution: RN`
            สารละลาย $100\text{ g}$ ประกอบด้วยกลูโคส $g_1 = 10.0\text{ g}$ และน้ำ (ตัวทำละลาย) $g_2 = 100 - 10.0 = 90.0\text{ g}$
            $$m = \frac{g_1 \times 1000}{M_1 \times g_2} = \frac{10.0 \times 1000}{180 \times 90.0} = \frac{10000}{16200} \approx 0.62\text{ mol/kg}$$
            <strong>ตอบ:</strong> ความเข้มข้นเท่ากับ $0.62\text{ mol/kg}$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RN`ผสมเอทานอล ($\text{C}_2\text{H}_5\text{OH}$, $M_w = 46\text{ g/mol}$) จำนวน $23.0\text{ g}$ กับน้ำกลั่น ($\text{H}_2\text{O}$, $M_w = 18\text{ g/mol}$) จำนวน $27.0\text{ g}$ จงหาเศษส่วนโมลของเอทานอลและเศษส่วนโมลของน้ำ`,
          solution: RN`
            $$n_{\text{C}_2\text{H}_5\text{OH}} = \frac{23.0}{46} = 0.50\text{ mol}, \qquad n_{\text{H}_2\text{O}} = \frac{27.0}{18} = 1.50\text{ mol}$$
            $$n_{\text{รวม}} = 0.50 + 1.50 = 2.00\text{ mol}$$
            $$X_{\text{C}_2\text{H}_5\text{OH}} = \frac{0.50}{2.00} = 0.25, \qquad X_{\text{H}_2\text{O}} = \frac{1.50}{2.00} = 0.75$$
            <strong>ตอบ:</strong> $X_{\text{เอทานอล}} = 0.25$ และ $X_{\text{น้ำ}} = 0.75$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RN`สารละลายผสมชนิดหนึ่งประกอบด้วย เมทานอล ($\text{CH}_3\text{OH}$, $M_w = 32$) $16.0\text{ g}$, เอทานอล ($\text{C}_2\text{H}_5\text{OH}$, $M_w = 46$) $23.0\text{ g}$ และน้ำ ($\text{H}_2\text{O}$, $M_w = 18$) $18.0\text{ g}$ จงหาเศษส่วนโมลของสารแต่ละชนิด`,
          solution: RN`
            $$n_{\text{CH}_3\text{OH}} = \frac{16.0}{32} = 0.50\text{ mol}, \quad n_{\text{C}_2\text{H}_5\text{OH}} = \frac{23.0}{46} = 0.50\text{ mol}, \quad n_{\text{H}_2\text{O}} = \frac{18.0}{18} = 1.00\text{ mol}$$
            $$n_{\text{รวม}} = 0.50 + 0.50 + 1.00 = 2.00\text{ mol}$$
            $$X_{\text{CH}_3\text{OH}} = \frac{0.50}{2.00} = 0.25, \qquad X_{\text{C}_2\text{H}_5\text{OH}} = \frac{0.50}{2.00} = 0.25, \qquad X_{\text{H}_2\text{O}} = \frac{1.00}{2.00} = 0.50$$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 4,
          prompt: RN`สารละลายน้ำตาลซูโครสในน้ำมีความเข้มข้น $2.00\text{ mol/kg}$ จงคำนวณหาเศษส่วนโมลของน้ำตาลซูโครสและเศษส่วนโมลของน้ำ`,
          solution: RN`
            ความเข้มข้น $2.00\text{ mol/kg}$ หมายถึง มีซูโครส $2.00\text{ mol}$ ในน้ำ $1000\text{ g}$
            $$n_{\text{H}_2\text{O}} = \frac{1000}{18} \approx 55.56\text{ mol} \;\Longrightarrow\; n_{\text{รวม}} = 2.00 + 55.56 = 57.56\text{ mol}$$
            $$X_{\text{ซูโครส}} = \frac{2.00}{57.56} \approx 0.0347, \qquad X_{\text{น้ำ}} = 1 - 0.0347 = 0.9653$$
            <strong>ตอบ:</strong> $X_{\text{ซูโครส}} \approx 0.035$ และ $X_{\text{น้ำ}} \approx 0.965$
          `
        }
      ]
    },
    "5.2.1": {
      exerciseHeading: "แบบฝึกหัดที่ 5.2 ตอนที่ 1 เรื่อง การเตรียมสารละลายจากสารบริสุทธิ์ (ของแข็ง)",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 4,
          prompt: RN`ต้องการเตรียมสารละลายโซเดียมคลอไรด์ ($\text{NaCl}$) เข้มข้น $0.20\text{ mol/dm}^3$ ปริมาตร $250\text{ cm}^3$ จากผลึก $\text{NaCl}$ บริสุทธิ์ จะต้องชั่ง $\text{NaCl}$ กี่กรัม และต้องเลือกใช้ขวดกำหนดปริมาตรขนาดใด`,
          solution: RN`
            $M_w(\text{NaCl}) = 23 + 35.5 = 58.5\text{ g/mol}$
            $$g = \frac{C \times M_w \times V_{\text{cm}^3}}{1000} = \frac{0.20 \times 58.5 \times 250}{1000} = 2.925\text{ g} \approx 2.93\text{ g}$$
            <strong>ตอบ:</strong> ต้องชั่ง $\text{NaCl}$ จำนวน $2.93\text{ g}$ และใช้ขวดกำหนดปริมาตรขนาด $250\text{ cm}^3$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`ต้องการเตรียมสารละลายคอปเปอร์(II)ซัลเฟต ($\text{CuSO}_4$) เข้มข้น $0.10\text{ mol/dm}^3$ ปริมาตร $500\text{ cm}^3$ โดยใช้ผลึกจุนสี ($\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$) จะต้องชั่งผลึกจุนสีมากี่กรัม`,
          solution: RN`
            $M_w(\text{CuSO}_4 \cdot 5\text{H}_2\text{O}) = 63.5 + 32 + 4(16) + 5(18) = 249.5\text{ g/mol}$
            $$g = \frac{C \times M_w \times V_{\text{cm}^3}}{1000} = \frac{0.10 \times 249.5 \times 500}{1000} = 12.475\text{ g} \approx 12.48\text{ g}$$
            <strong>ตอบ:</strong> ต้องชั่งผลึกจุนสี ($\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$) จำนวน $12.48\text{ g}$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RN`ต้องการเตรียมสารละลาย $\text{NaOH}$ เข้มข้น $0.50\text{ mol/dm}^3$ ปริมาตร $400\text{ cm}^3$ จากเกล็ด $\text{NaOH}$ ที่มีความบริสุทธิ์ร้อยละ $80$ โดยมวล จะต้องชั่งเกล็ด $\text{NaOH}$ ดังกล่าวมากี่กรัม`,
          solution: RN`
            $$g_{\text{NaOH บริสุทธิ์}} = \frac{0.50 \times 40 \times 400}{1000} = 8.0\text{ g}$$
            $$g_{\text{เกล็ดที่ต้องชั่ง}} = 8.0 \times \frac{100}{80} = 10.0\text{ g}$$
            <strong>ตอบ:</strong> ต้องชั่งเกล็ด $\text{NaOH}$ (ความบริสุทธิ์ $80\%$) จำนวน $10.0\text{ g}$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 5,
          prompt: RN`จงคำนวณมวลและอธิบายขั้นตอนการเตรียมสารละลายโซเดียมคาร์บอเนต ($\text{Na}_2\text{CO}_3$) เข้มข้น $0.10\text{ mol/dm}^3$ ปริมาตร $100\text{ cm}^3$ ในห้องปฏิบัติการ พร้อมอธิบายเหตุผลว่าเหตุใดจึงต้องกลั้วบีกเกอร์ด้วยน้ำกลั่นแล้วเทลงขวดกำหนดปริมาตร`,
          solution: RN`
            $M_w(\text{Na}_2\text{CO}_3) = 2(23) + 12 + 3(16) = 106\text{ g/mol}$
            $$g = \frac{0.10 \times 106 \times 100}{1000} = 1.06\text{ g}$$
            <strong>ขั้นตอน:</strong> (1) ชั่ง $\text{Na}_2\text{CO}_3$ $1.06\text{ g}$ ใส่บีกเกอร์ (2) เติมน้ำกลั่นเล็กน้อยแล้วคนให้ละลายหมด (3) เทผ่านกรวยกรองลงขวดกำหนดปริมาตรขนาด $100\text{ cm}^3$ กลั้วบีกเกอร์และแท่งแก้ว $2\text{–}3$ ครั้งเทตามลงไป (4) หยดน้ำกลั่นปรับปริมาตรให้ส่วนล่างสุดของส่วนโค้งเว้าแตะขีด $100\text{ cm}^3$ ปิดจุกแล้วพลิกเขย่าให้เป็นเนื้อเดียว<br/>
            <strong>เหตุผลที่ต้องกลั้วบีกเกอร์:</strong> เพื่อถ่ายโอนเนื้อสารที่เกาะค้างตามผนังบีกเกอร์ลงขวดให้ครบทั้งหมด หากไม่กลั้ว ความเข้มข้นที่ได้จะ<strong>ต่ำกว่า</strong>ที่คำนวณไว้
          `
        },
        {
          num: "5",
          type: "mcq",
          lines: 2,
          prompt: RN`ขณะเตรียมสารละลาย $\text{KCl}$ เข้มข้น $0.50\text{ mol/dm}^3$ ในขวดกำหนดปริมาตรขนาด $250\text{ cm}^3$ นักเรียนเผลอเติมน้ำกลั่นเลยขีดบอกปริมาตรขึ้นไป $2\text{ cm}^3$ ข้อใดกล่าวถูกต้องเกี่ยวกับสารละลายที่ได้และวิธีแก้ไข`,
          choices: [
            RN`ก. ความเข้มข้นสูงกว่า $0.50\text{ M}$ แก้ไขโดยใช้หลอดหยดดูดสารละลายออก $2\text{ cm}^3$`,
            RN`ข. ความเข้มข้นต่ำกว่า $0.50\text{ M}$ แก้ไขโดยใช้หลอดหยดดูดสารละลายออก $2\text{ cm}^3$`,
            RN`ค. ความเข้มข้นต่ำกว่า $0.50\text{ M}$ ต้องเททิ้งและชั่งสารเตรียมใหม่ตั้งแต่ต้น`,
            RN`ง. ความเข้มข้นเท่าเดิม เพราะจำนวนโมลของ $\text{KCl}$ ไม่เปลี่ยนแปลง`
          ],
          solution: RN`
            <strong>ตอบ ข้อ ค.</strong> การเติมน้ำเกินขีดทำให้ปริมาตรรวมมากกว่า $250\text{ cm}^3$ ความเข้มข้นจึง<strong>ต่ำกว่า</strong> $0.50\text{ M}$ และไม่สามารถดูดสารละลายออกได้เพราะจะมีเนื้อ $\text{KCl}$ ติดออกไปด้วย จึงต้องเตรียมใหม่ตั้งแต่ต้น
          `
        }
      ]
    },
    "5.2.2": {
      exerciseHeading: "แบบฝึกหัดที่ 5.2 ตอนที่ 2 เรื่อง การเจือจางสารละลาย (C₁V₁ = C₂V₂)",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 4,
          prompt: RN`ต้องการเตรียมสารละลายกรดไฮโดรคลอริก ($\text{HCl}$) เข้มข้น $0.50\text{ mol/dm}^3$ ปริมาตร $200\text{ cm}^3$ จากสารละลาย $\text{HCl}$ เข้มข้น $2.00\text{ mol/dm}^3$ ต้องปิเปตต์สารละลายตั้งต้นมากี่ลูกบาศก์เซนติเมตร และต้องเติมน้ำกลั่นเพิ่มประมาณกี่ลูกบาศก์เซนติเมตร`,
          solution: RN`
            $$C_1 V_1 = C_2 V_2 \;\Longrightarrow\; (2.00) V_1 = (0.50)(200)$$
            $$V_1 = \frac{100}{2.00} = 50.0\text{ cm}^3, \qquad V_{\text{น้ำที่เติมเพิ่ม}} = 200 - 50.0 = 150.0\text{ cm}^3$$
            <strong>ตอบ:</strong> ปิเปตต์สารละลายเข้มข้น $50.0\text{ cm}^3$ และเติมน้ำกลั่นเพิ่มประมาณ $150.0\text{ cm}^3$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`เมื่อนำสารละลายโซเดียมไฮดรอกไซด์ ($\text{NaOH}$) เข้มข้น $3.0\text{ mol/dm}^3$ ปริมาตร $40\text{ cm}^3$ มาเติมน้ำกลั่นลงไปอีก $160\text{ cm}^3$ สารละลายที่ได้จะมีความเข้มข้นกี่ $\text{mol/dm}^3$`,
          solution: RN`
            ปริมาตรรวมหลังเจือจาง $V_2 = 40 + 160 = 200\text{ cm}^3$
            $$C_1 V_1 = C_2 V_2 \;\Longrightarrow\; (3.0)(40) = C_2 (200) \;\Longrightarrow\; C_2 = \frac{120}{200} = 0.60\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> สารละลายที่ได้มีความเข้มข้น $0.60\text{ mol/dm}^3$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RN`จะต้องเติมน้ำกลั่นลงไปอีกกี่ลูกบาศก์เซนติเมตรในสารละลาย $\text{KNO}_3$ เข้มข้น $2.50\text{ mol/dm}^3$ ปริมาตร $100\text{ cm}^3$ เพื่อให้เจือจางลงเหลือความเข้มข้น $0.50\text{ mol/dm}^3$`,
          solution: RN`
            $$(2.50)(100) = (0.50) V_2 \;\Longrightarrow\; V_2 = \frac{250}{0.50} = 500.0\text{ cm}^3$$
            $$V_{\text{น้ำที่ต้องเติมเพิ่ม}} = V_2 - V_1 = 500.0 - 100.0 = 400.0\text{ cm}^3$$
            <strong>ตอบ:</strong> ต้องเติมน้ำกลั่นเพิ่ม $400.0\text{ cm}^3$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 5,
          prompt: RN`กรดซัลฟิวริกเข้มข้น ($\text{H}_2\text{SO}_4$, $M_w = 98$) มีความเข้มข้น $98\%\text{ w/w}$ ความหนาแน่น $1.80\text{ g/cm}^3$ หากต้องการเตรียมสารละลาย $\text{H}_2\text{SO}_4$ เข้มข้น $0.90\text{ mol/dm}^3$ ปริมาตร $500\text{ cm}^3$ ต้องปิเปตต์กรดเข้มข้นมากี่ลูกบาศก์เซนติเมตร และควรผสมกรดกับน้ำอย่างไรเพื่อความปลอดภัย`,
          solution: RN`
            ขั้นที่ 1 หาความเข้มข้นโมลาร์ของกรดเข้มข้น ($C_1$):
            $$C_1 = \frac{10 \times (\%\text{ w/w}) \times D}{M_w} = \frac{10 \times 98 \times 1.80}{98} = 18.0\text{ mol/dm}^3$$
            ขั้นที่ 2 คำนวณปริมาตรที่ต้องปิเปตต์:
            $$(18.0) V_1 = (0.90)(500) \;\Longrightarrow\; V_1 = \frac{450}{18.0} = 25.0\text{ cm}^3$$
            <strong>ตอบ:</strong> ปิเปตต์กรดเข้มข้น $25.0\text{ cm}^3$ และต้อง<strong>ค่อย ๆ เทกรดลงในน้ำกลั่นที่มีอยู่ก่อนแล้ว</strong>ในขวดกำหนดปริมาตร (ห้ามเทน้ำลงในกรดเด็ดขาด)
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 3,
          prompt: RN`ต้องการเตรียมแอลกอฮอล์ล้างแผลเข้มข้น $70\%\text{ v/v}$ ปริมาตร $380\text{ cm}^3$ จากเอทิลแอลกอฮอล์เข้มข้น $95\%\text{ v/v}$ จะต้องใช้แอลกอฮอล์ $95\%$ ปริมาตรกี่ลูกบาศก์เซนติเมตร`,
          solution: RN`
            $$C_1 V_1 = C_2 V_2 \;\Longrightarrow\; (95) V_1 = (70)(380) \;\Longrightarrow\; V_1 = \frac{26600}{95} = 280.0\text{ cm}^3$$
            <strong>ตอบ:</strong> ต้องใช้แอลกอฮอล์ $95\%$ ปริมาตร $280.0\text{ cm}^3$ (แล้วเติมน้ำกลั่นจนได้ปริมาตรรวม $380\text{ cm}^3$)
          `
        }
      ]
    },
    "5.2.3": {
      exerciseHeading: "แบบฝึกหัดที่ 5.2 ตอนที่ 3 เรื่อง การผสมสารละลายชนิดเดียวกัน",
      problems: [
        {
          num: "1",
          type: "calc",
          lines: 4,
          prompt: RN`นำสารละลาย $\text{HCl}$ เข้มข้น $0.20\text{ mol/dm}^3$ ปริมาตร $150\text{ cm}^3$ ผสมกับสารละลาย $\text{HCl}$ เข้มข้น $0.60\text{ mol/dm}^3$ ปริมาตร $250\text{ cm}^3$ สารละลายผสมที่ได้จะมีความเข้มข้นกี่ $\text{mol/dm}^3$`,
          solution: RN`
            $$C_{\text{รวม}} V_{\text{รวม}} = C_1 V_1 + C_2 V_2$$
            $$C_{\text{รวม}}(150 + 250) = (0.20)(150) + (0.60)(250) = 30 + 150 = 180$$
            $$C_{\text{รวม}} = \frac{180}{400} = 0.45\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> สารละลายผสมมีความเข้มข้น $0.45\text{ mol/dm}^3$
          `
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`ผสมสารละลาย $\text{NaOH}$ เข้มข้น $1.0\text{ mol/dm}^3$ ปริมาตร $100\text{ cm}^3$, สารละลาย $\text{NaOH}$ เข้มข้น $2.5\text{ mol/dm}^3$ ปริมาตร $200\text{ cm}^3$ และน้ำกลั่น $200\text{ cm}^3$ เข้าด้วยกัน จงหาความเข้มข้นของสารละลายผสม`,
          solution: RN`
            $$V_{\text{รวม}} = 100 + 200 + 200 = 500\text{ cm}^3$$
            $$C_{\text{รวม}}(500) = (1.0)(100) + (2.5)(200) + (0)(200) = 100 + 500 = 600$$
            $$C_{\text{รวม}} = \frac{600}{500} = 1.20\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> สารละลายผสมมีความเข้มข้น $1.20\text{ mol/dm}^3$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 5,
          prompt: RN`ต้องการเตรียมสารละลาย $\text{HNO}_3$ เข้มข้น $1.50\text{ mol/dm}^3$ ปริมาตร $600\text{ cm}^3$ โดยผสมสารละลาย $\text{HNO}_3$ เข้มข้น $1.00\text{ mol/dm}^3$ กับ $2.50\text{ mol/dm}^3$ จะต้องใช้สารละลายแต่ละขวดอย่างละกี่ลูกบาศก์เซนติเมตร`,
          solution: RN`
            กำหนดให้ใช้สารละลาย $1.00\text{ M}$ ปริมาตร $x\text{ cm}^3$ และใช้ $2.50\text{ M}$ ปริมาตร $(600 - x)\text{ cm}^3$
            $$(1.00)x + (2.50)(600 - x) = (1.50)(600)$$
            $$x + 1500 - 2.50x = 900 \;\Longrightarrow\; 1.50x = 600 \;\Longrightarrow\; x = 400\text{ cm}^3$$
            <strong>ตอบ:</strong> ใช้ $\text{HNO}_3$ $1.00\text{ M}$ ปริมาตร $400\text{ cm}^3$ และ $2.50\text{ M}$ ปริมาตร $200\text{ cm}^3$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RN`เติมเกล็ด $\text{NaOH}$ บริสุทธิ์ ($M_w = 40$) จำนวน $4.0\text{ g}$ ลงในสารละลาย $\text{NaOH}$ เข้มข้น $0.50\text{ mol/dm}^3$ ปริมาตร $200\text{ cm}^3$ คนให้ละลายแล้วเติมน้ำกลั่นปรับปริมาตรเป็น $500\text{ cm}^3$ จงหาความเข้มข้นสุดท้าย`,
          solution: RN`
            $$n_{\text{เดิม}} = \frac{0.50 \times 200}{1000} = 0.10\text{ mol}, \qquad n_{\text{เกล็ดที่เติม}} = \frac{4.0}{40} = 0.10\text{ mol}$$
            $$n_{\text{รวม}} = 0.10 + 0.10 = 0.20\text{ mol} \;\Longrightarrow\; C_{\text{รวม}} = \frac{0.20\text{ mol}}{0.500\text{ dm}^3} = 0.40\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> สารละลายสุดท้ายมีความเข้มข้น $0.40\text{ mol/dm}^3$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 4,
          prompt: RN`นำสารละลายเกลือแกง ($\text{NaCl}$) เข้มข้น $0.80\text{ mol/dm}^3$ ปริมาตร $500\text{ cm}^3$ มาต้มระเหยน้ำออกไป $100\text{ cm}^3$ โดยไม่มีเกลือตกผลึก สารละลายที่เหลือจะมีความเข้มข้นกี่ $\text{mol/dm}^3$`,
          solution: RN`
            ปริมาตรที่เหลือหลังระเหยน้ำ $V_2 = 500 - 100 = 400\text{ cm}^3$ (จำนวนโมล $\text{NaCl}$ คงเดิม)
            $$(0.80)(500) = C_2 (400) \;\Longrightarrow\; C_2 = \frac{400}{400} = 1.00\text{ mol/dm}^3$$
            <strong>ตอบ:</strong> สารละลายที่เหลือมีความเข้มข้น $1.00\text{ mol/dm}^3$
          `
        }
      ]
    },
    "5.3": {
      exerciseHeading: "แบบฝึกหัดที่ 5.3 เรื่อง สมบัติบางประการของสารละลาย (สมบัติคอลลิเกทีฟ)",
      problems: [
        {
          num: "1",
          type: "inline-list",
          cols: 1,
          prompt: RN`จงเติมคำตอบเปรียบเทียบจุดเดือดและจุดเยือกแข็งของสารละลายในน้ำต่อไปนี้ (กำหนดน้ำบริสุทธิ์ $T_b^\circ = 100^\circ\text{C}$, $T_f^\circ = 0^\circ\text{C}$)`,
          items: [
            {
              label: RN`1) สารละลายน้ำตาลทรายในน้ำมีจุดเดือด (สูงกว่า/ต่ำกว่า) น้ำบริสุทธิ์`,
              answer: RN`สูงกว่า $100^\circ\text{C}$`
            },
            {
              label: RN`2) สารละลายน้ำตาลทรายในน้ำมีจุดเยือกแข็ง (สูงกว่า/ต่ำกว่า) น้ำบริสุทธิ์`,
              answer: RN`ต่ำกว่า $0^\circ\text{C}$`
            },
            {
              label: RN`3) ระหว่างกลูโคส $0.5\text{ m}$ กับกลูโคส $1.5\text{ m}$ สารละลายใดมีจุดเดือดสูงกว่า`,
              answer: RN`กลูโคส $1.5\text{ m}$ (เข้มข้นกว่า)`
            },
            {
              label: RN`4) ระหว่างยูเรีย $1.0\text{ m}$ กับซูโครส $1.0\text{ m}$ ในน้ำ จุดเยือกแข็งเป็นอย่างไร`,
              answer: RN`เท่ากัน ($-1.86^\circ\text{C}$) เพราะโมแลลิตีเท่ากันและไม่แตกตัว`
            }
          ]
        },
        {
          num: "2",
          type: "calc",
          lines: 4,
          prompt: RN`ละลายกลูโคส ($\text{C}_6\text{H}_{12}\text{O}_6$, $M_w = 180$) จำนวน $36.0\text{ g}$ ในน้ำบริสุทธิ์ $200\text{ g}$ จงคำนวณหาจุดเดือดและจุดเยือกแข็งของสารละลายนี้ (กำหนด $K_b = 0.51$, $K_f = 1.86\ ^\circ\text{C}\cdot\text{kg/mol}$)`,
          solution: RN`
            $$m = \frac{36.0 \times 1000}{180 \times 200} = 1.00\text{ mol/kg}$$
            $$\Delta T_b = K_b m = 0.51 \times 1.00 = 0.51^\circ\text{C} \;\Longrightarrow\; T_b = 100.00 + 0.51 = 100.51^\circ\text{C}$$
            $$\Delta T_f = K_f m = 1.86 \times 1.00 = 1.86^\circ\text{C} \;\Longrightarrow\; T_f = 0.00 - 1.86 = -1.86^\circ\text{C}$$
            <strong>ตอบ:</strong> จุดเดือด $100.51^\circ\text{C}$ และจุดเยือกแข็ง $-1.86^\circ\text{C}$
          `
        },
        {
          num: "3",
          type: "calc",
          lines: 4,
          prompt: RN`เมื่อละลายแนฟทาลีน ($\text{C}_{10}\text{H}_8$, $M_w = 128$) จำนวน $12.8\text{ g}$ ในเบนซีน $250\text{ g}$ จงคำนวณหาจุดเดือดของสารละลาย (กำหนดเบนซีนบริสุทธิ์ $T_b^\circ = 80.10^\circ\text{C}$, $K_b = 2.53\ ^\circ\text{C}\cdot\text{kg/mol}$)`,
          solution: RN`
            $$m = \frac{12.8 \times 1000}{128 \times 250} = 0.40\text{ mol/kg}$$
            $$\Delta T_b = 2.53 \times 0.40 = 1.012^\circ\text{C} \;\Longrightarrow\; T_b = 80.10 + 1.012 = 81.112^\circ\text{C} \approx 81.11^\circ\text{C}$$
            <strong>ตอบ:</strong> จุดเดือดของสารละลายเท่ากับ $81.11^\circ\text{C}$
          `
        },
        {
          num: "4",
          type: "calc",
          lines: 4,
          prompt: RN`ละลายสารอินทรีย์ $A$ (ไม่ระเหยและไม่แตกตัว) จำนวน $6.0\text{ g}$ ในน้ำบริสุทธิ์ $100\text{ g}$ พบว่าสารละลายมีจุดเยือกแข็ง $-1.86^\circ\text{C}$ จงคำนวณหามวลโมเลกุลของสาร $A$ ($K_f\text{ น้ำ} = 1.86\ ^\circ\text{C}\cdot\text{kg/mol}$)`,
          solution: RN`
            $$\Delta T_f = T_f^\circ - T_f = 0 - (-1.86) = 1.86^\circ\text{C}$$
            $$\Delta T_f = K_f \left(\frac{g_1 \times 1000}{M_1 \times g_2}\right) \;\Longrightarrow\; 1.86 = 1.86 \left(\frac{6.0 \times 1000}{M_1 \times 100}\right)$$
            $$M_1 = \frac{6.0 \times 1000}{100} = 60.0\text{ g/mol}$$
            <strong>ตอบ:</strong> มวลโมเลกุลของสาร $A$ เท่ากับ $60.0$
          `
        },
        {
          num: "5",
          type: "calc",
          lines: 4,
          prompt: RN`ในประเทศเมืองหนาวนิยมเติมเอทิลีนไกลคอล ($\text{C}_2\text{H}_6\text{O}_2$, $M_w = 62$) ลงในหม้อน้ำรถยนต์เพื่อป้องกันน้ำแข็งตัว ต้องเติมเอทิลีนไกลคอลกี่กรัมลงในน้ำ $2.0\text{ kg}$ เพื่อลดจุดเยือกแข็งของน้ำลงเป็น $-9.30^\circ\text{C}$`,
          solution: RN`
            $$\Delta T_f = 0 - (-9.30) = 9.30^\circ\text{C} \;\Longrightarrow\; m = \frac{\Delta T_f}{K_f} = \frac{9.30}{1.86} = 5.0\text{ mol/kg}$$
            $$n = 5.0\text{ mol/kg} \times 2.0\text{ kg} = 10.0\text{ mol} \;\Longrightarrow\; g = 10.0 \times 62 = 620.0\text{ g}$$
            <strong>ตอบ:</strong> ต้องเติมเอทิลีนไกลคอล $620.0\text{ g}$
          `
        },
        {
          num: "6",
          type: "mcq",
          lines: 2,
          prompt: RN`พิจารณาสารละลายในน้ำ $4$ ชนิดต่อไปนี้: (1) น้ำบริสุทธิ์, (2) กลูโคส $0.5\text{ m}$, (3) ยูเรีย $1.0\text{ m}$, (4) $\text{NaCl}$ $1.0\text{ m}$ (แตกตัวสมบูรณ์เป็น $\text{Na}^+$ และ $\text{Cl}^-$) ข้อใดเรียงลำดับ<strong>จุดเดือดจากต่ำไปสูง</strong>ได้ถูกต้อง`,
          choices: [
            RN`ก. (1) < (2) < (3) = (4)`,
            RN`ข. (1) < (2) < (3) < (4)`,
            RN`ค. (4) < (3) < (2) < (1)`,
            RN`ง. (1) < (3) < (2) < (4)`
          ],
          solution: RN`
            <strong>ตอบ ข้อ ข.</strong> เปรียบเทียบความเข้มข้นรวมของอนุภาคตัวละลาย: น้ำบริสุทธิ์ ($0\text{ m}$) $<$ กลูโคส ($0.5\text{ m}$) $<$ ยูเรีย ($1.0\text{ m}$) $<$ $\text{NaCl}$ ($1.0 \times 2 = 2.0\text{ m}$ ของไอออน) ยิ่งมีอนุภาคมากจุดเดือดยิ่งสูง จึงเรียงจากต่ำไปสูงได้ $(1) < (2) < (3) < (4)$
          `
        }
      ]
    }
  }
};
})();
