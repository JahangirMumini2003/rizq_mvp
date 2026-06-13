/* mvp-deck-b2c.jsx — Этап 2 · B2C механика
   Loaded AFTER ui.jsx
*/
/* global React, RizqLogo, RizqMark, Icon, Reveal */

const labelCss_x = {
  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)",
};
const labelCss_xd = { ...labelCss_x, color: "var(--inverse-2)" };

function SecHead_x({ num, kicker, title, lead, dark = false, max = 880 }) {
  return (
    <div style={{ maxWidth: max, marginBottom: 48 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{
          fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 700,
          color: dark ? "var(--brand)" : "var(--brand-2)",
          background: dark ? "oklch(0.25 0.04 158)" : "oklch(0.94 0.04 145)",
          padding: "5px 10px", borderRadius: 6, letterSpacing: "0.06em",
        }}>{num}</span>
        <span style={{
          fontFamily: "var(--f-mono)", fontSize: 11,
          color: dark ? "var(--inverse-2)" : "var(--ink-3)",
          textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 600,
        }}>{kicker}</span>
      </div>
      <h2 style={{ marginTop: 18, color: dark ? "var(--inverse)" : "var(--ink)" }}>{title}</h2>
      {lead && <p className="lead" style={{ marginTop: 18, color: dark ? "var(--inverse-2)" : "var(--ink-2)", maxWidth: "78ch" }}>{lead}</p>}
    </div>
  );
}

function Pill_x({ children, tone = "brand" }) {
  const styles = {
    brand: { bg: "oklch(0.94 0.04 145)", fg: "var(--brand-2)" },
    dark: { bg: "oklch(0.25 0.04 158)", fg: "var(--brand)" },
    warn: { bg: "oklch(0.96 0.04 75)", fg: "oklch(0.45 0.14 65)" },
    sand: { bg: "var(--bg-sand)", fg: "var(--ink-2)" },
  }[tone];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "5px 10px", borderRadius: 999,
      background: styles.bg, color: styles.fg,
      fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700,
      letterSpacing: "0.1em", textTransform: "uppercase",
    }}>{children}</span>
  );
}

/* ============================================================
   STAGE DIVIDER — Этап 2 · B2C
   ============================================================ */
function StageDivider() {
  return (
    <section style={{ padding: "60px 0 0" }}>
      <div className="container">
        <Reveal>
          <div style={{
            padding: "32px 36px", borderRadius: 24,
            background: "linear-gradient(120deg, oklch(0.20 0.04 158), oklch(0.16 0.03 158))",
            border: "1px solid var(--brand)",
            color: "var(--inverse)",
            display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center",
            position: "relative", overflow: "hidden",
          }} className="stage-divider">
            <div aria-hidden style={{
              position: "absolute", right: -40, top: -40, width: 200, height: 200,
              color: "oklch(0.30 0.07 155)", opacity: 0.35,
            }}>
              <RizqMark size={200} color="currentColor"/>
            </div>
            <div style={{
              width: 78, height: 78, borderRadius: 22,
              background: "oklch(0.16 0.03 158)", border: "1px solid var(--brand)",
              color: "var(--brand)", display: "grid", placeItems: "center",
              fontFamily: "var(--f-mono)", fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em",
              position: "relative",
            }}>02</div>
            <div style={{ position: "relative" }}>
              <Pill_x tone="dark">После MVP</Pill_x>
              <h2 style={{ marginTop: 10, color: "var(--inverse)", fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.03em" }}>
                Этап 2 · <span className="display-serif" style={{ color: "var(--brand)" }}>B2C</span> модель
              </h2>
              <p style={{ marginTop: 8, fontSize: 15, color: "var(--inverse-2)", lineHeight: 1.55, maxWidth: "60ch" }}>
                Без интеграции с работодателем. Сотрудник подключается сам, подтверждает трудоустройство через госреестры,
                отмечает присутствие на работе через геолокацию и получает доступ к заработанному каждый день.
              </p>
            </div>
            <div style={{ position: "relative", textAlign: "right" }}>
              <div style={{ ...labelCss_xd }}>Канал</div>
              <div style={{ marginTop: 6, fontSize: 26, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.03em" }}>D2C</div>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .stage-divider { grid-template-columns: 1fr !important; text-align: left; }
          .stage-divider > *:last-child { text-align: left !important; }
        }
      `}</style>
    </section>
  );
}

/* ============================================================
   MOCK INTERFACES
   ============================================================ */

/* 1 — No employer */
function MockNoEmployer() {
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>● Ключевое отличие</div>
      <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{
          padding: "14px 16px", borderRadius: 14,
          background: "oklch(0.97 0.025 25)", border: "1px solid oklch(0.88 0.06 25)",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.50 0.14 25)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>B2B модель</div>
          <div style={{ marginTop: 8, fontSize: 13, color: "oklch(0.40 0.10 25)", lineHeight: 1.45 }}>
            Работодатель подключается → интеграция с 1С → данные о ЗП из бухгалтерии
          </div>
          <div style={{ marginTop: 8, fontFamily: "var(--f-mono)", fontSize: 10, color: "oklch(0.55 0.12 25)", fontWeight: 700 }}>✕ Долгий цикл продажи</div>
        </div>
        <div style={{
          padding: "14px 16px", borderRadius: 14,
          background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand-2)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>B2C модель</div>
          <div style={{ marginTop: 8, fontSize: 13, color: "var(--brand-2)", lineHeight: 1.45 }}>
            Сотрудник сам → MyID + госреестры → геолокация подтверждает работу
          </div>
          <div style={{ marginTop: 8, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand-2)", fontWeight: 700 }}>✓ Масштабируется сразу</div>
        </div>
      </div>
    </div>
  );
}

/* 2 — Registration */
function MockRegistration() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)", fontFamily: "var(--f-sans)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        <span>● Регистрация</span>
        <span>09:41</span>
      </div>
      <div style={{ marginTop: 20, textAlign: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>Добро пожаловать</div>
        <div style={{ marginTop: 6, fontSize: 13, color: "var(--inverse-2)" }}>Введите номер телефона</div>
      </div>
      <div style={{
        marginTop: 18, padding: "14px 16px", borderRadius: 14,
        background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.32 0.04 158)",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 13, color: "var(--inverse-2)", fontWeight: 600 }}>+998</span>
        <div style={{ width: 1, height: 20, background: "oklch(0.32 0.04 158)" }}></div>
        <span style={{ fontSize: 15, color: "var(--inverse)", fontWeight: 600, letterSpacing: "0.05em" }}>90 123 45 67</span>
      </div>
      <button disabled style={{
        marginTop: 14, width: "100%", padding: "14px 18px", borderRadius: 14,
        background: "var(--brand)", color: "var(--brand-ink)", border: "none",
        fontFamily: "var(--f-sans)", fontWeight: 800, fontSize: 14,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "default",
      }}>
        Получить SMS-код
      </button>
      <div style={{ marginTop: 12, textAlign: "center", fontSize: 11, color: "var(--inverse-2)" }}>
        Без работодателя. Без HR. Только ваш телефон.
      </div>
    </div>
  );
}

/* 3 — Verification */
function MockVerification() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)",
    }}>
      <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>● Верификация · 4 шага</div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { k: "OTP", v: "SMS-код подтверждён", s: "✓", done: true },
          { k: "MyID", v: "Биометрия пройдена", s: "✓", done: true },
          { k: "ЕНСТ", v: "Трудовой договор активен", s: "✓", done: true },
          { k: "ИНПС", v: "ЗП за 3 мес. подтверждена", s: "✓", done: true },
        ].map((item) => (
          <div key={item.k} style={{
            display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "center",
            padding: "10px 12px", borderRadius: 10,
            background: item.done ? "oklch(0.20 0.05 155)" : "oklch(0.20 0.04 158)",
            border: `1px solid ${item.done ? "oklch(0.35 0.08 155)" : "oklch(0.30 0.04 158)"}`,
          }}>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700, color: "var(--brand)", letterSpacing: "0.06em", minWidth: 42 }}>{item.k}</span>
            <span style={{ fontSize: 12, color: "var(--inverse)" }}>{item.v}</span>
            <span style={{ color: "var(--brand)", fontWeight: 800, fontSize: 14 }}>{item.s}</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 14, padding: "12px 14px", borderRadius: 12,
        background: "linear-gradient(135deg, oklch(0.30 0.10 145), oklch(0.22 0.06 158))",
        border: "1px solid var(--brand)",
        textAlign: "center",
      }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Статус</div>
        <div style={{ marginTop: 4, fontSize: 16, fontWeight: 800, color: "var(--inverse)", letterSpacing: "-0.02em" }}>Верификация пройдена</div>
      </div>
    </div>
  );
}

/* 4 — Geolocation check-in/out */
function MockGeoCheckin() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>● Геолокация</span>
        <span style={{ fontSize: 9, fontWeight: 800, fontFamily: "var(--f-mono)", color: "var(--brand)", letterSpacing: "0.06em" }}>● LIVE</span>
      </div>

      {/* Map placeholder */}
      <div style={{
        marginTop: 14, height: 100, borderRadius: 14,
        background: "oklch(0.22 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
        display: "grid", placeItems: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", width: 160, height: 160, borderRadius: "50%",
          border: "2px solid oklch(0.35 0.10 145 / 0.3)",
        }}></div>
        <div style={{
          position: "absolute", width: 80, height: 80, borderRadius: "50%",
          border: "2px solid oklch(0.45 0.14 145 / 0.4)",
        }}></div>
        <div style={{
          width: 14, height: 14, borderRadius: "50%",
          background: "var(--brand)", border: "3px solid oklch(0.80 0.20 145)",
          boxShadow: "0 0 16px oklch(0.60 0.20 145 / 0.6)",
        }}></div>
        <div style={{
          position: "absolute", bottom: 8, right: 10,
          fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.55 0.06 158)",
        }}>41.311°N, 69.279°E</div>
      </div>

      <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div style={{
          padding: "12px 14px", borderRadius: 12,
          background: "oklch(0.20 0.05 155)", border: "1px solid oklch(0.35 0.08 155)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Приход</div>
          <div style={{ marginTop: 4, fontSize: 18, fontWeight: 800, color: "var(--inverse)" }}>09:02</div>
        </div>
        <div style={{
          padding: "12px 14px", borderRadius: 12,
          background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Уход</div>
          <div style={{ marginTop: 4, fontSize: 18, fontWeight: 800, color: "var(--inverse-2)" }}>—</div>
        </div>
      </div>

      <div style={{
        marginTop: 10, padding: "10px 14px", borderRadius: 10,
        background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)" }}>Мин. присутствие</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 800, color: "var(--brand)" }}>≥ 4 часа</span>
      </div>
    </div>
  );
}

/* 5 — Daily accrual */
function MockDailyAccrual() {
  const days = [
    { d: "Пн", sum: "150 000", done: true },
    { d: "Вт", sum: "150 000", done: true },
    { d: "Ср", sum: "150 000", done: true },
    { d: "Чт", sum: "150 000", done: true },
    { d: "Пт", sum: "—", done: false },
  ];
  return (
    <div style={{
      borderRadius: 18, padding: 18,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>◐ Начисления · неделя</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4, letterSpacing: "0.06em" }}>ИЮНЬ</span>
      </div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
        {days.map((day) => (
          <div key={day.d} style={{
            display: "grid", gridTemplateColumns: "36px 1fr auto", gap: 10, alignItems: "center",
            padding: "10px 12px", borderRadius: 10,
            background: day.done ? "oklch(0.96 0.02 145)" : "var(--bg-sand)",
            border: `1px solid ${day.done ? "oklch(0.88 0.06 145)" : "var(--line)"}`,
          }}>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700, color: day.done ? "var(--brand-2)" : "var(--ink-3)" }}>{day.d}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {day.done && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand)" }}></span>}
              <span style={{ fontSize: 11.5, color: day.done ? "var(--ink)" : "var(--ink-3)" }}>
                {day.done ? "Присутствие подтверждено" : "Ожидается"}
              </span>
            </div>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 700, color: day.done ? "var(--brand-2)" : "var(--ink-3)" }}>{day.sum}</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: "12px 14px", borderRadius: 12,
        background: "var(--bg-deep)", color: "var(--inverse)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Итого начислено</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 16, fontWeight: 800, color: "var(--brand)" }}>600 000</span>
      </div>
      <div style={{ marginTop: 8, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", textAlign: "center" }}>
        ЗП 3 000 000 сум ÷ 20 раб. дней = 150 000 сум / день
      </div>
    </div>
  );
}

/* 6 — Withdrawal */
function MockWithdrawal() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        <span>● Вывод средств</span>
        <span>14:22</span>
      </div>
      <div style={{ marginTop: 18 }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Доступно к выводу</div>
        <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>600 000 <span style={{ fontSize: 13, color: "var(--inverse-2)", fontWeight: 600 }}>сум</span></div>
      </div>
      <div style={{ height: 1, background: "oklch(0.28 0.04 158)", margin: "14px 0" }}></div>
      <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>Сумма вывода</div>
      <div style={{
        padding: "14px 16px", borderRadius: 14,
        background: "oklch(0.20 0.04 158)", border: "1px solid var(--brand)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontSize: 22, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em" }}>400 000</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--inverse-2)" }}>сум</span>
      </div>
      <div style={{
        marginTop: 10, padding: "10px 14px", borderRadius: 12,
        background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28, height: 20, borderRadius: 4,
            background: "linear-gradient(135deg, oklch(0.50 0.18 25), oklch(0.40 0.20 30))",
          }}></div>
          <span style={{ fontSize: 12, fontWeight: 600, color: "var(--inverse)" }}>Humo •••• 4218</span>
        </div>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)" }}>~ 5 мин</span>
      </div>
      <button disabled style={{
        marginTop: 14, width: "100%", padding: "14px 18px", borderRadius: 14,
        background: "var(--brand)", color: "var(--brand-ink)", border: "none",
        fontFamily: "var(--f-sans)", fontWeight: 800, fontSize: 14,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "default",
      }}>
        Вывести 400 000 сум
        <Icon.arrow size={14}/>
      </button>
    </div>
  );
}

/* 7 — Payday collection */
function MockPayday() {
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid var(--brand)", color: "var(--inverse)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>⚡ Payday · Автосписание</span>
        <span style={{ fontSize: 9, fontWeight: 800, fontFamily: "var(--f-mono)", color: "var(--inverse-2)", letterSpacing: "0.08em" }}>25 ИЮНЯ · 10:00</span>
      </div>
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { t: "10:00:00", v: "ИНПС · зарплата зачислена на карту", s: "✓", ok: true },
          { t: "10:00:01", v: "Rizq · запуск автосписания", s: "→", ok: false },
          { t: "10:00:02", v: "Безакцептное списание с карты", s: "✓", ok: true },
          { t: "10:00:03", v: "Капитал Rizq восстановлен", s: "✓", ok: true },
        ].map((row) => (
          <div key={row.t} style={{
            display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "center",
            padding: "9px 12px", borderRadius: 10,
            background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
          }}>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700, color: "var(--brand)" }}>{row.t}</span>
            <span style={{ fontSize: 11.5, color: "var(--inverse)" }}>{row.v}</span>
            <span style={{ color: row.ok ? "var(--brand)" : "oklch(0.78 0.18 80)", fontWeight: 800 }}>{row.s}</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8,
      }}>
        <div style={{
          padding: "12px 14px", borderRadius: 12,
          background: "oklch(0.16 0.03 158)", border: "1px solid oklch(0.30 0.04 158)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Выдано</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 800, color: "var(--inverse)" }}>400 000</div>
        </div>
        <div style={{
          padding: "12px 14px", borderRadius: 12,
          background: "oklch(0.16 0.03 158)", border: "1px solid var(--brand)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Списано</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 800, color: "var(--brand)" }}>410 000</div>
        </div>
      </div>
      <div style={{ marginTop: 8, textAlign: "center", fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)" }}>
        400 000 тело + 10 000 ujra
      </div>
    </div>
  );
}

/* ============================================================
   B2C-1 — MAIN SECTION: 7 steps
   ============================================================ */
function SB2C1() {
  const steps = [
    {
      n: "01", kicker: "Без работодателя",
      ttl: "Работодатель не нужен",
      desc: "В B2C-модели работодатель не подключается к платформе. Никакой интеграции с 1С, никаких переговоров с HR. Сотрудник действует полностью самостоятельно — скачивает приложение и регистрируется сам.",
      pts: [
        "Нет зависимости от решения работодателя подключиться",
        "Нет интеграции с бухгалтерией и 1С",
        "Масштабирование — за счёт привлечения пользователей напрямую",
        "Цикл продажи: 0 дней вместо месяцев переговоров с HR",
      ],
      Mock: MockNoEmployer,
    },
    {
      n: "02", kicker: "Регистрация",
      ttl: "Любой сотрудник — за 2 минуты",
      desc: "Пользователь скачивает приложение Rizq и регистрируется по номеру телефона. Без справок, без визита в офис, без бумажных заявлений.",
      pts: [
        "Ввод номера телефона → SMS с OTP-кодом",
        "Создание профиля: имя, дата рождения",
        "Привязка банковской карты (Humo / Uzcard) для получения и списания",
        "Весь процесс — в телефоне, без бумаги",
      ],
      Mock: MockRegistration,
    },
    {
      n: "03", kicker: "Верификация",
      ttl: "4 проверки через госреестры",
      desc: "Rizq автоматически проверяет личность, трудоустройство и уровень зарплаты через государственные базы. Пользователь проходит проверку один раз при регистрации.",
      pts: [
        "OTP — подтверждение номера телефона через SMS",
        "MyID — биометрическая верификация личности",
        "ЕНСТ — проверка наличия активного трудового договора",
        "ИНПС — подтверждение «белой» зарплаты за последние 3 месяца",
      ],
      Mock: MockVerification,
    },
    {
      n: "04", kicker: "Геолокация",
      ttl: "Ежедневная отметка прихода и ухода",
      desc: "Каждый рабочий день сотрудник отмечает приход и уход через приложение. Геолокация должна совпадать — одно и то же место. Минимальное присутствие — 4 часа.",
      pts: [
        "Включённая геолокация подтверждает, что пользователь на рабочем месте",
        "Приход и уход фиксируются с координатами — точка должна совпадать",
        "Минимум 4 часа между отметками для засчитывания дня",
        "Система обнаруживает аномалии: GPS-спуфинг, нетипичные координаты",
      ],
      Mock: MockGeoCheckin,
    },
    {
      n: "05", kicker: "Начисление",
      ttl: "Дневной оклад — каждый рабочий день",
      desc: "Если присутствие подтверждено, система начисляет пользователю его дневной оклад. Расчёт: месячная ЗП (из ИНПС) делится на количество рабочих дней.",
      pts: [
        "ЗП ÷ рабочие дни = дневной оклад",
        "Начисление происходит автоматически после подтверждения ухода",
        "Баланс доступных средств растёт каждый подтверждённый рабочий день",
        "Пользователь видит детализацию по дням в приложении",
      ],
      Mock: MockDailyAccrual,
    },
    {
      n: "06", kicker: "Вывод",
      ttl: "Деньги — в любой момент",
      desc: "Пользователь выводит начисленные средства на привязанную карту Humo / Uzcard в один клик. Без ожидания payday, без справок.",
      pts: [
        "Мгновенный перевод на карту — 24/7",
        "Вывод любой суммы в пределах начисленного баланса",
        "Фиксированная комиссия (ujra) за каждый вывод",
        "Транзакция занимает ~5 минут",
      ],
      Mock: MockWithdrawal,
    },
    {
      n: "07", kicker: "Payday · возврат",
      ttl: "Автосписание с зарплатной карты",
      desc: "В день зарплаты Rizq автоматически списывает выданные средства + комиссию с зарплатной карты пользователя. Дата определяется по истории зачислений ИНПС.",
      pts: [
        "Дата payday определяется автоматически по ИНПС (история зачислений за 3 мес.)",
        "Безакцептное списание: тело вывода + ujra",
        "Пользователь заранее видит дату и сумму списания в приложении",
        "Капитал Rizq восстановлен — цикл замкнут",
      ],
      Mock: MockPayday,
    },
  ];
  return (
    <section>
      <div className="container">
        <Reveal>
          <SecHead_x num="B2C" kicker="Полная механика · 7 шагов"
            title="Путь пользователя от регистрации до payday"
            lead="Без работодателя. Сотрудник регистрируется сам, проходит верификацию через госреестры, отмечает присутствие на работе по геолокации и получает доступ к заработанному каждый день." />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {steps.map((s, i) => {
            const reverse = i % 2 === 1;
            const Mock = s.Mock;
            return (
              <Reveal key={s.n} delay={i * 60}>
                <div className="card b2c-row" style={{
                  padding: 28,
                  display: "grid",
                  gridTemplateColumns: reverse ? "320px minmax(0, 1fr)" : "minmax(0, 1fr) 320px",
                  gap: 36, alignItems: "center",
                }}>
                  <div style={{ order: reverse ? 2 : 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                      <span style={{
                        fontFamily: "var(--f-mono)", fontSize: 13, fontWeight: 800,
                        width: 40, height: 40, borderRadius: 12,
                        background: "var(--bg-deep)", color: "var(--brand)",
                        display: "grid", placeItems: "center", letterSpacing: "-0.02em",
                      }}>{s.n}</span>
                      <Pill_x tone="brand">{s.kicker}</Pill_x>
                    </div>
                    <h3 style={{ marginTop: 14, fontSize: 24, letterSpacing: "-0.02em" }}>{s.ttl}</h3>
                    <p style={{ marginTop: 10, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.6 }}>{s.desc}</p>
                    <ul style={{ marginTop: 14, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                      {s.pts.map((p, idx) => (
                        <li key={idx} style={{ display: "flex", gap: 12, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55 }}>
                          <span style={{ flex: "none", marginTop: 8, width: 5, height: 5, borderRadius: "50%", background: "var(--brand-2)" }}></span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ order: reverse ? 1 : 2 }}>
                    <Mock />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .b2c-row { grid-template-columns: 1fr !important; gap: 22px !important; }
          .b2c-row > * { order: initial !important; }
        }
      `}</style>
    </section>
  );
}

/* ============================================================
   B2C-2 · RISKS
   ============================================================ */
function SB2C2() {
  const risks = [
    {
      ttl: "«Гонка за балансом»",
      d: "Банк, в котором открыта зарплатная карта, может списать деньги по своим кредитам на миллисекунду быстрее нашего скрипта.",
    },
    {
      ttl: "Кадровые изменения",
      d: "Риск увольнения сотрудника «одним днём» в середине месяца, когда лимит уже частично обналичен.",
    },
    {
      ttl: "Технический фрод",
      d: "GPS-спуфинг, намеренное обнуление или блокировка карты пользователем в день зарплаты.",
    },
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_x num="B2C·R" kicker="Риски B2C-модели"
            title="Управление рисками без работодателя"
            lead="Без бухгалтерии работодателя в цепочке возврата — появляется новый профиль рисков и новые инструменты сдерживания." />
        </Reveal>

        {/* NPL reality */}
        <Reveal>
          <div style={{
            padding: 30, borderRadius: 24, marginBottom: 22,
            background: "oklch(0.97 0.04 75)", border: "1.5px dashed oklch(0.75 0.15 70)",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 22, alignItems: "center" }} className="npl-row">
              <div style={{
                padding: "16px 22px", borderRadius: 18,
                background: "oklch(0.99 0.02 75)", border: "1px solid oklch(0.85 0.08 70)",
                textAlign: "center", minWidth: 180,
              }}>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "oklch(0.45 0.10 70)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Реальность B2C</div>
                <div style={{ marginTop: 8, fontSize: 38, fontWeight: 800, color: "oklch(0.42 0.16 65)", letterSpacing: "-0.03em", lineHeight: 1 }}>NPL &gt; 0</div>
                <div style={{ marginTop: 4, fontSize: 12, color: "oklch(0.45 0.10 70)" }}>умеренный, но неизбежный</div>
              </div>
              <div>
                <h3 style={{ fontSize: 22, letterSpacing: "-0.02em", color: "oklch(0.30 0.10 65)" }}>В розничной модели часть средств не возвращается</h3>
                <p style={{ marginTop: 10, fontSize: 15, color: "oklch(0.32 0.10 65)", lineHeight: 1.65 }}>
                  В отличие от B2B, где удержание гарантирует бухгалтерия работодателя, в B2C мы зависим от
                  автосписания с карты. Закладываем невысокий, но стабильный уровень NPL.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Risk causes */}
        <Reveal>
          <h3 style={{ fontSize: 22, letterSpacing: "-0.02em", marginBottom: 14 }}>Причины возникновения NPL</h3>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 22 }} className="risks-grid">
          {risks.map((r, i) => (
            <Reveal key={r.ttl} delay={i * 70}>
              <div className="card" style={{ padding: 24, height: "100%" }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: "oklch(0.97 0.025 25)", color: "oklch(0.50 0.18 28)",
                  display: "grid", placeItems: "center",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 22h20L12 2z"/><path d="M12 9v5M12 17h.01"/></svg>
                </div>
                <h4 style={{ marginTop: 14, fontSize: 17, letterSpacing: "-0.02em", fontWeight: 700 }}>{r.ttl}</h4>
                <p style={{ marginTop: 8, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.55 }}>{r.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mitigation */}
        <Reveal>
          <div style={{
            padding: 30, borderRadius: 24,
            background: "var(--bg-deep)", color: "var(--inverse)",
            display: "grid", gridTemplateColumns: "auto 1fr 1fr", gap: 24, alignItems: "center",
          }} className="mit-row">
            <div style={{
              width: 64, height: 64, borderRadius: 18, flex: "none",
              background: "oklch(0.20 0.04 158)", border: "1px solid var(--brand)",
              color: "var(--brand)", display: "grid", placeItems: "center",
            }}>
              <Icon.shield/>
            </div>
            <div>
              <Pill_x tone="dark">Инструменты сдерживания</Pill_x>
              <h3 style={{ marginTop: 10, fontSize: 22, color: "var(--inverse)", letterSpacing: "-0.02em" }}>Динамический скоринг</h3>
            </div>
            <div>
              <p style={{ fontSize: 15, color: "var(--inverse-2)", lineHeight: 1.65 }}>
                Автоматическая проверка трудового договора в <b style={{ color: "var(--inverse)" }}>ЕНСТ каждые 7 дней</b>.
                Мониторинг геолокации на аномалии.
                Если договор расторгнут или GPS-данные подозрительны — лимит блокируется.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .npl-row { grid-template-columns: 1fr !important; gap: 14px !important; }
          .mit-row { grid-template-columns: 1fr !important; }
          .risks-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

window.MVP_StageDivider = StageDivider;
window.MVP_SB2C1 = SB2C1;
window.MVP_SB2C2 = SB2C2;
