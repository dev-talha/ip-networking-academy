"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Terminal as TerminalIcon } from "lucide-react";

const SAMPLE_COMMANDS = [
  "ip addr",
  "ip -6 route",
  "ping 2001:db8::1",
  "dig example.com AAAA",
  "ipconfig",
  "tracert 192.0.2.10",
  "nslookup example.com",
  "help",
];

function executeSimulatedCommand(raw: string): string {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return "";
  if (cmd === "help") {
    return [
      "[SIMULATED TERMINAL] Available educational commands:",
      "  Linux  : ip addr | ip route | ip -6 route | ping <host> | traceroute <host> | dig <domain>",
      "  Windows: ipconfig | ping <host> | tracert <host> | nslookup <domain>",
    ].join("\n");
  }
  if (cmd === "ip addr" || cmd === "ip a") {
    return [
      "1: lo: <LOOPBACK,UP> mtu 65536",
      "    inet 127.0.0.1/8 scope host lo",
      "    inet6 ::1/128 scope host",
      "2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500",
      "    inet 192.0.2.15/24 brd 192.0.2.255 scope global eth0",
      "    inet6 2001:db8:100::15/64 scope global",
      "    inet6 fe80::1a2b:3cff:fe4d:5e6f/64 scope link",
    ].join("\n");
  }
  if (cmd === "ip route") {
    return [
      "default via 192.0.2.1 dev eth0 proto static",
      "192.0.2.0/24 dev eth0 proto kernel scope link src 192.0.2.15",
    ].join("\n");
  }
  if (cmd === "ip -6 route") {
    return [
      "2001:db8:100::/64 dev eth0 proto kernel metric 256",
      "fe80::/64 dev eth0 proto kernel metric 256",
      "default via fe80::1 dev eth0 proto ra metric 1024",
    ].join("\n");
  }
  if (cmd === "ipconfig") {
    return [
      "Windows IP Configuration (SIMULATED)",
      "Ethernet adapter Ethernet0:",
      "   IPv6 Address. . . . . . . . . . . : 2001:db8:100::25",
      "   Link-local IPv6 Address . . . . . : fe80::4d2:11a:9f82:1c",
      "   IPv4 Address. . . . . . . . . . . : 192.168.1.25",
      "   Subnet Mask . . . . . . . . . . . : 255.255.255.0",
      "   Default Gateway . . . . . . . . . : 192.168.1.1",
    ].join("\n");
  }
  if (cmd.startsWith("ping ")) {
    const target = raw.trim().slice(5);
    return [
      `PING ${target} (SIMULATED): 56 data bytes`,
      `64 bytes from ${target}: icmp_seq=1 ttl=57 time=11.4 ms`,
      `64 bytes from ${target}: icmp_seq=2 ttl=57 time=11.8 ms`,
      `64 bytes from ${target}: icmp_seq=3 ttl=57 time=11.2 ms`,
      `--- ${target} ping statistics ---`,
      `3 packets transmitted, 3 received, 0% packet loss`,
    ].join("\n");
  }
  if (cmd.startsWith("tracert ") || cmd.startsWith("traceroute ")) {
    const target = raw.trim().split(/\s+/)[1] || "192.0.2.10";
    return [
      `Tracing route to ${target} over a maximum of 30 hops (SIMULATED):`,
      `  1    1 ms    1 ms    1 ms  192.0.2.1 (Home Gateway)`,
      `  2    4 ms    4 ms    5 ms  198.51.100.1 (Local ISP)`,
      `  3    9 ms   10 ms    9 ms  203.0.113.2 (IIG / Upstream)`,
      `  4   12 ms   12 ms   12 ms  ${target}`,
    ].join("\n");
  }
  if (cmd.startsWith("dig ") || cmd.startsWith("nslookup ")) {
    const domain = raw.trim().split(/\s+/)[1] || "example.com";
    return [
      `; <<>> DiG SIMULATED <<>> ${domain}`,
      `;; ANSWER SECTION:`,
      `${domain}.   300   IN   A      192.0.2.10`,
      `${domain}.   300   IN   AAAA   2001:db8::10`,
    ].join("\n");
  }
  return `Command not recognized in simulator: "${raw}". Type "help" for supported commands.`;
}

export function SimulatedTerminal() {
  const { lang } = useLanguage();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Array<{ cmd: string; out: string }>>([
    {
      cmd: "help",
      out: executeSimulatedCommand("help"),
    },
  ]);

  const runCmd = (cmdStr: string) => {
    if (!cmdStr.trim()) return;
    const out = executeSimulatedCommand(cmdStr);
    setHistory((h) => [...h, { cmd: cmdStr, out }]);
    setInput("");
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-navy-950 p-5 space-y-3 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
          <TerminalIcon className="h-4 w-4" />
          <span>
            {lang === "bn"
              ? "SIMULATED ল্যাব টার্মিনাল (এটি আপনার আসল পিসিতে রান হচ্ছে না)"
              : "SIMULATED LAB TERMINAL (Runs inside virtual lab state, not your real PC)"}
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {SAMPLE_COMMANDS.slice(0, 5).map((c) => (
            <button
              key={c}
              onClick={() => runCmd(c)}
              className="rounded border border-slate-700 bg-navy-900 px-2 py-0.5 font-mono text-[11px] text-cyan-300 hover:border-cyan-500/50"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-72 overflow-y-auto space-y-3 font-mono text-xs">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="text-cyan-400">
              <span className="text-emerald-400">student@ip-lab:~$</span> {item.cmd}
            </div>
            <pre className="whitespace-pre-wrap text-slate-300 pl-2">{item.out}</pre>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCmd(input);
        }}
        className="flex items-center gap-2 border-t border-slate-800 pt-3 font-mono text-xs"
      >
        <span className="text-emerald-400">student@ip-lab:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type ping, ip addr, ipconfig, dig..."
          className="flex-1 bg-transparent text-white focus:outline-none"
        />
      </form>
    </div>
  );
}
