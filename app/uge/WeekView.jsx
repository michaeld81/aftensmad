'use client';

import { useState, useMemo } from 'react';
import { Clock, Users, ShoppingCart, RefreshCw, Check, ExternalLink, ChefHat, Leaf, Flame, X, ArrowRight, Wallet, Sparkles, Copy, FileText, Tag, Star, Lightbulb, Recycle, Search, BookOpen } from 'lucide-react';
import { RECIPES, BUTIK_ORDER, BUTIK_EMOJI, generateWeekPlan, buildShoppingList, etilbudsavisLink, buildRecipeSearchUrl } from '../../lib/recipes';

export default function WeekView({ initialPlan, weekNumber }) {
  const [activeTab, setActiveTab] = useState('ugeplan');
  const [weekPlan, setWeekPlan] = useState(initialPlan);
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');

  const days = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];
  const BUDGET = 900;
  const TARGET = 800;
  const isEvenWeek = weekNumber % 2 === 0;

  const { list: shoppingList, total: totalPrice } = useMemo(
    () => buildShoppingList(weekPlan),
    [weekPlan]
  );

  const groupedList = useMemo(() => {
    const groups = {};
    shoppingList.forEach(item => {
      if (!groups[item.butik]) groups[item.butik] = [];
      groups[item.butik].push(item);
    });
    return BUTIK_ORDER
      .filter(section => groups[section])
      .map(section => ({ section, items: groups[section] }));
  }, [shoppingList]);

  const offerItems = shoppingList.filter(i => i.checkOffer);
  const budgetUsed = (totalPrice / BUDGET) * 100;
  const remaining = BUDGET - totalPrice;
  const økoItems = shoppingList.filter(i => i.øko).length;
  const uniqueRecipes = new Set(weekPlan.map(m => m.recipe.id)).size;
  const leftoverDays = weekPlan.filter(m => m.isLeftover).length;

  const formatListForNotes = () => {
    let text = `🛒 Indkøbsliste – Uge ${weekNumber}\n`;
    text += `${uniqueRecipes} retter · ${leftoverDays} rester-dage · ca. ${totalPrice} kr\n\n`;
    groupedList.forEach(({ section, items }) => {
      text += `${BUTIK_EMOJI[section] || ''} ${section.toUpperCase()}\n`;
      items.forEach(item => {
        const økoTag = item.øko ? ' (ØKO)' : '';
        const doubledTag = item.doubled ? ' [x2 - stretch]' : '';
        const offerTag = item.checkOffer ? ' 💸' : '';
        text += `☐ ${item.name}${økoTag}${doubledTag}${offerTag} – ${item.qty}\n`;
      });
      text += '\n';
    });
    text += `—\nUgens retter:\n`;
    weekPlan.forEach((meal, idx) => {
      const suffix = meal.isLeftover ? ' ♻️ rester' : '';
      text += `${days[idx]}: ${meal.recipe.name}${suffix}\n`;
    });
    text += `\n💸 = tjek tilbud på eTilbudsavis.dk`;
    return text;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(formatListForNotes());
      setCopyFeedback('Kopieret!');
      setTimeout(() => setCopyFeedback(''), 2000);
    } catch {
      setCopyFeedback('Markér og kopiér manuelt');
      setTimeout(() => setCopyFeedback(''), 3000);
    }
  };

  const shuffleAll = () => {
    setWeekPlan(generateWeekPlan(weekNumber));
    setCheckedItems({});
  };

  const toggleChecked = (itemName) => {
    setCheckedItems(prev => ({ ...prev, [itemName]: !prev[itemName] }));
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #FAF7F2 0%, #F0E9DC 100%)',
      fontFamily: '"DM Sans", system-ui, sans-serif',
      color: '#1A1A1A',
      paddingBottom: '120px',
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .display-font { font-family: "Fraunces", serif; font-optical-sizing: auto; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .day-card { animation: fadeInUp 0.5s ease-out backwards; }
        .day-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
        button { cursor: pointer; font-family: inherit; border: none; transition: all 0.2s ease; }
        button:hover { transform: translateY(-1px); }
        button:active { transform: translateY(0); }
        .tab-btn.active { background: #1A1A1A; color: #FAF7F2; }
        .ingredient-row:hover { background: rgba(26, 26, 26, 0.03); }
        .checked { opacity: 0.4; text-decoration: line-through; }
        @media (max-width: 768px) { .responsive-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      <header style={{ padding: '32px 24px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #2D5016 0%, #4A7C2A 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <ChefHat size={24} color="#FAF7F2" strokeWidth={2} />
            </div>
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6B6B6B', fontWeight: 500 }}>
                Måltider & Marked
              </div>
              <div className="display-font" style={{ fontSize: '20px', fontWeight: 700, lineHeight: 1 }}>
                Uge {weekNumber}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#FFF', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)' }}>
              <Users size={14} color="#6B6B6B" />
              <span style={{ fontSize: '13px', color: '#6B6B6B' }}>3-4 pers</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#FFF', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)' }}>
              <Sparkles size={14} color="#4A7C2A" />
              <span style={{ fontSize: '13px', color: '#4A7C2A', fontWeight: 600 }}>Økologisk</span>
            </div>
            {leftoverDays > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#E0F0E4', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)', fontSize: '13px', fontWeight: 600, color: '#2D5016' }}>
                <Recycle size={14} />
                {leftoverDays} rester-dag{leftoverDays > 1 ? 'e' : ''}
              </div>
            )}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: isEvenWeek ? '#F0E0DE' : '#E8F0DE',
              padding: '6px 12px', borderRadius: '20px',
              border: '1px solid rgba(0,0,0,0.06)', fontSize: '13px', fontWeight: 600,
              color: isEvenWeek ? '#7C3B1E' : '#2D5016',
            }}>
              {isEvenWeek ? 'Lige uge 🐷' : 'Ulige uge 🌱'}
            </div>
          </div>
        </div>

        <div style={{
          background: '#FFF', borderRadius: '20px', padding: '24px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.05)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6B6B6B', fontWeight: 500, marginBottom: '4px' }}>
                Ugebudget
              </div>
              <div className="display-font" style={{ fontSize: '36px', fontWeight: 500, lineHeight: 1 }}>
                <span style={{ color: totalPrice > BUDGET ? '#B8341B' : totalPrice <= TARGET ? '#2D5016' : '#1A1A1A' }}>{totalPrice}</span>
                <span style={{ color: '#BBB', fontSize: '20px' }}> kr</span>
              </div>
              <div style={{ fontSize: '12px', color: '#6B6B6B', marginTop: '4px' }}>
                Mål: {TARGET} kr · Max: {BUDGET} kr · {uniqueRecipes} madlavningsdage
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontSize: '13px', color: remaining >= 0 ? '#4A7C2A' : '#B8341B',
                fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end',
              }}>
                <Wallet size={14} />
                {remaining >= 0 ? `${remaining} kr under max` : `${Math.abs(remaining)} kr over`}
              </div>
              <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
                {shoppingList.length} varer · {økoItems} øko
              </div>
            </div>
          </div>
          <div style={{ height: '8px', background: '#F0E9DC', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
            <div style={{
              height: '100%', width: `${Math.min(budgetUsed, 100)}%`,
              background: totalPrice > BUDGET ? 'linear-gradient(90deg, #B8341B, #E55A3C)' : totalPrice <= TARGET ? 'linear-gradient(90deg, #2D5016, #4A7C2A)' : 'linear-gradient(90deg, #D4A017, #E5B830)',
              borderRadius: '4px', transition: 'width 0.5s ease',
            }} />
          </div>

          {offerItems.length > 0 && (
            <div style={{
              marginTop: '16px',
              padding: '12px 16px',
              background: '#FFF8E1',
              borderRadius: '12px',
              fontSize: '13px',
              color: '#7A5A00',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <Tag size={14} />
              <span><b>Tip:</b> Tjek tilbud på {offerItems.length} dyrere ingredienser via links i indkøbslisten</span>
            </div>
          )}
        </div>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'flex', gap: '8px', marginBottom: '24px',
          background: 'rgba(26, 26, 26, 0.04)', padding: '6px',
          borderRadius: '14px', width: 'fit-content',
        }}>
          <button className={`tab-btn ${activeTab === 'ugeplan' ? 'active' : ''}`} onClick={() => setActiveTab('ugeplan')}
            style={{
              padding: '10px 20px', borderRadius: '10px',
              background: activeTab === 'ugeplan' ? '#1A1A1A' : 'transparent',
              color: activeTab === 'ugeplan' ? '#FAF7F2' : '#1A1A1A',
              fontSize: '14px', fontWeight: 600,
            }}>Ugeplan</button>
          <button className={`tab-btn ${activeTab === 'indkob' ? 'active' : ''}`} onClick={() => setActiveTab('indkob')}
            style={{
              padding: '10px 20px', borderRadius: '10px',
              background: activeTab === 'indkob' ? '#1A1A1A' : 'transparent',
              color: activeTab === 'indkob' ? '#FAF7F2' : '#1A1A1A',
              fontSize: '14px', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
            <ShoppingCart size={14} />Indkøbsliste
          </button>
        </div>
      </div>

      {activeTab === 'ugeplan' && (
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 className="display-font" style={{ fontSize: '28px', fontWeight: 500, fontStyle: 'italic' }}>
                Denne uges menu
              </h2>
              <p style={{ fontSize: '13px', color: '#6B6B6B', marginTop: '4px' }}>
                {leftoverDays > 0 ? (
                  <><Recycle size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {leftoverDays} ret{leftoverDays > 1 ? 'ter' : ''} strækkes over 2 dage - du laver mad {uniqueRecipes} gange</>
                ) : 'Alle retter laves fra bunden'}
              </p>
            </div>
            <button onClick={shuffleAll} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '10px 16px', background: '#FFF',
              borderRadius: '12px', fontSize: '13px', fontWeight: 600,
              border: '1px solid rgba(0,0,0,0.08)',
            }}>
              <RefreshCw size={14} />Ny ugeplan
            </button>
          </div>

          <div className="responsive-grid" style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px',
          }}>
            {weekPlan.map((meal, idx) => {
              const { recipe, isLeftover } = meal;
              return (
                <div key={`${recipe.id}-${idx}`} className="day-card"
                  style={{
                    background: isLeftover ? '#F5F0E6' : '#FFF',
                    borderRadius: '20px', padding: '24px',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                    border: recipe.category === 'favorit' ? '1px solid rgba(215, 150, 30, 0.3)' : isLeftover ? '1px dashed rgba(45, 80, 22, 0.2)' : '1px solid rgba(0,0,0,0.05)',
                    cursor: 'pointer', transition: 'all 0.3s ease',
                    animationDelay: `${idx * 0.05}s`,
                    position: 'relative', overflow: 'hidden',
                    opacity: isLeftover ? 0.85 : 1,
                  }}
                  onClick={() => setSelectedRecipe({ recipe, dayIndex: idx, isLeftover })}>
                  <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '80px', opacity: isLeftover ? 0.06 : 0.1 }}>
                    {isLeftover ? '♻️' : recipe.emoji}
                  </div>
                  <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6B6B6B', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span>{days[idx]}</span>
                    {isLeftover && (
                      <span style={{ color: '#2D5016', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <Recycle size={10} /> RESTER
                      </span>
                    )}
                    {recipe.category === 'favorit' && !isLeftover && (
                      <span style={{ color: '#D4A017', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                        <Star size={10} fill="#D4A017" /> FAVORIT
                      </span>
                    )}
                  </div>
                  <h3 className="display-font" style={{ fontSize: '22px', fontWeight: 500, lineHeight: 1.15, marginBottom: '8px', paddingRight: '40px' }}>
                    {recipe.name}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#6B6B6B', lineHeight: 1.5, marginBottom: '16px' }}>
                    {isLeftover ? 'Genopvarm resterne fra gårdagen. Ingen madlavning i dag 🎉' : recipe.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    {isLeftover ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#2D5016', background: '#E0F0E4', padding: '4px 10px', borderRadius: '20px', fontWeight: 500 }}>
                        <Clock size={12} /> 5-10 min opvarmning
                      </span>
                    ) : (
                      <>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#1A1A1A', background: '#F0E9DC', padding: '4px 10px', borderRadius: '20px', fontWeight: 500 }}>
                          <Clock size={12} /> {recipe.time} min
                        </span>
                        {recipe.category === 'vegetar' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#2D5016', background: '#E8F0DE', padding: '4px 10px', borderRadius: '20px', fontWeight: 500 }}><Leaf size={12} /> Vegetar</span>}
                        {recipe.category === 'fisk' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#1E4D7C', background: '#DEE8F0', padding: '4px 10px', borderRadius: '20px', fontWeight: 500 }}>🐟 Fisk</span>}
                        {recipe.category === 'kød' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#7C3B1E', background: '#F0E0DE', padding: '4px 10px', borderRadius: '20px', fontWeight: 500 }}><Flame size={12} /> Kylling</span>}
                        {recipe.canStretch && weekPlan.some(m => m.recipe.id === recipe.id && m.isLeftover) && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#2D5016', background: '#E0F0E4', padding: '4px 10px', borderRadius: '20px', fontWeight: 500 }}>
                            <Recycle size={10} /> Dobbelt portion
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {activeTab === 'indkob' && (
        <main style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', gap: '16px', flexWrap: 'wrap' }}>
            <div>
              <h2 className="display-font" style={{ fontSize: '28px', fontWeight: 500, fontStyle: 'italic', marginBottom: '6px' }}>
                Indkøbsliste
              </h2>
              <p style={{ fontSize: '14px', color: '#6B6B6B' }}>
                {leftoverDays > 0 && '×2 = dobbelt portion til rester-dag · '}💸 = tjek tilbud på eTilbudsavis
              </p>
            </div>
            <button onClick={() => setExportOpen(true)} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '12px 18px', background: '#1A1A1A', color: '#FAF7F2',
              borderRadius: '12px', fontSize: '14px', fontWeight: 600,
            }}>
              <FileText size={16} />Kopier til Noter
            </button>
          </div>

          {groupedList.map(({ section, items }) => (
            <div key={section} style={{ marginBottom: '20px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 16px 12px',
                fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase',
                color: '#6B6B6B', fontWeight: 600,
              }}>
                <span style={{ fontSize: '16px' }}>{BUTIK_EMOJI[section]}</span>
                <span>{section}</span>
                <span style={{ color: '#BBB', fontWeight: 500 }}>· {items.length}</span>
              </div>
              <div style={{
                background: '#FFF', borderRadius: '20px', padding: '8px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                border: '1px solid rgba(0,0,0,0.05)',
              }}>
                {items.map((item, idx) => (
                  <div key={item.name}
                    className={`ingredient-row ${checkedItems[item.name] ? 'checked' : ''}`}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      padding: '14px 16px', borderRadius: '12px',
                      borderBottom: idx < items.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none',
                      transition: 'all 0.2s',
                    }}>
                    <button onClick={() => toggleChecked(item.name)}
                      style={{
                        width: '24px', height: '24px', borderRadius: '8px',
                        border: '2px solid', borderColor: checkedItems[item.name] ? '#4A7C2A' : '#DDD',
                        background: checkedItems[item.name] ? '#4A7C2A' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                      {checkedItems[item.name] && <Check size={14} color="#FFF" strokeWidth={3} />}
                    </button>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px', flexWrap: 'wrap' }}>
                        <div style={{ fontSize: '15px', fontWeight: 600 }}>{item.name}</div>
                        {item.øko && (
                          <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '3px',
                            fontSize: '10px', color: '#FFF', background: '#4A7C2A',
                            padding: '2px 6px', borderRadius: '6px',
                            fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase',
                          }}>
                            <Sparkles size={8} /> Øko
                          </span>
                        )}
                        {item.doubled && (
                          <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '3px',
                            fontSize: '10px', color: '#2D5016', background: '#E0F0E4',
                            padding: '2px 6px', borderRadius: '6px',
                            fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase',
                          }}>
                            <Recycle size={8} /> ×2
                          </span>
                        )}
                        {item.checkOffer && (
                          <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '3px',
                            fontSize: '10px', color: '#7A5A00', background: '#FFF8E1',
                            padding: '2px 6px', borderRadius: '6px',
                            fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase',
                          }}>
                            <Tag size={8} /> Tilbud
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6B6B6B' }}>
                        {item.qty} · {item.recipes.join(', ')}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', marginRight: '4px' }}>
                      <div style={{ fontSize: '15px', fontWeight: 600 }}>
                        {item.price > 0 ? `~${item.price} kr` : '—'}
                      </div>
                    </div>
                    {item.checkOffer ? (
                      <button onClick={() => window.open(etilbudsavisLink(item.name), '_blank')}
                        style={{
                          width: '36px', height: '36px', borderRadius: '10px',
                          background: '#D4A017', color: '#FFF',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                        }} title="Tjek tilbud">
                        <Tag size={14} />
                      </button>
                    ) : (
                      <button onClick={() => window.open(`https://shop.rema1000.dk/search?q=${encodeURIComponent(item.rema)}`, '_blank')}
                        style={{
                          width: '36px', height: '36px', borderRadius: '10px',
                          background: '#1A1A1A', color: '#FFF',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                        }} title="Søg i REMA">
                        <ExternalLink size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{
            marginTop: '12px', padding: '20px 24px',
            background: '#1A1A1A', color: '#FAF7F2', borderRadius: '20px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '12px',
          }}>
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.7, fontWeight: 500 }}>
                Estimeret total
              </div>
              <div className="display-font" style={{ fontSize: '28px', fontWeight: 500 }}>
                {totalPrice} kr
              </div>
              <div style={{ fontSize: '12px', opacity: 0.7, marginTop: '2px' }}>
                {uniqueRecipes} retter · {leftoverDays} rester-dage · Baseret på laveste af REMA/Netto
              </div>
            </div>
          </div>
        </main>
      )}

      {exportOpen && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(26,26,26,0.5)', backdropFilter: 'blur(6px)',
          zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '24px',
        }} onClick={() => setExportOpen(false)}>
          <div style={{
            background: '#FAF7F2', borderRadius: '24px',
            maxWidth: '600px', width: '100%', maxHeight: '90vh',
            overflowY: 'auto', animation: 'slideDown 0.3s ease-out',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '32px 32px 20px', position: 'relative' }}>
              <button onClick={() => setExportOpen(false)} style={{
                position: 'absolute', top: '20px', right: '20px',
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'rgba(26,26,26,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <X size={18} />
              </button>
              <div style={{ fontSize: '40px', marginBottom: '8px' }}>📝</div>
              <h2 className="display-font" style={{ fontSize: '26px', fontWeight: 500, lineHeight: 1.1, marginBottom: '8px' }}>
                Kopiér til iPhone Noter
              </h2>
              <p style={{ fontSize: '14px', color: '#6B6B6B', lineHeight: 1.5 }}>
                Kopiér listen og paste på iCloud.com/notes - synkroniserer til din iPhone.
              </p>
            </div>

            <div style={{ padding: '0 32px 16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button onClick={copyToClipboard} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '14px 20px',
                background: copyFeedback === 'Kopieret!' ? '#4A7C2A' : '#1A1A1A',
                color: '#FAF7F2',
                borderRadius: '12px', fontSize: '14px', fontWeight: 600,
                flex: '1 1 180px', justifyContent: 'center',
              }}>
                {copyFeedback === 'Kopieret!' ? <Check size={16} /> : <Copy size={16} />}
                {copyFeedback || '1. Kopiér listen'}
              </button>
              <button onClick={() => window.open('https://www.icloud.com/notes', '_blank')} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '14px 20px', background: '#FFF', color: '#1A1A1A',
                borderRadius: '12px', fontSize: '14px', fontWeight: 600,
                border: '1px solid rgba(0,0,0,0.08)',
                flex: '1 1 180px', justifyContent: 'center',
              }}>
                <ExternalLink size={16} />2. Åbn iCloud Notes
              </button>
            </div>

            <div style={{ padding: '0 32px 32px' }}>
              <div style={{
                background: '#FFF', border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '14px', padding: '20px',
                fontFamily: '"SF Mono", Menlo, monospace',
                fontSize: '12px', lineHeight: 1.7,
                color: '#1A1A1A', whiteSpace: 'pre-wrap',
                maxHeight: '280px', overflowY: 'auto',
              }}>
                {formatListForNotes()}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedRecipe && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(26,26,26,0.5)', backdropFilter: 'blur(6px)',
          zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '24px',
        }} onClick={() => setSelectedRecipe(null)}>
          <div style={{
            background: '#FAF7F2', borderRadius: '24px',
            maxWidth: '700px', width: '100%', maxHeight: '90vh',
            overflowY: 'auto', animation: 'slideDown 0.3s ease-out',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '40px 40px 24px', position: 'relative' }}>
              <button onClick={() => setSelectedRecipe(null)} style={{
                position: 'absolute', top: '20px', right: '20px',
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'rgba(26,26,26,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <X size={18} />
              </button>
              <div style={{ fontSize: '60px', marginBottom: '8px' }}>{selectedRecipe.isLeftover ? '♻️' : selectedRecipe.recipe.emoji}</div>
              <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#6B6B6B', fontWeight: 600, marginBottom: '4px' }}>
                {days[selectedRecipe.dayIndex]}
                {selectedRecipe.isLeftover && <span style={{ marginLeft: '8px', color: '#2D5016' }}>♻️ RESTER</span>}
                {selectedRecipe.recipe.category === 'favorit' && !selectedRecipe.isLeftover && <span style={{ marginLeft: '8px', color: '#D4A017' }}>⭐ FAVORIT</span>}
              </div>
              <h2 className="display-font" style={{ fontSize: '32px', fontWeight: 500, lineHeight: 1.1, marginBottom: '12px' }}>
                {selectedRecipe.recipe.name}
              </h2>
              
              {selectedRecipe.isLeftover ? (
                <div style={{
                  padding: '16px 20px',
                  background: '#E0F0E4',
                  borderRadius: '12px',
                  fontSize: '14px',
                  color: '#2D5016',
                  lineHeight: 1.6,
                }}>
                  <b>Ingen madlavning i dag.</b> Genopvarm resterne fra gårsdagens {selectedRecipe.recipe.name.toLowerCase()}. 
                  <br/><br/>
                  <b>Genopvarmning:</b>
                  {(() => {
                    const cat = selectedRecipe.recipe.emoji;
                    if (cat === '🍲' || cat === '🍛' || cat === '🌶️') return ' Varm i gryde ved svag-mellem varme 8-10 min under omrøring. Tilsæt evt. lidt vand hvis det er blevet for tykt.';
                    if (cat === '🍝' || cat === '🥘') return ' Varm i ovn ved 180°C i 15 min dækket med folie, eller i microbølgeovn 3-5 min. Kog evt. frisk pasta til.';
                    if (cat === '🍗') return ' Varm i ovn ved 180°C i 10-15 min, eller i mikroovn 3 min. Tilsæt evt. lidt bouillon så det ikke tørrer ud.';
                    if (cat === '🍖') return ' Frikadeller varmes bedst på pande med lidt smør, eller kolde på rugbrød - lige så godt!';
                    return ' Varm i mikroovn 3-5 min eller i gryde ved svag varme.';
                  })()}
                </div>
              ) : (
                <>
                  <p style={{ fontSize: '15px', color: '#6B6B6B', lineHeight: 1.5, marginBottom: '16px' }}>
                    {selectedRecipe.recipe.description}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', background: '#F0E9DC', padding: '6px 12px', borderRadius: '20px', fontWeight: 500 }}>
                      <Clock size={13} /> {selectedRecipe.recipe.time} min
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', background: '#F0E9DC', padding: '6px 12px', borderRadius: '20px', fontWeight: 500 }}>
                      <Users size={13} /> {selectedRecipe.recipe.servings} pers
                    </span>
                    {weekPlan.some(m => m.recipe.id === selectedRecipe.recipe.id && m.isLeftover) && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', background: '#E0F0E4', color: '#2D5016', padding: '6px 12px', borderRadius: '20px', fontWeight: 500 }}>
                        <Recycle size={13} /> Lav dobbelt portion
                      </span>
                    )}
                  </div>
                  
                  {/* Find-opskrifter-online knap */}
                  <button
                    onClick={() => window.open(buildRecipeSearchUrl(selectedRecipe.recipe.recipeQuery, selectedRecipe.recipe.recipeSites), '_blank')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '14px 18px',
                      background: 'linear-gradient(135deg, #2D5016 0%, #4A7C2A 100%)',
                      color: '#FFF',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: 600,
                      width: '100%',
                      justifyContent: 'space-between',
                      marginBottom: '4px',
                    }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <BookOpen size={18} />
                      Find denne opskrift online
                    </span>
                    <ExternalLink size={16} />
                  </button>
                  <p style={{ fontSize: '11px', color: '#999', margin: '0 0 16px', textAlign: 'center' }}>
                    Søger på Valdemarsro, Arla, Samvirke og andre kvalitetssider
                  </p>
                  
                  {selectedRecipe.recipe.tip && (
                    <div style={{
                      padding: '12px 16px',
                      background: '#FFF8E1',
                      borderRadius: '12px',
                      fontSize: '13px',
                      color: '#7A5A00',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                    }}>
                      <Lightbulb size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><b>Tip:</b> {selectedRecipe.recipe.tip}</span>
                    </div>
                  )}
                </>
              )}
            </div>
            
            {!selectedRecipe.isLeftover && (
              <div style={{ padding: '0 40px 32px' }}>
                <h3 className="display-font" style={{ fontSize: '20px', fontWeight: 500, fontStyle: 'italic', marginBottom: '12px' }}>
                  Ingredienser
                </h3>
                <div style={{ marginBottom: '28px' }}>
                  {selectedRecipe.recipe.ingredients.map((ing, i) => (
                    <div key={i} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '8px 0', fontSize: '14px',
                      borderBottom: '1px dashed rgba(0,0,0,0.08)', gap: '8px',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span>{ing.name}</span>
                        {ing.øko && (
                          <span style={{ fontSize: '9px', color: '#FFF', background: '#4A7C2A', padding: '1px 5px', borderRadius: '4px', fontWeight: 700, letterSpacing: '0.5px' }}>ØKO</span>
                        )}
                      </div>
                      <span style={{ color: '#6B6B6B', flexShrink: 0 }}>{ing.qty}</span>
                    </div>
                  ))}
                </div>
                
                <h3 className="display-font" style={{ fontSize: '20px', fontWeight: 500, fontStyle: 'italic', marginBottom: '6px' }}>
                  Fremgangsmåde
                </h3>
                <p style={{ fontSize: '12px', color: '#999', marginBottom: '12px', fontStyle: 'italic' }}>
                  Forenklet guide - find detaljerede opskrifter via knappen ovenfor
                </p>
                <ol style={{ listStyle: 'none', padding: 0 }}>
                  {selectedRecipe.recipe.steps.map((step, i) => (
                    <li key={i} style={{
                      display: 'flex', gap: '16px', padding: '12px 0',
                      fontSize: '14px', lineHeight: 1.6,
                    }}>
                      <div style={{
                        width: '28px', height: '28px', borderRadius: '50%',
                        background: '#1A1A1A', color: '#FAF7F2',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', fontWeight: 600, flexShrink: 0,
                      }}>{i + 1}</div>
                      <div>{step}</div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
