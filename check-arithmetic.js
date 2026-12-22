// SPDX-License-Identifier: MIT
// Geir Barstein's TREE arithmetic project. AI-generated arithmetic check.
// Data: https://hexagonmath.org/2612.03285v1 (section 8) and
// https://hexagonmath.org/2612.04253v1 (section 6). See README.md.
// Run with node check-arithmetic.js. No downloads or external libraries.
"use strict";

function requireTrue(value, message) {
  if (!value) throw new Error(message);
}

function twoPower(exponent, modulus) {
  requireTrue(exponent >= 0n && modulus > 0n, "Invalid modular power");
  let value = 1n % modulus;
  let base = 2n % modulus;
  for (let e = exponent; e > 0n; e >>= 1n) {
    if ((e & 1n) === 1n) value = value * base % modulus;
    base = base * base % modulus;
  }
  return value;
}

function checkSuffix() {
  const modulus = 10n ** 100n;
  const published =
    "76902755487609003760719594215570836484851313665144" +
    "98280582114787490400639413352394460301413731794943";
  // b[0] = 2 and b[i + 1] = 2^b[i]. Modulo 10^100, adding 10^100
  // to any exponent >=100 preserves the power. Check the first pair.
  // Multiplying by 2 proves the same equality at every subsequent exponent.
  requireTrue(twoPower(100n + modulus, modulus) === twoPower(100n, modulus),
              "Decimal period check failed");
  let b = 65536n; // b[3]
  for (let i = 4; i <= 101; ++i) {
    requireTrue(b >= 100n, "Reduced exponent below threshold");
    b = twoPower(b, modulus);
  }
  requireTrue(b >= 100n && twoPower(b, modulus) === b,
              "No fixed residue at index 101");
  const digits = ((4n * b - 1n) % modulus).toString().padStart(100, "0");
  requireTrue(digits === published, "Published suffix differs");
  console.log("100-digit suffix of 4*b[i]-1 for i >= 101:", digits);
}

function stableTowerResidue(chain) {
  // At modulus 1, every b[i] has residue zero. Work backwards from
  // b[3] or later so every true exponent is at least 256.
  requireTrue(chain[chain.length - 1] === 1n, "Missing terminal modulus 1");
  let residue = 0n;
  for (let j = chain.length - 2; j >= 0; --j) {
    const m = chain[j], d = chain[j + 1];
    // Equality at 256 gives a period d for all exponents >=256,
    // by multiplication. Choose a sufficiently large representative.
    requireTrue(d > 0n && twoPower(256n + d, m) === twoPower(256n, m),
                "Failed period at modulus " + m);
    residue = twoPower(residue + 256n * d, m);
  }
  return residue; // valid from i = 3 + chain.length - 1
}

function checkPlusEight() {
  const p = 38704130033n;
  for (let j = 2n; j * j <= p; ++j) {
    requireTrue(p % j !== 0n, "Nontrivial factor " + j);
  }
  const modP = [p, p - 1n, 2384937520n, 101918304n, 2108232n,
                145728n, 1320n, 80n, 4n, 1n];
  const modP2 = [p * p, 1498009681572668451056n, 92306931892275600640n,
                 243068787184366080n, 214867429878528n, 460842649344n,
                 865624320n, 1568160n, 23760n, 720n, 24n, 2n, 1n];
  const r = stableTowerResidue(modP);
  const s = stableTowerResidue(modP2);
  requireTrue(4n * r + 7n === 3n * p, "Failed residue modulo p");
  const rem = (4n * s + 7n) % (p * p);
  requireTrue(rem === 26473189289n * p && rem !== 0n && rem % p === 0n,
              "Failed exact multiplicity check");
  const bound = 2 + Math.max(modP.length, modP2.length);
  console.log("Prime " + p + " divides 4*b[i]+7 exactly once for i >= " + bound);
}

checkSuffix();
checkPlusEight();
console.log("Applying these checks to TREE requires the tower identity and height bound.");
