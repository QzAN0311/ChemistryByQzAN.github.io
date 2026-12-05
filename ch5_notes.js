(() => {
  window.CHEM_CHAPTERS = window.CHEM_CHAPTERS || {};
  window.CHEM_CHAPTERS.ch5 = window.CHEM_CHAPTERS.ch5 || { sets: {} };

// Shared curriculum structure & concise essential study notes — บทที่ 5 สารละลาย (เคมี ม.4 ภาคเรียนที่ 2 สสวท.)
// Every equation uses KaTeX-compatible LaTeX wrapped in $...$ or $$...$$

const R = String.raw;

window.CHEM_CHAPTERS.ch5.sections = [
  {
    id: "5.1.1",
    code: "5.1 (ตอนที่ 1)",
    shortTitle: "5.1.1 หน่วยร้อยละ (% w/w, v/v, w/v)",
    title: "5.1 ความเข้มข้นของสารละลาย (ตอนที่ 1): หน่วยร้อยละ",
    subtitle: "ร้อยละโดยมวล (% w/w) ร้อยละโดยปริมาตร (% v/v) และร้อยละโดยมวลต่อปริมาตร (% w/v)",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>สารละลาย (Solution)</strong> คือ สารเนื้อเดียวที่ประกอบด้วย <strong>ตัวละลาย (Solute)</strong> และ <strong>ตัวทำละลาย (Solvent)</strong> โดยสารที่มีสถานะเดียวกับสารละลายและมีปริมาณมากกว่าถือเป็นตัวทำละลาย</li>
          <li><strong>ความเข้มข้นหน่วยร้อยละ</strong> แสดงปริมาณของตัวละลายที่มีอยู่ในสารละลาย $100$ ส่วน แบ่งออกเป็น $3$ รูปแบบตามหน่วยของตัวละลายและสารละลาย</li>
          <li><strong>ข้อควรระวังเรื่องมวลและปริมาตร:</strong> มวลสารละลายเท่ากับผลบวกเสมอ ($m_{\text{สารละลาย}} = m_{\text{ตัวละลาย}} + m_{\text{ตัวทำละลาย}}$) แต่ปริมาตรของเหลวต่างชนิดอาจไม่เท่ากับผลบวกตรง ๆ หากโจทย์ไม่กำหนดให้ถือว่าบวกกันได้ และใช้ความหนาแน่น $D = \dfrac{m}{V}$ เชื่อมระหว่างมวลกับปริมาตร</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$\%\text{โดยมวล } (\%\text{ w/w}) = \frac{\text{มวลของตัวละลาย (g)}}{\text{มวลของสารละลาย (g)}} \times 100$$</div>
          <div class="formula-row">$$\%\text{โดยปริมาตร } (\%\text{ v/v}) = \frac{\text{ปริมาตรของตัวละลาย (cm}^3\text{)}}{\text{ปริมาตรของสารละลาย (cm}^3\text{)}} \times 100$$</div>
          <div class="formula-row">$$\%\text{โดยมวลต่อปริมาตร } (\%\text{ w/v}) = \frac{\text{มวลของตัวละลาย (g)}}{\text{ปริมาตรของสารละลาย (cm}^3\text{)}} \times 100$$</div>
          <div class="formula-legend">
            <span>$1\text{ cm}^3 = 1\text{ mL}$</span>
            <span>$1\text{ dm}^3 = 1\text{ L} = 1000\text{ cm}^3$</span>
            <span>$D = \dfrac{m}{V}\text{ (g/cm}^3\text{)}$</span>
            <span>$\%\text{ w/v} = \%\text{ w/w} \times D$</span>
          </div>
        </div>
        <div class="atomic-mass-card">
          <div class="atomic-mass-title">กำหนดมวลอะตอมมาตรฐานสำหรับใช้คำนวณตลอดบทที่ 5</div>
          <div class="atomic-mass-grid">
            <span>$\text{H} = 1$</span><span>$\text{C} = 12$</span><span>$\text{N} = 14$</span><span>$\text{O} = 16$</span><span>$\text{Na} = 23$</span><span>$\text{Mg} = 24$</span><span>$\text{Al} = 27$</span><span>$\text{P} = 31$</span>
            <span>$\text{S} = 32$</span><span>$\text{Cl} = 35.5$</span><span>$\text{K} = 39$</span><span>$\text{Ca} = 40$</span><span>$\text{Fe} = 56$</span><span>$\text{Cu} = 63.5$</span><span>$\text{Ag} = 108$</span><span>$\text{I} = 127$</span>
          </div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์:</strong> สังเกตคำว่า <em>"ละลายในน้ำ $X\text{ g}$"</em> ต้องนำมวลตัวละลายบวกมวลน้ำเป็น <strong>มวลสารละลาย</strong> ก่อนแทนค่า แต่ถ้าโจทย์บอกว่า <em>"จนได้สารละลายมวล $Y\text{ g}$"</em> ให้ใช้ $Y$ เป็นตัวส่วนได้ทันที</div>
      </div>
    `
  },
  {
    id: "5.1.2",
    code: "5.1 (ตอนที่ 2)",
    shortTitle: "5.1.2 หน่วย ppm และ ppb",
    title: "5.1 ความเข้มข้นของสารละลาย (ตอนที่ 2): หน่วย ppm และ ppb",
    subtitle: "ส่วนในล้านส่วน (parts per million) และส่วนในพันล้านส่วน (parts per billion)",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>ส่วนในล้านส่วน (ppm: parts per million)</strong> ใช้บอกความเข้มข้นของสารละลายที่เจือจางมาก เช่น ปริมาณสารปนเปื้อนในน้ำดื่ม แก๊สพิษในอากาศ หรือโลหะหนักในสิ่งแวดล้อม หมายถึง จำนวนส่วนของตัวละลายในสารละลาย $10^6$ ส่วน</li>
          <li><strong>ส่วนในพันล้านส่วน (ppb: parts per billion)</strong> ใช้กับสารที่มีปริมาณน้อยมากยิ่งกว่า ppm หมายถึง จำนวนส่วนของตัวละลายในสารละลาย $10^9$ ส่วน</li>
          <li><strong>กรณีสารละลายในน้ำที่เจือจางมาก</strong> ($D \approx 1.00\text{ g/cm}^3$ หรือ $1\text{ L} \approx 1\text{ kg}$): สามารถเทียบหน่วยได้สะดวกเป็น $\text{mg/L}$ และ $\mu\text{g/L}$</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$\text{ppm} = \frac{\text{ปริมาณตัวละลาย}}{\text{ปริมาณสารละลาย}} \times 10^6 \qquad\qquad \text{ppb} = \frac{\text{ปริมาณตัวละลาย}}{\text{ปริมาณสารละลาย}} \times 10^9$$</div>
          <div class="formula-legend">
            <span>$1\text{ ppm} = 1\text{ mg/kg} \approx 1\text{ mg/L}$</span>
            <span>$1\text{ ppb} = 1\text{ }\mu\text{g/kg} \approx 1\text{ }\mu\text{g/L}$</span>
            <span>$1\text{ ppm} = 1000\text{ ppb}$</span>
          </div>
        </div>
        <table class="mini-ref-table">
          <thead>
            <tr>
              <th>หน่วยความเข้มข้น</th>
              <th>ตัวคูณเทียบสารละลาย</th>
              <th>ความสัมพันธ์กับมวล (ต่อสารละลาย $1\text{ kg}$)</th>
              <th>ความสัมพันธ์กับร้อยละ ($\%$)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>ร้อยละโดยมวล ($\%\text{ w/w}$)</td><td>$\times 10^2$</td><td>$1\% = 10\text{ g/kg}$</td><td>$1\%$</td></tr>
            <tr><td>ส่วนในล้านส่วน ($\text{ppm}$)</td><td>$\times 10^6$</td><td>$1\text{ ppm} = 1\text{ mg/kg} = 10^{-3}\text{ g/kg}$</td><td>$1\% = 10^4\text{ ppm}$</td></tr>
            <tr><td>ส่วนในพันล้านส่วน ($\text{ppb}$)</td><td>$\times 10^9$</td><td>$1\text{ ppb} = 1\text{ }\mu\text{g/kg} = 10^{-6}\text{ g/kg}$</td><td>$1\% = 10^7\text{ ppb}$</td></tr>
          </tbody>
        </table>
        <div class="note-tip"><strong>ทริคเปลี่ยนหน่วยเร็ว:</strong> $1\text{ g} = 10^3\text{ mg} = 10^6\text{ }\mu\text{g}$ และ $1\text{ kg} = 10^3\text{ g}$ ควรทำให้เศษและส่วนมี <strong>หน่วยเดียวกัน</strong> ก่อนคูณด้วย $10^6$ (ppm) หรือ $10^9$ (ppb)</div>
      </div>
    `
  },
  {
    id: "5.1.3",
    code: "5.1 (ตอนที่ 3)",
    shortTitle: "5.1.3 โมลาริตี (Molarity, mol/dm³)",
    title: "5.1 ความเข้มข้นของสารละลาย (ตอนที่ 3): โมลาริตี (Molarity)",
    subtitle: "โมลต่อลูกบาศก์เดซิเมตร (mol/dm³ หรือ M) ความเข้มข้นไอออน และการแปลงหน่วยกับร้อยละ",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>โมลาริตี หรือ โมลาร์ (Molarity, $M$ หรือ $C$)</strong> คือ จำนวนโมลของตัวละลายในสารละลาย $1\text{ dm}^3$ ($1\text{ L}$ หรือ $1000\text{ cm}^3$) มีหน่วยเป็น $\text{mol/dm}^3$ (หรือ $\text{mol/L}$, $\text{M}$)</li>
          <li><strong>การแปลงจากร้อยละและความหนาแน่นเป็นโมลาริตี:</strong> ใช้บ่อยกับสารละลายกรด–เบสเข้มข้นในขวดน้ำยาห้องปฏิบัติการ โดยทราบ $\% \text{w/w}$ และความหนาแน่น $D\text{ (g/cm}^3\text{)}$</li>
          <li><strong>ความเข้มข้นของไอออนในสารละลาย:</strong> สารประกอบไอออนิก $A_xB_y$ เข้มข้น $C\text{ mol/dm}^3$ เมื่อแตกตัวสมบูรณ์จะได้ $[A] = x \cdot C$ และ $[B] = y \cdot C$</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$C = \frac{n}{V_{\text{dm}^3}} = \frac{g \times 1000}{M_w \times V_{\text{cm}^3}} \qquad\qquad C = \frac{10 \times (\%\text{ w/w}) \times D}{M_w} = \frac{10 \times (\%\text{ w/v})}{M_w}$$</div>
          <div class="formula-legend">
            <span>$C$ = โมลาริตี ($\text{mol/dm}^3$)</span>
            <span>$n$ = โมลตัวละลาย ($\text{mol}$)</span>
            <span>$g$ = มวลตัวละลาย ($\text{g}$)</span>
            <span>$M_w$ = มวลต่อโมล ($\text{g/mol}$)</span>
            <span>$D$ = ความหนาแน่น ($\text{g/cm}^3$)</span>
          </div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์:</strong> ระวังหน่วยปริมาตร! ถ้าใช้สูตร $n = C \cdot V$ ต้องใช้ $V$ ในหน่วย <strong>$\text{dm}^3$ (ลิตร)</strong> แต่ถ้าโจทย์ให้เป็น $\text{cm}^3$ ($\text{mL}$) ให้ใช้ $n = \dfrac{C \cdot V_{\text{cm}^3}}{1000}$ เสมอ</div>
      </div>
    `
  },
  {
    id: "5.1.4",
    code: "5.1 (ตอนที่ 4)",
    shortTitle: "5.1.4 โมแลลิตี และเศษส่วนโมล",
    title: "5.1 ความเข้มข้นของสารละลาย (ตอนที่ 4): โมแลลิตีและเศษส่วนโมล",
    subtitle: "หน่วยโมแลลิตี (mol/kg หรือ m) เศษส่วนโมล (Mole Fraction) และการเปรียบเทียบหน่วย",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>โมแลลิตี หรือ โมแลล (Molality, $m$)</strong> คือ จำนวนโมลของตัวละลายที่ละลายอยู่ใน <strong>ตัวทำละลายบริสุทธิ์ $1\text{ kg}$ ($1000\text{ g}$)</strong> มีหน่วยเป็น $\text{mol/kg}$ (หรือ $\text{m}$)</li>
          <li><strong>เศษส่วนโมล (Mole Fraction, $X$)</strong> คือ อัตราส่วนจำนวนโมลของสารองค์ประกอบหนึ่งต่อจำนวนโมลรวมของสารทุกชนิดในสารละลาย <strong>ไม่มีหน่วย</strong> และผลรวมเศษส่วนโมลของทุกองค์ประกอบเท่ากับ $1$ เสมอ</li>
          <li><strong>ข้อดีที่สำคัญ:</strong> ทั้งโมแลลิตี ($m$) และเศษส่วนโมล ($X$) อ้างอิงจาก <strong>มวล</strong> จึงมีค่า <strong>ไม่เปลี่ยนแปลงตามอุณหภูมิ</strong> (ต่างจากโมลาริตีที่ขึ้นกับปริมาตร) จึงนิยมใช้คำนวณจุดเดือดและจุดเยือกแข็ง</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$m = \frac{n_{\text{ตัวละลาย}}}{\text{มวลตัวทำละลาย (kg)}} = \frac{g_1 \times 1000}{M_1 \times g_2}$$</div>
          <div class="formula-row">$$X_A = \frac{n_A}{n_A + n_B}, \qquad X_B = \frac{n_B}{n_A + n_B}, \qquad X_A + X_B = 1$$</div>
          <div class="formula-legend">
            <span>$g_1, M_1$ = มวล ($\text{g}$) และมวลต่อโมลของ<strong>ตัวละลาย</strong></span>
            <span>$g_2$ = มวล ($\text{g}$) ของ<strong>ตัวทำละลาย</strong> (ไม่ใช่สารละลาย!)</span>
          </div>
        </div>
        <table class="mini-ref-table">
          <thead>
            <tr>
              <th>หน่วยความเข้มข้น</th>
              <th>สัญลักษณ์ / หน่วย</th>
              <th>ตัวตั้ง (ตัวละลาย)</th>
              <th>ตัวส่วน (อ้างอิง)</th>
              <th>ขึ้นกับอุณหภูมิ?</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>โมลาริตี (Molarity)</td><td>$M$ ($\text{mol/dm}^3$)</td><td>โมลตัวละลาย</td><td>ปริมาตร<strong>สารละลาย</strong> ($\text{dm}^3$)</td><td>เปลี่ยนแปลง</td></tr>
            <tr><td>โมแลลิตี (Molality)</td><td>$m$ ($\text{mol/kg}$)</td><td>โมลตัวละลาย</td><td>มวล<strong>ตัวทำละลาย</strong> ($\text{kg}$)</td><td>คงที่</td></tr>
            <tr><td>เศษส่วนโมล (Mole Fraction)</td><td>$X_i$ (ไม่มีหน่วย)</td><td>โมลสาร $i$</td><td>โมลรวมของ<strong>สารละลาย</strong></td><td>คงที่</td></tr>
          </tbody>
        </table>
        <div class="note-tip"><strong>จุดพลาดยอดฮิต:</strong> หากโจทย์ให้ <strong>มวลสารละลาย</strong> มา ต้องลบด้วยมวลตัวละลายออกก่อน ($g_2 = m_{\text{สารละลาย}} - g_1$) เพื่อหามวล<strong>ตัวทำละลาย</strong>มาแทนในสูตรโมแลลิตี</div>
      </div>
    `
  },
  {
    id: "5.2.1",
    code: "5.2 (ตอนที่ 1)",
    shortTitle: "5.2.1 การเตรียมสารจากสารบริสุทธิ์",
    title: "5.2 การเตรียมสารละลาย (ตอนที่ 1): การเตรียมสารละลายจากสารบริสุทธิ์ (ของแข็ง)",
    subtitle: "การคำนวณมวลสารที่ต้องชั่ง ผลึกไฮเดรต อุปกรณ์ และขั้นตอนปฏิบัติในห้องแล็บ",
    notesHtml: R`
      <div class="note-grid">
        <div class="hub-diagram-wrap">
          <svg class="mole-hub-svg" viewBox="0 0 650 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ขั้นตอนการเตรียมสารละลายจากสารบริสุทธิ์">
            <defs>
              <marker id="solArrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#3730a3"/>
              </marker>
            </defs>
            <rect x="8" y="20" width="142" height="92" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
            <text x="79" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312e81">1. คำนวณและชั่งสาร</text>
            <text x="79" y="64" text-anchor="middle" font-size="11.5" fill="#334155">หามวล g = C·M·V/1000</text>
            <text x="79" y="83" text-anchor="middle" font-size="11.5" fill="#334155">ชั่งบนเครื่องชั่งดิจิทัล</text>
            <text x="79" y="100" text-anchor="middle" font-size="11" fill="#4f46e5">(ใส่บีกเกอร์/กระดาษชั่ง)</text>

            <line x1="152" y1="66" x2="171" y2="66" stroke="#3730a3" stroke-width="1.8" marker-end="url(#solArrow)"/>

            <rect x="174" y="20" width="142" height="92" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
            <text x="245" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">2. ละลายในบีกเกอร์</text>
            <text x="245" y="64" text-anchor="middle" font-size="11.5" fill="#334155">เติมน้ำกลั่นเล็กน้อย</text>
            <text x="245" y="83" text-anchor="middle" font-size="11.5" fill="#334155">ใช้แท่งแก้วคนให้ละลายหมด</text>
            <text x="245" y="100" text-anchor="middle" font-size="11" fill="#64748b">(ห้ามเติมน้ำเกินปริมาตร)</text>

            <line x1="318" y1="66" x2="337" y2="66" stroke="#3730a3" stroke-width="1.8" marker-end="url(#solArrow)"/>

            <rect x="340" y="20" width="144" height="92" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
            <text x="412" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">3. เทลงขวดกำหนดปริมาตร</text>
            <text x="412" y="64" text-anchor="middle" font-size="11.5" fill="#334155">เทผ่านกรวยกรองลงขวด</text>
            <text x="412" y="83" text-anchor="middle" font-size="11.5" fill="#334155">กลั้วบีกเกอร์และแท่งแก้ว</text>
            <text x="412" y="100" text-anchor="middle" font-size="11" fill="#64748b">2–3 ครั้งแล้วเทตามลงไป</text>

            <line x1="486" y1="66" x2="505" y2="66" stroke="#3730a3" stroke-width="1.8" marker-end="url(#solArrow)"/>

            <rect x="508" y="20" width="134" height="92" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
            <text x="575" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">4. ปรับปริมาตร</text>
            <text x="575" y="64" text-anchor="middle" font-size="11.5" fill="#334155">หยดน้ำกลั่นให้ท้องโค้ง</text>
            <text x="575" y="83" text-anchor="middle" font-size="11.5" fill="#334155">พอดีขีดบอกปริมาตร</text>
            <text x="575" y="100" text-anchor="middle" font-size="11" fill="#059669">ปิดจุกพลิกกลับไปมา</text>
          </svg>
        </div>
        <div class="formula-box">
          <div class="formula-row">$$g = \frac{C \times M_w \times V_{\text{cm}^3}}{1000} \qquad \text{หรือกรณีสารไม่บริสุทธิ์: } g_{\text{สารที่ต้องชั่ง}} = g_{\text{บริสุทธิ์}} \times \frac{100}{\%\text{ความบริสุทธิ์}}$$</div>
        </div>
        <ul class="note-list">
          <li><strong>อุปกรณ์สำคัญ:</strong> ขวดกำหนดปริมาตร (Volumetric Flask) เลือกขนาดให้ตรงกับปริมาตรที่ต้องการ (เช่น $100, 250, 500, 1000\text{ cm}^3$), บีกเกอร์, แท่งแก้วคน, กรวยกรอง, ขวดฉีดน้ำกลั่น และหลอดหยด</li>
          <li><strong>การอ่านระดับของเหลว:</strong> วางขวดบนพื้นราบ อ่านให้ <strong>ส่วนล่างสุดของส่วนโค้งเว้า (Meniscus)</strong> แตะพอดีกับขีดบอกปริมาตรในระดับสายตา</li>
          <li><strong>กรณีสารเป็นผลึกไฮเดรต</strong> เช่น $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ หรือ $\text{Na}_2\text{CO}_3 \cdot 10\text{H}_2\text{O}$ ต้องใช้ <strong>มวลสูตรรวมน้ำผลึก</strong> ในการคำนวณมวลที่ต้องชั่ง</li>
        </ul>
      </div>
    `
  },
  {
    id: "5.2.2",
    code: "5.2 (ตอนที่ 2)",
    shortTitle: "5.2.2 การเจือจางสารละลาย (C₁V₁ = C₂V₂)",
    title: "5.2 การเตรียมสารละลาย (ตอนที่ 2): การเตรียมสารละลายโดยการเจือจาง",
    subtitle: "สูตรการเจือจาง C₁V₁ = C₂V₂ การหาปริมาตรน้ำที่เติม และการเจือจางกรดเข้มข้น",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>หลักการเจือจาง (Dilution):</strong> การเติมตัวทำละลาย (น้ำกลั่น) ลงในสารละลายเข้มข้น จะทำให้ปริมาตรเพิ่มขึ้นและความเข้มข้นลดลง แต่ <strong>จำนวนโมลของตัวละลายก่อนและหลังเจือจางเท่าเดิมเสมอ</strong> ($n_{\text{ก่อน}} = n_{\text{หลัง}}$)</li>
          <li><strong>การเจือจางสารละลายกรด–เบสเข้มข้นในขวดน้ำยา:</strong> หากฉลากระบุ $\% \text{w/w}$ และความหนาแน่น $D$ ให้หาความเข้มข้นเริ่มต้น $C_1 = \dfrac{10 \times \% \times D}{M_w}$ ก่อน แล้วจึงใช้ $C_1 V_1 = C_2 V_2$</li>
          <li><strong>ข้อปฏิบัติเพื่อความปลอดภัย:</strong> การเจือจางกรดเข้มข้น (เช่น $\text{H}_2\text{SO}_4$) ต้อง <strong>ค่อย ๆ เทกรดลงในน้ำกลั่นที่มีอยู่ก่อนแล้ว</strong> ห้ามเทน้ำลงในกรดเข้มข้นเด็ดขาด เพราะจะคายความร้อนสูงจนกรดกระเด็น</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$C_1 V_1 = C_2 V_2 \qquad\qquad V_{\text{น้ำที่ต้องเติมเพิ่ม}} = V_2 - V_1$$</div>
          <div class="formula-legend">
            <span>$C_1, V_1$ = ความเข้มข้นและปริมาตรของสารละลายเข้มข้น (ที่ปิเปตต์มา)</span>
            <span>$C_2, V_2$ = ความเข้มข้นและปริมาตรของสารละลายเจือจาง (ที่ต้องการ)</span>
          </div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์:</strong> $V_1$ และ $V_2$ ใช้หน่วยใดก็ได้ ($\text{cm}^3$ หรือ $\text{dm}^3$) ขอเพียง <strong>หน่วยเหมือนกันทั้งสองข้าง</strong> และ $C_1, C_2$ ใช้ได้ทั้งหน่วย $\text{mol/dm}^3$ และ $\% \text{w/v}$ หรือ $\% \text{v/v}$</div>
      </div>
    `
  },
  {
    id: "5.2.3",
    code: "5.2 (ตอนที่ 3)",
    shortTitle: "5.2.3 การผสมสารละลายชนิดเดียวกัน",
    title: "5.2 การเตรียมสารละลาย (ตอนที่ 3): การผสมสารละลายชนิดเดียวกัน",
    subtitle: "การผสมสารละลายความเข้มข้นต่างกัน การเติมสารบริสุทธิ์ และการระเหยน้ำ",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>หลักการอนุรักษ์ปริมาณตัวละลาย:</strong> เมื่อนำสารละลายที่มีตัวละลาย<strong>ชนิดเดียวกัน</strong> (ไม่ทำปฏิกิริยากัน) มาผสมกัน จำนวนโมล (หรือมวล) ของตัวละลายรวมจะเท่ากับผลรวมของตัวละลายจากทุกส่วน: $n_{\text{รวม}} = n_1 + n_2 + \dots$</li>
          <li><strong>กรณีเติมน้ำกลั่นลงไปผสมด้วย:</strong> น้ำกลั่นไม่มีตัวละลาย ($C_{\text{น้ำ}} = 0$) แต่ต้องนำปริมาตรน้ำมารวมใน $V_{\text{รวม}}$ ด้วย</li>
          <li><strong>กรณีระเหยน้ำออก:</strong> โมลตัวละลายคงเดิม แต่ปริมาตรลดลง ($V_{\text{รวม}} = V_{\text{เดิม}} - V_{\text{ระเหย}}$) จึงทำให้ความเข้มข้นเพิ่มขึ้น</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$C_{\text{รวม}} V_{\text{รวม}} = C_1 V_1 + C_2 V_2 + \dots + C_k V_k \qquad (\text{เมื่อ } V_{\text{รวม}} = V_1 + V_2 + \dots)$$</div>
          <div class="formula-row">$$\text{ผสมกับของแข็งเพิ่ม: } \frac{C_{\text{รวม}} V_{\text{รวม}}}{1000} = \frac{C_1 V_1}{1000} + \frac{g_{\text{ของแข็ง}}}{M_w} \qquad\qquad \text{หน่วยร้อยละโดยมวล: } \%_{\text{รวม}} m_{\text{รวม}} = \%_1 m_1 + \%_2 m_2$$</div>
        </div>
        <div class="note-tip"><strong>ทริคตรวจสอบคำตอบ:</strong> ความเข้มข้นหลังผสม ($C_{\text{รวม}}$) ของสารละลาย $2$ ขวด ต้องมีค่าอยู่ <strong>ระหว่าง</strong> $C_{\text{ต่ำสุด}}$ และ $C_{\text{สูงสุด}}$ เสมอ หากคำนวณได้นอกช่วงนี้แสดงว่าแทนค่าผิด!</div>
      </div>
    `
  },
  {
    id: "5.3",
    code: "5.3",
    shortTitle: "5.3 สมบัติคอลลิเกทีฟ (จุดเดือด–จุดเยือกแข็ง)",
    title: "5.3 สมบัติบางประการของสารละลาย (สมบัติคอลลิเกทีฟ)",
    subtitle: "การเปรียบเทียบจุดเดือดและจุดเยือกแข็งของสารละลายกับตัวทำละลายบริสุทธิ์",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>สมบัติคอลลิเกทีฟ (Colligative Properties)</strong> คือ สมบัติของสารละลายที่ขึ้นอยู่กับ <strong>จำนวนอนุภาคของตัวละลาย</strong> (หรือความเข้มข้นโมแลล) โดยไม่ขึ้นกับชนิดของตัวละลาย (พิจารณาตัวละลายที่<strong>ไม่ระเหยและไม่แตกตัว</strong>)</li>
          <li>เมื่อละลายตัวละลายที่ไม่ระเหยลงในตัวทำละลายบริสุทธิ์ อนุภาคตัวละลายจะขัดขวางการระเหยและการจัดเรียงตัวเป็นผลึก ส่งผลให้สารละลายมี <strong>จุดเดือดสูงกว่าตัวทำละลายบริสุทธิ์ ($T_b > T_b^\circ$)</strong> และมี <strong>จุดเยือกแข็งต่ำกว่าตัวทำละลายบริสุทธิ์ ($T_f < T_f^\circ$)</strong></li>
          <li><strong>แนวโน้มการเปรียบเทียบ:</strong> ในตัวทำละลายชนิดเดียวกัน สารละลายที่มี <strong>ความเข้มข้นโมแลล ($m$) สูงกว่า</strong> (หรือมีจำนวนอนุภาครวมมากกว่า เช่น สารอิเล็กโทรไลต์ที่แตกตัวได้หลายไอออน) จะมีช่วงอุณหภูมิของเหลวกว้างกว่า คือ <strong>จุดเดือดสูงกว่าและจุดเยือกแข็งต่ำกว่า</strong></li>
        </ul>
        <div class="hub-diagram-wrap">
          <svg class="mole-hub-svg" viewBox="0 0 640 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="เปรียบเทียบจุดเยือกแข็งและจุดเดือดของตัวทำละลายบริสุทธิ์กับสารละลาย">
            <!-- Temperature Axis -->
            <line x1="30" y1="62" x2="610" y2="62" stroke="#64748b" stroke-width="2"/>
            <!-- Solution Liquid Span -->
            <rect x="92" y="54" width="456" height="16" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
            <!-- Pure Solvent Liquid Span -->
            <rect x="175" y="56" width="290" height="12" rx="6" fill="#93c5fd"/>
            <text x="320" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">ช่วงสถานะของเหลวของตัวทำละลายบริสุทธิ์</text>

            <!-- T_f solution -->
            <circle cx="92" cy="62" r="5" fill="#1d4ed8"/>
            <text x="92" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Tf สารละลาย</text>
            <text x="92" y="106" text-anchor="middle" font-size="10.5" fill="#475569">(ต่ำลงกว่าเดิม)</text>

            <!-- T_f0 pure -->
            <circle cx="175" cy="62" r="5" fill="#0f172a"/>
            <text x="175" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Tf° บริสุทธิ์</text>
            <text x="175" y="26" text-anchor="middle" font-size="10.5" fill="#475569">(น้ำ = 0 °C)</text>

            <!-- Delta Tf bracket -->
            <path d="M96 47 L171 47" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
            <text x="133" y="41" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">ΔTf</text>

            <!-- T_b0 pure -->
            <circle cx="465" cy="62" r="5" fill="#0f172a"/>
            <text x="465" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Tb° บริสุทธิ์</text>
            <text x="465" y="26" text-anchor="middle" font-size="10.5" fill="#475569">(น้ำ = 100 °C)</text>

            <!-- T_b solution -->
            <circle cx="548" cy="62" r="5" fill="#dc2626"/>
            <text x="548" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">Tb สารละลาย</text>
            <text x="548" y="106" text-anchor="middle" font-size="10.5" fill="#475569">(สูงขึ้นกว่าเดิม)</text>

            <!-- Delta Tb bracket -->
            <path d="M469 47 L544 47" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
            <text x="506" y="41" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">ΔTb</text>
          </svg>
        </div>
        <div class="formula-box">
          <div class="formula-row">$$\Delta T_b = T_b - T_b^\circ = K_b \cdot m = K_b \left(\frac{g_1 \times 1000}{M_1 \times g_2}\right) \qquad\Longrightarrow\qquad T_b = T_b^\circ + \Delta T_b$$</div>
          <div class="formula-row">$$\Delta T_f = T_f^\circ - T_f = K_f \cdot m = K_f \left(\frac{g_1 \times 1000}{M_1 \times g_2}\right) \qquad\Longrightarrow\qquad T_f = T_f^\circ - \Delta T_f$$</div>
          <div class="formula-legend">
            <span>$K_b$ = ค่าคงที่การเพิ่มขึ้นของจุดเดือด ($^\circ\text{C}\cdot\text{kg/mol}$)</span>
            <span>$K_f$ = ค่าคงที่การลดลงของจุดเยือกแข็ง ($^\circ\text{C}\cdot\text{kg/mol}$)</span>
          </div>
        </div>
        <table class="mini-ref-table">
          <thead>
            <tr>
              <th>ตัวทำละลายบริสุทธิ์</th>
              <th>จุดเดือดปกติ $T_b^\circ$ ($^\circ\text{C}$)</th>
              <th>$K_b$ ($^\circ\text{C}\cdot\text{kg/mol}$)</th>
              <th>จุดเยือกแข็งปกติ $T_f^\circ$ ($^\circ\text{C}$)</th>
              <th>$K_f$ ($^\circ\text{C}\cdot\text{kg/mol}$)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>น้ำ ($\text{H}_2\text{O}$)</td><td>$100.00$</td><td>$0.51$</td><td>$0.00$</td><td>$1.86$</td></tr>
            <tr><td>เบนซีน ($\text{C}_6\text{H}_6$)</td><td>$80.10$</td><td>$2.53$</td><td>$5.50$</td><td>$5.12$</td></tr>
            <tr><td>กรดแอซิติก ($\text{CH}_3\text{COOH}$)</td><td>$118.10$</td><td>$3.07$</td><td>$16.60$</td><td>$3.90$</td></tr>
            <tr><td>เอทานอล ($\text{C}_2\text{H}_5\text{OH}$)</td><td>$78.40$</td><td>$1.22$</td><td>$-114.60$</td><td>$1.99$</td></tr>
            <tr><td>คลอโรฟอร์ม ($\text{CHCl}_3$)</td><td>$61.20$</td><td>$3.63$</td><td>$-63.50$</td><td>$4.70$</td></tr>
          </tbody>
        </table>
        <div class="note-tip"><strong>ทริคจำง่าย:</strong> <strong>จุดเดือด = บวกเพิ่ม</strong> ($T_b = T_b^\circ + \Delta T_b$) ส่วน <strong>จุดเยือกแข็ง = ลบออก</strong> ($T_f = T_f^\circ - \Delta T_f$) และค่า $K_b, K_f$ เป็นสมบัติเฉพาะของ <strong>ตัวทำละลาย</strong> เท่านั้น ไม่ขึ้นกับชนิดตัวละลาย</div>
      </div>
    `
  }
];
})();
