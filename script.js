// --- ฟังก์ชันใหม่ที่เพิ่มเข้ามา ---

/**
 * หาตัวหารร่วมมาก (ห.ร.ม.) โดยใช้ Euclidean algorithm
 * @param {number} a 
 * @param {number} b 
 * @returns {number} ค่า ห.ร.ม.
 */
function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

/**
 * แปลงค่าเรเดียน (ทศนิยม) ให้เป็นเศษส่วนของ π
 * @param {number} rad ค่ามุมในหน่วยเรเดียน
 * @returns {string} สตริงที่จัดรูปแบบเป็นเศษส่วนของ π หรือค่าทศนิยมเดิมถ้าหาเศษส่วนอย่างง่ายไม่ได้
 */
function toPiFraction(rad) {
    if (isNaN(rad)) return "Invalid Angle";
    const tolerance = 1e-9;
    const val = rad / Math.PI;

    // กรณีที่เป็น 0
    if (Math.abs(rad) < tolerance) return "0";

    // กรณีที่เป็นจำนวนเต็มของ π (เช่น π, 2π, -π)
    const roundedVal = Math.round(val);
    if (Math.abs(val - roundedVal) < tolerance) {
        if (roundedVal === 1) return "π";
        if (roundedVal === -1) return "-π";
        return `${roundedVal}π`;
    }

    // ลองหาตัวส่วนทั่วไปในตรีโกณมิติ (2, 3, 4, 6, 8, 12)
    const denominators = [2, 3, 4, 6, 8, 12];
    for (const d of denominators) {
        const n = Math.round(val * d);
        if (n === 0) continue;

        if (Math.abs(val - (n / d)) < tolerance) {
            const commonDivisor = gcd(Math.abs(n), d);
            const simpN = n / commonDivisor;
            const simpD = d / commonDivisor;

            if (simpD === 1) {
                if (simpN === 1) return "π";
                if (simpN === -1) return "-π";
                return `${simpN}π`;
            }

            const nStr = (simpN === 1) ? "" : (simpN === -1) ? "-" : simpN;
            return `${nStr}π/${simpD}`;
        }
    }

    // หากไม่พบเศษส่วนอย่างง่าย ให้คืนค่าเรเดียนแบบทศนิยม
    return `${rad.toFixed(4)} rad`;
}


// --- ส่วนของฟังก์ชันเดิมที่ปรับปรุงการแสดงผล ---

const toRad = (deg) => deg * Math.PI / 180;
const toDeg = (rad) => rad * 180 / Math.PI;

function calculate() {
    const angleDeg = document.getElementById('angle').value;
    if (angleDeg === "") {
        alert("กรุณาป้อนค่ามุม");
        return;
    }
    
    const angleRad = toRad(parseFloat(angleDeg));
    const func = document.getElementById('operation').value;
    let result;

    switch (func) {
        case 'sin': result = Math.sin(angleRad); break;
        case 'cos': result = Math.cos(angleRad); break;
        case 'tan': result = Math.tan(angleRad); break;
        case 'csc': result = 1 / Math.sin(angleRad); break;
        case 'sec': result = 1 / Math.cos(angleRad); break;
        case 'cot': result = 1 / Math.tan(angleRad); break;
        case 'sinh': result = Math.sinh(angleRad); break;
        case 'cosh': result = Math.cosh(angleRad); break;
        case 'tanh': result = Math.tanh(angleRad); break;
        default: result = "Invalid operation";
    }
    document.getElementById('result').innerText = `ผลลัพธ์: ${result.toFixed(8)}`;
}

function calculateInverse() {
    const value = document.getElementById('inverseValue').value;
    if (value === "") {
        alert("กรุณาป้อนค่า");
        return;
    }

    const numValue = parseFloat(value);
    const func = document.getElementById('inverseOperation').value;
    let resultRad;

    switch (func) {
        case 'asin': resultRad = Math.asin(numValue); break;
        case 'acos': resultRad = Math.acos(numValue); break;
        case 'atan': resultRad = Math.atan(numValue); break;
        case 'acsc': resultRad = Math.asin(1 / numValue); break;
        case 'asec': resultRad = Math.acos(1 / numValue); break;
        case 'acot': resultRad = Math.atan(1 / numValue); break;
        case 'asinh': resultRad = Math.asinh(numValue); break;
        case 'acosh': resultRad = Math.acosh(numValue); break;
        case 'atanh': resultRad = Math.atanh(numValue); break;
        default: resultRad = NaN;
    }
    
    if (isNaN(resultRad)) {
         document.getElementById('inverseResult').innerText = "ผลลัพธ์: ไม่สามารถคำนวณได้ (ค่าอยู่นอกโดเมน)";
    } else {
         // **ปรับปรุงการแสดงผล**
         document.getElementById('inverseResult').innerText = `ผลลัพธ์: ${toDeg(resultRad).toFixed(4)}°  (${toPiFraction(resultRad)})`;
    }
}

function convertUnits(){
    const value = parseFloat(document.getElementById('unitValue').value);
    if(isNaN(value)) {
        alert("กรุณาป้อนค่าตัวเลข");
        return;
    }
    
    const type = document.getElementById('conversionType').value;
    let result;
    if(type === 'degToRad'){
        const radValue = toRad(value);
        // **ปรับปรุงการแสดงผล**
        result = `${value}° = ${toPiFraction(radValue)}`;
    } else {
        result = `${value} rad = ${toDeg(value).toFixed(4)}°`;
    }
    document.getElementById('converterResult').innerText = result;
}

function calculateTriangle() {
    let a = parseFloat(document.getElementById('sideA').value);
    let b = parseFloat(document.getElementById('sideB').value);
    let c = parseFloat(document.getElementById('sideC').value);
    let A = parseFloat(document.getElementById('angleA').value);
    let B = parseFloat(document.getElementById('angleB').value);
    let C = parseFloat(document.getElementById('angleC').value);

    const sides = [a, b, c].filter(v => !isNaN(v)).length;
    const angles = [A, B, C].filter(v => !isNaN(v)).length;

    if (sides + angles < 3) {
        alert("กรุณาป้อนค่าอย่างน้อย 3 ค่า");
        return;
    }
    if (sides === 0) {
        alert("ต้องมีด้านอย่างน้อย 1 ด้านในการคำนวณสามเหลี่ยม");
        return;
    }

    if (!isNaN(A)) A = toRad(A);
    if (!isNaN(B)) B = toRad(B);
    if (!isNaN(C)) C = toRad(C);

    if (sides === 3) {
        if (a + b <= c || a + c <= b || b + c <= a) {
            alert("ความยาวด้านไม่ถูกต้อง (ไม่เป็นสามเหลี่ยม)");
            return; 
        }
        A = Math.acos((b*b + c*c - a*a) / (2*b*c));
        B = Math.acos((a*a + c*c - b*b) / (2*a*c));
        C = Math.PI - A - B;
    } 
    else if (angles === 2) {
        if (isNaN(A)) A = Math.PI - B - C;
        else if (isNaN(B)) B = Math.PI - A - C;
        else C = Math.PI - A - B;
        
        if(!isNaN(a)) {
            b = a * Math.sin(B) / Math.sin(A);
            c = a * Math.sin(C) / Math.sin(A);
        } else if (!isNaN(b)) {
            a = b * Math.sin(A) / Math.sin(B);
            c = b * Math.sin(C) / Math.sin(B);
        } else {
            a = c * Math.sin(A) / Math.sin(C);
            b = c * Math.sin(B) / Math.sin(C);
        }
    } 
    else if (sides === 2 && angles === 1) {
        if (!isNaN(a) && !isNaN(b) && !isNaN(C)) {
            c = Math.sqrt(a*a + b*b - 2*a*b*Math.cos(C));
            A = Math.asin(a * Math.sin(C) / c);
            B = Math.PI - A - C;
        } else if (!isNaN(a) && !isNaN(c) && !isNaN(B)) {
            b = Math.sqrt(a*a + c*c - 2*a*c*Math.cos(B));
            A = Math.asin(a * Math.sin(B) / b);
            C = Math.PI - A - B;
        } else if (!isNaN(b) && !isNaN(c) && !isNaN(A)) {
            a = Math.sqrt(b*b + c*c - 2*b*c*Math.cos(A));
            B = Math.asin(b * Math.sin(A) / a);
            C = Math.PI - A - B;
        }
        else if (!isNaN(a) && !isNaN(b) && !isNaN(A)) {
            const sinB = b * Math.sin(A) / a;
            if (sinB > 1.00000001) { alert("ไม่สามารถสร้างสามเหลี่ยมได้ (No solution)"); return; }
            B = Math.asin(sinB > 1 ? 1 : sinB);
            C = Math.PI - A - B;
            c = a * Math.sin(C) / Math.sin(A);
        }
         else if (!isNaN(b) && !isNaN(c) && !isNaN(B)) {
            const sinC = c * Math.sin(B) / b;
            if (sinC > 1.00000001) { alert("ไม่สามารถสร้างสามเหลี่ยมได้ (No solution)"); return; }
            C = Math.asin(sinC > 1 ? 1 : sinC);
            A = Math.PI - B - C;
            a = b * Math.sin(A) / Math.sin(B);
        } else if (!isNaN(a) && !isNaN(c) && !isNaN(C)) {
            const sinA = a * Math.sin(C) / c;
            if (sinA > 1.00000001) { alert("ไม่สามารถสร้างสามเหลี่ยมได้ (No solution)"); return; }
            A = Math.asin(sinA > 1 ? 1 : sinA);
            B = Math.PI - A - C;
            b = c * Math.sin(B) / Math.sin(C);
        }
    }

    document.getElementById('sideA').value = a.toFixed(4);
    document.getElementById('sideB').value = b.toFixed(4);
    document.getElementById('sideC').value = c.toFixed(4);
    document.getElementById('angleA').value = toDeg(A).toFixed(4);
    document.getElementById('angleB').value = toDeg(B).toFixed(4);
    document.getElementById('angleC').value = toDeg(C).toFixed(4);

    const perimeter = a + b + c;
    const s = perimeter / 2;
    const area = Math.sqrt(s * (s-a) * (s-b) * (s-c));

    const resultDiv = document.getElementById('triangleResult');
    // **ปรับปรุงการแสดงผล**
    resultDiv.innerHTML = `
        <strong>ผลลัพธ์ทั้งหมดของสามเหลี่ยม:</strong>
        <ul>
            <li><b>มุม A:</b> ${toDeg(A).toFixed(4)}° (${toPiFraction(A)})</li>
            <li><b>มุม B:</b> ${toDeg(B).toFixed(4)}° (${toPiFraction(B)})</li>
            <li><b>มุม C:</b> ${toDeg(C).toFixed(4)}° (${toPiFraction(C)})</li>
            <li><b>ด้าน a:</b> ${a.toFixed(4)}</li>
            <li><b>ด้าน b:</b> ${b.toFixed(4)}</li>
            <li><b>ด้าน c:</b> ${c.toFixed(4)}</li>
            <li><b>เส้นรอบรูป:</b> ${perimeter.toFixed(4)}</li>
            <li><b>พื้นที่:</b> ${area.toFixed(4)}</li>
        </ul>
    `;
}
function Aofkub(){
    alert("ขอบคุณที่ใช้แอพ ตรีโกณของเรา! หากมีข้อเสนอแนะหรือคำถามเพิ่มเติม สามารถติดต่อได้ที่")
}
