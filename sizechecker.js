import fs from "fs";

const BYTES_PER_KB = 1024;
const MAX_SIZE_KB = 120;

function bytesToKB(bytes) {
    return bytes / BYTES_PER_KB;
}

function fileChecker(filename) {
    if (typeof filename !== "string" || filename.trim() === "") {
        console.error("Error: filename must be a non-empty string.");
        return;
    }

    fs.stat(filename, (err, stats) => {
        if (err) {
            console.log(err);
            return;
        }
        if (!stats.isFile()) {
            console.error(`Error: "${filename}" is not a regular file.`);
            return;
        }
        const sizeKB = bytesToKB(stats.size);
        console.log(`${sizeKB.toFixed(2)} KB`);
        if (sizeKB > MAX_SIZE_KB) {
            console.log(`File Greater than ${MAX_SIZE_KB}KB`);
        } else {
            console.log(`File accepted less than ${MAX_SIZE_KB}KB`);
        }
    });
}

fileChecker("notes.txt");
