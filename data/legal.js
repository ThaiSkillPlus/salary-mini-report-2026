/* นโยบายความเป็นส่วนตัว · นโยบายคุกกี้ · ข้อกำหนดการใช้งาน (ไทย/อังกฤษ)
   ฉบับร่างเพื่อให้บริษัทหรือที่ปรึกษากฎหมายตรวจทานก่อนเผยแพร่
   เมื่อแก้นโยบายความเป็นส่วนตัว ให้เปลี่ยน version ที่นี่ และ privacy_version ในชีต "ตั้งค่า" ให้ตรงกัน
   รูปแบบบล็อก: ['h', หัวข้อ] ['p', ย่อหน้า] ['ul', [รายการ]] */
window.STR_LEGAL = (function () {
  var C = window.SITE_CONFIG || {};
  var co = { th: 'บริษัท ไทยสกิลล์พลัส จำกัด', en: 'Thai Skill Plus Co., Ltd.' };
  var reg = '0105551034177';
  var mail = C.email || 'salarysurvey.thailand@gmail.com';
  var tel = '0-2587-4458';
  var addr = C.address || { th: '', en: '' };
  var eff = C.legalEffective || { th: 'ธันวาคม 2569', en: 'December 2026' };

  var privacy = {
    version: '1.0',
    title: { th: 'นโยบายความเป็นส่วนตัว', en: 'Privacy Policy' },
    effective: eff,
    th: [
      ['p', co.th + ' ("บริษัท" หรือ "เรา") ให้ความสำคัญกับการคุ้มครองข้อมูลส่วนบุคคลของผู้ใช้เว็บไซต์ Mini Report · Salary Thailand Review Guide 2026/27 ("เว็บไซต์") นโยบายนี้อธิบายว่าเราเก็บ ใช้ เปิดเผย และคุ้มครองข้อมูลส่วนบุคคลของท่านอย่างไร ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ("พ.ร.บ.ฯ")'],
      ['h', '1. ผู้ควบคุมข้อมูลส่วนบุคคล'],
      ['ul', [co.th + ' (THAISKILLPLUS CO.,LTD.) ทะเบียนนิติบุคคลเลขที่ ' + reg, 'ที่อยู่: ' + addr.th, 'อีเมลสำหรับเรื่องข้อมูลส่วนบุคคล: ' + mail + ' · โทรศัพท์ ' + tel]],
      ['h', '2. ข้อมูลส่วนบุคคลที่เราเก็บ'],
      ['ul', [
        'ข้อมูลบัญชี: อีเมลที่ใช้รับรหัสยืนยัน (OTP) และชื่อองค์กรที่ท่านสังกัด',
        'ข้อมูลโปรไฟล์ที่ท่านเลือกให้โดยสมัครใจ: ชื่อ-นามสกุล ชื่อตำแหน่ง ระดับตำแหน่ง กลุ่มงาน ประเภทธุรกิจ ขนาดองค์กร จังหวัด วุฒิการศึกษา ช่วงประสบการณ์ และช่วงเงินเดือน (เราเก็บเป็นช่วง ไม่เก็บตัวเลขเงินเดือนจริง)',
        'ข้อมูลการใช้งาน: วันเวลาที่เข้าสู่ระบบ ส่วนของเว็บไซต์ที่เปิดดู และข้อมูลอุปกรณ์หรือเบราว์เซอร์โดยย่อ',
        'ข้อมูลที่ท่านส่งผ่านแบบฟอร์ม "ให้เราติดต่อกลับ": ชื่อ องค์กร เบอร์โทรศัพท์ อีเมล เรื่องที่สนใจ และข้อความ',
        'บันทึกการให้ความยินยอม การถอนความยินยอม และการรับทราบนโยบาย',
        'ข้อมูลที่จัดเก็บในเบราว์เซอร์ของท่าน ตามนโยบายคุกกี้'
      ]],
      ['p', 'เราไม่เก็บเลขประจำตัวประชาชน และไม่เก็บข้อมูลส่วนบุคคลที่มีความอ่อนไหวตามมาตรา 26 ของ พ.ร.บ.ฯ ตัวเลขเงินเดือนที่ท่านพิมพ์ในช่อง "เช็กเงินเดือนของคุณ" คำนวณในเครื่องของท่านเท่านั้น ไม่ถูกส่งหรือบันทึกที่เซิร์ฟเวอร์'],
      ['h', '3. วัตถุประสงค์และฐานทางกฎหมาย'],
      ['ul', [
        'ยืนยันตัวตนและให้ท่านเข้าถึงข้อมูลตามสิทธิ์ของท่าน: เพื่อปฏิบัติตามข้อตกลงการใช้บริการ (มาตรา 24(3))',
        'รักษาความปลอดภัยของระบบ ป้องกันการใช้งานผิดวัตถุประสงค์ และเก็บบันทึกการใช้งาน: ประโยชน์โดยชอบด้วยกฎหมายของบริษัท (มาตรา 24(5))',
        'ติดต่อกลับตามคำขอของท่าน: เพื่อดำเนินการตามคำขอก่อนเข้าทำสัญญา (มาตรา 24(3))',
        'นำข้อมูลโปรไฟล์ไปวิเคราะห์ประกอบโครงการสำรวจค่าตอบแทนในปีถัดไป โดยเผยแพร่เฉพาะผลสถิติภาพรวมที่ไม่ระบุตัวบุคคล: ความยินยอม (มาตรา 19) ซึ่งท่านเลือกให้หรือไม่ให้ก็ได้',
        'ส่งข่าวสาร ข้อเสนอ และกิจกรรมของบริษัท: ความยินยอม ซึ่งท่านเลือกให้หรือไม่ให้ก็ได้',
        'ใช้คุกกี้เพื่อวิเคราะห์การใช้งานหรือการตลาด: ความยินยอม',
        'ปฏิบัติตามกฎหมายหรือคำสั่งของหน่วยงานรัฐ: หน้าที่ตามกฎหมาย (มาตรา 24(6))'
      ]],
      ['p', 'การไม่ให้ความยินยอมในข้อที่ใช้ฐานความยินยอม ไม่มีผลต่อสิทธิในการเข้าใช้ข้อมูลบนเว็บไซต์ของท่าน'],
      ['h', '4. การเปิดเผยข้อมูล'],
      ['p', 'เราไม่ขายหรือให้เช่าข้อมูลส่วนบุคคลของท่าน เราอาจเปิดเผยข้อมูลเท่าที่จำเป็นแก่บุคคลต่อไปนี้'],
      ['ul', [
        'ผู้ให้บริการระบบที่ประมวลผลข้อมูลในนามของบริษัท ได้แก่ Google LLC (Google Apps Script, Google Sheets, Google Drive และ Gmail ซึ่งใช้จัดเก็บข้อมูลและส่งอีเมลรหัสยืนยัน)',
        'GitHub, Inc. ซึ่งให้บริการโฮสต์หน้าเว็บไซต์ ข้อมูลที่ท่านกรอกไม่ได้ถูกส่งไปยัง GitHub แต่ GitHub อาจบันทึกข้อมูลทางเทคนิคของการเข้าชม เช่น หมายเลข IP ตามนโยบายของ GitHub',
        'Google Analytics และ Meta (Facebook Pixel) เฉพาะเมื่อบริษัทเปิดใช้บริการดังกล่าวและท่านให้ความยินยอมผ่านแถบตั้งค่าคุกกี้',
        'หน่วยงานของรัฐหรือผู้มีอำนาจตามกฎหมาย เมื่อมีกฎหมายกำหนด'
      ]],
      ['h', '5. การส่งข้อมูลไปต่างประเทศ'],
      ['p', 'ผู้ให้บริการระบบข้างต้นอาจจัดเก็บข้อมูลบนเซิร์ฟเวอร์นอกประเทศไทย เราเลือกผู้ให้บริการที่มีมาตรการคุ้มครองข้อมูลส่วนบุคคลที่เหมาะสม รวมถึงข้อตกลงการประมวลผลข้อมูลและข้อสัญญามาตรฐาน ตามมาตรา 28 และ 29 ของ พ.ร.บ.ฯ'],
      ['h', '6. ระยะเวลาการเก็บรักษา'],
      ['ul', [
        'ข้อมูลบัญชีและโปรไฟล์: 3 ปีนับจากที่ท่านเข้าใช้ครั้งล่าสุด จากนั้นระบบจะลบโดยอัตโนมัติ เว้นแต่ท่านเป็นสมาชิกที่ยังมีผลอยู่',
        'บันทึกการใช้งาน: 1 ปี',
        'การเข้าสู่ระบบค้างไว้ในอุปกรณ์: ไม่เกิน 30 วัน',
        'รหัสยืนยัน (OTP): ไม่เกิน 10 นาที และเก็บเฉพาะค่าที่เข้ารหัสทางเดียวแล้ว',
        'ข้อความติดต่อกลับ และคำขอใช้สิทธิ์ที่ดำเนินการแล้ว: 3 ปี',
        'บันทึกความยินยอม: เก็บไว้เป็นหลักฐานตลอดระยะเวลาที่เก็บข้อมูลที่เกี่ยวข้อง และอีกไม่เกิน 1 ปี'
      ]],
      ['h', '7. สิทธิของเจ้าของข้อมูลส่วนบุคคล'],
      ['p', 'ท่านมีสิทธิตามมาตรา 30 ถึง 36 ของ พ.ร.บ.ฯ ดังนี้'],
      ['ul', [
        'ถอนความยินยอมเมื่อใดก็ได้ (ไม่กระทบการประมวลผลที่ทำไปแล้วก่อนถอน)',
        'ขอเข้าถึงและขอรับสำเนาข้อมูล รวมถึงขอให้โอนย้ายข้อมูลในรูปแบบที่อ่านได้ด้วยเครื่องมืออัตโนมัติ',
        'ขอแก้ไขข้อมูลให้ถูกต้อง เป็นปัจจุบัน และสมบูรณ์',
        'คัดค้าน หรือขอให้ระงับการใช้ข้อมูล',
        'ขอให้ลบหรือทำลายข้อมูล หรือทำให้ไม่สามารถระบุตัวบุคคลได้',
        'ร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.)'
      ]],
      ['p', 'ท่านใช้สิทธิได้ด้วยตนเองที่หน้า "บัญชีของฉัน" ซึ่งมีเมนูแก้ไขข้อมูล เปลี่ยนความยินยอม ดาวน์โหลดสำเนาข้อมูล และส่งคำขอลบข้อมูล หรือแจ้งทางอีเมล ' + mail + ' เราจะดำเนินการและแจ้งผลภายใน 30 วันนับจากวันที่ได้รับคำขอ ในบางกรณีเราอาจปฏิเสธคำขอได้ตามที่กฎหมายกำหนด โดยจะแจ้งเหตุผลให้ทราบ'],
      ['h', '8. การรักษาความมั่นคงปลอดภัย'],
      ['ul', [
        'รับส่งข้อมูลผ่านการเชื่อมต่อแบบเข้ารหัส (HTTPS)',
        'ยืนยันตัวตนด้วยรหัสครั้งเดียว (OTP) ทางอีเมล โดยไม่ต้องตั้งรหัสผ่าน',
        'เก็บรหัสยืนยันและรหัสเข้าใช้ในรูปที่เข้ารหัสทางเดียว และจำกัดจำนวนครั้งที่ขอหรือกรอกรหัสผิด',
        'จำกัดสิทธิ์เข้าถึงฐานข้อมูลเฉพาะเจ้าหน้าที่ที่ได้รับมอบหมาย และบันทึกการดำเนินการของผู้ดูแลระบบ',
        'เก็บข้อมูลเท่าที่จำเป็น และลบข้อมูลอัตโนมัติเมื่อครบระยะเวลาเก็บ'
      ]],
      ['h', '9. ผู้เยาว์'],
      ['p', 'เว็บไซต์นี้จัดทำสำหรับผู้ทำงานและผู้ปฏิบัติงานด้านทรัพยากรบุคคล เราไม่มีเจตนาเก็บข้อมูลของผู้ที่มีอายุต่ำกว่า 20 ปี หากพบว่ามีการเก็บข้อมูลดังกล่าวโดยไม่ได้รับความยินยอมจากผู้ใช้อำนาจปกครอง เราจะลบข้อมูลนั้น'],
      ['h', '10. การเปลี่ยนแปลงนโยบาย'],
      ['p', 'เราอาจปรับปรุงนโยบายนี้เป็นครั้งคราว โดยจะแสดงฉบับและวันที่มีผลไว้บนหน้านี้ หากเป็นการเปลี่ยนแปลงสาระสำคัญ ระบบจะขอให้ท่านรับทราบนโยบายฉบับใหม่เมื่อเข้าสู่ระบบครั้งถัดไป'],
      ['h', '11. ติดต่อเรา'],
      ['p', co.th + ' · ' + addr.th + ' · อีเมล ' + mail + ' · โทรศัพท์ ' + tel]
    ],
    en: [
      ['p', co.en + ' ("the Company", "we") is committed to protecting the personal data of users of the Mini Report · Salary Thailand Review Guide 2026/27 website ("the Website"). This policy explains how we collect, use, disclose and protect your personal data under Thailand\'s Personal Data Protection Act B.E. 2562 (2019) ("PDPA").'],
      ['h', '1. Data controller'],
      ['ul', [co.en + ' (THAISKILLPLUS CO.,LTD.), company registration no. ' + reg, 'Address: ' + addr.en, 'Privacy contact: ' + mail + ' · Tel. ' + tel]],
      ['h', '2. Personal data we collect'],
      ['ul', [
        'Account data: the email address used to receive one-time codes (OTP) and the name of your organization',
        'Optional profile data you choose to provide: full name, job title, job level, job family, business sector, organization size, province, education, experience band and salary band (we store a band, never your exact salary)',
        'Usage data: sign-in times, sections viewed and a short description of your device or browser',
        'Call-back form data: name, organization, phone, email, topic and message',
        'Records of consents given or withdrawn and of policy acknowledgements',
        'Data stored in your browser as described in the Cookie Policy'
      ]],
      ['p', 'We do not collect national ID numbers or sensitive personal data under Section 26 of the PDPA. Any salary you type into "Check your salary" is calculated on your device only and is never sent to or stored on our servers.'],
      ['h', '3. Purposes and legal bases'],
      ['ul', [
        'Verifying your identity and giving you access according to your access level: performance of the terms of service (Section 24(3))',
        'Keeping the system secure, preventing misuse and keeping usage logs: the Company\'s legitimate interests (Section 24(5))',
        'Calling you back at your request: steps taken at your request before entering into a contract (Section 24(3))',
        'Analysing profile data for next year\'s compensation survey, publishing only aggregated, non-identifiable statistics: consent (Section 19), which is optional',
        'Sending news, offers and event information: consent, which is optional',
        'Analytics or marketing cookies: consent',
        'Complying with the law or orders of public authorities: legal obligation (Section 24(6))'
      ]],
      ['p', 'Declining any consent-based purpose does not affect your access to the Website.'],
      ['h', '4. Disclosure'],
      ['p', 'We do not sell or rent your personal data. We may disclose data, only as necessary, to:'],
      ['ul', [
        'Service providers processing data on our behalf: Google LLC (Google Apps Script, Google Sheets, Google Drive and Gmail, used to store data and send verification emails)',
        'GitHub, Inc., which hosts the Website pages. Data you enter is not sent to GitHub, but GitHub may log technical visit data such as IP addresses under its own policy',
        'Google Analytics and Meta (Facebook Pixel), only if the Company enables them and you consent through the cookie settings',
        'Public authorities where required by law'
      ]],
      ['h', '5. International transfers'],
      ['p', 'The service providers above may store data on servers outside Thailand. We use providers with appropriate safeguards, including data processing terms and standard contractual clauses, in line with Sections 28 and 29 of the PDPA.'],
      ['h', '6. Retention'],
      ['ul', [
        'Account and profile data: 3 years from your last sign-in, after which it is deleted automatically, unless you hold an active membership',
        'Usage logs: 1 year',
        'Staying signed in on a device: up to 30 days',
        'One-time codes: up to 10 minutes, stored only as a one-way hash',
        'Call-back messages and completed rights requests: 3 years',
        'Consent records: kept as evidence for as long as the related data, plus up to 1 year'
      ]],
      ['h', '7. Your rights'],
      ['p', 'Under Sections 30 to 36 of the PDPA you may:'],
      ['ul', [
        'Withdraw consent at any time (without affecting processing carried out before withdrawal)',
        'Access and obtain a copy of your data, including in a machine-readable format for portability',
        'Have your data corrected, updated and completed',
        'Object to, or ask us to restrict, the use of your data',
        'Ask us to delete, destroy or anonymise your data',
        'Lodge a complaint with the Personal Data Protection Committee (PDPC)'
      ]],
      ['p', 'You can exercise most rights yourself on the "My account" page (edit your profile, change consents, download a copy of your data and request deletion), or by emailing ' + mail + '. We will act on and reply to your request within 30 days of receipt. We may refuse a request where the law allows, and will tell you why.'],
      ['h', '8. Security'],
      ['ul', [
        'Encrypted connections (HTTPS)',
        'Sign-in with one-time codes sent by email, with no passwords to manage',
        'Codes and access tokens stored only as one-way hashes, with limits on requests and wrong attempts',
        'Database access limited to authorised staff, with administrator actions logged',
        'Data minimisation and automatic deletion when the retention period ends'
      ]],
      ['h', '9. Minors'],
      ['p', 'The Website is intended for working professionals and HR practitioners. We do not knowingly collect data from anyone under 20. If we learn that we have done so without parental consent, we will delete it.'],
      ['h', '10. Changes'],
      ['p', 'We may update this policy from time to time and will show the version and effective date on this page. For material changes you will be asked to acknowledge the new version the next time you sign in.'],
      ['h', '11. Contact'],
      ['p', co.en + ' · ' + addr.en + ' · ' + mail + ' · Tel. ' + tel]
    ]
  };

  var cookies = {
    version: '1.0',
    title: { th: 'นโยบายคุกกี้', en: 'Cookie Policy' },
    effective: eff,
    th: [
      ['p', 'เว็บไซต์นี้ใช้คุกกี้และพื้นที่จัดเก็บในเบราว์เซอร์ (Local Storage และ Session Storage) เท่าที่จำเป็น ท่านเลือกเปิดหรือปิดคุกกี้ที่ไม่จำเป็นได้ทุกเมื่อที่ปุ่ม "ตั้งค่าคุกกี้" ด้านล่างของทุกหน้า'],
      ['h', '1. คุกกี้ที่จำเป็น (เปิดตลอด)'],
      ['ul', [
        'ภาษาที่เลือก (str_lang): จำภาษาไทยหรืออังกฤษ · เก็บจนกว่าท่านจะลบ',
        'ตัวเลือกคุกกี้ (str_consent): จำว่าท่านยอมรับหรือปฏิเสธคุกกี้ประเภทใด · 12 เดือน',
        'สถานะเข้าสู่ระบบ (str_auth): รหัสเข้าใช้ชั่วคราวเพื่อไม่ต้องขอ OTP ทุกครั้ง · ไม่เกิน 30 วัน หรือจนกว่าจะออกจากระบบ',
        'ข้อมูลชั่วคราวระหว่างใช้งาน (str_promo, str_cache): จำว่าแสดงป๊อปอัพแล้ว และเก็บข้อมูลที่ดาวน์โหลดไว้ชั่วคราว · ลบเมื่อปิดแท็บ'
      ]],
      ['p', 'คุกกี้ประเภทนี้จำเป็นต่อการทำงานของเว็บไซต์ จึงไม่ต้องขอความยินยอม'],
      ['h', '2. คุกกี้เพื่อการวิเคราะห์ (ต้องได้รับความยินยอม)'],
      ['p', 'Google Analytics 4 (_ga, _ga_*) ใช้นับจำนวนผู้เข้าชมและหน้าที่ได้รับความนิยมแบบภาพรวม อายุสูงสุด 2 ปี จะทำงานเฉพาะเมื่อบริษัทเปิดใช้บริการและท่านกดยินยอม'],
      ['h', '3. คุกกี้เพื่อการตลาด (ต้องได้รับความยินยอม)'],
      ['p', 'Meta Pixel (_fbp) ใช้วัดผลการประชาสัมพันธ์ผ่าน Facebook อายุสูงสุด 3 เดือน จะทำงานเฉพาะเมื่อบริษัทเปิดใช้บริการและท่านกดยินยอม'],
      ['h', '4. เนื้อหาจากภายนอก'],
      ['p', 'แผนที่ Google Maps ในหน้าติดต่อจะโหลดเมื่อท่านกดปุ่มแสดงแผนที่เท่านั้น เมื่อโหลดแล้ว Google อาจตั้งคุกกี้ตามนโยบายของ Google ฟอนต์ทั้งหมดโหลดจากเว็บไซต์นี้เอง'],
      ['h', '5. การจัดการคุกกี้'],
      ['p', 'ท่านเปลี่ยนตัวเลือกได้ที่ปุ่ม "ตั้งค่าคุกกี้" หรือลบคุกกี้และข้อมูลเว็บไซต์ในการตั้งค่าเบราว์เซอร์ การลบข้อมูลที่จำเป็นจะทำให้ต้องเข้าสู่ระบบใหม่'],
      ['p', 'สอบถามเพิ่มเติม: ' + mail]
    ],
    en: [
      ['p', 'This Website uses cookies and browser storage (Local Storage and Session Storage) only where needed. You can turn optional cookies on or off at any time with the "Cookie settings" button at the bottom of every page.'],
      ['h', '1. Strictly necessary (always on)'],
      ['ul', [
        'Language (str_lang): remembers Thai or English · kept until you clear it',
        'Cookie choice (str_consent): remembers which cookie types you accepted or declined · 12 months',
        'Sign-in (str_auth): a temporary access token so you do not need a new code every visit · up to 30 days or until you sign out',
        'Temporary session data (str_promo, str_cache): remembers that the pop-up was shown and caches downloaded data · cleared when you close the tab'
      ]],
      ['p', 'These are needed for the Website to work and do not require consent.'],
      ['h', '2. Analytics (consent required)'],
      ['p', 'Google Analytics 4 (_ga, _ga_*) counts visits and popular pages in aggregate. Maximum lifetime 2 years. Runs only if the Company enables it and you consent.'],
      ['h', '3. Marketing (consent required)'],
      ['p', 'Meta Pixel (_fbp) measures Facebook campaigns. Maximum lifetime 3 months. Runs only if the Company enables it and you consent.'],
      ['h', '4. Third-party content'],
      ['p', 'The Google Maps map on the contact page loads only when you press "Show map"; Google may then set cookies under its own policy. All fonts are served from this Website.'],
      ['h', '5. Managing cookies'],
      ['p', 'Change your choice with the "Cookie settings" button, or clear cookies and site data in your browser settings. Clearing necessary data will sign you out.'],
      ['p', 'Questions: ' + mail]
    ]
  };

  var terms = {
    version: '1.0',
    title: { th: 'ข้อกำหนดการใช้งานและลิขสิทธิ์', en: 'Terms of Use & Copyright' },
    effective: eff,
    th: [
      ['h', '1. ลิขสิทธิ์'],
      ['p', 'ข้อมูล ตาราง ภาพ และข้อความทั้งหมดในเว็บไซต์นี้มาจากรายงาน Salary Thailand Review Guide 2026/27 ซึ่งเป็นลิขสิทธิ์ของ ' + co.th + ' จัดทำขึ้นเพื่อประโยชน์สำหรับโครงการสำรวจค่าตอบแทนของบริษัทเท่านั้น ห้ามมิให้บุคคลใดลอกเลียน ทำซ้ำ ดัดแปลง หรือเผยแพร่ส่วนใดส่วนหนึ่งหรือทั้งหมดแก่บุคคลภายนอก โดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษรจากบริษัท ตามพระราชบัญญัติลิขสิทธิ์ พ.ศ. 2537'],
      ['h', '2. การใช้งานที่อนุญาต'],
      ['ul', ['ใช้ข้อมูลเพื่ออ้างอิงประกอบการตัดสินใจด้านค่าตอบแทนภายในองค์กรของท่านเอง', 'อ้างอิงตัวเลขบางส่วนในเอกสารภายในองค์กร โดยระบุแหล่งที่มา "Salary Thailand Review Guide 2026/27, ' + co.th + '"']],
      ['h', '3. ข้อห้าม'],
      ['ul', [
        'ดาวน์โหลด คัดลอก หรือรวบรวมข้อมูลจำนวนมากด้วยโปรแกรมอัตโนมัติ',
        'นำข้อมูลไปจำหน่าย เผยแพร่ต่อสาธารณะ หรือใช้ในเชิงพาณิชย์',
        'ให้ผู้อื่นใช้บัญชีหรือรหัสยืนยันของท่าน หรือแชร์ลิงก์ที่เข้าสู่ระบบแล้ว',
        'พยายามเข้าถึงข้อมูลที่ไม่ได้รับสิทธิ์ หรือรบกวนการทำงานของระบบ'
      ]],
      ['p', 'หากพบการกระทำดังกล่าว บริษัทอาจระงับบัญชีโดยไม่ต้องแจ้งล่วงหน้า และสงวนสิทธิ์ดำเนินการตามกฎหมาย'],
      ['h', '4. ข้อจำกัดความรับผิด'],
      ['p', 'ข้อมูลในเว็บไซต์มาจากผลสำรวจขององค์กรที่เข้าร่วมโครงการ ใช้เพื่อการอ้างอิงประกอบการตัดสินใจเท่านั้น บริษัทไม่รับรองว่าข้อมูลจะเหมาะสมกับทุกกรณี และไม่รับผิดชอบต่อความเสียหายจากการนำข้อมูลไปใช้ ข้อมูลครบถ้วนอยู่ในรายงานฉบับเต็ม'],
      ['h', '5. กฎหมายที่ใช้บังคับ'],
      ['p', 'ข้อกำหนดนี้อยู่ภายใต้กฎหมายไทย'],
      ['p', 'ติดต่อขออนุญาตใช้ข้อมูล: ' + mail + ' · โทรศัพท์ ' + tel]
    ],
    en: [
      ['h', '1. Copyright'],
      ['p', 'All data, tables, images and text on this Website come from the Salary Thailand Review Guide 2026/27 report, copyright of ' + co.en + ', prepared solely for the Company\'s compensation survey programme. No part may be copied, reproduced, adapted or distributed to third parties without the Company\'s prior written permission, under the Copyright Act B.E. 2537 (1994).'],
      ['h', '2. Permitted use'],
      ['ul', ['Using the data as a reference for compensation decisions within your own organization', 'Quoting limited figures in internal documents with the source "Salary Thailand Review Guide 2026/27, ' + co.en + '"']],
      ['h', '3. Prohibited use'],
      ['ul', [
        'Downloading, copying or harvesting data in bulk with automated tools',
        'Selling, publicly redistributing or commercially exploiting the data',
        'Letting others use your account or one-time codes, or sharing signed-in links',
        'Attempting to access data beyond your access level or disrupting the service'
      ]],
      ['p', 'The Company may suspend accounts without notice and reserves the right to take legal action.'],
      ['h', '4. Disclaimer'],
      ['p', 'Data on the Website comes from organizations that took part in the survey and is for reference only. The Company does not warrant that it suits every situation and is not liable for losses arising from its use. Complete data is in the full report.'],
      ['h', '5. Governing law'],
      ['p', 'These terms are governed by the laws of Thailand.'],
      ['p', 'Permission requests: ' + mail + ' · Tel. ' + tel]
    ]
  };

  return { privacy: privacy, cookies: cookies, terms: terms };
})();
