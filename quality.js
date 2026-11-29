const scoreFile = document.getElementById("qualityFile");
const scores = document.getElementById("qualityScores");
const misses = document.getElementById("qualityMisses");

scoreFile.addEventListener("change", async () => {
    const file = scoreFile.files[0];
    misses.replaceChildren();
    if (!file) {
        scores.textContent = "ยังไม่มีผลทดสอบ";
        return;
    }
    scores.textContent = "กำลังอ่านผลตรวจ…";
    scoreFile.disabled = true;
    const isIdList = value => Array.isArray(value) && value.every(id => typeof id === "string" && id.trim());
    try {
        const cases = JSON.parse(await file.text());
        if (!Array.isArray(cases) || !cases.length) throw new Error("Invalid cases");
        let correct = 0;
        const recalls = [];
        for (const row of cases) {
            if (!row || typeof row.question !== "string" || !row.question.trim() || typeof row.correct !== "boolean") throw new Error("Invalid case");
            correct += Number(row.correct);
            const errors = row.correct ? [] : ["คำตอบผิด"];
            if (row.expected !== undefined || row.retrieved !== undefined) {
                if (!isIdList(row.expected) || !row.expected.length || !isIdList(row.retrieved)) throw new Error("Invalid retrieval labels");
                const expected = [...new Set(row.expected)];
                const topFive = new Set(row.retrieved.slice(0, 5));
                const missing = expected.filter(id => !topFive.has(id));
                recalls.push((expected.length - missing.length) / expected.length);
                if (missing.length) errors.push("เอกสารที่ไม่พบใน 5 อันดับแรก " + missing.join(", "));
            }
            if (row.unreadable !== undefined) {
                if (!isIdList(row.unreadable)) throw new Error("Invalid document annotations");
                if (row.unreadable.length) errors.push("เอกสารที่อ่านไม่ครบ " + row.unreadable.join(", "));
            }
            if (errors.length) {
                const item = document.createElement("li");
                item.textContent = row.question + " — " + errors.join(" / ");
                misses.append(item);
            }
        }
        const percent = value => new Intl.NumberFormat("th-TH", { style: "percent", maximumFractionDigits: 1 }).format(value);
        const recall = recalls.length
            ? percent(recalls.reduce((sum, value) => sum + value, 0) / recalls.length) + " (" + recalls.length + " ข้อ)"
            : "ยังไม่มีข้อที่วัด";
        scores.textContent = "Answer accuracy " + percent(correct / cases.length) + " (" + correct + "/" + cases.length + " ข้อ) · Recall@5 " + recall;
    } catch {
        misses.replaceChildren();
        scores.textContent = "อ่านผลตรวจไม่ได้ ตรวจรูปแบบไฟล์ JSON แล้วเลือกใหม่";
    } finally {
        scoreFile.disabled = false;
    }
});
