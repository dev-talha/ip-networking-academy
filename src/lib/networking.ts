export interface IPv4Analysis {
  valid: boolean;
  ip: string;
  prefix: number;
  octets: number[];
  binaryOctets: string[];
  binary32: string;
  netmask: string;
  wildcard: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsable: string;
  lastUsable: string;
  totalAddresses: number;
  usableHosts: number;
  historicalClass: string;
  scopeType: "Private (RFC 1918)" | "Loopback (RFC 1122)" | "APIPA / Link-Local (RFC 3927)" | "Documentation (RFC 5737)" | "CGNAT (RFC 6598)" | "Multicast (Class D)" | "Reserved / Experimental" | "Public / Globally Routable";
}

export function isValidIPv4(ip: string): boolean {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d+$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
}

export function ipv4ToInt(ip: string): number {
  const parts = ip.split(".").map(Number);
  return (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + parts[3]) >>> 0;
}

export function intToIPv4(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join(".");
}

export function analyzeIPv4(inputIp: string, prefix = 24): IPv4Analysis {
  const cleanIp = inputIp.trim();
  const safePrefix = Math.max(0, Math.min(32, Math.floor(prefix)));
  if (!isValidIPv4(cleanIp)) {
    return {
      valid: false,
      ip: cleanIp,
      prefix: safePrefix,
      octets: [0, 0, 0, 0],
      binaryOctets: ["00000000", "00000000", "00000000", "00000000"],
      binary32: "0".repeat(32),
      netmask: "0.0.0.0",
      wildcard: "255.255.255.255",
      networkAddress: "0.0.0.0",
      broadcastAddress: "0.0.0.0",
      firstUsable: "0.0.0.0",
      lastUsable: "0.0.0.0",
      totalAddresses: 0,
      usableHosts: 0,
      historicalClass: "Invalid",
      scopeType: "Reserved / Experimental",
    };
  }

  const octets = cleanIp.split(".").map(Number);
  const binaryOctets = octets.map((o) => o.toString(2).padStart(8, "0"));
  const binary32 = binaryOctets.join("");

  const ipInt = ipv4ToInt(cleanIp);
  const maskInt = safePrefix === 0 ? 0 : (0xffffffff << (32 - safePrefix)) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const netInt = (ipInt & maskInt) >>> 0;
  const bcastInt = (netInt | wildcardInt) >>> 0;

  const totalAddresses = Math.pow(2, 32 - safePrefix);
  let usableHosts = totalAddresses >= 4 ? totalAddresses - 2 : safePrefix === 31 ? 2 : safePrefix === 32 ? 1 : 0;
  const firstUsable =
    safePrefix === 32
      ? intToIPv4(netInt)
      : safePrefix === 31
      ? intToIPv4(netInt)
      : intToIPv4((netInt + 1) >>> 0);
  const lastUsable =
    safePrefix === 32
      ? intToIPv4(netInt)
      : safePrefix === 31
      ? intToIPv4(bcastInt)
      : intToIPv4((bcastInt - 1) >>> 0);

  const first = octets[0];
  let historicalClass = "Class A (Historical)";
  if (first >= 128 && first <= 191) historicalClass = "Class B (Historical)";
  else if (first >= 192 && first <= 223) historicalClass = "Class C (Historical)";
  else if (first >= 224 && first <= 239) historicalClass = "Class D (Multicast)";
  else if (first >= 240) historicalClass = "Class E (Experimental)";

  let scopeType: IPv4Analysis["scopeType"] = "Public / Globally Routable";
  if (first === 10 || (first === 172 && octets[1] >= 16 && octets[1] <= 31) || (first === 192 && octets[1] === 168)) {
    scopeType = "Private (RFC 1918)";
  } else if (first === 127) {
    scopeType = "Loopback (RFC 1122)";
  } else if (first === 169 && octets[1] === 254) {
    scopeType = "APIPA / Link-Local (RFC 3927)";
  } else if (
    (first === 192 && octets[1] === 0 && octets[2] === 2) ||
    (first === 198 && octets[1] === 51 && octets[2] === 100) ||
    (first === 203 && octets[1] === 0 && octets[2] === 113)
  ) {
    scopeType = "Documentation (RFC 5737)";
  } else if (first === 100 && octets[1] >= 64 && octets[1] <= 127) {
    scopeType = "CGNAT (RFC 6598)";
  } else if (first >= 224 && first <= 239) {
    scopeType = "Multicast (Class D)";
  } else if (first >= 240 || first === 0) {
    scopeType = "Reserved / Experimental";
  }

  return {
    valid: true,
    ip: cleanIp,
    prefix: safePrefix,
    octets,
    binaryOctets,
    binary32,
    netmask: intToIPv4(maskInt),
    wildcard: intToIPv4(wildcardInt),
    networkAddress: intToIPv4(netInt),
    broadcastAddress: intToIPv4(bcastInt),
    firstUsable,
    lastUsable,
    totalAddresses,
    usableHosts,
    historicalClass,
    scopeType,
  };
}

export interface IPv6PrefixAnalysis {
  valid: boolean;
  prefix: number;
  hostBits: number;
  totalAddressesFormatted: string;
  subnets64CountFormatted: string;
  expandedStart: string;
  expandedEnd: string;
  compressed: string;
  usageCategory: "lan" | "p2p" | "host" | "routed_pool" | "isp_allocation";
  usageNoteBn: string;
  usageNoteEn: string;
}

export function expandIPv6(addr: string): string[] | null {
  const clean = addr.trim().toLowerCase().split("/")[0];
  if (!clean) return null;
  const halves = clean.split("::");
  if (halves.length > 2) return null;

  let groups: string[] = [];
  if (halves.length === 2) {
    const left = halves[0] ? halves[0].split(":") : [];
    const right = halves[1] ? halves[1].split(":") : [];
    const missing = 8 - (left.length + right.length);
    if (missing < 1) return null;
    groups = [...left, ...Array(missing).fill("0000"), ...right];
  } else {
    groups = clean.split(":");
    if (groups.length !== 8) return null;
  }

  if (!groups.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return null;
  return groups.map((g) => g.padStart(4, "0"));
}

export function ipv6GroupsToBigInt(groups: string[]): bigint {
  return BigInt("0x" + groups.join(""));
}

export function bigIntToIPv6Expanded(val: bigint): string {
  const hex = val.toString(16).padStart(32, "0");
  const groups: string[] = [];
  for (let i = 0; i < 32; i += 4) {
    groups.push(hex.slice(i, i + 4));
  }
  return groups.join(":");
}

export function compressIPv6(expanded: string): string {
  const groups = expanded.split(":").map((g) => g.replace(/^0+/, "") || "0");
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;

  for (let i = 0; i < 8; i++) {
    if (groups[i] === "0") {
      if (curStart === -1) curStart = i;
      curLen++;
      if (curLen > bestLen) {
        bestStart = curStart;
        bestLen = curLen;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  }

  if (bestLen < 2) return groups.join(":");
  const left = groups.slice(0, bestStart).join(":");
  const right = groups.slice(bestStart + bestLen).join(":");
  return `${left}::${right}`;
}

export function analyzeIPv6Prefix(baseAddr: string, prefix: number): IPv6PrefixAnalysis {
  const safePrefix = Math.max(1, Math.min(128, Math.floor(prefix)));
  const groups = expandIPv6(baseAddr);
  if (!groups) {
    return {
      valid: false,
      prefix: safePrefix,
      hostBits: 128 - safePrefix,
      totalAddressesFormatted: "0",
      subnets64CountFormatted: "0",
      expandedStart: "",
      expandedEnd: "",
      compressed: "",
      usageCategory: "lan",
      usageNoteBn: "অবৈধ IPv6 অ্যাড্রেস",
      usageNoteEn: "Invalid IPv6 address",
    };
  }

  const hostBits = 128 - safePrefix;
  const fullMask = (1n << 128n) - 1n;
  const hostMask = (1n << BigInt(hostBits)) - 1n;
  const netMask = fullMask ^ hostMask;

  const ipVal = ipv6GroupsToBigInt(groups);
  const startVal = ipVal & netMask;
  const endVal = startVal | hostMask;

  const totalAddresses = 1n << BigInt(hostBits);
  const subnets64Count = safePrefix <= 64 ? 1n << BigInt(64 - safePrefix) : 0n;

  const expandedStart = bigIntToIPv6Expanded(startVal);
  const expandedEnd = bigIntToIPv6Expanded(endVal);
  const compressed = `${compressIPv6(expandedStart)}/${safePrefix}`;

  let usageCategory: IPv6PrefixAnalysis["usageCategory"] = "isp_allocation";
  let usageNoteBn = `ISP / RIR থেকে বড় রাউটেড অ্যালোকেশন (${subnets64Count.toLocaleString()}টি /64 সাবনেট)।`;
  let usageNoteEn = `ISP / RIR large routed allocation (${subnets64Count.toLocaleString()} /64 subnets).`;

  if (safePrefix === 128) {
    usageCategory = "host";
    usageNoteBn = "/128 একটি একক IPv6 হোস্ট অ্যাড্রেস (যেমন: একটি সার্ভার বা Loopback)।";
    usageNoteEn = "/128 represents a single individual IPv6 host address (e.g., one server or loopback).";
  } else if (safePrefix === 127) {
    usageCategory = "p2p";
    usageNoteBn = "/127 সাধারণত দুটি রাউটারের Point-to-Point লিংকে (RFC 6164) ব্যবহৃত হয়।";
    usageNoteEn = "/127 is commonly used for Point-to-Point links between two routers (RFC 6164).";
  } else if (safePrefix === 64) {
    usageCategory = "lan";
    usageNoteBn = "/64 হলো সাধারণ LAN এবং SLAAC-এর স্ট্যান্ডার্ড সাইজ।";
    usageNoteEn = "/64 is the standard IPv6 subnet size for ordinary LANs and SLAAC.";
  } else if (safePrefix > 64) {
    usageCategory = "routed_pool";
    usageNoteBn = `/${safePrefix}-এ গাণিতিকভাবে ${totalAddresses.toLocaleString()}টি অ্যাড্রেস আছে—এটি সাধারণ SLAAC LAN নয়; আপস্ট্রিম রাউটিং সাপোর্ট করলে স্ট্যাটিক হোস্ট পুল হিসেবে ব্যবহৃত হতে পারে।`;
    usageNoteEn = `/${safePrefix} contains ${totalAddresses.toLocaleString()} addresses mathematically—not a standard SLAAC LAN; used for static host pools when upstream routing supports it.`;
  }

  return {
    valid: true,
    prefix: safePrefix,
    hostBits,
    totalAddressesFormatted: totalAddresses.toLocaleString(),
    subnets64CountFormatted: subnets64Count.toLocaleString(),
    expandedStart,
    expandedEnd,
    compressed,
    usageCategory,
    usageNoteBn,
    usageNoteEn,
  };
}
