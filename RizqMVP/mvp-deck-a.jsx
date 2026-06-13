/* mvp-deck.jsx — Rizq MVP · полная карта проекта
   Loaded AFTER ui.jsx, so useState/useEffect already exist on globals.
*/
/* global React, ReactDOM, RizqLogo, RizqMark, Icon, Reveal, EyebrowPill */

const { useState: useS, useEffect: useE, useRef: useR } = React;

/* ============================================================
   HEADER
   ============================================================ */
function MVPHeader() {
  const [scrolled, setScrolled] = useS(false);
  useE(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "oklch(0.965 0.014 85 / 0.86)" : "transparent",
      backdropFilter: scrolled ? "saturate(180%) blur(14px)" : "none",
      WebkitBackdropFilter: scrolled ? "saturate(180%) blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      transition: "background .2s, border-color .2s",
    }}>
      <div className="container" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 72, gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <RizqLogo />

        </div>
        <span className="mvp-conf" style={{
          fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 600,
          padding: "6px 10px", borderRadius: 999,
          background: "var(--bg-deep)", color: "var(--brand)",
          letterSpacing: "0.12em", textTransform: "uppercase",
        }}>● Confidential · 2026</span>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .mvp-badge { display: none; }
          .mvp-conf { font-size: 9px !important; padding: 5px 8px !important; }
        }
      `}</style>
    </header>
  );
}

/* SecHead local copy (matches deck system) */
function SecHead({ num, kicker, title, lead, dark = false, max = 880 }) {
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

/* small helpers */
const labelCss = {
  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)",
};
const labelCssDark = { ...labelCss, color: "var(--inverse-2)" };

function Pill({ children, tone = "brand" }) {
  const styles = {
    brand: { bg: "oklch(0.94 0.04 145)", fg: "var(--brand-2)" },
    dark: { bg: "var(--bg-deep)", fg: "var(--brand)" },
    sand: { bg: "var(--bg-sand)", fg: "var(--ink-2)" },
    warn: { bg: "oklch(0.96 0.04 75)", fg: "oklch(0.45 0.14 65)" },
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
   01 — HERO · Что мы строим
   ============================================================ */
function S01() {
  return (
    <section style={{ position: "relative", overflow: "hidden", paddingTop: 64, paddingBottom: 96 }}>
      <div className="rizq-hero-bg" aria-hidden />
      <div className="rizq-hero-blob rizq-hero-blob-1" aria-hidden />
      <div className="rizq-hero-blob rizq-hero-blob-2" aria-hidden />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal delay={120}>
          <h1 style={{ marginTop: 28, maxWidth: "18ch", fontSize: "clamp(44px, 6vw, 84px)" }}>
            Rizq · доступ к <span className="display-serif" style={{ color: "var(--brand-2)" }}>заработанному</span> без кредита
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead" style={{ marginTop: 30, maxWidth: "62ch" }}>
            Доступ к заработанной части зарплаты в любой рабочий день. Не кредит, не аванс — деньги, которые сотрудник уже отработал.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 56 }} className="hero-tiles">
            {[
              { k: "Модель", v: "Без %", s: "без штрафов и пеней" },
              { k: "Потенциал", v: "Halal EWA", s: "трансформация в исламский финтех" },
              { k: "Конструкция", v: "Агентский", s: "Rizq · Работодатель · Сотрудник" },
            ].map((t) => (
              <div key={t.k} className="card" style={{ padding: 26 }}>
                <div style={labelCss}>{t.k}</div>
                <div style={{ marginTop: 10, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: "var(--ink)" }}>{t.v}</div>
                <div style={{ marginTop: 4, fontSize: 13.5, color: "var(--ink-3)" }}>{t.s}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 760px) { .hero-tiles { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ============================================================
   02 — STAKEHOLDERS · per-role UI mockups
   ============================================================ */

/* ── 1. Employee · mobile balance screen ── */
function MockEmployee() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)", fontFamily: "var(--f-sans)",
      boxShadow: "0 18px 40px -20px oklch(0.18 0.04 158 / 0.6)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        <span>● Главный экран</span>
        <span>09:41</span>
      </div>
      <div style={{ marginTop: 18, fontSize: 11, color: "var(--inverse-2)", fontFamily: "var(--f-mono)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Заработано · сегодня</div>
      <div style={{ marginTop: 6, fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", color: "var(--inverse)" }}>1 200 000 <span style={{ fontSize: 13, color: "var(--inverse-2)", fontWeight: 600 }}>сум</span></div>
      <div style={{ height: 1, background: "oklch(0.28 0.04 158)", margin: "16px 0" }}/>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: 11, color: "var(--inverse-2)", fontFamily: "var(--f-mono)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Доступно · 70%</span>
        <span style={{ fontSize: 18, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em" }}>840 000</span>
      </div>
      <div style={{ marginTop: 10, height: 6, borderRadius: 999, background: "oklch(0.22 0.04 158)", overflow: "hidden" }}>
        <div style={{ width: "70%", height: "100%", background: "linear-gradient(90deg, var(--brand), oklch(0.85 0.20 145))" }}/>
      </div>
      <button disabled style={{
        marginTop: 18, width: "100%", padding: "14px 18px", borderRadius: 14,
        background: "var(--brand)", color: "var(--brand-ink)", border: "none",
        fontFamily: "var(--f-sans)", fontWeight: 800, fontSize: 14, letterSpacing: "-0.01em",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "default",
      }}>
        Вывести 840 000 сум
        <Icon.arrow size={14}/>
      </button>
    </div>
  );
}

/* ── 2. Employer · payday holdback dashboard ── */
function MockEmployer() {
  const rows = [
    ["Иванов И.", "1 595 000"],
    ["Петров П.", "920 000"],
    ["Сидоров А.", "450 000"],
  ];
  return (
    <div style={{
      borderRadius: 18, padding: 18,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>⊞ ЛК работодателя</span>
        <span style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4 }}>PAYDAY</span>
      </div>
      <div style={{ marginTop: 14, fontSize: 13, color: "var(--ink)", fontWeight: 700 }}>К удержанию · 25 марта</div>
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map(([name, sum]) => (
          <div key={name} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "10px 12px", borderRadius: 10,
            background: "var(--bg-sand)", border: "1px solid var(--line)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand)" }}/>
              <span style={{ fontSize: 12.5, color: "var(--ink)", fontWeight: 600 }}>{name}</span>
            </div>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 12.5, fontWeight: 700, color: "var(--ink)" }}>{sum}</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 14, padding: "10px 14px", borderRadius: 12,
        background: "var(--bg-deep)", color: "var(--inverse)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Итого · 1С</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 14, fontWeight: 800, color: "var(--brand)" }}>2 965 000</span>
      </div>
    </div>
  );
}

/* ── 3. Rizq Finance · МФО license card ── */
function MockMFO() {
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "linear-gradient(135deg, oklch(0.97 0.025 90), oklch(0.94 0.04 90))",
      border: "1.5px solid oklch(0.78 0.10 80)",
      position: "relative", overflow: "hidden",
    }}>
      <div aria-hidden style={{
        position: "absolute", top: -30, right: -30, width: 120, height: 120,
        borderRadius: "50%",
        background: "radial-gradient(circle, oklch(0.85 0.10 80 / 0.4), transparent 70%)",
      }}/>
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.45 0.10 70)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>◆ Лицензия МФО</span>
          <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "oklch(0.45 0.10 70)", letterSpacing: "0.08em" }}>ЦБ РУз</span>
        </div>
        <div style={{ marginTop: 14, fontFamily: "var(--f-display)", fontSize: 22, color: "oklch(0.30 0.08 70)", letterSpacing: "-0.01em", fontStyle: "italic" }}>Rizq Finance</div>
        <div style={{ marginTop: 2, fontFamily: "var(--f-mono)", fontSize: 11, color: "oklch(0.40 0.08 70)" }}>ООО · ЗРУ-765</div>
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.45 0.10 70)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Уставный</div>
            <div style={{ marginTop: 2, fontSize: 14, fontWeight: 800, color: "oklch(0.28 0.08 70)", letterSpacing: "-0.02em" }}>2 млрд сум</div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.45 0.10 70)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Ujra</div>
            <div style={{ marginTop: 2, fontSize: 14, fontWeight: 800, color: "oklch(0.28 0.08 70)", letterSpacing: "-0.02em" }}>2.5%</div>
          </div>
        </div>
        <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px dashed oklch(0.75 0.10 75)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "oklch(0.40 0.10 70)", fontWeight: 600 }}>AML / KYC активен</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 800, fontFamily: "var(--f-mono)", color: "oklch(0.40 0.18 145)" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "oklch(0.55 0.20 145)" }}/> ACTIVE
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── 4. Rizq Tech · platform status (terminal) ── */
function MockTech() {
  const lines = [
    ["GET", "/api/payouts", "220ms"],
    ["POST", "/api/1c/sync", "95ms"],
    ["POST", "/api/myid/verify", "340ms"],
    ["POST", "/api/cards/payout", "180ms"],
  ];
  return (
    <div style={{
      borderRadius: 18, overflow: "hidden",
      background: "#0c1311", border: "1px solid oklch(0.30 0.04 158)",
      fontFamily: "var(--f-mono)",
      boxShadow: "0 18px 40px -22px oklch(0.18 0.04 158 / 0.5)",
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "10px 14px", borderBottom: "1px solid oklch(0.22 0.04 158)",
        background: "oklch(0.15 0.02 158)",
      }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "oklch(0.65 0.22 28)" }}/>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "oklch(0.78 0.18 80)" }}/>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "oklch(0.65 0.20 145)" }}/>
        <span style={{ marginLeft: 8, fontSize: 10, color: "oklch(0.65 0.04 158)", letterSpacing: "0.05em" }}>rizq-platform — status</span>
      </div>
      <div style={{ padding: "14px 16px", color: "oklch(0.88 0.05 145)", fontSize: 11.5, lineHeight: 1.55 }}>
        <div style={{ color: "oklch(0.60 0.04 158)" }}>$ rizq-platform status --all</div>
        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
          {lines.map(([m, path, t]) => (
            <div key={path} style={{ display: "grid", gridTemplateColumns: "auto auto 1fr auto", gap: 8, alignItems: "baseline" }}>
              <span style={{ color: "oklch(0.75 0.20 145)" }}>✓</span>
              <span style={{ color: "oklch(0.78 0.18 80)", width: 36 }}>{m}</span>
              <span style={{ color: "oklch(0.85 0.04 145)" }}>{path}</span>
              <span style={{ color: "oklch(0.60 0.04 158)" }}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px dashed oklch(0.25 0.04 158)", display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "oklch(0.60 0.04 158)" }}>uptime 99.97%</span>
          <span style={{ color: "oklch(0.78 0.18 80)" }}>IT Park · резидент</span>
        </div>
      </div>
    </div>
  );
}

/* ── 5. Investor · quarterly returns card ── */
function MockInvestor() {
  const bars = [55, 70, 82, 100];
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>◐ Кабинет инвестора</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4, letterSpacing: "0.08em" }}>Q1 · 2026</span>
      </div>
      <div style={{ marginTop: 14, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Доход чистыми · квартал</div>
      <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 30, fontWeight: 800, color: "var(--brand-2)", letterSpacing: "-0.03em" }}>$7 125</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)" }}>−5% НДФЛ</span>
      </div>
      <div style={{ marginTop: 16, height: 72, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, alignItems: "end" }}>
        {bars.map((h, idx) => (
          <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{
              width: "100%", height: `${h}%`,
              background: idx === 3 ? "var(--brand)" : "oklch(0.88 0.06 145)",
              borderRadius: 6,
            }}/>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.06em" }}>{`Q${idx + 1}`}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px dashed var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)" }}>Годовых чистыми</span>
        <span style={{ fontSize: 16, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.02em" }}>8.55%</span>
      </div>
    </div>
  );
}

function S02() {
  const rows = [
    { icon: Icon.users, who: "Сотрудник", role: "Получатель",
      d: "Получает заработанное досрочно через приложение. Платит фиксированную комиссию (ujra). Ничего не должен Rizq — обязательство по возврату на работодателе.",
      Mock: MockEmployee },
    { icon: Icon.building, who: "Работодатель", role: "Принципал",
      d: "Подключает сотрудников. Передаёт данные о заработанном через 1С / ERP. В payday удерживает выданные суммы из ФОТ и возвращает Rizq.",
      extra: "Получает: падение текучки, бесплатный HR-инструмент.",
      Mock: MockEmployer },
    { icon: Icon.bank, who: "Rizq Finance (МФО)", role: "Агент · Лицензия ЦБ",
      d: "Финансирует выдачи из собственных и привлечённых средств. Лицензия МФО от ЦБ РУз. Зарабатывает на ujra с каждой транзакции. Несёт регуляторку, комплаенс, обязательства перед инвесторами.",
      Mock: MockMFO },
    { icon: Icon.bolt, who: "Rizq Tech (IT Park)", role: "Платформа · SaaS",
      d: "Разрабатывает и эксплуатирует платформу. Лицензирует ПО для Rizq Finance по SaaS-контракту. Резидент IT Park. Вся IT-команда, продукт, инфраструктура.",
      Mock: MockTech },
    { icon: Icon.wallet, who: "Инвесторы", role: "Капитал",
      d: "Дают капитал Rizq Finance под фиксированный процент годовых по договору займа. Получают регулярные выплаты.",
      Mock: MockInvestor },
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead num="02" kicker="Участники" title="Кто участвует и зачем каждому"
            lead="Пять стейкхолдеров. У каждого своя роль, обязательства и упсайд. Здоровая модель — когда каждому есть что получить и что отдать." />
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {rows.map((r, i) => {
            const Mock = r.Mock;
            const reverse = i % 2 === 1;
            return (
              <Reveal key={r.who} delay={i * 60}>
                <div className="card stakeholder-row" style={{
                  padding: 28,
                  display: "grid",
                  gridTemplateColumns: reverse ? "320px minmax(0, 1fr)" : "minmax(0, 1fr) 320px",
                  gap: 36, alignItems: "center",
                }}>
                  <div style={{ order: reverse ? 2 : 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 14, flex: "none",
                        background: i === 2 ? "var(--bg-deep)" : "oklch(0.94 0.04 145)",
                        color: i === 2 ? "var(--brand)" : "var(--brand-2)",
                        display: "grid", placeItems: "center",
                      }}>{r.icon()}</div>
                      <div>
                        <h3 style={{ fontSize: 22, letterSpacing: "-0.02em" }}>{r.who}</h3>
                        <div style={{ marginTop: 4, ...labelCss, fontSize: 10.5 }}>{r.role}</div>
                      </div>
                    </div>
                    <p style={{ marginTop: 18, fontSize: 15.5, color: "var(--ink-2)", lineHeight: 1.65 }}>{r.d}</p>
                    {r.extra && <p style={{ marginTop: 10, fontSize: 14, color: "var(--brand-2)", fontWeight: 600 }}>{r.extra}</p>}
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
          .stakeholder-row { grid-template-columns: 1fr !important; gap: 22px !important; }
          .stakeholder-row > * { order: initial !important; }
        }
      `}</style>
    </section>
  );
}

/* ============================================================
   03 — LEGAL CONSTRUCTION
   ============================================================ */
function S03() {
  const why = [
    { n: "01", t: "Не микрозайм", d: "Нет займа физлицу — есть услуга работодателю. Не подпадает под определение." },
    { n: "02", t: "Шариат-чистая", d: "Вакала и ujra — бесспорные конструкции в исламском праве." },
    { n: "03", t: "Не риба", d: "ЦБ труднее квалифицировать модель как процентный кредитный продукт." },
    { n: "04", t: "Защита бренда", d: "Не payday loan — а зарплатный B2B-сервис. Иное позиционирование, иной комплаенс." },
  ];
  return (
    <section>
      <div className="container">
        <Reveal>
          <SecHead num="03" kicker="Юридическая конструкция" title={<>Модель: <span className="display-serif" style={{ color: "var(--brand-2)" }}>агентский договор</span></>}
            lead="Работодатель нанимает Rizq как агента для досрочной выплаты заработанной части зарплаты сотруднику. Плюс фиксированная плата за услугу. Никаких процентов, никакого долга на сотруднике." />
        </Reveal>

        {/* diagram */}
        <Reveal>
          <div style={{
            background: "var(--bg-deep)", color: "var(--inverse)",
            borderRadius: 28, padding: "36px 30px",
            marginBottom: 40,
          }}>
            <div style={{ ...labelCssDark, marginBottom: 22 }}>Схема сделки</div>
            <div className="legal-diagram" style={{
              display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 18, alignItems: "center",
            }}>
              <div style={{ background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.32 0.04 158)", borderRadius: 18, padding: 22 }}>
                <div style={labelCssDark}>Принципал</div>
                <div style={{ marginTop: 8, fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>Работодатель</div>
                <div style={{ marginTop: 4, fontSize: 13, color: "var(--inverse-2)" }}>нанимает Rizq как агента</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand)", letterSpacing: "0.1em" }}>АГЕНТСКИЙ ДОГОВОР</div>
                <div style={{ marginTop: 6, color: "var(--brand)" }}><Icon.arrow size={28}/></div>
              </div>
              <div style={{ background: "oklch(0.22 0.05 158)", border: "1px solid var(--brand)", borderRadius: 18, padding: 22 }}>
                <div style={{ ...labelCssDark, color: "var(--brand)" }}>Агент</div>
                <div style={{ marginTop: 8, fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--brand)" }}>Rizq Finance</div>
                <div style={{ marginTop: 4, fontSize: 13, color: "var(--inverse-2)" }}>выплачивает заработанное</div>
              </div>

              {/* row 2 */}
              <div />
              <div style={{ textAlign: "center", color: "var(--brand)", transform: "rotate(90deg)" }}><Icon.arrow size={22}/></div>
              <div style={{
                background: "oklch(0.18 0.03 158)", border: "1px dashed oklch(0.35 0.05 158)",
                borderRadius: 18, padding: 22,
              }}>
                <div style={labelCssDark}>Получатель</div>
                <div style={{ marginTop: 8, fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>Сотрудник</div>
                <div style={{ marginTop: 4, fontSize: 13, color: "var(--inverse-2)" }}>не должник · не сторона займа</div>
              </div>
            </div>

            <div style={{
              marginTop: 24, padding: "18px 22px",
              background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.32 0.04 158)",
              borderRadius: 16, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
            }}>
              <Pill tone="dark">Payday</Pill>
              <div style={{ color: "var(--inverse-2)", fontSize: 14.5, lineHeight: 1.5 }}>
                Работодатель удерживает выплаты + ujra из начисленной зарплаты и возвращает Rizq. <b style={{ color: "var(--inverse)" }}>Капитал восстановлен. Долг — на работодателе.</b>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Why important */}
        <Reveal>
          <h3 style={{ fontSize: 22, letterSpacing: "-0.02em", marginBottom: 16 }}>Почему это важно</h3>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 40 }} className="why-grid">
          {why.map((w) => (
            <Reveal key={w.n}><div className="card" style={{ padding: 24, height: "100%" }}>
              <div style={{ ...labelCss, fontSize: 10, color: "var(--brand-2)" }}>{w.n}</div>
              <div style={{ marginTop: 10, fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>{w.t}</div>
              <p style={{ marginTop: 8, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.55 }}>{w.d}</p>
            </div></Reveal>
          ))}
        </div>

        {/* LAUNCH STRATEGY BANNER — Classic EWA first, Halal in parallel */}
        <Reveal>
          <div style={{
            marginBottom: 28, borderRadius: 22, overflow: "hidden",
            border: "1.5px solid var(--brand)",
            background: "linear-gradient(135deg, oklch(0.94 0.06 145) 0%, oklch(0.97 0.02 88) 100%)",
          }}>
            {/* Header bar */}
            <div style={{
              padding: "16px 24px",
              background: "var(--bg-deep)", color: "var(--inverse)",
              display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
            }}>
              <span style={{ fontSize: 18 }}>🚀</span>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700, color: "var(--brand)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Стратегия запуска</span>
              <span style={{ fontSize: 13, color: "var(--inverse-2)" }}>— два параллельных трека</span>
            </div>

            {/* Two tracks */}
            <div style={{ padding: "24px 24px 28px", display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 20, alignItems: "stretch" }} className="legal-two-col">
              {/* Track 1: Classic EWA */}
              <div style={{
                padding: "20px 22px", borderRadius: 16,
                background: "var(--card)", border: "1px solid var(--line)",
                display: "flex", flexDirection: "column", gap: 12,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: "var(--bg-deep)", color: "var(--brand)",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 800,
                  }}>1</span>
                  <div>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Сначала</div>
                    <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--ink)" }}>Классический EWA</div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: 0 }}>
                  Запускаем продукт на базе <b style={{ color: "var(--ink)" }}>агентского договора по ГК РУз</b> — стандартная юридическая 
                  конструкция, понятная ЦБ и налоговой. Быстрый старт без ожидания шариатской сертификации.
                </p>
                <div style={{
                  marginTop: "auto", padding: "10px 14px", borderRadius: 10,
                  background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
                  fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--brand-2)", fontWeight: 600,
                }}>
                  ГК РУз · Договор поручения · Агентский договор
                </div>
              </div>

              {/* Divider */}
              <div style={{ display: "grid", placeItems: "center", gap: 8 }}>
                <div style={{ width: 2, flex: 1, background: "var(--line)", borderRadius: 2 }}></div>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "var(--brand)", color: "var(--brand-ink)",
                  display: "grid", placeItems: "center",
                  fontSize: 14, fontWeight: 800,
                }}>+</div>
                <div style={{ width: 2, flex: 1, background: "var(--line)", borderRadius: 2 }}></div>
              </div>

              {/* Track 2: Halal */}
              <div style={{
                padding: "20px 22px", borderRadius: 16,
                background: "var(--card)", border: "1px solid var(--line)",
                display: "flex", flexDirection: "column", gap: 12,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: "var(--bg-deep)", color: "var(--brand)",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 800,
                  }}>2</span>
                  <div>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Параллельно</div>
                    <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--ink)" }}>Становимся Halal</div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: 0 }}>
                  Одновременно с запуском оформляем <b style={{ color: "var(--ink)" }}>лицензию МФО</b>, открываем 
                  <b style={{ color: "var(--ink)" }}> Исламское окно (ЗРУ-765)</b>, проходим сертификацию Шариатским советом 
                  и переводим комиссию в статус <b style={{ color: "var(--ink)" }}>Ujrah</b>.
                </p>
                <div style={{
                  marginTop: "auto", padding: "10px 14px", borderRadius: 10,
                  background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
                  fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--brand-2)", fontWeight: 600,
                }}>
                  МФО · ЗРУ-765 · Исламское окно · Ujrah · Шариатский совет
                </div>
              </div>
            </div>

            {/* Bottom note */}
            <div style={{
              padding: "14px 24px 16px",
              background: "oklch(0.97 0.025 88)",
              borderTop: "1px solid oklch(0.88 0.04 88)",
              display: "flex", alignItems: "center", gap: 10,
              fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.5,
            }}>
              <span style={{ fontSize: 14 }}>💡</span>
              <span>
                <b style={{ color: "var(--ink)" }}>Результат:</b> продукт работает с первого дня как легальный EWA-сервис, 
                а к моменту получения лицензии МФО автоматически становится <b style={{ color: "var(--brand-2)" }}>100% Halal-certified</b>.
              </span>
            </div>
          </div>
        </Reveal>

        {/* 01. Маркетинг vs ГК и ТК РУз */}
        <Reveal>
          <div className="card" style={{ padding: 30 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ ...labelCss, fontSize: 10, color: "var(--brand-2)" }}>01</span>
              <Pill tone="brand">Легитимность</Pill>
            </div>
            <h3 style={{ marginTop: 14, fontSize: 22, letterSpacing: "-0.02em" }}>
              Маркетинг vs Гражданский и Трудовой кодексы РУз
            </h3>

            {/* Diagram: Rizq → B2B / B2C */}
            <div style={{
              marginTop: 20, padding: "22px 24px", borderRadius: 18,
              background: "var(--bg-deep)", color: "var(--inverse)",
            }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                <div style={{
                  padding: "12px 28px", borderRadius: 14,
                  background: "oklch(0.22 0.05 158)", border: "1px solid var(--brand)",
                  textAlign: "center",
                }}>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Платформа</div>
                  <div style={{ marginTop: 4, fontSize: 20, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em" }}>Rizq</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 1, height: 20, background: "oklch(0.35 0.06 158)" }}></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: "100%" }} className="legal-two-col">
                  <div style={{
                    padding: "14px 18px", borderRadius: 14,
                    background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.32 0.04 158)",
                    textAlign: "center",
                  }}>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Агентский договор</div>
                    <div style={{ marginTop: 6, fontSize: 16, fontWeight: 800, color: "var(--inverse)" }}>B2B-Контур</div>
                    <div style={{ marginTop: 4, fontSize: 12, color: "var(--inverse-2)" }}>(Работодатель)</div>
                  </div>
                  <div style={{
                    padding: "14px 18px", borderRadius: 14,
                    background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.32 0.04 158)",
                    textAlign: "center",
                  }}>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Договор поручения</div>
                    <div style={{ marginTop: 6, fontSize: 16, fontWeight: 800, color: "var(--inverse)" }}>B2C-Контур</div>
                    <div style={{ marginTop: 4, fontSize: 12, color: "var(--inverse-2)" }}>(Сам сотрудник)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Суть механики */}
            <div style={{
              marginTop: 20, padding: "20px 22px", borderRadius: 16,
              background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>⚖️</span>
                <h4 style={{ fontSize: 17, fontWeight: 700, color: "var(--brand-2)", letterSpacing: "-0.02em" }}>Легитимность схемы: Почему это работает?</h4>
              </div>
              <p style={{ marginTop: 10, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.65 }}>
                Платформа Rizq <b style={{ color: "var(--ink)" }}>не выдаёт кредиты под ссудный процент</b>. Юридическая суть EWA (Earned Wage Access) — 
                это <b style={{ color: "var(--ink)" }}>досрочное технологическое распределение уже заработанных</b> сотрудником денег по его собственному поручению.
              </p>
            </div>

            {/* Законодательный базис */}
            <div style={{ marginTop: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 16 }}>📝</span>
                <h4 style={{ fontSize: 17, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>Законодательный базис РУз</h4>
              </div>

              <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="legal-two-col">
                {/* ГК РУз */}
                <div style={{
                  padding: 20, borderRadius: 16,
                  background: "var(--bg-sand)", border: "1px solid var(--line)",
                }}>
                  <div style={{
                    padding: "14px 18px", borderRadius: 12, marginBottom: 14,
                    background: "var(--bg-deep)", color: "var(--inverse)",
                  }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>ГК РУз</span>
                    <span style={{ marginLeft: 10, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.04em" }}>Институт посредничества</span>
                  </div>
                  <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6 }}>
                    Термин <b style={{ color: "var(--ink)" }}>«Вакала»</b> используется исключительно для шариатского позиционирования.
                    В официальном документообороте архитектура жёстко подчинена:
                  </p>
                  <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{
                      padding: "10px 14px", borderRadius: 10,
                      background: "var(--bg-deep)", color: "var(--inverse)",
                      display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap",
                    }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "var(--brand)" }}>Договор поручения</span>
                      <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)" }}>гл. 49, ст. 817–832</span>
                    </div>
                    <div style={{
                      padding: "10px 14px", borderRadius: 10,
                      background: "var(--bg-deep)", color: "var(--inverse)",
                      display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap",
                    }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "var(--brand)" }}>Агентский договор</span>
                      <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)" }}>гл. 51, ст. 833–840</span>
                    </div>
                  </div>
                  <p style={{ marginTop: 10, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6 }}>
                    Rizq выступает <b style={{ color: "var(--ink)" }}>Поверенным (Агентом)</b>, совершая действия за счёт и по поручению Доверителя (пользователя).
                  </p>
                </div>

                {/* ТК РУз */}
                <div style={{
                  padding: 20, borderRadius: 16,
                  background: "var(--bg-sand)", border: "1px solid var(--line)",
                }}>
                  <div style={{
                    padding: "14px 18px", borderRadius: 12, marginBottom: 14,
                    background: "var(--bg-deep)", color: "var(--inverse)",
                  }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>ТК РУз</span>
                    <span style={{ marginLeft: 10, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.04em" }}>Свобода распоряжения доходом · ст. 161</span>
                  </div>
                  <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6 }}>
                    Каждый работник в Узбекистане имеет <b style={{ color: "var(--ink)" }}>безусловное право распоряжаться своей зарплатой</b>.
                  </p>
                  <div style={{
                    marginTop: 14, padding: "14px 18px", borderRadius: 12,
                    background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
                  }}>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>В B2B-модели</div>
                    <p style={{ marginTop: 8, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.55 }}>
                      Перевод денег от компании в Rizq — это <b style={{ color: "var(--ink)" }}>добровольное удержание из ЗП по письменному заявлению сотрудника</b>,
                      что полностью легитимизирует автоматические расчёты внутри 1С.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 02. Регуляторный статус — МФО */}
        <Reveal>
          <div className="card" style={{ marginTop: 18, padding: 30 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ ...labelCss, fontSize: 10, color: "var(--brand-2)" }}>02</span>
              <Pill tone="brand">Регуляторный статус</Pill>
            </div>
            <h3 style={{ marginTop: 14, fontSize: 22, letterSpacing: "-0.02em" }}>
              Почему МФО — единственный легальный путь для B2B и B2C
            </h3>

            {/* Diagram: без лицензии vs с лицензией */}
            <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 10, alignItems: "stretch" }} className="reg-diagram">
              <div style={{
                padding: "16px 20px", borderRadius: 16,
                background: "oklch(0.97 0.025 25)", border: "1.5px dashed oklch(0.80 0.10 25)",
                display: "flex", flexDirection: "column", gap: 8,
              }}>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "oklch(0.45 0.14 25)", letterSpacing: "0.06em", fontWeight: 700, textTransform: "uppercase" }}>Без лицензии (Просто ООО)</div>
                <div style={{ fontSize: 13, color: "oklch(0.40 0.12 25)", lineHeight: 1.5 }}>
                  → ЦБ РУз: <b style={{ color: "oklch(0.40 0.18 25)" }}>«Незаконный факторинг / Незаконные микрокредиты»</b>
                </div>
                <div style={{ marginTop: "auto", fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 800, color: "oklch(0.45 0.18 25)" }}>→ Блокировка</div>
              </div>
              <div style={{ display: "grid", placeItems: "center", fontSize: 22, color: "var(--ink-3)", fontWeight: 300 }}>vs</div>
              <div style={{
                padding: "16px 20px", borderRadius: 16,
                background: "oklch(0.94 0.04 145)", border: "1.5px solid oklch(0.82 0.10 145)",
                display: "flex", flexDirection: "column", gap: 8,
              }}>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand-2)", letterSpacing: "0.06em", fontWeight: 700, textTransform: "uppercase" }}>С лицензией МФО</div>
                <div style={{ fontSize: 13, color: "var(--brand-2)", lineHeight: 1.5 }}>
                  → ЦБ РУз: <b>«Легальная деятельность в рамках ЗРУ-765»</b>
                </div>
                <div style={{ marginTop: "auto", fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 800, color: "var(--brand-2)" }}>→ Зелёный свет</div>
              </div>
            </div>

            {/* Регуляторный тупик — два риска */}
            <div style={{
              marginTop: 20, padding: "20px 22px", borderRadius: 16,
              background: "oklch(0.97 0.04 75)", border: "1.5px dashed oklch(0.75 0.15 70)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 16 }}>🛑</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: "oklch(0.30 0.10 65)", letterSpacing: "-0.02em" }}>Регуляторный тупик для обычной IT-компании</h4>
              </div>
              <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="legal-two-col">
                <div style={{
                  padding: "14px 18px", borderRadius: 12,
                  background: "oklch(0.99 0.02 75)", border: "1px solid oklch(0.85 0.08 70)",
                }}>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.45 0.14 25)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>В B2B-модели · Риск «Скрытого Факторинга»</div>
                  <p style={{ marginTop: 10, fontSize: 13.5, color: "oklch(0.32 0.10 65)", lineHeight: 1.55 }}>
                    Когда IT-компания платит сотруднику завода аванс, а в конце месяца завод возвращает деньги на счёт IT-компании, 
                    Центробанк квалифицирует это как <b>факторинг</b> (финансирование под уступку денежного требования). 
                    По законам РУз оказывать такие услуги могут <b>только банки и МФО</b>.
                  </p>
                </div>
                <div style={{
                  padding: "14px 18px", borderRadius: 12,
                  background: "oklch(0.99 0.02 75)", border: "1px solid oklch(0.85 0.08 70)",
                }}>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.45 0.14 25)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>В B2C-модели · Риск «Нелегального кредитования»</div>
                  <p style={{ marginTop: 10, fontSize: 13.5, color: "oklch(0.32 0.10 65)", lineHeight: 1.55 }}>
                    Выдача денег физлицам «с улицы» без участия работодателя напрямую трактуется ЦБ как <b>беспроцентный заём 
                    с целью извлечения выгоды</b> (через комиссию софта), что является <b>уголовно наказуемой</b> микрофинансовой 
                    деятельностью без лицензии.
                  </p>
                </div>
              </div>
            </div>

            {/* Решение через ЗРУ-765 */}
            <div style={{ marginTop: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 16 }}>🛡️</span>
                <h4 style={{ fontSize: 17, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>Решение через Профильный Закон ЗРУ-765 (от 20.04.2022)</h4>
              </div>
              <p style={{ marginTop: 12, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.65 }}>
                Запуск <b style={{ color: "var(--ink)" }}>Rizq МФО</b> полностью снимает эти риски. Закон «О небанковских кредитных организациях 
                и микрофинансовой деятельности» даёт компании <b style={{ color: "var(--ink)" }}>официальный статус небанковского финансового института</b>:
              </p>
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  "Право на проведение микрофинансовых и факторинговых операций",
                  "Право привлекать внутригрупповые займы от материнской IT-структуры (Rizq Tech) для накачки пула ликвидности",
                ].map((item, idx) => (
                  <div key={idx} style={{
                    display: "flex", gap: 12, alignItems: "center",
                    padding: "12px 16px", borderRadius: 12,
                    background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
                  }}>
                    <span style={{ flex: "none", width: 24, height: 24, borderRadius: 8, background: "var(--brand)", color: "var(--brand-ink)", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>✓</span>
                    <span style={{ fontSize: 14, color: "var(--brand-2)", fontWeight: 600, lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 03. Шариатская легализация (Ujrah) */}
        <Reveal>
          <div className="card" style={{ marginTop: 18, padding: 30 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ ...labelCss, fontSize: 10, color: "var(--brand-2)" }}>03</span>
              <Pill tone="brand">Шариатская легализация</Pill>
            </div>
            <h3 style={{ marginTop: 14, fontSize: 22, letterSpacing: "-0.02em" }}>
              Перевод комиссий в правовое поле Исламских окон <span className="display-serif" style={{ color: "var(--brand-2)" }}>(Ujrah)</span>
            </h3>

            {/* Легализация Исламских окон */}
            <div style={{
              marginTop: 20, padding: "20px 22px", borderRadius: 16,
              background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>🕌</span>
                <h4 style={{ fontSize: 17, fontWeight: 700, color: "var(--brand-2)", letterSpacing: "-0.02em" }}>Легализация Исламских окон (ЗРУ-765)</h4>
              </div>
              <p style={{ marginTop: 10, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.65 }}>
                Закон о МФО <b style={{ color: "var(--ink)" }}>прямо разрешает микрофинансовым организациям</b> оказывать услуги 
                исламского финансирования. Обычное IT-ООО не может использовать исламские финансовые термины 
                в договорах — налоговая посчитает это уклонением от процентов или притворным доходом.
              </p>
            </div>

            {/* Статус фиксированной комиссии */}
            <div style={{
              marginTop: 20, padding: "22px 24px", borderRadius: 18,
              background: "var(--bg-deep)", color: "var(--inverse)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 16 }}>🎯</span>
                <h4 style={{ fontSize: 17, fontWeight: 700, color: "var(--brand)", letterSpacing: "-0.02em" }}>Статус фиксированной комиссии (Ujrah)</h4>
              </div>
              <p style={{ marginTop: 12, fontSize: 14.5, color: "var(--inverse-2)", lineHeight: 1.65 }}>
                Благодаря лицензии МФО и открытию официального <b style={{ color: "var(--inverse)" }}>Исламского окна</b>, 
                тарифная сетка платформы приобретает официальный статус:
              </p>

              <div style={{
                marginTop: 16, padding: "16px 20px", borderRadius: 14,
                background: "oklch(0.20 0.05 158)", border: "1px solid var(--brand)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Фиксированный сбор (Ujrah)</span>
                </div>
                <p style={{ marginTop: 10, fontSize: 14, color: "var(--inverse-2)", lineHeight: 1.6 }}>
                  Взимается за технические услуги платформы (софт, скоринг ЕНСТ/ИНПС, переводы) и <b style={{ color: "var(--inverse)" }}>не зависит от суммы вывода</b>,
                  что исключает <b style={{ color: "var(--brand)" }}>Риба</b> (ростовщичество).
                </p>
              </div>

              <div style={{
                marginTop: 14, padding: "14px 18px", borderRadius: 14,
                background: "oklch(0.18 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
                display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--brand)" }}></span>
                  <span style={{ fontSize: 13, color: "var(--inverse-2)" }}>Для ЦБ и налоговой — <b style={{ color: "var(--inverse)" }}>прозрачный легальный доход</b> финансовой организации</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--brand)" }}></span>
                  <span style={{ fontSize: 13, color: "var(--inverse-2)" }}>Одобрен <b style={{ color: "var(--inverse)" }}>Шариатским советом</b></span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .legal-elements, .why-grid { grid-template-columns: 1fr 1fr !important; }
          .legal-diagram { grid-template-columns: 1fr !important; }
          .legal-diagram > *:nth-child(2), .legal-diagram > *:nth-child(5) { transform: none !important; }
          .reg-diagram { grid-template-columns: 1fr !important; }
          .reg-diagram > *:nth-child(2) { display: none !important; }
        }
        @media (max-width: 700px) {
          .legal-two-col { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .legal-elements, .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

window.MVP_S01 = S01;
window.MVP_S02 = S02;
window.MVP_S03 = S03;
