import fs from "fs";

const MAX_SIZE_KB = 120;

function fileChecker(filename) {
    fs.stat(filename, (err, stats) => {
        if (err) {
            console.log(err);
            return;
        }
        const sizeKB = stats.size / 1024;
        console.log(sizeKB, "KB\n");
        if (sizeKB > MAX_SIZE_KB) {
            console.log(`File Greater than ${MAX_SIZE_KB}KB`);
        } else {
            console.log(`File accepted less than ${MAX_SIZE_KB}KB`);
        }
    });
}

fileChecker("notes.txt");
