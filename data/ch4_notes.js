(() => {
  window.CHEM_CHAPTERS = window.CHEM_CHAPTERS || {};
  window.CHEM_CHAPTERS.ch4 = window.CHEM_CHAPTERS.ch4 || { sets: {} };

// Shared curriculum structure & concise essential study notes (in exact sequential order of เคมี (1).pdf)
// Every equation uses KaTeX-compatible LaTeX wrapped in $...$ or $$...$$

const R = String.raw;

window.CHEM_CHAPTERS.ch4.sections = [
  {
    id: "4.1",
    code: "4.1",
    shortTitle: "4.1 มวลอะตอม",
    title: "4.1 มวลอะตอม (Atomic Mass)",
    subtitle: "มวลอะตอมสัมพัทธ์ และมวลอะตอมเฉลี่ยของไอโซโทป",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>มวลอะตอม (Atomic mass)</strong> คือ มวลของธาตุ $1$ อะตอม มีค่าใกล้เคียงผลรวมมวลโปรตอนและนิวตรอน (หน่วย $\text{g}$ หรือ $\text{kg}$ แต่มีค่าน้อยมากจึงนิยมใช้มวลอะตอมสัมพัทธ์แทน)</li>
          <li><strong>มวลอะตอมสัมพัทธ์ (Relative atomic mass)</strong> คือ ค่าเปรียบเทียบมวลของธาตุ $1$ อะตอม กับ $\frac{1}{12}$ มวลของ $^{12}\text{C}$ จำนวน $1$ อะตอม ($1.66 \times 10^{-24}\text{ g}$) <strong>ไม่มีหน่วย</strong></li>
          <li><strong>มวลอะตอมเฉลี่ย (Average atomic mass)</strong> ใช้กับธาตุในธรรมชาติที่มีหลายไอโซโทป โดยคิดค่าเฉลี่ยถ่วงน้ำหนักตามปริมาณร้อยละในธรรมชาติ (ค่าที่ปรากฏในตารางธาตุ)</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$\text{มวลอะตอมสัมพัทธ์} = \frac{\text{มวลของธาตุ } 1 \text{ อะตอม (g)}}{1.66 \times 10^{-24}\text{ g}}$$</div>
          <div class="formula-row">$$\text{มวลอะตอมเฉลี่ย} = \frac{\sum \left( \%\text{ไอโซโทป} \times \text{มวลอะตอมของไอโซโทป} \right)}{100}$$</div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์:</strong> ถ้าโจทย์ให้มวลของธาตุ $k$ อะตอม ต้องหารด้วย $k$ เพื่อหามวลของ <strong>$1$ อะตอม</strong> ก่อนแทนสูตร และถ้ามี $2$ ไอโซโทป ให้กำหนดร้อยละเป็น $x$ และ $(100 - x)$</div>
      </div>
    `
  },
  {
    id: "4.2",
    code: "4.2",
    shortTitle: "4.2 มวลโมเลกุลและมวลสูตร",
    title: "4.2 มวลโมเลกุลและมวลสูตร (Molecular & Formula Mass)",
    subtitle: "การคำนวณมวลโมเลกุลของสารโคเวเลนต์และมวลสูตรของสารประกอบไอออนิก",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>มวลโมเลกุล (Molecular mass)</strong> คือ ผลรวมของมวลอะตอมของทุกธาตุในสูตรเคมี ใช้กับสารที่อยู่เป็นโมเลกุล เช่น <strong>สารโคเวเลนต์</strong> ($\text{H}_2\text{O}, \text{CO}_2, \text{C}_6\text{H}_{12}\text{O}_6$)</li>
          <li><strong>มวลสูตร (Formula mass)</strong> คือ ผลรวมของมวลอะตอมของทุกธาตุในสูตรเคมี ใช้กับสารที่ไม่อยู่เป็นโมเลกุล เช่น <strong>สารประกอบไอออนิก</strong> ($\text{NaCl}, \text{Mg(OH)}_2, \text{Ca(NO}_3)_2$)</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$M = \sum \left(\text{จำนวนอะตอมของแต่ละธาตุ} \times \text{มวลอะตอมของธาตุนั้น}\right)$$</div>
        </div>
        <div class="atomic-mass-card">
          <div class="atomic-mass-title">กำหนดมวลอะตอมมาตรฐานสำหรับใช้คำนวณ</div>
          <div class="atomic-mass-grid">
            <span>$\text{H} = 1$</span><span>$\text{He} = 4$</span><span>$\text{Li} = 7$</span><span>$\text{C} = 12$</span><span>$\text{N} = 14$</span><span>$\text{O} = 16$</span><span>$\text{F} = 19$</span><span>$\text{Ne} = 20$</span>
            <span>$\text{Na} = 23$</span><span>$\text{Mg} = 24$</span><span>$\text{Al} = 27$</span><span>$\text{Si} = 28$</span><span>$\text{P} = 31$</span><span>$\text{S} = 32$</span><span>$\text{Cl} = 35.5$</span><span>$\text{Ar} = 40$</span>
            <span>$\text{K} = 39$</span><span>$\text{Ca} = 40$</span><span>$\text{Cr} = 52$</span><span>$\text{Mn} = 55$</span><span>$\text{Fe} = 56$</span><span>$\text{Cu} = 63.5$</span><span>$\text{Zn} = 65$</span><span>$\text{Br} = 80$</span>
            <span>$\text{Ag} = 108$</span><span>$\text{Sn} = 119$</span><span>$\text{I} = 127$</span><span>$\text{Ba} = 137$</span><span>$\text{Au} = 197$</span><span>$\text{Pb} = 207$</span><span>$\text{B} = 11$</span><span>$\text{V} = 51$</span>
          </div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์:</strong> ระวังวงเล็บในสูตรเคมี เช่น $\text{Ca(NO}_3)_2$ มี $\text{N} = 2$ อะตอม และ $\text{O} = 3 \times 2 = 6$ อะตอม ส่วนผลึกไฮเดรต เช่น $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ ให้นำมวล $\text{CuSO}_4$ บวกกับ $5 \times 18$</div>
      </div>
    `
  },
  {
    id: "4.3.1",
    code: "4.3 (ตอนที่ 1)",
    shortTitle: "4.3.1 โมล จำนวนอนุภาค และมวล",
    title: "4.3 โมล (ตอนที่ 1): โมลกับจำนวนอนุภาคและมวลของสาร",
    subtitle: "เลขอาโวกาโดร มวลต่อโมล และการคำนวณจำนวนอะตอม/ไอออนองค์ประกอบ",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>โมล (mole, $\text{mol}$)</strong> เป็นหน่วยวัดปริมาณสาร โดยสาร $1\text{ mol}$ มีจำนวนอนุภาคเท่ากับ <strong>เลขอาโวกาโดร (Avogadro's number)</strong> $N_A = 6.02 \times 10^{23}$ อนุภาค (อะตอม, โมเลกุล, ไอออน หรืออิเล็กตรอน)</li>
          <li><strong>มวลต่อโมล (Molar mass, $M$)</strong> มีหน่วยเป็น $\text{g/mol}$ คือ มวลของสาร $1\text{ mol}$ ซึ่งมีตัวเลขเท่ากับมวลอะตอม มวลโมเลกุล หรือมวลสูตรของสารนั้น</li>
          <li><strong>การหาอนุภาคย่อยในสารประกอบ:</strong> สารประกอบ $A_xB_y$ จำนวน $n\text{ mol}$ จะมีองค์ประกอบ $A$ เท่ากับ $x \cdot n\text{ mol}$ (หรือ $x \cdot n \times 6.02 \times 10^{23}$ อนุภาค) และมี $B$ เท่ากับ $y \cdot n\text{ mol}$</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$n = \frac{g}{M} = \frac{N}{6.02 \times 10^{23}}$$</div>
          <div class="formula-legend">
            <span>$n$ = จำนวนโมล ($\text{mol}$)</span>
            <span>$g$ = มวลของสาร ($\text{g}$)</span>
            <span>$M$ = มวลต่อโมล ($\text{g/mol}$)</span>
            <span>$N$ = จำนวนอนุภาค</span>
          </div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์แตกตัวไอออน:</strong> หากโจทย์ให้จำนวนไอออน $A$ ($N_A$) ในสารประกอบ $A_xB_y$ แล้วถามหามวลของสารประกอบ ใช้ความสัมพันธ์ $\dfrac{g}{M} = \dfrac{N_A}{x \left(6.02 \times 10^{23}\right)}$ ได้ทันที</div>
      </div>
    `
  },
  {
    id: "4.3.2",
    code: "4.3 (ตอนที่ 2)",
    shortTitle: "4.3.2 โมลกับปริมาตรแก๊สที่ STP",
    title: "4.3 โมล (ตอนที่ 2): โมลกับปริมาตรของแก๊สที่ STP",
    subtitle: "ปริมาตรต่อโมลที่ภาวะมาตรฐาน ความหนาแน่น และตารางความสัมพันธ์ของแก๊ส",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>ภาวะมาตรฐานของแก๊ส (STP: Standard Temperature and Pressure)</strong> คือ อุณหภูมิ $0^\circ\text{C}$ ($273.15\text{ K}$) ความดัน $1\text{ atm}$</li>
          <li>ที่ภาวะ STP <strong>แก๊สใด ๆ $1\text{ mol}$ จะมีปริมาตรเท่ากับ $22.4\text{ L}$ (หรือ $22.4\text{ dm}^3$)</strong> เสมอ ดังนั้นแก๊สที่มีปริมาตรเท่ากันที่ STP จะมีจำนวนโมลและจำนวนโมเลกุลเท่ากัน</li>
          <li><strong>ข้อควรระวัง:</strong> สูตร $V/22.4$ ใช้ได้กับ <strong>สถานะแก๊สที่ STP เท่านั้น</strong> หากเป็นของเหลวหรือของแข็งให้คำนวณปริมาตรจากความหนาแน่น $D = \frac{m}{V}$</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$n = \frac{g}{M} = \frac{N}{6.02 \times 10^{23}} = \frac{V_{\text{STP}}}{22.4} \qquad \text{และ} \qquad D = \frac{m}{V},\;\; D_{\text{STP}} = \frac{M}{22.4}\text{ (g/L)}$$</div>
        </div>
        <table class="mini-ref-table">
          <thead>
            <tr>
              <th>ตัวอย่างแก๊ส ($1\text{ mol}$)</th>
              <th>จำนวนโมล ($\text{mol}$)</th>
              <th>มวลต่อโมล ($\text{g/mol}$)</th>
              <th>ปริมาตรที่ STP ($\text{L}$)</th>
              <th>จำนวนอนุภาค</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>ฮีเลียม ($\text{He}$)</td><td>$1$</td><td>$4$</td><td>$22.4$</td><td>$6.02 \times 10^{23}$ อะตอม</td></tr>
            <tr><td>มีเทน ($\text{CH}_4$)</td><td>$1$</td><td>$16$</td><td>$22.4$</td><td>$6.02 \times 10^{23}$ โมเลกุล</td></tr>
            <tr><td>ไอน้ำ ($\text{H}_2\text{O}$)</td><td>$1$</td><td>$18$</td><td>$22.4$</td><td>$6.02 \times 10^{23}$ โมเลกุล</td></tr>
            <tr><td>ออกซิเจน ($\text{O}_2$)</td><td>$1$</td><td>$32$</td><td>$22.4$</td><td>$6.02 \times 10^{23}$ โมเลกุล</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: "4.4.1",
    code: "4.4 (ตอนที่ 1)",
    shortTitle: "4.4.1 กฎสัดส่วนคงที่",
    title: "4.4 สูตรเคมี (ตอนที่ 1): กฎสัดส่วนคงที่ (Law of Definite Proportions)",
    subtitle: "อัตราส่วนโดยมวล อัตราส่วนโดยโมล และการตรวจสอบกฎสัดส่วนคงที่",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>กฎสัดส่วนคงที่ (โจเซฟ ลุย พรูสต์):</strong> "เมื่อธาตุตั้งแต่สองชนิดขึ้นไปรวมตัวกันเกิดเป็นสารประกอบ <strong>อัตราส่วนโดยมวลของธาตุที่เป็นองค์ประกอบจะมีค่าคงที่เสมอ</strong> ไม่ว่าจะเตรียมสารประกอบนั้นด้วยวิธีการใด ๆ ก็ตาม"</li>
          <li><strong>อัตราส่วนโดยมวล:</strong> นำมวลของธาตุที่ทำปฏิกิริยาพอดีกันมาเทียบกัน แล้วหารด้วยมวลที่มีค่าน้อยที่สุดเพื่อให้เทียบกับ $1$</li>
          <li><strong>อัตราส่วนโดยโมล:</strong> เปลี่ยนมวลของแต่ละธาตุเป็นโมล ($n = g/A$) แล้วหารด้วยจำนวนโมลที่น้อยที่สุดจะได้อัตราส่วนจำนวนเต็มอย่างต่ำของสูตรเคมี</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$\text{อัตราส่วนโดยมวล } A:B = \frac{m_A}{m_{\min}} : \frac{m_B}{m_{\min}} \qquad\qquad \text{อัตราส่วนโดยโมล } A:B = \frac{m_A}{A_A} : \frac{m_B}{A_B}$$</div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์:</strong> ถ้าโจทย์บอกว่ามีธาตุใด <strong>เหลืออยู่</strong> หลังทำปฏิกิริยา ต้องนำมวลเริ่มต้นลบด้วยมวลที่เหลือออกก่อน เพื่อใช้ <strong>มวลที่ทำปฏิกิริยาพอดีกันจริง</strong> เท่านั้น</div>
      </div>
    `
  },
  {
    id: "4.4.2",
    code: "4.4 (ตอนที่ 2)",
    shortTitle: "4.4.2 ร้อยละโดยมวล & แนวข้อสอบ",
    title: "4.4 สูตรเคมี (ตอนที่ 2): ร้อยละโดยมวลของธาตุและแนวข้อสอบเพิ่มเติม",
    subtitle: "การคำนวณร้อยละโดยมวล ผลึกไฮเดรต การวิเคราะห์การเผาไหม้ และแนวข้อสอบ",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>ร้อยละโดยมวลของธาตุ $X$</strong> แสดงมวลของธาตุ $X$ ที่มีอยู่ในสารประกอบ $100$ ส่วนโดยมวล</li>
          <li><strong>กรณีทราบสูตรเคมี:</strong> ใช้มวลอะตอมรวมของธาตุ $X$ หารด้วยมวลโมเลกุลหรือมวลสูตรของสารประกอบ คูณ $100$</li>
          <li><strong>การวิเคราะห์การเผาไหม้สารอินทรีย์ ($\text{C, H, O}$):</strong> หามวล $\text{C}$ จาก $\text{CO}_2$, หามวล $\text{H}$ จาก $\text{H}_2\text{O}$ และหามวล $\text{O}$ จากมวลสารตัวอย่างที่เหลือ</li>
        </ul>
        <div class="formula-box">
          <div class="formula-row">$$\%\text{โดยมวลของธาตุ } X = \frac{\text{มวลของธาตุ } X}{\text{มวลของสารประกอบทั้งหมด}} \times 100$$</div>
          <div class="formula-row">$$m_{\text{C}} = m_{\text{CO}_2} \times \frac{12}{44}, \qquad m_{\text{H}} = m_{\text{H}_2\text{O}} \times \frac{2}{18}, \qquad m_{\text{O}} = m_{\text{สารตัวอย่าง}} - (m_{\text{C}} + m_{\text{H}})$$</div>
        </div>
      </div>
    `
  },
  {
    id: "4.4.3",
    code: "4.4 (ตอนที่ 3)",
    shortTitle: "4.4.3 สูตรอย่างง่ายและสูตรโมเลกุล",
    title: "4.4 สูตรเคมี (ตอนที่ 3): สูตรอย่างง่ายและสูตรโมเลกุล",
    subtitle: "สูตรเอมพิริคัล (Empirical Formula) และสูตรโมเลกุล (Molecular Formula)",
    notesHtml: R`
      <div class="note-grid">
        <ul class="note-list">
          <li><strong>สูตรอย่างง่าย หรือ สูตรเอมพิริคัล (Empirical formula)</strong> แสดง <strong>อัตราส่วนอย่างต่ำ</strong> ของจำนวนอะตอมธาตุองค์ประกอบ (สารประกอบไอออนิกมีเฉพาะสูตรเอมพิริคัล)</li>
          <li><strong>สูตรโมเลกุล (Molecular formula)</strong> แสดง <strong>จำนวนอะตอมจริง</strong> ของธาตุองค์ประกอบใน $1$ โมเลกุลของสารโคเวเลนต์</li>
        </ul>
        <table class="mini-ref-table">
          <thead>
            <tr>
              <th>ชื่อสาร</th>
              <th>ประเภทสาร</th>
              <th>สูตรเอมพิริคัล (สูตรอย่างง่าย)</th>
              <th>สูตรโมเลกุล</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>คาร์บอนไดออกไซด์</td><td>โคเวเลนต์</td><td>$\text{CO}_2$</td><td>$\text{CO}_2$</td></tr>
            <tr><td>ไฮโดรเจนเปอร์ออกไซด์</td><td>โคเวเลนต์</td><td>$\text{HO}$</td><td>$\text{H}_2\text{O}_2$</td></tr>
            <tr><td>กลูโคส</td><td>โคเวเลนต์</td><td>$\text{CH}_2\text{O}$</td><td>$\text{C}_6\text{H}_{12}\text{O}_6$</td></tr>
            <tr><td>โซเดียมคลอไรด์</td><td>ไอออนิก</td><td>$\text{NaCl}$</td><td>$-$</td></tr>
            <tr><td>แมกนีเซียมซัลเฟต</td><td>ไอออนิก</td><td>$\text{MgSO}_4$</td><td>$-$</td></tr>
          </tbody>
        </table>
        <div class="formula-box">
          <div class="formula-row">$$\text{ขั้นที่ 1: } n_i = \frac{m_i \text{ หรือ } \%_i}{A_i} \quad\longrightarrow\quad \text{ขั้นที่ 2: หารทุกตัวด้วย } n_{\min} \text{ (ได้สูตรเอมพิริคัล)}$$</div>
          <div class="formula-row">$$\text{ขั้นที่ 3: } k = \frac{M_{\text{โมเลกุล}}}{M_{\text{เอมพิริคัล}}}, \qquad \text{สูตรโมเลกุล} = (\text{สูตรเอมพิริคัล})_k$$</div>
        </div>
        <div class="note-tip"><strong>ทริคทำโจทย์:</strong> หลังหารด้วย $n_{\min}$ หากได้เลขทศนิยมลงท้ายประมาณ $.5$ ให้คูณตลอดด้วย $2$, ลงท้าย $.33$ หรือ $.67$ คูณด้วย $3$, ลงท้าย $.25$ หรือ $.75$ คูณด้วย $4$ และถ้าให้ $D_{\text{STP}}$ ให้หา $M = 22.4 \times D_{\text{STP}}$</div>
      </div>
    `
  },
  {
    id: "4.5",
    code: "4.5",
    shortTitle: "4.5 แฟกเตอร์เปลี่ยนหน่วย",
    title: "4.5 ความสัมพันธ์ระหว่างโมล มวล จำนวนอนุภาค และปริมาตรแก๊ส (แฟกเตอร์เปลี่ยนหน่วย)",
    subtitle: "การคำนวณปริมาณสารสัมพันธ์ด้วยวิธีแฟกเตอร์เปลี่ยนหน่วย (Factor-Label Method)",
    notesHtml: R`
      <div class="note-grid">
        <div class="hub-diagram-wrap">
          <svg class="mole-hub-svg" viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="แผนผังความสัมพันธ์ 1 โมล">
            <defs>
              <marker id="arrowHead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#334155"/>
              </marker>
              <marker id="arrowHeadRev" markerWidth="8" markerHeight="6" refX="1" refY="3" orient="auto">
                <polygon points="8 0, 0 3, 8 6" fill="#334155"/>
              </marker>
            </defs>
            <!-- Left Box: Mass -->
            <rect x="16" y="28" width="175" height="62" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
            <text x="103" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">มวลของสาร (g)</text>
            <text x="103" y="72" text-anchor="middle" font-size="12" fill="#334155">เท่ากับ M กรัม (เช่น CO₂ = 44 g)</text>

            <!-- Center Hub: 1.00 mol -->
            <rect x="242" y="20" width="156" height="78" rx="39" fill="#e0e7ff" stroke="#3730a3" stroke-width="2"/>
            <text x="320" y="51" text-anchor="middle" font-size="14" font-weight="700" fill="#1e1b4b">สารปริมาณ</text>
            <text x="320" y="74" text-anchor="middle" font-size="17" font-weight="800" fill="#3730a3">1.00 โมล</text>

            <!-- Right Box: Particles -->
            <rect x="449" y="28" width="175" height="62" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
            <text x="536" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">จำนวนอนุภาค</text>
            <text x="536" y="72" text-anchor="middle" font-size="12" fill="#334155">6.02 × 10²³ อนุภาค</text>

            <!-- Bottom Box: Volume at STP -->
            <rect x="215" y="122" width="210" height="36" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
            <text x="320" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ปริมาตรแก๊สที่ STP = 22.4 L</text>

            <!-- Bidirectional arrows -->
            <line x1="196" y1="59" x2="236" y2="59" stroke="#334155" stroke-width="1.6" marker-start="url(#arrowHeadRev)" marker-end="url(#arrowHead)"/>
            <line x1="404" y1="59" x2="444" y2="59" stroke="#334155" stroke-width="1.6" marker-start="url(#arrowHeadRev)" marker-end="url(#arrowHead)"/>
            <line x1="320" y1="101" x2="320" y2="118" stroke="#334155" stroke-width="1.6" marker-start="url(#arrowHeadRev)" marker-end="url(#arrowHead)"/>
          </svg>
        </div>
        <table class="mini-ref-table factor-table">
          <thead>
            <tr>
              <th>ความสัมพันธ์ (ตัวอย่างแก๊ส $\text{CO}_2$, $M = 44\text{ g/mol}$)</th>
              <th>แฟกเตอร์เปลี่ยนหน่วยแบบที่ 1</th>
              <th>แฟกเตอร์เปลี่ยนหน่วยแบบที่ 2</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>โมล กับ จำนวนอนุภาค</td>
              <td>$\dfrac{1\text{ mol}}{6.02 \times 10^{23}\text{ molecule}}$</td>
              <td>$\dfrac{6.02 \times 10^{23}\text{ molecule}}{1\text{ mol}}$</td>
            </tr>
            <tr>
              <td>โมล กับ มวล</td>
              <td>$\dfrac{1\text{ mol}}{44\text{ g}}$</td>
              <td>$\dfrac{44\text{ g}}{1\text{ mol}}$</td>
            </tr>
            <tr>
              <td>โมล กับ ปริมาตรแก๊สที่ STP</td>
              <td>$\dfrac{1\text{ mol}}{22.4\text{ L}}$</td>
              <td>$\dfrac{22.4\text{ L}}{1\text{ mol}}$</td>
            </tr>
            <tr>
              <td>จำนวนอนุภาค กับ มวล</td>
              <td>$\dfrac{6.02 \times 10^{23}\text{ molecule}}{44\text{ g}}$</td>
              <td>$\dfrac{44\text{ g}}{6.02 \times 10^{23}\text{ molecule}}$</td>
            </tr>
            <tr>
              <td>จำนวนอนุภาค กับ ปริมาตรที่ STP</td>
              <td>$\dfrac{6.02 \times 10^{23}\text{ molecule}}{22.4\text{ L}}$</td>
              <td>$\dfrac{22.4\text{ L}}{6.02 \times 10^{23}\text{ molecule}}$</td>
            </tr>
            <tr>
              <td>มวล กับ ปริมาตรที่ STP</td>
              <td>$\dfrac{44\text{ g}}{22.4\text{ L}}$</td>
              <td>$\dfrac{22.4\text{ L}}{44\text{ g}}$</td>
            </tr>
          </tbody>
        </table>
        <div class="note-tip"><strong>หลักการใช้แฟกเตอร์เปลี่ยนหน่วย:</strong> เขียนปริมาณเริ่มต้นพร้อมหน่วย แล้วคูณด้วยแฟกเตอร์ที่วาง <strong>หน่วยเดิมไว้เป็นตัวส่วน</strong> (เพื่อตัดกัน) และวาง <strong>หน่วยที่ต้องการไว้เป็นตัวเศษ</strong></div>
      </div>
    `
  }
];
})();
