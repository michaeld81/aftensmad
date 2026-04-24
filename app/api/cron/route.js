import { kv } from '@vercel/kv';
import { Resend } from 'resend';
import { generateWeekPlan, buildShoppingList, buildRecipeSearchUrl } from '../../../lib/recipes';
import { NextResponse } from 'next/server';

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

function buildEmailHtml({ weekNumber, plan, total, link, uniqueCount, leftoverCount }) {
  const days = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];
  const isEvenWeek = weekNumber % 2 === 0;

  const recipeRows = plan.map((meal, idx) => {
    const { recipe, isLeftover } = meal;
    const isFav = recipe.category === 'favorit';
    
    if (isLeftover) {
      return `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #F0E9DC;vertical-align:top;background:#F5F0E6;">
          <div style="padding:0 8px;">
            <div style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#2D5016;font-weight:600;margin-bottom:2px;">
              ${days[idx]} · ♻️ RESTER
            </div>
            <div style="font-size:14px;color:#4A4A4A;font-style:italic;">
              Genopvarm gårsdagens ${recipe.name.toLowerCase()} - ingen madlavning 🎉
            </div>
          </div>
        </td>
      </tr>
      `;
    }
    
    const searchUrl = buildRecipeSearchUrl(recipe.recipeQuery, recipe.recipeSites);
    
    return `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #F0E9DC;vertical-align:top;">
        <div style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#6B6B6B;font-weight:600;margin-bottom:4px;">
          ${days[idx]}${isFav ? ' · <span style="color:#D4A017;">⭐ FAVORIT</span>' : ''}
        </div>
        <div style="font-size:15px;font-weight:600;color:#1A1A1A;margin-bottom:2px;">
          ${recipe.emoji} ${recipe.name}
        </div>
        <div style="font-size:12px;color:#6B6B6B;margin-bottom:8px;">
          ${recipe.time} min · ${recipe.description}
        </div>
        <a href="${searchUrl}" style="display:inline-block;font-size:12px;color:#2D5016;text-decoration:none;font-weight:600;background:#E8F0DE;padding:4px 10px;border-radius:6px;">
          🔍 Find opskrift online →
        </a>
      </td>
    </tr>
  `;
  }).join('');

  return `
<!DOCTYPE html>
<html lang="da">
<head>
<meta charset="UTF-8" />
<title>Ugens aftensmadsplan</title>
</head>
<body style="margin:0;padding:0;background:#FAF7F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#FAF7F2;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:20px;overflow:hidden;">
          
          <tr>
            <td style="padding:32px 40px 24px;">
              <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6B6B6B;font-weight:500;margin-bottom:4px;">
                Måltider & Marked
              </div>
              <h1 style="font-family:Georgia,serif;font-size:32px;font-style:italic;font-weight:500;color:#1A1A1A;margin:0 0 8px;line-height:1.1;">
                Ugens aftensmadsplan
              </h1>
              <p style="font-size:14px;color:#6B6B6B;margin:0;line-height:1.5;">
                Uge ${weekNumber} · ${isEvenWeek ? '🐷' : '🌱'} · ${uniqueCount} madlavningsdage${leftoverCount > 0 ? ` + ${leftoverCount} rester-dag${leftoverCount > 1 ? 'e' : ''} ♻️` : ''} · Estimeret ${total} kr
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:0 40px;">
              <a href="${link}" style="display:block;background:#1A1A1A;color:#FAF7F2;text-decoration:none;padding:16px 24px;border-radius:12px;text-align:center;font-weight:600;font-size:15px;">
                Åbn ugens plan og indkøbsliste →
              </a>
              <p style="font-size:12px;color:#999;margin:12px 0 0;text-align:center;">
                Skift retter ud, kopier indkøbsliste til Noter, tjek tilbud
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:32px 40px 16px;">
              <h2 style="font-family:Georgia,serif;font-size:20px;font-style:italic;font-weight:500;color:#1A1A1A;margin:0 0 16px;">
                Denne uges menu
              </h2>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${recipeRows}
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:8px 40px 32px;">
              <div style="background:#F0E9DC;border-radius:14px;padding:20px;text-align:center;">
                <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6B6B6B;font-weight:600;margin-bottom:4px;">
                  Estimeret total
                </div>
                <div style="font-family:Georgia,serif;font-size:28px;font-style:italic;font-weight:500;color:${total > 900 ? '#B8341B' : total <= 800 ? '#2D5016' : '#1A1A1A'};">
                  ${total} kr
                </div>
                <div style="font-size:12px;color:#6B6B6B;margin-top:4px;">
                  Mål 800 kr · Max 900 kr · Laveste af REMA/Netto
                </div>
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:0 40px 32px;">
              <div style="background:#FFF8E1;border-radius:14px;padding:16px 20px;">
                <div style="font-size:13px;color:#7A5A00;line-height:1.6;">
                  <b>💸 Spar penge:</b> Tjek aktuelle tilbud på kød og fisk på <a href="https://etilbudsavis.dk" style="color:#7A5A00;">eTilbudsavis.dk</a> - der er ofte 20-30% rabat i weekenden.
                </div>
              </div>
            </td>
          </tr>

          <tr>
            <td style="background:#FAF7F2;padding:24px 40px;text-align:center;">
              <p style="font-size:11px;color:#999;margin:0;line-height:1.6;">
                Sendt automatisk torsdag kl. 07 · 3-4 personer · Alt grønt, mejeri og æg er økologisk<br/>
                Opskriftslinks søger på Valdemarsro, Arla, Samvirke og andre kvalitetssider
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export async function GET(request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const now = new Date();
    const weekNumber = getISOWeek(now);
    
    const plan = generateWeekPlan(weekNumber);
    await kv.set(`week:${weekNumber}:v2`, plan, { ex: 60 * 60 * 24 * 14 });
    
    const { total } = buildShoppingList(plan);
    const uniqueCount = new Set(plan.map(m => m.recipe.id)).size;
    const leftoverCount = plan.filter(m => m.isLeftover).length;
    const link = `${process.env.NEXT_PUBLIC_SITE_URL}/uge`;
    
    const recipients = (process.env.EMAIL_RECIPIENTS || '').split(',').map(e => e.trim()).filter(Boolean);
    
    if (recipients.length === 0) {
      return NextResponse.json({ error: 'Ingen modtagere konfigureret' }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const html = buildEmailHtml({ weekNumber, plan, total, link, uniqueCount, leftoverCount });

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'Måltider <onboarding@resend.dev>',
      to: recipients,
      subject: `🍲 Ugens aftensmad – Uge ${weekNumber}`,
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      weekNumber,
      recipients: recipients.length,
      total,
      uniqueCount,
      leftoverCount,
      emailId: data?.id,
    });
  } catch (err) {
    console.error('Cron error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
