const fs = require('fs');

const fileContent = fs.readFileSync('reports.txt', 'utf-8');
const reports = fileContent.trim().split('\n');
const levels = reports.map(line => line.split(" ").map(Number));

const reportResults = [];

function isReportSafe(report) {
    let trend = null;

    for (let j = 0; j < report.length - 1; j++) {
        const currentLevel = report[j];
        const nextLevel = report[j + 1];
        const diff = nextLevel - currentLevel;

        if (Math.abs(diff) < 1 || Math.abs(diff) > 3) {
            return false;
        }

        if (trend === null) {
            trend = diff > 0 ? "ascending" : "descending";
        } else {
            const violatesTrend =
                (trend === "ascending" && diff <= 0) ||
                (trend === "descending" && diff >= 0);

            if (violatesTrend) {
                return false;
            }
        }
    }

    return true;
}

function isSafeWithOneRemoval(report) {
    if (isReportSafe(report)) return true;

    for (let i = 0; i < report.length; i++) {
        const modified = report.slice(0, i).concat(report.slice(i + 1));
        if (isReportSafe(modified)) return true;
    }

    return false;
}

for (let i = 0; i < levels.length; i++) {
    const currentReport = levels[i];
    const isSafe = isSafeWithOneRemoval(currentReport);

    reportResults.push({
        id: i + 1,
        result: isSafe ? "safe" : "unsafe"
    });
}

const safeReports = reportResults.filter((report) => report.result === "safe");

console.log(`${safeReports.length} reports are safe`);
