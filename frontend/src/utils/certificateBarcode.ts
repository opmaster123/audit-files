// frontend/src/utils/certificateBarcode.ts
// مولّد محلي خالص لصيغ SVG: باركود خطي Code-128B + رمز استجابة سريعة QR Code (ISO/IEC 18004)

// ============================================================================
// 1. CODE-128B LINEAR BARCODE GENERATOR (ISO/IEC 15417)
// ============================================================================

const CODE128_PATTERNS: string[] = [
  "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312", "132212", "221213",
  "221312", "231212", "112232", "122132", "122231", "113222", "123122", "123221", "223211", "221132",
  "221231", "213212", "223112", "312131", "311222", "321122", "321221", "312212", "322112", "322211",
  "212123", "212321", "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
  "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121", "313121", "211331",
  "231131", "213113", "213311", "213131", "311123", "311321", "331121", "312113", "312311", "332111",
  "314111", "221411", "431111", "111224", "111422", "121124", "121421", "141122", "141221", "112214",
  "112412", "122114", "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
  "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112", "421211", "212141",
  "214121", "412121", "111143", "111341", "131141", "114113", "114311", "411113", "411311", "113141",
  "114131", "311141", "411131", "211412", "211214", "211232", "2331112",
];

function encodeCode128B(rawText: string): number[] {
  const safeText = String(rawText || "KHUTA")
    .split("")
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return code >= 32 && code <= 126 ? code - 32 : 13; // '-' fallback
    });

  const START_B = 104;
  const STOP = 106;
  const codes = [START_B, ...safeText];

  let checksum = START_B;
  for (let i = 1; i < codes.length; i += 1) {
    checksum += codes[i] * i;
  }
  codes.push(checksum % 103);
  codes.push(STOP);
  return codes;
}

export function generateCode128Svg(
  value: string,
  options?: { height?: number; fgColor?: string; bgColor?: string }
): string {
  const height = options?.height ?? 42;
  const fgColor = options?.fgColor ?? "#064e3b";
  const bgColor = options?.bgColor ?? "#ffffff";
  const quietZone = 8;

  const symbols = encodeCode128B(value);
  const bars: Array<{ x: number; w: number }> = [];
  let cursor = quietZone;

  for (const symIdx of symbols) {
    const pattern = CODE128_PATTERNS[symIdx] || CODE128_PATTERNS[0];
    for (let i = 0; i < pattern.length; i += 1) {
      const width = Number(pattern[i]);
      if (i % 2 === 0) {
        bars.push({ x: cursor, w: width });
      }
      cursor += width;
    }
  }

  const totalWidth = cursor + quietZone;
  const rects = bars
    .map((b) => `<rect x="${b.x}" y="0" width="${b.w}" height="${height}" fill="${fgColor}"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalWidth} ${height}" width="100%" height="${height}" preserveAspectRatio="none" role="img" aria-label="Code 128 Barcode ${value.replace(/"/g, "")}"><rect width="${totalWidth}" height="${height}" fill="${bgColor}"/>${rects}</svg>`;
}

// ============================================================================
// 2. QR CODE GENERATOR (ISO/IEC 18004 - Byte Mode - ECC Level M - Versions 1..6)
// ============================================================================

interface QrVersionSpec {
  version: number;
  size: number;
  dataCodewordsPerBlock: number;
  ecCodewordsPerBlock: number;
  blocks: number;
  maxBytes: number;
  alignmentCenters: number[];
}

const QR_M_SPECS: QrVersionSpec[] = [
  { version: 1, size: 21, dataCodewordsPerBlock: 16, ecCodewordsPerBlock: 10, blocks: 1, maxBytes: 14, alignmentCenters: [] },
  { version: 2, size: 25, dataCodewordsPerBlock: 28, ecCodewordsPerBlock: 16, blocks: 1, maxBytes: 26, alignmentCenters: [6, 18] },
  { version: 3, size: 29, dataCodewordsPerBlock: 44, ecCodewordsPerBlock: 26, blocks: 1, maxBytes: 42, alignmentCenters: [6, 22] },
  { version: 4, size: 33, dataCodewordsPerBlock: 32, ecCodewordsPerBlock: 18, blocks: 2, maxBytes: 62, alignmentCenters: [6, 26] },
  { version: 5, size: 37, dataCodewordsPerBlock: 43, ecCodewordsPerBlock: 24, blocks: 2, maxBytes: 84, alignmentCenters: [6, 30] },
  { version: 6, size: 41, dataCodewordsPerBlock: 27, ecCodewordsPerBlock: 16, blocks: 4, maxBytes: 106, alignmentCenters: [6, 34] },
];

// Format strings for ECC M (00) + Masks 0..7 (15 bits, MSB first)
const FORMAT_INFO_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) {
      x ^= 0x11d;
    }
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function buildRsGenerator(ecCount: number): number[] {
  let poly = [1];
  for (let i = 0; i < ecCount; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function computeRsEcc(data: number[], ecCount: number): number[] {
  const gen = buildRsGenerator(ecCount);
  const res = new Array(data.length + ecCount).fill(0);
  for (let i = 0; i < data.length; i += 1) {
    res[i] = data[i];
  }
  for (let i = 0; i < data.length; i += 1) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j += 1) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

function encodeQrCodewords(bytes: Uint8Array, spec: QrVersionSpec): number[] {
  const totalDataCw = spec.dataCodewordsPerBlock * spec.blocks;
  const totalBits = totalDataCw * 8;
  const bits: number[] = [];

  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >> i) & 1);
    }
  };

  // Mode indicator 0100 (Byte), 8-bit char count for Versions 1..9
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (let i = 0; i < bytes.length; i += 1) {
    pushBits(bytes[i], 8);
  }

  const terminatorLen = Math.min(4, totalBits - bits.length);
  pushBits(0, terminatorLen);

  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  const dataCw: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j += 1) {
      b = (b << 1) | bits[i + j];
    }
    dataCw.push(b);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataCw.length < totalDataCw) {
    dataCw.push(padBytes[padIdx % 2]);
    padIdx += 1;
  }

  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  for (let b = 0; b < spec.blocks; b += 1) {
    const start = b * spec.dataCodewordsPerBlock;
    const block = dataCw.slice(start, start + spec.dataCodewordsPerBlock);
    dataBlocks.push(block);
    ecBlocks.push(computeRsEcc(block, spec.ecCodewordsPerBlock));
  }

  const interleaved: number[] = [];
  for (let i = 0; i < spec.dataCodewordsPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) {
      interleaved.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < spec.ecCodewordsPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) {
      interleaved.push(ecBlocks[b][i]);
    }
  }

  return interleaved;
}

function buildQrMatrix(bytes: Uint8Array, spec: QrVersionSpec): boolean[][] {
  const n = spec.size;
  const grid: number[][] = Array.from({ length: n }, () => new Array(n).fill(-1));
  const reserved: boolean[][] = Array.from({ length: n }, () => new Array(n).fill(false));

  const setModule = (r: number, c: number, dark: boolean, lock = true) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return;
    grid[r][c] = dark ? 1 : 0;
    if (lock) reserved[r][c] = true;
  };

  const placeFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= n || c < 0 || c >= n) continue;
        const inBorder = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark =
          inBorder &&
          (dr === 0 ||
            dr === 6 ||
            dc === 0 ||
            dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setModule(r, c, dark, true);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, n - 7);
  placeFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i += 1) {
    setModule(6, i, i % 2 === 0, true);
    setModule(i, 6, i % 2 === 0, true);
  }

  // Alignment patterns (V2..V6)
  for (const rCenter of spec.alignmentCenters) {
    for (const cCenter of spec.alignmentCenters) {
      const overlapsFinder =
        (rCenter <= 8 && cCenter <= 8) ||
        (rCenter <= 8 && cCenter >= n - 9) ||
        (rCenter >= n - 9 && cCenter <= 8);
      if (overlapsFinder) continue;

      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
          setModule(rCenter + dr, cCenter + dc, dark, true);
        }
      }
    }
  }

  // Dark module
  setModule(4 * spec.version + 9, 8, true, true);

  // Reserve format info cells
  for (let i = 0; i <= 8; i += 1) {
    if (i !== 6) {
      reserved[8][i] = true;
      reserved[i][8] = true;
    }
  }
  for (let i = 0; i < 8; i += 1) {
    reserved[8][n - 1 - i] = true;
    if (i < 7) {
      reserved[n - 1 - i][8] = true;
    }
  }

  // Place data bits in zig-zag columns
  const codewords = encodeQrCodewords(bytes, spec);
  let cwIdx = 0;
  let bitIdx = 7;
  let upward = true;

  for (let col = n - 1; col > 0; col -= 2) {
    if (col === 6) col -= 1;
    for (let step = 0; step < n; step += 1) {
      const row = upward ? n - 1 - step : step;
      for (let offset = 0; offset < 2; offset += 1) {
        const c = col - offset;
        if (!reserved[row][c]) {
          let dark = false;
          if (cwIdx < codewords.length) {
            dark = ((codewords[cwIdx] >> bitIdx) & 1) === 1;
            bitIdx -= 1;
            if (bitIdx < 0) {
              bitIdx = 7;
              cwIdx += 1;
            }
          }
          grid[row][c] = dark ? 1 : 0;
        }
      }
    }
    upward = !upward;
  }

  // Choose Mask 0 ((row + col) % 2 === 0) vs Mask 2 vs Mask 6 by lowest penalty
  const applyMaskAndScore = (maskId: number): { matrix: number[][]; penalty: number } => {
    const masked = grid.map((row) => [...row]);
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (reserved[r][c]) continue;
        let flip = false;
        if (maskId === 0) flip = (r + c) % 2 === 0;
        else if (maskId === 1) flip = r % 2 === 0;
        else if (maskId === 2) flip = c % 3 === 0;
        else if (maskId === 3) flip = (r + c) % 3 === 0;
        else if (maskId === 4) flip = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        else if (maskId === 5) flip = ((r * c) % 2) + ((r * c) % 3) === 0;
        else if (maskId === 6) flip = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        else flip = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;

        if (flip) masked[r][c] ^= 1;
      }
    }

    const fmt = FORMAT_INFO_M[maskId];
    const fmtBits: number[] = [];
    for (let i = 14; i >= 0; i -= 1) {
      fmtBits.push((fmt >> i) & 1);
    }

    // Standard placement (bit 0 at LSB in format sequence: top-left around finder + split)
    const rowCoords = [0, 1, 2, 3, 4, 5, 7, 8, n - 7, n - 6, n - 5, n - 4, n - 3, n - 2, n - 1];
    const colCoords = [n - 1, n - 2, n - 3, n - 4, n - 5, n - 6, n - 7, n - 8, 7, 5, 4, 3, 2, 1, 0];
    for (let i = 0; i < 15; i += 1) {
      const bit = fmtBits[14 - i];
      if (i < 8) {
        masked[8][colCoords[i]] = bit;
      } else {
        masked[8][colCoords[i]] = bit;
      }
      if (i < 6) masked[i][8] = bit;
      else if (i === 6) masked[7][8] = bit;
      else if (i === 7) masked[8][8] = bit;
      else masked[rowCoords[i]][8] = bit;
    }

    let penalty = 0;
    for (let r = 0; r < n; r += 1) {
      let run = 1;
      for (let c = 1; c < n; c += 1) {
        if (masked[r][c] === masked[r][c - 1]) {
          run += 1;
          if (run === 5) penalty += 3;
          else if (run > 5) penalty += 1;
        } else {
          run = 1;
        }
      }
    }
    for (let c = 0; c < n; c += 1) {
      let run = 1;
      for (let r = 1; r < n; r += 1) {
        if (masked[r][c] === masked[r - 1][c]) {
          run += 1;
          if (run === 5) penalty += 3;
          else if (run > 5) penalty += 1;
        } else {
          run = 1;
        }
      }
    }
    for (let r = 0; r < n - 1; r += 1) {
      for (let c = 0; c < n - 1; c += 1) {
        const v = masked[r][c];
        if (v === masked[r][c + 1] && v === masked[r + 1][c] && v === masked[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    return { matrix: masked, penalty };
  };

  let best = applyMaskAndScore(0);
  for (let m = 1; m <= 7; m += 1) {
    const candidate = applyMaskAndScore(m);
    if (candidate.penalty < best.penalty) {
      best = candidate;
    }
  }

  return best.matrix.map((row) => row.map((v) => v === 1));
}

export function generateQrCodeSvg(
  text: string,
  options?: { sizePx?: number; fgColor?: string; bgColor?: string }
): string {
  const encoder = new TextEncoder();
  let bytes = encoder.encode(String(text || "https://khuta.sa/verify"));
  if (bytes.length > QR_M_SPECS[QR_M_SPECS.length - 1].maxBytes) {
    bytes = bytes.slice(0, QR_M_SPECS[QR_M_SPECS.length - 1].maxBytes);
  }

  const spec =
    QR_M_SPECS.find((s) => bytes.length <= s.maxBytes) || QR_M_SPECS[QR_M_SPECS.length - 1];
  const matrix = buildQrMatrix(bytes, spec);

  const quiet = 2;
  const dim = spec.size + quiet * 2;
  const sizePx = options?.sizePx ?? 88;
  const fgColor = options?.fgColor ?? "#064e3b";
  const bgColor = options?.bgColor ?? "#ffffff";

  const pathParts: string[] = [];
  for (let r = 0; r < spec.size; r += 1) {
    for (let c = 0; c < spec.size; c += 1) {
      if (matrix[r][c]) {
        pathParts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="Certificate Verification QR Code"><rect width="${dim}" height="${dim}" fill="${bgColor}"/><path d="${pathParts.join("")}" fill="${fgColor}"/></svg>`;
}
