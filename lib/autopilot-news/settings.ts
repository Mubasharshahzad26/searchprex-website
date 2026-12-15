// lib/autopilot-news/settings.ts
//
// Unguarded on purpose: the cron route authenticates with CRON_SECRET and calls
// these directly. The admin UI reaches them only through the guarded actions in
// app/content-admin/news-autopilot/actions.ts.

import { db } from "@/lib/db";

export interface AutopilotSettings {
  enabled: boolean;
  autoPublish: boolean;
  dailyLimit: number;
}

const CONFIG_KEY = "news_autopilot_config";
const LAST_RUN_KEY = "news_autopilot_last_run";
const CRON_LOCK_KEY = "news_autopilot_cron_lock";
const PUBLISH_LOCK_KEY = "news_autopilot_publish_lock";

export interface AutopilotRunStatus {
  at: string;
  status: string;
  message?: string;
  candidateTitle?: string;
  publishedUrl?: string;
  importanceScore?: number;
}

const DEFAULT_SETTINGS: AutopilotSettings = {
  enabled: false,
  autoPublish: false,
  dailyLimit: 3,
};

export async function readAutopilotSettings(): Promise<AutopilotSettings> {
  try {
    const rows = await db.$queryRaw<Array<{ value: string }>>`
      SELECT value FROM mso_cloud_config WHERE key = ${CONFIG_KEY}
    `;
    if (rows?.[0]?.value) {
      const parsed = JSON.parse(rows[0].value) as Partial<AutopilotSettings>;
      return {
        enabled: Boolean(parsed.enabled),
        autoPublish: Boolean(parsed.autoPublish),
        dailyLimit: Math.min(10, Math.max(1, Math.floor(Number(parsed.dailyLimit)) || DEFAULT_SETTINGS.dailyLimit)),
      };
    }
  } catch {
    // fallback defaults
  }
  return DEFAULT_SETTINGS;
}

export async function writeAutopilotSettings(settings: AutopilotSettings): Promise<boolean> {
  const clean: AutopilotSettings = {
    enabled: Boolean(settings.enabled),
    autoPublish: Boolean(settings.autoPublish),
    dailyLimit: Math.min(10, Math.max(1, Math.floor(Number(settings.dailyLimit)) || DEFAULT_SETTINGS.dailyLimit)),
  };
  try {
    const value = JSON.stringify(clean);
    await db.$executeRaw`
      INSERT INTO mso_cloud_config (key, value, updated_at)
      VALUES (${CONFIG_KEY}, ${value}, NOW())
      ON CONFLICT (key) DO UPDATE
      SET value = ${value}, updated_at = NOW()
    `;
    return true;
  } catch (err) {
    console.error("[news-settings] Update config failed:", err);
    return false;
  }
}

export async function countNewsPublishedToday(): Promise<number | null> {
  try {
    // Reset the daily cap at midnight Pakistan time, the admin's operating
    // timezone (UTC+5), rather than at a UTC boundary.
    const shiftedToPakistan = new Date(Date.now() + 5 * 60 * 60 * 1000);
    shiftedToPakistan.setUTCHours(0, 0, 0, 0);
    const today = new Date(shiftedToPakistan.getTime() - 5 * 60 * 60 * 1000);

    return await db.marketingBlog.count({
      where: {
        category: { contains: "SEO News", mode: "insensitive" },
        published: true,
        publishedAt: { gte: today },
      },
    });
  } catch {
    // A database failure must fail closed; treating it as zero can over-publish.
    return null;
  }
}

export async function readAutopilotLastRun(): Promise<AutopilotRunStatus | null> {
  try {
    const rows = await db.$queryRaw<Array<{ value: string }>>`
      SELECT value FROM mso_cloud_config WHERE key = ${LAST_RUN_KEY}
    `;
    return rows?.[0]?.value ? (JSON.parse(rows[0].value) as AutopilotRunStatus) : null;
  } catch {
    return null;
  }
}

export async function recordAutopilotRun(
  status: Omit<AutopilotRunStatus, "at">
): Promise<void> {
  const value = JSON.stringify({ ...status, at: new Date().toISOString() });
  await db.$executeRaw`
    INSERT INTO mso_cloud_config (key, value, updated_at)
    VALUES (${LAST_RUN_KEY}, ${value}, NOW())
    ON CONFLICT (key) DO UPDATE SET value = ${value}, updated_at = NOW()
  `;
}

async function claimLease(key: string, ttlMinutes: number): Promise<string | null> {
  const token = crypto.randomUUID();
  try {
    const rows = await db.$queryRaw<Array<{ value: string }>>`
      INSERT INTO mso_cloud_config (key, value, updated_at)
      VALUES (${key}, ${token}, NOW())
      ON CONFLICT (key) DO UPDATE SET value = ${token}, updated_at = NOW()
      WHERE mso_cloud_config.updated_at < NOW() - (${ttlMinutes} * INTERVAL '1 minute')
      RETURNING value
    `;
    return rows?.[0]?.value === token ? token : null;
  } catch (err) {
    console.error(`[news-settings] Could not claim ${key}:`, err);
    return null;
  }
}

async function releaseLease(key: string, token: string): Promise<void> {
  try {
    await db.$executeRaw`DELETE FROM mso_cloud_config WHERE key = ${key} AND value = ${token}`;
  } catch (err) {
    console.warn(`[news-settings] Could not release ${key}:`, err);
  }
}

export const claimNewsCronLock = () => claimLease(CRON_LOCK_KEY, 5);
export const releaseNewsCronLock = (token: string) => releaseLease(CRON_LOCK_KEY, token);
export const claimNewsPublishLock = () => claimLease(PUBLISH_LOCK_KEY, 5);
export const releaseNewsPublishLock = (token: string) => releaseLease(PUBLISH_LOCK_KEY, token);
