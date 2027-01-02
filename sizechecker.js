import fs from "fs/promises";
import path from "path";

const BYTES_PER_KB = 1024;
const BYTES_PER_MB = BYTES_PER_KB * 1024;
const MAX_SIZE_KB = 120;
const DEFAULT_FILENAME = "notes.txt";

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

    const resolvedPath = path.resolve(filename);

    try {
        const stats = await fs.stat(resolvedPath);
        if (!stats.isFile()) {
            console.error(`Error: "${resolvedPath}" is not a regular file.`);
            return null;
        }
        const sizeKB = bytesToKB(stats.size);
        const accepted = sizeKB <= maxSizeKB;
        const formattedSize = formatFileSize(stats.size);
        const lastModified = stats.mtime.toISOString();

        console.log(`File: ${resolvedPath}`);
        console.log(`Size: ${formattedSize}`);
        console.log(`Last Modified: ${lastModified}`);
        console.log(
            accepted
                ? `File accepted (within ${maxSizeKB} KB limit).`
                : `File exceeds limit of ${maxSizeKB} KB.`
        );
        return {
            filename: resolvedPath,
            sizeBytes: stats.size,
            sizeKB,
            formattedSize,
            lastModified,
            maxSizeKB,
            accepted,
        };
    } catch (err) {
        handleStatError(err, resolvedPath);
        return null;
    }
}

const [, , targetArg, maxSizeArg] = process.argv;
const targetFile = targetArg || DEFAULT_FILENAME;
const maxSizeKB = maxSizeArg !== undefined ? Number(maxSizeArg) : MAX_SIZE_KB;

await fileChecker(targetFile, maxSizeKB);
