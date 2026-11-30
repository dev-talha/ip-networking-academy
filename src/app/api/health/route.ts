import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getRedis } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function GET() {
  let dbStatus = "error";
  let redisStatus = "error";

  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = "connected";
  } catch (e: unknown) {
    dbStatus = e instanceof Error ? e.message : "db_error";
  }

  try {
    const redis = getRedis();
    if (redis) {
      if (redis.status === "wait") {
        await redis.connect();
      }
      const pong = await redis.ping();
      redisStatus = pong === "PONG" ? "connected" : pong;
    } else {
      redisStatus = "not_configured";
    }
  } catch (e: unknown) {
    redisStatus = e instanceof Error ? e.message : "redis_error";
  }

  const ok = dbStatus === "connected" && redisStatus === "connected";
  return NextResponse.json(
    { ok, db: dbStatus, redis: redisStatus, timestamp: new Date().toISOString() },
    { status: ok ? 200 : 500 }
  );
}
