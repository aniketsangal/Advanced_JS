import fs from "fs/promises";

const BYTES_PER_KB = 1024;
const MAX_SIZE_KB = 120;

function bytesToKB(bytes) {
    return bytes / BYTES_PER_KB;
}

function handleStatError(err, filename) {
    if (err.code === "ENOENT") {
        console.error(`Error: File "${filename}" not found.`);
    } else if (err.code === "EACCES") {
        console.error(`Error: Permission denied for "${filename}".`);
    } else {
        console.error(`Error reading "${filename}": ${err.message}`);
    }
}

async function fileChecker(filename, maxSizeKB = MAX_SIZE_KB) {
    if (typeof filename !== "string" || filename.trim() === "") {
        console.error("Error: filename must be a non-empty string.");
        return;
    }
    if (!Number.isFinite(maxSizeKB) || maxSizeKB <= 0) {
        console.error("Error: maxSizeKB must be a positive number.");
        return;
    }

    try {
        const stats = await fs.stat(filename);
        if (!stats.isFile()) {
            console.error(`Error: "${filename}" is not a regular file.`);
            return;
        }
        const sizeKB = bytesToKB(stats.size);
        console.log(`${sizeKB.toFixed(2)} KB`);
        if (sizeKB > maxSizeKB) {
            console.log(`File exceeds limit of ${maxSizeKB} KB.`);
        } else {
            console.log(`File accepted (within ${maxSizeKB} KB limit).`);
        }
    } catch (err) {
        handleStatError(err, filename);
    }
}

await fileChecker("notes.txt");
