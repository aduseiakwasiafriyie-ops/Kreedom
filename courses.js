// Level 400 courses, times and venues.
// Source: Koforidua Technical University, 1st semester regular teaching timetable, 2026/2027.
// Each line is one course. To change a time, venue or lecturer, edit that line and save.
// "days" use full day names, times are 24-hour (HH:MM). "project": true means project/internship (no fixed class).
export const LEVEL = "400";
export const SEMESTER = "First Semester 2026/2027";
export const COURSES = {
 "B.Tech Accountancy": [
  {"key": "BACT403", "code": "BACT 403", "title": "Oil and Gas Accounting", "lecturer": "Dr. Eic Kofi Boadi", "sessions": [{"days": ["Monday"], "start": "06:00", "end": "09:00", "venue": "SGS F4"}], "project": false},
  {"key": "BACT407", "code": "BACT 407", "title": "Business Research Methods", "lecturer": "Mr. Francis Baidoo", "sessions": [{"days": ["Monday"], "start": "11:00", "end": "14:00", "venue": "SGS F4"}], "project": false},
  {"key": "BACT409", "code": "BACT 409", "title": "Strategic Management", "lecturer": "Dr. Frank Nana Otoo", "sessions": [{"days": ["Monday"], "start": "17:00", "end": "20:00", "venue": "SGS F4"}], "project": false},
  {"key": "BACT411", "code": "BACT 411", "title": "Fundamentals of Business Analytics", "lecturer": "Dr. Victor Curtis Lartey", "sessions": [{"days": ["Wednesday"], "start": "06:00", "end": "09:00", "venue": "SGS F4"}], "project": false},
  {"key": "BACT401", "code": "BACT 401", "title": "Corporate Reporting II", "lecturer": "Mr. Mawutorwu Doe", "sessions": [{"days": ["Wednesday"], "start": "11:00", "end": "14:00", "venue": "SGS F4"}], "project": false}
 ],
 "B.Tech Automotive Engineering": [
  {"key": "AME487", "code": "AME 487", "title": "Vehicle Dynamics", "lecturer": "Mr. James Oteng", "sessions": [{"days": ["Monday"], "start": "09:00", "end": "12:00", "venue": "FE 223/224"}], "project": false},
  {"key": "AME481", "code": "AME 481", "title": "Automotive Control", "lecturer": "Dr. Gabriel Kofi Osei", "sessions": [{"days": ["Monday"], "start": "17:00", "end": "20:00", "venue": "FE 223/224"}], "project": false},
  {"key": "AME485", "code": "AME 485", "title": "Automotive Component Design", "lecturer": "Mr. Felix Quarshigah", "sessions": [{"days": ["Wednesday"], "start": "14:00", "end": "20:00", "venue": "FE 225/226"}], "project": false},
  {"key": "LAN485", "code": "LAN 485", "title": "Law of Business & Carriage", "lecturer": "Mrs. Dorothy Mamphey-Otibo", "sessions": [{"days": ["Thursday"], "start": "15:00", "end": "17:00", "venue": "FE 225/226"}], "project": false}
 ],
 "B.Tech Biomedical Engineering": [
  {"key": "BME409", "code": "BME 409", "title": "Biomedical Laser Instrumentation", "lecturer": "Mr. Samuel Tsiboa Assumang", "sessions": [{"days": ["Tuesday"], "start": "09:00", "end": "12:00", "venue": "SGS S3"}], "project": false},
  {"key": "BME411", "code": "BME 411", "title": "Telemedicine and Archival Communication Systems", "lecturer": "Mr. David Anderson Ebo", "sessions": [{"days": ["Tuesday"], "start": "17:00", "end": "20:00", "venue": "SGS S3"}], "project": false},
  {"key": "BME407", "code": "BME 407", "title": "Virtual Instrumentation Design for Medical Systems LAB", "lecturer": "Ms. Perpetual Seyram Dzivor", "sessions": [{"days": ["Thursday"], "start": "16:00", "end": "18:00", "venue": "Biomedical Lab"}], "project": false},
  {"key": "BME401", "code": "BME 401", "title": "Biomedical Control Systems", "lecturer": "Mr. Kwadwo Owusu-Ansah", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "09:00", "venue": "SGS S3"}], "project": false},
  {"key": "BME405", "code": "BME 405", "title": "Virtual Instrumentation Design for Medical Systems", "lecturer": "Mr. David Anderson Ebo", "sessions": [{"days": ["Friday"], "start": "12:00", "end": "15:00", "venue": "SGS S3"}], "project": false}
 ],
 "B.Tech Building Technology (BST)": [
  {"key": "QSCP403", "code": "QSCP 403", "title": "Measurement of Building Service Works", "lecturer": "Mr. Michael Mayebi", "sessions": [{"days": ["Monday"], "start": "06:00", "end": "09:00", "venue": "AS 108"}], "project": false},
  {"key": "BSE403", "code": "BSE 403", "title": "Hot Water and Heating Systems", "lecturer": "Mr. Prince Yeboah", "sessions": [{"days": ["Monday"], "start": "09:00", "end": "12:00", "venue": "AS 110"}], "project": false},
  {"key": "BSE407", "code": "BSE 407", "title": "Drainage Systems in Building", "lecturer": "Mr. Prince Yeboah", "sessions": [{"days": ["Monday"], "start": "17:00", "end": "20:00", "venue": "AS 110"}], "project": false},
  {"key": "BSE409", "code": "BSE 409", "title": "Fire Fundamentals", "lecturer": "Mr. Prince Yeboah", "sessions": [{"days": ["Tuesday"], "start": "09:00", "end": "12:00", "venue": "AS 110"}], "project": false},
  {"key": "BSE401", "code": "BSE 401", "title": "Building Performance Diagnosis and Management", "lecturer": "Dr. Emmanuel Frempong Jnr", "sessions": [{"days": ["Tuesday"], "start": "14:00", "end": "17:00", "venue": "AS 110"}], "project": false},
  {"key": "BTC403", "code": "BTC 403", "title": "Integrated Project", "lecturer": "Dr. Emmanuel Frempong Jnr", "sessions": [{"days": ["Tuesday"], "start": "18:00", "end": "20:00", "venue": "FBMS Theatre"}], "project": false},
  {"key": "BSE411", "code": "BSE 411", "title": "Engineering Experimental Design", "lecturer": "Dr. King Solomon Akorli", "sessions": [{"days": ["Wednesday"], "start": "06:00", "end": "09:00", "venue": "AS 110"}], "project": false},
  {"key": "BSE405", "code": "BSE 405", "title": "Acoustics Engineering", "lecturer": "Mr. Evans Arhin", "sessions": [{"days": ["Wednesday"], "start": "11:00", "end": "14:00", "venue": "AS 110"}], "project": false},
  {"key": "BTC401", "code": "BTC 401", "title": "Technical Report Writing", "lecturer": "Mr. Edmund Obiri-Yeboah", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "08:00", "venue": "FBMS Theatre"}], "project": false}
 ],
 "B.Tech Building Technology (CTM)": [
  {"key": "CTM403", "code": "CTM 403", "title": "Introduction to RS and GIS in Construction", "lecturer": "Mr. Ishmael Bekoe", "sessions": [{"days": ["Monday"], "start": "10:00", "end": "12:00", "venue": "FBNE COMP. LAB"}], "project": false},
  {"key": "CTM401", "code": "CTM 401", "title": "Introduction to Mechanisation in Construction", "lecturer": "Dr. Emmanuel Frempong Jnr", "sessions": [{"days": ["Tuesday"], "start": "09:00", "end": "12:00", "venue": "SGS F3"}], "project": false},
  {"key": "QSCP401", "code": "QSCP 401", "title": "Project Cost Management", "lecturer": "Dr. Richard Kadan", "sessions": [{"days": ["Tuesday"], "start": "15:00", "end": "17:00", "venue": "SGS F3"}], "project": false},
  {"key": "BTC403", "code": "BTC 403", "title": "Integrated Project", "lecturer": "Dr. Emmanuel Frempong Jnr", "sessions": [{"days": ["Tuesday"], "start": "18:00", "end": "20:00", "venue": "FBMS Theatre"}], "project": false},
  {"key": "CTM407", "code": "CTM 407", "title": "Building Maintenance", "lecturer": "Ms. Abigail Arthur", "sessions": [{"days": ["Wednesday"], "start": "09:00", "end": "11:00", "venue": "SGS F3"}], "project": false},
  {"key": "CTM405", "code": "CTM 405", "title": "Construction Productivity and Quality Management", "lecturer": "Dr. John Cobbina", "sessions": [{"days": ["Wednesday"], "start": "11:00", "end": "13:00", "venue": "SGS F3"}], "project": false},
  {"key": "BTC401", "code": "BTC 401", "title": "Technical Report Writing", "lecturer": "Mr. Edmund Obiri-Yeboah", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "08:00", "venue": "FBMS Theatre"}], "project": false}
 ],
 "B.Tech Building Technology (QSCP)": [
  {"key": "QSCP403", "code": "QSCP 403", "title": "Measurement of Building Service Works", "lecturer": "Mr. Michael Mayebi", "sessions": [{"days": ["Monday"], "start": "06:00", "end": "09:00", "venue": "AS 108"}], "project": false},
  {"key": "QSCP405", "code": "QSCP 405", "title": "Project Feasibility Analysis and Valuation", "lecturer": "Dr. Simon O. Ametepey", "sessions": [{"days": ["Monday"], "start": "12:00", "end": "15:00", "venue": "AS 108"}], "project": false},
  {"key": "QSCP401", "code": "QSCP 401", "title": "Project Cost Management", "lecturer": "Dr. Richard Kadan", "sessions": [{"days": ["Tuesday"], "start": "15:00", "end": "17:00", "venue": "SGS F3"}], "project": false},
  {"key": "BTC403", "code": "BTC 403", "title": "Integrated Project", "lecturer": "Dr. Emmanuel Frempong Jnr", "sessions": [{"days": ["Tuesday"], "start": "18:00", "end": "20:00", "venue": "FBMS Theatre"}], "project": false},
  {"key": "CTM407", "code": "CTM 407", "title": "Building Maintenance", "lecturer": "Ms. Abigail Arthur", "sessions": [{"days": ["Wednesday"], "start": "09:00", "end": "11:00", "venue": "SGS F3"}], "project": false},
  {"key": "CTM405", "code": "CTM 405", "title": "Construction Productivity and Quality Management", "lecturer": "Dr. John Cobbina", "sessions": [{"days": ["Wednesday"], "start": "11:00", "end": "13:00", "venue": "SGS F3"}], "project": false},
  {"key": "BTC401", "code": "BTC 401", "title": "Technical Report Writing", "lecturer": "Mr. Edmund Obiri-Yeboah", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "08:00", "venue": "FBMS Theatre"}], "project": false}
 ],
 "B.Tech Building Technology (Real Estate)": [
  {"key": "REM411", "code": "REM 411", "title": "Estate Management", "lecturer": "Mrs. Miriam Dzifa Demanya-Tetteh", "sessions": [{"days": ["Monday"], "start": "17:00", "end": "20:00", "venue": "AS 108"}], "project": false},
  {"key": "REM409", "code": "REM 409", "title": "Customary Land Law", "lecturer": "Dr. Rexford Asianoah", "sessions": [{"days": ["Tuesday"], "start": "09:00", "end": "12:00", "venue": "AS 108"}], "project": false},
  {"key": "REM403", "code": "REM 403", "title": "Corporate Finance", "lecturer": "Prof. Eugene", "sessions": [{"days": ["Tuesday"], "start": "15:00", "end": "17:00", "venue": "AS 108"}], "project": false},
  {"key": "BTC403", "code": "BTC 403", "title": "Integrated Project", "lecturer": "Dr. Emmanuel Frempong Jnr", "sessions": [{"days": ["Tuesday"], "start": "18:00", "end": "20:00", "venue": "FBMS Theatre"}], "project": false},
  {"key": "REM401", "code": "REM 401", "title": "Real Estate Taxation and Statutory", "lecturer": "Dr. Rexford Asianoah", "sessions": [{"days": ["Wednesday"], "start": "09:00", "end": "12:00", "venue": "AS 108"}], "project": false},
  {"key": "REM403B", "code": "REM 403", "title": "Environmental Management and Development", "lecturer": "Mr. Alfred Awuah", "sessions": [{"days": ["Thursday"], "start": "09:00", "end": "12:00", "venue": "AS 108"}], "project": false},
  {"key": "REM407", "code": "REM 407", "title": "Advanced Valuation", "lecturer": "Mrs. Miriam Dzifa Demanya-Tetteh", "sessions": [{"days": ["Thursday"], "start": "17:00", "end": "20:00", "venue": "AS 108"}], "project": false},
  {"key": "BTC401", "code": "BTC 401", "title": "Technical Report Writing", "lecturer": "Mr. Edmund Obiri-Yeboah", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "08:00", "venue": "FBMS Theatre"}], "project": false}
 ],
 "B.Tech Civil Engineering": [
  {"key": "CEB415", "code": "CEB 415", "title": "Civil Engineering Design", "lecturer": "Marcos Aboagye / Eric Sackey", "sessions": [{"days": ["Tuesday"], "start": "06:00", "end": "09:00", "venue": "SGS F2"}], "project": false},
  {"key": "CEB413", "code": "CEB 413", "title": "Estimation of Civil Engineering Works", "lecturer": "Dr. Alexander Fordjour", "sessions": [{"days": ["Tuesday"], "start": "12:00", "end": "14:00", "venue": "SGS F2"}], "project": false},
  {"key": "CEB403", "code": "CEB 403", "title": "Geotechnical Engineering II", "lecturer": "Dr. Augustine Lawer Korli", "sessions": [{"days": ["Tuesday"], "start": "17:00", "end": "20:00", "venue": "SGS F2"}], "project": false},
  {"key": "CEB405", "code": "CEB 405", "title": "Environmental Quality Engineering II", "lecturer": "Dr. Frank Owusu Adjei", "sessions": [{"days": ["Wednesday"], "start": "06:00", "end": "09:00", "venue": "SGS F2"}], "project": false},
  {"key": "CEB407", "code": "CEB 407", "title": "Water Resources Engineering", "lecturer": "Prof. Samuel Anim Ofosu", "sessions": [{"days": ["Wednesday"], "start": "12:00", "end": "15:00", "venue": "SGS F2"}], "project": false},
  {"key": "ETP417", "code": "ETP 417", "title": "Entrepreneurship", "lecturer": "General Studies", "sessions": [{"days": ["Wednesday"], "start": "18:00", "end": "20:00", "venue": "SGS F2"}], "project": false},
  {"key": "CEB409", "code": "CEB 409", "title": "Highway Engineering II", "lecturer": "Mr. Kwame A.O. Agyekum", "sessions": [{"days": ["Thursday"], "start": "06:00", "end": "09:00", "venue": "SGS F2"}], "project": false},
  {"key": "CEB411", "code": "CEB 411", "title": "Application of GIS to Civil Engineering", "lecturer": "Prof. Clement Nyamekye", "sessions": [{"days": ["Thursday"], "start": "12:00", "end": "15:00", "venue": "FBNE COMP. LAB"}], "project": false},
  {"key": "CEB401", "code": "CEB 401", "title": "Structural Engineering", "lecturer": "Mr. Michael Okine", "sessions": [{"days": ["Thursday"], "start": "17:00", "end": "20:00", "venue": "SGS F2"}], "project": false}
 ],
 "B.Tech Electrical & Electronics Engineering": [
  {"key": "BEEE401", "code": "BEEE 401", "title": "Project Work I", "lecturer": "", "sessions": [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "start": "06:00", "end": "20:00", "venue": ""}], "project": true},
  {"key": "BEEE403", "code": "BEEE 403", "title": "Industrial Attachment (Internship)", "lecturer": "", "sessions": [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "start": "06:00", "end": "20:00", "venue": ""}], "project": true}
 ],
 "B.Tech Energy Systems Engineering": [
  {"key": "RENE455", "code": "RENE 455", "title": "CAD/CAE", "lecturer": "Mr. Joshua Hayford Nyarko", "sessions": [{"days": ["Monday"], "start": "06:00", "end": "08:00", "venue": "Amatrol Lab"}], "project": false},
  {"key": "RENE451", "code": "RENE 451", "title": "Energy Management", "lecturer": "Dr. Kofi Nyarko Ampaw", "sessions": [{"days": ["Monday"], "start": "09:00", "end": "12:00", "venue": "AD 204"}], "project": false},
  {"key": "RENE453", "code": "RENE 453", "title": "Renewable Energy Economics", "lecturer": "Mr. Isaac Kwasi Yankey", "sessions": [{"days": ["Monday"], "start": "15:00", "end": "18:00", "venue": "AD 204"}], "project": false},
  {"key": "RENE459", "code": "RENE 459", "title": "Renewable Energy System Design and Simulations", "lecturer": "Prof. Divine Atsu / Mr. Emmanuel Okoh Agyemang / Mr. Isaac Kwasi Yankey", "sessions": [{"days": ["Tuesday"], "start": "12:00", "end": "15:00", "venue": "AD 204"}], "project": false},
  {"key": "ETP151", "code": "ETP 151", "title": "Entrepreneurship and Small Business Management", "lecturer": "Prof. Eugene Okyere Kwakye", "sessions": [{"days": ["Wednesday"], "start": "12:00", "end": "15:00", "venue": "AD 203"}], "project": false},
  {"key": "LAN151", "code": "LAN 151", "title": "Law of Business & Carriage", "lecturer": "Mrs. Dorothy Mamphey-Otibo", "sessions": [{"days": ["Thursday"], "start": "15:00", "end": "17:00", "venue": "FE 225/226"}], "project": false}
 ],
 "B.Tech Environmental Management Technology": [
  {"key": "ENMT401", "code": "ENMT 401", "title": "Internship", "lecturer": "", "sessions": [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "start": "06:00", "end": "20:00", "venue": ""}], "project": true},
  {"key": "ENMT403", "code": "ENMT 403", "title": "Project I", "lecturer": "", "sessions": [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "start": "06:00", "end": "20:00", "venue": ""}], "project": true}
 ],
 "B.Tech Fashion & Textile": [
  {"key": "BFT409", "code": "BFT 409", "title": "Beauty Culture", "lecturer": "Dr. Dymphna Bakker-Edoh", "sessions": [{"days": ["Monday"], "start": "09:00", "end": "12:00", "venue": "SGS LR 3"}], "project": false},
  {"key": "BFT401", "code": "BFT 401", "title": "Collection and Sampling (Pattern Development)", "lecturer": "Ms. Rose Dogbey", "sessions": [{"days": ["Monday"], "start": "15:00", "end": "18:00", "venue": "SGS LR 3"}], "project": false},
  {"key": "BFT403", "code": "BFT 403", "title": "Collection Production (Toiling)", "lecturer": "Ms. Rose Dogbey", "sessions": [{"days": ["Tuesday"], "start": "06:00", "end": "09:00", "venue": "SGS LR 2"}], "project": false},
  {"key": "BFT405", "code": "BFT 405", "title": "Advance Millinery and Accessories", "lecturer": "Dr. Dymphna Bakker-Edoh", "sessions": [{"days": ["Tuesday"], "start": "12:00", "end": "15:00", "venue": "SGS LR 3"}], "project": false},
  {"key": "BFT407", "code": "BFT 407", "title": "Textiles Printing", "lecturer": "", "sessions": [{"days": ["Thursday"], "start": "09:00", "end": "12:00", "venue": "SGS F2"}], "project": false}
 ],
 "B.Tech Food Technology": [
  {"key": "BFT400", "code": "BFT 400", "title": "Project Work & Seminar", "lecturer": "Dr. Gladys Apreh Siaw", "sessions": [{"days": ["Monday", "Tuesday", "Thursday", "Friday"], "start": "06:00", "end": "20:00", "venue": ""}], "project": true},
  {"key": "BFT401", "code": "BFT 401", "title": "Internship", "lecturer": "Dr. Gladys Apreh Siaw", "sessions": [{"days": ["Monday", "Tuesday", "Thursday", "Friday"], "start": "06:00", "end": "20:00", "venue": ""}], "project": true}
 ],
 "B.Tech Integrated Development Planning": [
  {"key": "PLC459", "code": "PLC 459", "title": "Development Financing and Administration", "lecturer": "Dr. Clement Mintah", "sessions": [{"days": ["Monday"], "start": "06:00", "end": "09:00", "venue": "AS 110"}], "project": false},
  {"key": "PLC453", "code": "PLC 453", "title": "Seminar VII", "lecturer": "Ishmael Bekoe / Dr. Clement Mintah", "sessions": [{"days": ["Monday"], "start": "14:00", "end": "20:00", "venue": "FBNE COMP. LAB"}], "project": false},
  {"key": "PLC460", "code": "PLC 460", "title": "Urban Planning Design", "lecturer": "Ishmael Bekoe", "sessions": [{"days": ["Tuesday"], "start": "06:00", "end": "09:00", "venue": "AS 110"}], "project": false},
  {"key": "PLC457", "code": "PLC 457", "title": "Project Planning and Analysis", "lecturer": "Dr. Clement Mintah", "sessions": [{"days": ["Tuesday"], "start": "17:00", "end": "20:00", "venue": "AS 110"}], "project": false},
  {"key": "PLC461", "code": "PLC 461", "title": "Transportation Planning", "lecturer": "Ishmael Bekoe", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "09:00", "venue": "AS 110"}], "project": false},
  {"key": "PLC451", "code": "PLC 451", "title": "Planning Theory", "lecturer": "Prof. Samuel Kwoffie", "sessions": [{"days": ["Friday"], "start": "12:00", "end": "15:00", "venue": "AS 110"}], "project": false}
 ],
 "B.Tech Marketing": [
  {"key": "BTM407", "code": "BTM 407", "title": "Marketing Research", "lecturer": "Dr. Joseph Frempong", "sessions": [{"days": ["Monday"], "start": "14:00", "end": "17:00", "venue": "FE 227/228"}], "project": false},
  {"key": "BTM409", "code": "BTM 409", "title": "Management Information for Marketing", "lecturer": "Prof. Edward Markwei Martey", "sessions": [{"days": ["Tuesday"], "start": "06:00", "end": "09:00", "venue": "FE 325/326"}], "project": false},
  {"key": "BTM401", "code": "BTM 401", "title": "Global Marketing", "lecturer": "Dr. Dennis Owusu Amofah", "sessions": [{"days": ["Tuesday"], "start": "12:00", "end": "15:00", "venue": "FE 325/326"}], "project": false},
  {"key": "BTM305", "code": "BTM 305", "title": "ICT for Business", "lecturer": "Mr. Franklin A. Degadzor", "sessions": [{"days": ["Wednesday"], "start": "09:00", "end": "11:00", "venue": "FE 227/228"}], "project": false},
  {"key": "BTM411", "code": "BTM 411", "title": "Project Management", "lecturer": "Mr. Isaac Tornyi", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "09:00", "venue": "FE 227/228"}], "project": false},
  {"key": "BTM403", "code": "BTM 403", "title": "Strategic Management", "lecturer": "Dr. Samuel K. Ayittah", "sessions": [{"days": ["Friday"], "start": "11:00", "end": "14:00", "venue": "FE 225/226"}], "project": false},
  {"key": "BTM405", "code": "BTM 405", "title": "Hospitality and Tourism Marketing", "lecturer": "Dr. George Aboagye Agyeman", "sessions": [{"days": ["Friday"], "start": "15:00", "end": "18:00", "venue": "FE 227/228"}], "project": false}
 ],
 "B.Tech Mechatronics": [
  {"key": "MTR455", "code": "MTR 455", "title": "Computer Network Communication", "lecturer": "Mr. Derrick Attoh Tettey", "sessions": [{"days": ["Monday"], "start": "08:00", "end": "11:00", "venue": "FOE COMP. LAB"}], "project": false},
  {"key": "MTR453", "code": "MTR 453", "title": "Systems Design Engineering", "lecturer": "Obed Doku", "sessions": [{"days": ["Monday"], "start": "12:00", "end": "15:00", "venue": "AS 103"}], "project": false},
  {"key": "MTR451", "code": "MTR 451", "title": "Lighting Systems Engineering II", "lecturer": "Dr. Francis Otuboah", "sessions": [{"days": ["Monday"], "start": "17:00", "end": "20:00", "venue": "AS 103"}], "project": false},
  {"key": "MTR479", "code": "MTR 479", "title": "Global Production Engineering II", "lecturer": "Richard Mensah", "sessions": [{"days": ["Tuesday"], "start": "06:00", "end": "09:00", "venue": "AS 103"}], "project": false}
 ],
 "B.Tech Medical Laboratory Technology": [
  {"key": "MLS409", "code": "MLS 409", "title": "Chemical Pathology IV", "lecturer": "Dr. Samuel Ametepe", "sessions": [{"days": ["Monday"], "start": "09:00", "end": "11:00", "venue": "CCB 301"}], "project": false},
  {"key": "MLS417", "code": "MLS 417", "title": "Health Law and Ethics", "lecturer": "Seth Tenkorang Boateng", "sessions": [{"days": ["Monday"], "start": "14:00", "end": "17:00", "venue": "CCB 301"}], "project": false},
  {"key": "MLS401", "code": "MLS 401", "title": "Microbiology VII (Virology)", "lecturer": "Mr. Aaron Siaw Kwakye", "sessions": [{"days": ["Monday"], "start": "18:00", "end": "20:00", "venue": "CCB 302"}], "project": false},
  {"key": "MLS413", "code": "MLS 413", "title": "Haematology IV", "lecturer": "Dr. Francis Abeku Ussher", "sessions": [{"days": ["Tuesday"], "start": "13:00", "end": "15:00", "venue": "CCB 301"}], "project": false},
  {"key": "MLS405", "code": "MLS 405", "title": "Histopathology III", "lecturer": "Dr. Augustine Badu", "sessions": [{"days": ["Tuesday"], "start": "15:00", "end": "17:00", "venue": "CCB 301"}], "project": false},
  {"key": "MLS401P", "code": "MLS 401", "title": "Microbiology VII (Virology) Practical", "lecturer": "Mr. Aaron Siaw Kwakye", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "20:00", "venue": "Laboratory"}], "project": false},
  {"key": "MLS407P", "code": "MLS 407", "title": "Histopathology III Practical", "lecturer": "Dr. Augustine Badu", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "20:00", "venue": "Laboratory"}], "project": false},
  {"key": "MLS411P", "code": "MLS 411", "title": "Chemical Pathology IV Practical", "lecturer": "Dr. Samuel Ametepe", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "20:00", "venue": "Laboratory"}], "project": false},
  {"key": "MLS415P", "code": "MLS 415", "title": "Haematology Practical IV", "lecturer": "Dr. Francis Abeku Ussher", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "20:00", "venue": "Laboratory"}], "project": false}
 ],
 "B.Tech Procurement & Supply Science": [
  {"key": "BPS405", "code": "BPS 405", "title": "Contract Management and Administration", "lecturer": "Dr. Thomas Akrofi", "sessions": [{"days": ["Thursday"], "start": "13:00", "end": "16:00", "venue": "CCB 101"}], "project": false},
  {"key": "BPS407", "code": "BPS 407", "title": "Operation Management", "lecturer": "Dr. Dennis Amoako", "sessions": [{"days": ["Thursday"], "start": "17:00", "end": "20:00", "venue": "CCB 101"}], "project": false},
  {"key": "BPS403", "code": "BPS 403", "title": "Risk Management and Supply Chain Vulnerability", "lecturer": "Frank K. Takyi", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "09:00", "venue": "CCB 101"}], "project": false},
  {"key": "BPS401", "code": "BPS 401", "title": "E-Supply Chain Management", "lecturer": "Godfred O. Bempah", "sessions": [{"days": ["Friday"], "start": "12:00", "end": "15:00", "venue": "CCB 101"}], "project": false}
 ],
 "B.Tech Telecommunication Engineering": [
  {"key": "BTEL403", "code": "BTEL 403", "title": "Wireless and Mobile Communication", "lecturer": "Dr. Shaddrack Y. Nusenu", "sessions": [{"days": ["Monday"], "start": "06:00", "end": "09:00", "venue": "AS 105"}], "project": false},
  {"key": "BTEL413", "code": "BTEL 413", "title": "Microprocessors and Microcontrollers", "lecturer": "Dr. Patrick A. Agbemabiese", "sessions": [{"days": ["Monday"], "start": "17:00", "end": "20:00", "venue": "AS 105"}], "project": false},
  {"key": "BTEL405", "code": "BTEL 405", "title": "Satellite Communications", "lecturer": "Dr. Shaddrack Y. Nusenu", "sessions": [{"days": ["Wednesday"], "start": "06:00", "end": "09:00", "venue": "AS 105"}], "project": false},
  {"key": "BTEL417", "code": "BTEL 417", "title": "Engineering Profession and Ethics", "lecturer": "Dr. Shaddrack Y. Nusenu", "sessions": [{"days": ["Wednesday"], "start": "15:00", "end": "17:00", "venue": "AS 105"}], "project": false}
 ],
 "BSc Public Administration": [
  {"key": "BPA403", "code": "BPA 403", "title": "Public Sector Financial Management", "lecturer": "Dr. Victor Curtis Lartey", "sessions": [{"days": ["Tuesday"], "start": "06:00", "end": "09:00", "venue": "BM 210"}], "project": false},
  {"key": "BPA407", "code": "BPA 407", "title": "Quantitative Methods", "lecturer": "Prof. Enock Minta Ampaw", "sessions": [{"days": ["Tuesday"], "start": "12:00", "end": "15:00", "venue": "BM 210"}], "project": false},
  {"key": "BPA405", "code": "BPA 405", "title": "Operation Management", "lecturer": "Dr. Frank Nana Otoo", "sessions": [{"days": ["Tuesday"], "start": "17:00", "end": "20:00", "venue": "BM 210"}], "project": false},
  {"key": "BPA401", "code": "BPA 401", "title": "Local Government Administration", "lecturer": "Rev. Dr. Samuel Okae Adjei", "sessions": [{"days": ["Wednesday"], "start": "09:00", "end": "12:00", "venue": "BM 210"}], "project": false},
  {"key": "BPA409", "code": "BPA 409", "title": "Compulsory Issues in Public Administration", "lecturer": "Mr. Jude T. Adjoe", "sessions": [{"days": ["Wednesday"], "start": "14:00", "end": "17:00", "venue": "BM 210"}], "project": false}
 ],
 "Graphic Design": [
  {"key": "BGD409", "code": "BGD 409", "title": "Corporate Branding", "lecturer": "Mr. Justice Koranteng", "sessions": [{"days": ["Tuesday"], "start": "09:00", "end": "12:00", "venue": "SGS F2"}], "project": false},
  {"key": "BGD413", "code": "BGD 413", "title": "Print Finishing and Quality Control", "lecturer": "Dr. Elizabeth Ampomah Nyarko", "sessions": [{"days": ["Tuesday"], "start": "14:00", "end": "16:00", "venue": "SGS F2"}], "project": false},
  {"key": "BGD401", "code": "BGD 401", "title": "Seminar in Graphics", "lecturer": "Mr. Richard Asiedu", "sessions": [{"days": ["Thursday"], "start": "12:00", "end": "14:00", "venue": "SGS F3"}], "project": false},
  {"key": "BGD407", "code": "BGD 407", "title": "2D Animation", "lecturer": "Mr. Richard Asiedu", "sessions": [{"days": ["Thursday"], "start": "15:00", "end": "18:00", "venue": "FBNE COMP. LAB"}], "project": false},
  {"key": "BGD405", "code": "BGD 405", "title": "Trends in Environmental Graphic Design", "lecturer": "Dr. Elizabeth Ampomah Nyarko", "sessions": [{"days": ["Friday"], "start": "06:00", "end": "09:00", "venue": "SGS F2"}], "project": false},
  {"key": "BGD411", "code": "BGD 411", "title": "Media Planning and Direct Mail Advertising", "lecturer": "Mr. Richard Asiedu", "sessions": [{"days": ["Friday"], "start": "12:00", "end": "15:00", "venue": "SGS F2"}], "project": false},
  {"key": "BGD403", "code": "BGD 403", "title": "Digital Printing Technology", "lecturer": "Mr. Justice Koranteng", "sessions": [{"days": ["Friday"], "start": "16:00", "end": "18:00", "venue": "SGS F2"}], "project": false}
 ]
};
