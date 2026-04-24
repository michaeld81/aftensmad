import { kv } from '@vercel/kv';
import { generateWeekPlan } from '../../lib/recipes';
import WeekView from './WeekView';

function getISOWeek(date) {
  const target = new Date(date);
  const dayNr = (target.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = target.valueOf();
  target.setMonth(0, 1);
  if (target.getDay() !== 4) {
    target.setMonth(0, 1 + ((4 - target.getDay()) + 7) % 7);
  }
  return 1 + Math.ceil((firstThursday - target) / 604800000);
}

async function getCurrentWeekPlan() {
  const weekNumber = getISOWeek(new Date());
  const key = `week:${weekNumber}:v2`;
  
  try {
    let plan = await kv.get(key);
    if (!plan) {
      plan = generateWeekPlan(weekNumber);
      await kv.set(key, plan, { ex: 60 * 60 * 24 * 14 });
    }
    return { weekNumber, plan };
  } catch (err) {
    return { weekNumber, plan: generateWeekPlan(weekNumber) };
  }
}

export default async function UgePage() {
  const { weekNumber, plan } = await getCurrentWeekPlan();
  return <WeekView initialPlan={plan} weekNumber={weekNumber} />;
}

export const dynamic = 'force-dynamic';
