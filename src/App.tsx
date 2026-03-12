import { useState, useEffect } from 'react';

const vehicles = [
  {
    id: 1,
    name: 'Ford Ka 2012',
    type: 'Citadine',
    seats: 4,
    transmission: 'Manuel',
    fuel: 'Essence',
    pricePerDay: 35,
    image: '🚗',
    isEmoji: true,
    color: '#1a1a2e',
    badge: '',
    tags: ['Économique', 'Ville'],
  },
  {
    id: 2,
    name: 'Peugeot 207 RC',
    type: 'Sport',
    seats: 4,
    transmission: 'Manuel',
    fuel: 'Essence',
    pricePerDay: 55,
    image: '🏎️',
    isEmoji: true,
    color: '#0f3460',
    badge: 'SPORT',
    tags: ['Sport', 'Dynamique'],
  },
];

const steps = ['Choisir', 'Dates', 'Coordonnées', 'Confirmation'];

const formatDate = (d) => {
  if (!d) return '';
  return new Date(d).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const diffDays = (a, b) => {
  if (!a || !b) return 0;
  return Math.max(1, Math.round((new Date(b) - new Date(a)) / 86400000));
};

export default function DriveNow() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [dates, setDates] = useState({ start: '', end: '' });
  const [location, setLocation] = useState('Toulon');
  const [form, setForm] = useState({
    firstName: 'Hugo',
    lastName: '',
    email: '',
    phone: '',
    license: '',
  });
  const [filter, setFilter] = useState('Tous');
  const [confirmed, setConfirmed] = useState(false);
  const [reservationId] = useState(
    () => 'DRV-' + Math.random().toString(36).substr(2, 8).toUpperCase()
  );
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const t = setTimeout(() => setAnimate(false), 400);
    return () => clearTimeout(t);
  }, [step]);

  const days = diffDays(dates.start, dates.end);
  const total = selected ? days * selected.pricePerDay : 0;
  const types = ['Tous', ...new Set(vehicles.map((v) => v.type))];
  const filtered =
    filter === 'Tous' ? vehicles : vehicles.filter((v) => v.type === filter);

  const canGoNext = () => {
    if (step === 0) return !!selected;
    if (step === 1)
      return (
        dates.start && dates.end && new Date(dates.end) > new Date(dates.start)
      );
    if (step === 2)
      return (
        form.firstName &&
        form.lastName &&
        form.email &&
        form.phone &&
        form.license
      );
    return true;
  };

  const handleConfirm = () => setConfirmed(true);

  if (confirmed) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background:
            'linear-gradient(135deg, #0a0a0f 0%, #0d1117 50%, #0a0f1e 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'Playfair Display', Georgia, serif",
          padding: '20px',
        }}
      >
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap'); @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}} @keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}} @keyframes sparkle{0%{opacity:0;transform:scale(0)}50%{opacity:1}100%{opacity:0;transform:scale(2)}}`}</style>
        <div
          style={{
            textAlign: 'center',
            animation: 'fadeUp 0.6s ease',
            maxWidth: 500,
          }}
        >
          <div
            style={{
              fontSize: 80,
              animation: 'pulse 2s infinite',
              marginBottom: 20,
            }}
          >
            🎉
          </div>
          <div
            style={{
              color: '#c9a96e',
              fontSize: 13,
              letterSpacing: 6,
              textTransform: 'uppercase',
              fontFamily: "'DM Sans', sans-serif",
              marginBottom: 8,
            }}
          >
            Réservation Confirmée
          </div>
          <h1
            style={{
              color: '#fff',
              fontSize: 42,
              fontWeight: 900,
              margin: '0 0 8px',
            }}
          >
            Merci, Hugo !
          </h1>
          <div
            style={{
              background: 'rgba(201,169,110,0.1)',
              border: '1px solid rgba(201,169,110,0.3)',
              borderRadius: 12,
              padding: '16px 32px',
              display: 'inline-block',
              margin: '20px 0',
            }}
          >
            <div
              style={{
                color: '#c9a96e',
                fontSize: 11,
                letterSpacing: 4,
                fontFamily: "'DM Sans',sans-serif",
              }}
            >
              NUMÉRO DE RÉSERVATION
            </div>
            <div
              style={{
                color: '#fff',
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 3,
                fontFamily: "'DM Sans',sans-serif",
              }}
            >
              {reservationId}
            </div>
          </div>
          <div
            style={{
              color: 'rgba(255,255,255,0.7)',
              fontFamily: "'DM Sans',sans-serif",
              fontSize: 15,
              lineHeight: 1.8,
              marginBottom: 12,
            }}
          >
            <strong style={{ color: '#fff' }}>{selected?.name}</strong>
            <br />
            {formatDate(dates.start)} → {formatDate(dates.end)} • {days} jour
            {days > 1 ? 's' : ''}
            <br />
            Retrait : <strong style={{ color: '#c9a96e' }}>{location}</strong>
            <br />
            Total :{' '}
            <strong style={{ color: '#c9a96e', fontSize: 20 }}>{total}€</strong>
          </div>
          <div
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: 13,
              fontFamily: "'DM Sans',sans-serif",
              marginTop: 16,
            }}
          >
            Un email de confirmation a été envoyé à<br />
            <span style={{ color: '#c9a96e' }}>{form.email}</span>
          </div>
          <button
            onClick={() => {
              setConfirmed(false);
              setStep(0);
              setSelected(null);
              setDates({ start: '', end: '' });
            }}
            style={{
              marginTop: 32,
              background: 'linear-gradient(135deg, #c9a96e, #e8c98a)',
              border: 'none',
              borderRadius: 8,
              padding: '14px 40px',
              color: '#0a0a0f',
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: 2,
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            Nouvelle Réservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #0a0a0f 0%, #0d1117 50%, #0a0f1e 100%)',
        fontFamily: "'DM Sans', sans-serif",
        color: '#fff',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes glow { 0%,100% { box-shadow: 0 0 20px rgba(201,169,110,0.3); } 50% { box-shadow: 0 0 40px rgba(201,169,110,0.6); } }
        .card-hover { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); cursor: pointer; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.5) !important; }
        .btn-primary { transition: all 0.2s ease; cursor: pointer; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(201,169,110,0.4) !important; }
        .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; }
        .input-field { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; border-radius: 8px; padding: 12px 16px; width: 100%; font-size: 14px; font-family: 'DM Sans',sans-serif; transition: border-color 0.2s; outline: none; }
        .input-field:focus { border-color: #c9a96e; background: rgba(201,169,110,0.05); }
        .input-field::placeholder { color: rgba(255,255,255,0.3); }
        .filter-btn { border: 1px solid rgba(255,255,255,0.15); background: transparent; color: rgba(255,255,255,0.6); border-radius: 30px; padding: 6px 18px; font-size: 12px; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans',sans-serif; letter-spacing: 1px; }
        .filter-btn:hover, .filter-btn.active { background: rgba(201,169,110,0.15); border-color: #c9a96e; color: #c9a96e; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(201,169,110,0.3); border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div
        style={{
          padding: '24px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(10,10,15,0.8)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #c9a96e, #e8c98a)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
            }}
          >
            🚗
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: -0.5,
              }}
            >
              DriveNow
            </div>
            <div
              style={{
                fontSize: 10,
                color: '#c9a96e',
                letterSpacing: 3,
                textTransform: 'uppercase',
              }}
            >
              Premium Rental
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(201,169,110,0.1)',
            borderRadius: 30,
            padding: '8px 16px',
            border: '1px solid rgba(201,169,110,0.2)',
          }}
        >
          <span style={{ fontSize: 16 }}>👋</span>
          <span style={{ fontSize: 13, color: '#c9a96e' }}>Bonjour, Hugo</span>
        </div>
      </div>

      {/* Progress Steps */}
      <div style={{ padding: '32px 40px 0', maxWidth: 900, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 0,
            marginBottom: 40,
          }}
        >
          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                flex: i < steps.length - 1 ? 1 : 'none',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background:
                      i < step
                        ? 'linear-gradient(135deg,#c9a96e,#e8c98a)'
                        : i === step
                        ? 'rgba(201,169,110,0.2)'
                        : 'rgba(255,255,255,0.05)',
                    border:
                      i === step
                        ? '2px solid #c9a96e'
                        : '2px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    color:
                      i < step
                        ? '#0a0a0f'
                        : i === step
                        ? '#c9a96e'
                        : 'rgba(255,255,255,0.3)',
                    animation: i === step ? 'glow 2s infinite' : 'none',
                  }}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: i === step ? '#c9a96e' : 'rgba(255,255,255,0.3)',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {s}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background:
                      i < step
                        ? 'linear-gradient(90deg,#c9a96e,rgba(201,169,110,0.3))'
                        : 'rgba(255,255,255,0.08)',
                    margin: '0 12px',
                    marginBottom: 20,
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div style={{ animation: animate ? 'fadeUp 0.4s ease' : 'none' }}>
          {/* STEP 0: Choose vehicle */}
          {step === 0 && (
            <div>
              <div style={{ marginBottom: 28 }}>
                <h2
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 32,
                    fontWeight: 900,
                    marginBottom: 6,
                  }}
                >
                  Choisissez votre véhicule
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
                  Une flotte premium sélectionnée pour vous, Hugo
                </p>
              </div>

              {/* Location picker */}
              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '14px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 24,
                }}
              >
                <span style={{ fontSize: 18 }}>📍</span>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 10,
                      color: '#c9a96e',
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    Lieu de retrait
                  </div>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#fff',
                      fontSize: 14,
                      cursor: 'pointer',
                      outline: 'none',
                      fontFamily: "'DM Sans',sans-serif",
                      width: '100%',
                    }}
                  >
                    {['Toulon'].map((l) => (
                      <option
                        key={l}
                        value={l}
                        style={{ background: '#1a1a2e' }}
                      >
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Filters */}
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                  marginBottom: 24,
                }}
              >
                {types.map((t) => (
                  <button
                    key={t}
                    className={`filter-btn ${filter === t ? 'active' : ''}`}
                    onClick={() => setFilter(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: 16,
                  marginBottom: 32,
                }}
              >
                {filtered.map((v) => (
                  <div
                    key={v.id}
                    className="card-hover"
                    onClick={() => setSelected(v)}
                    style={{
                      background:
                        selected?.id === v.id
                          ? 'rgba(201,169,110,0.12)'
                          : 'rgba(255,255,255,0.03)',
                      border:
                        selected?.id === v.id
                          ? '2px solid #c9a96e'
                          : '2px solid rgba(255,255,255,0.06)',
                      borderRadius: 16,
                      padding: 20,
                      boxShadow:
                        selected?.id === v.id
                          ? '0 0 40px rgba(201,169,110,0.2)'
                          : '0 4px 20px rgba(0,0,0,0.3)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: 16,
                      }}
                    >
                      {v.isEmoji ? (
                        <div
                          style={{
                            fontSize: 48,
                            width: 90,
                            height: 60,
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          {v.image}
                        </div>
                      ) : (
                        <div
                          style={{
                            width: 120,
                            height: 70,
                            borderRadius: 8,
                            overflow: 'hidden',
                            background: 'rgba(0,0,0,0.3)',
                            flexShrink: 0,
                          }}
                        >
                          <img
                            src={v.image}
                            alt={v.name}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              objectPosition: 'center',
                              filter: 'brightness(0.95) contrast(1.05)',
                            }}
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentNode.innerHTML = '🏎️';
                            }}
                          />
                        </div>
                      )}
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-end',
                          gap: 6,
                        }}
                      >
                        {v.badge && (
                          <span
                            style={{
                              background:
                                'linear-gradient(135deg,#c9a96e,#e8c98a)',
                              color: '#0a0a0f',
                              fontSize: 9,
                              fontWeight: 800,
                              letterSpacing: 2,
                              padding: '3px 8px',
                              borderRadius: 4,
                            }}
                          >
                            {v.badge}
                          </span>
                        )}
                        {selected?.id === v.id && (
                          <span style={{ fontSize: 16 }}>✅</span>
                        )}
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: "'Playfair Display',serif",
                        fontSize: 17,
                        fontWeight: 700,
                        marginBottom: 4,
                      }}
                    >
                      {v.name}
                    </div>
                    <div
                      style={{
                        color: '#c9a96e',
                        fontSize: 11,
                        letterSpacing: 2,
                        textTransform: 'uppercase',
                        marginBottom: 12,
                      }}
                    >
                      {v.type}
                    </div>
                    <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                      {[
                        ['👤', v.seats + ' pl.'],
                        ['⚙️', v.transmission],
                        ['⛽', v.fuel],
                      ].map(([icon, label]) => (
                        <div
                          key={label}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: 11,
                            color: 'rgba(255,255,255,0.5)',
                          }}
                        >
                          <span>{icon}</span>
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: 4,
                        flexWrap: 'wrap',
                        marginBottom: 14,
                      }}
                    >
                      {v.tags.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: 10,
                            background: 'rgba(255,255,255,0.06)',
                            borderRadius: 20,
                            padding: '2px 10px',
                            color: 'rgba(255,255,255,0.5)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: 4,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 24,
                          fontWeight: 700,
                          color: selected?.id === v.id ? '#c9a96e' : '#fff',
                        }}
                      >
                        {v.pricePerDay}€
                      </span>
                      <span
                        style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}
                      >
                        /jour
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 1: Dates */}
          {step === 1 && (
            <div style={{ maxWidth: 500 }}>
              <div style={{ marginBottom: 28 }}>
                <h2
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 32,
                    fontWeight: 900,
                    marginBottom: 6,
                  }}
                >
                  Choisissez vos dates
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
                  Véhicule sélectionné :{' '}
                  <strong style={{ color: '#c9a96e' }}>{selected?.name}</strong>
                </p>
              </div>

              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  padding: 24,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 16,
                  }}
                >
                  {[
                    ['🛫', 'Départ', 'start'],
                    ['🛬', 'Retour', 'end'],
                  ].map(([icon, label, key]) => (
                    <div key={key}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: 11,
                          color: '#c9a96e',
                          letterSpacing: 2,
                          textTransform: 'uppercase',
                          marginBottom: 8,
                        }}
                      >
                        {icon} {label}
                      </label>
                      <input
                        type="date"
                        className="input-field"
                        value={dates[key]}
                        min={
                          key === 'start'
                            ? new Date().toISOString().split('T')[0]
                            : dates.start
                        }
                        onChange={(e) =>
                          setDates((d) => ({ ...d, [key]: e.target.value }))
                        }
                      />
                    </div>
                  ))}
                </div>

                {dates.start &&
                  dates.end &&
                  new Date(dates.end) > new Date(dates.start) && (
                    <div
                      style={{
                        marginTop: 20,
                        padding: '16px',
                        background: 'rgba(201,169,110,0.08)',
                        borderRadius: 10,
                        border: '1px solid rgba(201,169,110,0.2)',
                        animation: 'fadeUp 0.3s ease',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: 11,
                              color: 'rgba(255,255,255,0.4)',
                              marginBottom: 4,
                            }}
                          >
                            Durée de location
                          </div>
                          <div style={{ fontSize: 20, fontWeight: 700 }}>
                            {days} jour{days > 1 ? 's' : ''}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div
                            style={{
                              fontSize: 11,
                              color: 'rgba(255,255,255,0.4)',
                              marginBottom: 4,
                            }}
                          >
                            Total estimé
                          </div>
                          <div
                            style={{
                              fontSize: 28,
                              fontWeight: 900,
                              color: '#c9a96e',
                            }}
                          >
                            {total}€
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
              </div>

              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: 16,
                  display: 'flex',
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 20 }}>📍</span>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      color: '#c9a96e',
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                      marginBottom: 2,
                    }}
                  >
                    Lieu de retrait
                  </div>
                  <div style={{ fontSize: 14 }}>{location}</div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Form */}
          {step === 2 && (
            <div style={{ maxWidth: 500 }}>
              <div style={{ marginBottom: 28 }}>
                <h2
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 32,
                    fontWeight: 900,
                    marginBottom: 6,
                  }}
                >
                  Vos informations
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
                  Renseignez vos coordonnées pour finaliser
                </p>
              </div>

              <div style={{ display: 'grid', gap: 14 }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 14,
                  }}
                >
                  {[
                    ['Prénom', 'firstName', 'text', 'Hugo'],
                    ['Nom', 'lastName', 'text', 'Dupont'],
                  ].map(([label, key, type, ph]) => (
                    <div key={key}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: 11,
                          color: '#c9a96e',
                          letterSpacing: 2,
                          textTransform: 'uppercase',
                          marginBottom: 6,
                        }}
                      >
                        {label}
                      </label>
                      <input
                        type={type}
                        className="input-field"
                        placeholder={ph}
                        value={form[key]}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, [key]: e.target.value }))
                        }
                      />
                    </div>
                  ))}
                </div>
                {[
                  ['Email', 'email', 'email', 'hugo@exemple.com'],
                  ['Téléphone', 'phone', 'tel', '+33 6 12 34 56 78'],
                  ['N° Permis de conduire', 'license', 'text', '1234567890123'],
                ].map(([label, key, type, ph]) => (
                  <div key={key}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: 11,
                        color: '#c9a96e',
                        letterSpacing: 2,
                        textTransform: 'uppercase',
                        marginBottom: 6,
                      }}
                    >
                      {label}
                    </label>
                    <input
                      type={type}
                      className="input-field"
                      placeholder={ph}
                      value={form[key]}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, [key]: e.target.value }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Summary */}
          {step === 3 && (
            <div style={{ maxWidth: 500 }}>
              <div style={{ marginBottom: 28 }}>
                <h2
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 32,
                    fontWeight: 900,
                    marginBottom: 6,
                  }}
                >
                  Récapitulatif
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
                  Vérifiez votre réservation avant de confirmer
                </p>
              </div>

              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(201,169,110,0.15), rgba(201,169,110,0.05))',
                    padding: '20px 24px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  {selected?.isEmoji ? (
                    <div style={{ fontSize: 48 }}>{selected?.image}</div>
                  ) : (
                    <div
                      style={{
                        width: 100,
                        height: 60,
                        borderRadius: 8,
                        overflow: 'hidden',
                        background: 'rgba(0,0,0,0.3)',
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={selected?.image}
                        alt={selected?.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center',
                        }}
                      />
                    </div>
                  )}
                  <div>
                    <div
                      style={{
                        fontFamily: "'Playfair Display',serif",
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {selected?.name}
                    </div>
                    <div
                      style={{
                        color: '#c9a96e',
                        fontSize: 12,
                        letterSpacing: 2,
                        textTransform: 'uppercase',
                      }}
                    >
                      {selected?.type}
                    </div>
                  </div>
                </div>

                {[
                  [
                    '📅 Période',
                    `${formatDate(dates.start)} → ${formatDate(dates.end)}`,
                  ],
                  ['🕐 Durée', `${days} jour${days > 1 ? 's' : ''}`],
                  ['📍 Lieu', location],
                  ['👤 Locataire', `${form.firstName} ${form.lastName}`],
                  ['📧 Email', form.email],
                  ['📱 Téléphone', form.phone],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '14px 24px',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <span
                      style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}
                    >
                      {label}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>
                      {value}
                    </span>
                  </div>
                ))}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '20px 24px',
                    background: 'rgba(201,169,110,0.08)',
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 600 }}>
                    Total TTC
                  </span>
                  <span
                    style={{ fontSize: 28, fontWeight: 900, color: '#c9a96e' }}
                  >
                    {total}€
                  </span>
                </div>
              </div>

              <div
                style={{
                  marginTop: 16,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.02)',
                  borderRadius: 8,
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                }}
              >
                <span>ℹ️</span>
                <p
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.4)',
                    lineHeight: 1.6,
                  }}
                >
                  En confirmant, vous acceptez nos conditions générales de
                  location. Le paiement sera effectué lors du retrait du
                  véhicule.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '32px 0 40px',
            marginTop: 8,
          }}
        >
          <button
            onClick={() => setStep((s) => s - 1)}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 8,
              padding: '12px 28px',
              color: 'rgba(255,255,255,0.7)',
              fontSize: 13,
              cursor: step === 0 ? 'not-allowed' : 'pointer',
              opacity: step === 0 ? 0 : 1,
              fontFamily: "'DM Sans',sans-serif",
              letterSpacing: 1,
              transition: 'all 0.2s',
            }}
            disabled={step === 0}
          >
            ← Retour
          </button>

          {selected && step > 0 && step < 3 && (
            <div
              style={{
                fontSize: 13,
                color: 'rgba(255,255,255,0.4)',
                textAlign: 'center',
              }}
            >
              <span style={{ color: '#c9a96e', fontWeight: 600 }}>
                {selected.name}
              </span>
              {dates.start && (
                <span>
                  {' '}
                  • {days}j •{' '}
                  <strong style={{ color: '#c9a96e' }}>{total}€</strong>
                </span>
              )}
            </div>
          )}

          {step < 3 ? (
            <button
              className="btn-primary"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canGoNext()}
              style={{
                background: canGoNext()
                  ? 'linear-gradient(135deg, #c9a96e, #e8c98a)'
                  : 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: 8,
                padding: '12px 32px',
                color: canGoNext() ? '#0a0a0f' : 'rgba(255,255,255,0.3)',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
                fontFamily: "'DM Sans',sans-serif",
              }}
            >
              Continuer →
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={handleConfirm}
              style={{
                background: 'linear-gradient(135deg, #c9a96e, #e8c98a)',
                border: 'none',
                borderRadius: 8,
                padding: '14px 36px',
                color: '#0a0a0f',
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 2,
                textTransform: 'uppercase',
                fontFamily: "'DM Sans',sans-serif",
                animation: 'glow 2s infinite',
              }}
            >
              ✓ Confirmer la Réservation
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
