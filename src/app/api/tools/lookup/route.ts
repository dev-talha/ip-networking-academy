import { NextResponse } from "next/server";
import dns from "dns/promises";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || "myip";
  const target = (searchParams.get("target") || "").trim();
  const timestamp = new Date().toISOString();

  try {
    if (type === "myip") {
      const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
      const realIp = req.headers.get("x-real-ip") || forwarded || "Unknown";
      return NextResponse.json({
        ok: true,
        source: "HTTP Request Headers (Cloudflare / Nginx Proxy)",
        timestamp,
        data: {
          ip: realIp,
          version: realIp.includes(":") ? "IPv6" : realIp.includes(".") ? "IPv4" : "Unknown",
        },
      });
    }

    if (!target) {
      return NextResponse.json({ ok: false, error: "Target domain or IP is required", timestamp }, { status: 400 });
    }

    if (type === "dns") {
      const [a, aaaa, mx, ns] = await Promise.allSettled([
        dns.resolve4(target),
        dns.resolve6(target),
        dns.resolveMx(target),
        dns.resolveNs(target),
      ]);
      return NextResponse.json({
        ok: true,
        source: "Live Node.js DNS Resolver",
        timestamp,
        data: {
          domain: target,
          A: a.status === "fulfilled" ? a.value : [],
          AAAA: aaaa.status === "fulfilled" ? aaaa.value : [],
          MX: mx.status === "fulfilled" ? mx.value : [],
          NS: ns.status === "fulfilled" ? ns.value : [],
        },
      });
    }

    if (type === "ptr") {
      const hostnames = await dns.reverse(target).catch(() => []);
      return NextResponse.json({
        ok: true,
        source: "Live Reverse DNS (PTR)",
        timestamp,
        data: { ip: target, hostnames },
      });
    }

    if (type === "rdap") {
      const resp = await fetch(`https://rdap.org/ip/${encodeURIComponent(target)}`, {
        signal: AbortSignal.timeout(6000),
      });
      if (!resp.ok) {
        return NextResponse.json(
          { ok: false, error: `RDAP service returned HTTP ${resp.status}`, source: "rdap.org", timestamp },
          { status: 502 }
        );
      }
      const json = await resp.json();
      return NextResponse.json({
        ok: true,
        source: "rdap.org (Official RIR RDAP Bootstrap)",
        timestamp,
        data: {
          handle: json.handle,
          name: json.name,
          startAddress: json.startAddress,
          endAddress: json.endAddress,
          ipVersion: json.ipVersion,
          country: json.country,
          type: json.type,
        },
      });
    }

    return NextResponse.json({ ok: false, error: "Unsupported lookup type", timestamp }, { status: 400 });
  } catch (err: unknown) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Live lookup unavailable",
        source: "Live Tool Engine",
        timestamp,
      },
      { status: 500 }
    );
  }
}
