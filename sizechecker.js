import fs from "fs/promises";

const BYTES_PER_KB = 1024;
const BYTES_PER_MB = BYTES_PER_KB * 1024;
const MAX_SIZE_KB = 120;

function bytesToKB(bytes) {
    return bytes / BYTES_PER_KB;
}

function formatFileSize(bytes) {
    if (bytes >= BYTES_PER_MB) {
        return `${(bytes / BYTES_PER_MB).toFixed(2)} MB`;
    }
    if (bytes >= BYTES_PER_KB) {
        return `${bytesToKB(bytes).toFixed(2)} KB`;
    }
    return `${bytes} B`;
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
        return null;
    }
    if (!Number.isFinite(maxSizeKB) || maxSizeKB <= 0) {
        console.error("Error: maxSizeKB must be a positive number.");
        return null;
    }

    try {
        const stats = await fs.stat(filename);
        if (!stats.isFile()) {
            console.error(`Error: "${filename}" is not a regular file.`);
            return null;
        }
        const sizeKB = bytesToKB(stats.size);
        const accepted = sizeKB <= maxSizeKB;
        const formattedSize = formatFileSize(stats.size);
        console.log(`Size: ${formattedSize}`);
        console.log(
            accepted
                ? `File accepted (within ${maxSizeKB} KB limit).`
                : `File exceeds limit of ${maxSizeKB} KB.`
        );
        return {
            filename,
            sizeBytes: stats.size,
            sizeKB,
            formattedSize,
            maxSizeKB,
            accepted,
        };
    } catch (err) {
        handleStatError(err, filename);
        return null;
    }
}

await fileChecker("notes.txt");
