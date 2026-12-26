import { Redis } from '@upstash/redis';

const PROJECTS_CACHE_KEY = 'projects:public:v1';
const PROJECTS_CACHE_TTL_SECONDS = 300;

let redis;
function getRedis() {
  if (redis !== undefined) return redis;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  redis = url && token ? new Redis({ url, token }) : null;
  return redis;
}

export async function getCachedProjects() {
  const client = getRedis();
  if (!client) return null;
  try {
    return await client.get(PROJECTS_CACHE_KEY);
  } catch (error) {
    console.warn('Redis project cache read failed:', error.message);
    return null;
  }
}

export async function cacheProjects(projects) {
  const client = getRedis();
  if (!client) return;
  try {
    await client.set(PROJECTS_CACHE_KEY, projects, { ex: PROJECTS_CACHE_TTL_SECONDS });
  } catch (error) {
    console.warn('Redis project cache write failed:', error.message);
  }
}

export async function invalidateProjectsCache() {
  const client = getRedis();
  if (!client) return;
  try {
    await client.del(PROJECTS_CACHE_KEY);
  } catch (error) {
    console.warn('Redis project cache invalidation failed:', error.message);
  }
}
