/* mvp-deck-b2b-flow.jsx — Как это работает · B2B механика
   Loaded AFTER ui.jsx
*/
/* global React, Icon, Reveal */

const lbl_b2b = {
  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)",
};
const lbl_b2b_d = { ...lbl_b2b, color: "var(--inverse-2)" };

function SecHead_b2b({ num, kicker, title, lead, dark = false, max = 880 }) {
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

function Pill_b2b({ children, tone = "brand" }) {
  const styles = {
    brand: { bg: "oklch(0.94 0.04 145)", fg: "var(--brand-2)" },
    dark: { bg: "oklch(0.25 0.04 158)", fg: "var(--brand)" },
    sand: { bg: "var(--bg-sand)", fg: "var(--ink-2)" },
    green: { bg: "oklch(0.94 0.06 155)", fg: "oklch(0.35 0.12 155)" },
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
   MOCK INTERFACES
   ============================================================ */

/* 1 — Company registration */
function MockCompanyReg() {
  return (
    <div style={{
      borderRadius: 18, padding: 18,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>⊞ Регистрация компании</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4 }}>KYB</span>
      </div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { k: "ИНН", v: "305 412 789", ok: true },
          { k: "Название", v: 'ООО «TechPro Solutions»', ok: true },
          { k: "ОКЭД", v: "62.01 · Разработка ПО", ok: true },
          { k: "Адрес", v: "г. Ташкент, Юнусабад", ok: true },
        ].map((r) => (
          <div key={r.k} style={{
            display: "grid", gridTemplateColumns: "70px 1fr auto", gap: 8, alignItems: "center",
            padding: "10px 12px", borderRadius: 10,
            background: "var(--bg-sand)", border: "1px solid var(--line)",
          }}>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700, color: "var(--ink-3)", letterSpacing: "0.06em" }}>{r.k}</span>
            <span style={{ fontSize: 12.5, color: "var(--ink)", fontWeight: 600 }}>{r.v}</span>
            <span style={{ color: "var(--brand)", fontWeight: 800 }}>✓</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: "12px 14px", borderRadius: 12,
        background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand-2)", letterSpacing: "0.06em", fontWeight: 700 }}>Договор</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: "var(--brand-2)" }}>Агентский договор подписан ✓</span>
      </div>
    </div>
  );
}

/* 2 — Employee onboarding */
function MockEmployeeOnboarding() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        <span>● Внедрение сотрудников</span>
        <span>09:41</span>
      </div>
      <div style={{ marginTop: 14, textAlign: "center" }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em" }}>TechPro Solutions</div>
        <div style={{ marginTop: 4, fontSize: 12, color: "var(--inverse-2)" }}>Добавлено сотрудников</div>
      </div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { name: "Иванов И.А.", pos: "Разработчик", zp: "8 000 000", ok: true },
          { name: "Петров П.С.", pos: "Дизайнер", zp: "6 500 000", ok: true },
          { name: "Сидоров А.К.", pos: "Менеджер", zp: "5 200 000", ok: true },
          { name: "Ким Д.В.", pos: "Аналитик", zp: "7 000 000", ok: false },
        ].map((e) => (
          <div key={e.name} style={{
            display: "grid", gridTemplateColumns: "1fr auto auto", gap: 8, alignItems: "center",
            padding: "10px 12px", borderRadius: 10,
            background: "oklch(0.20 0.04 158)", border: `1px solid ${e.ok ? "oklch(0.35 0.08 155)" : "oklch(0.30 0.04 158)"}`,
          }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--inverse)" }}>{e.name}</div>
              <div style={{ fontSize: 10, color: "var(--inverse-2)", marginTop: 1 }}>{e.pos}</div>
            </div>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--inverse-2)" }}>{e.zp}</span>
            <span style={{ color: e.ok ? "var(--brand)" : "oklch(0.78 0.18 80)", fontWeight: 800, fontSize: 13 }}>
              {e.ok ? "✓" : "⟳"}
            </span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: "10px 14px", borderRadius: 10,
        background: "oklch(0.16 0.03 158)", border: "1px solid oklch(0.30 0.04 158)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)" }}>Источник данных</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700, color: "var(--brand)" }}>1С · ERP</span>
      </div>
    </div>
  );
}

/* 3 — Worked days calculation */
function MockWorkedDays() {
  const days = [
    { d: "01", wd: "Пн", h: 8, ok: true },
    { d: "02", wd: "Вт", h: 8, ok: true },
    { d: "03", wd: "Ср", h: 8, ok: true },
    { d: "04", wd: "Чт", h: 7, ok: true },
    { d: "05", wd: "Пт", h: 8, ok: true },
    { d: "06", wd: "Сб", h: 0, ok: false },
    { d: "07", wd: "Вс", h: 0, ok: false },
    { d: "08", wd: "Пн", h: 8, ok: true },
    { d: "09", wd: "Вт", h: 8, ok: true },
    { d: "10", wd: "Ср", h: 0, ok: false },
  ];
  return (
    <div style={{
      borderRadius: 18, padding: 18,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>◐ Табель · 1С синхронизация</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4 }}>ИЮНЬ</span>
      </div>
      <div style={{ marginTop: 12, fontSize: 12, fontWeight: 700, color: "var(--ink)" }}>Иванов И.А. · 8 000 000 сум/мес</div>
      <div style={{
        marginTop: 10, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4,
      }}>
        {days.map((d) => (
          <div key={d.d} style={{
            padding: "8px 4px", borderRadius: 8, textAlign: "center",
            background: d.ok ? "oklch(0.96 0.02 145)" : "var(--bg-sand)",
            border: `1px solid ${d.ok ? "oklch(0.88 0.06 145)" : "var(--line)"}`,
          }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, fontWeight: 700, color: d.ok ? "var(--brand-2)" : "var(--ink-3)" }}>{d.d}</div>
            <div style={{ fontSize: 8, color: d.ok ? "var(--ink-2)" : "var(--ink-3)", marginTop: 1 }}>{d.wd}</div>
            {d.ok && <div style={{ marginTop: 2, fontSize: 9, fontWeight: 800, color: "var(--brand-2)" }}>{d.h}ч</div>}
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: "12px 14px", borderRadius: 12,
        background: "var(--bg-deep)", color: "var(--inverse)",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10,
      }}>
        <div>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Отработано</div>
          <div style={{ marginTop: 2, fontSize: 16, fontWeight: 800, color: "var(--brand)" }}>7 дней</div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Заработано</div>
          <div style={{ marginTop: 2, fontSize: 16, fontWeight: 800, color: "var(--brand)" }}>2 800 000</div>
        </div>
      </div>
    </div>
  );
}

/* 4 — Withdrawal */
function MockB2BWithdraw() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        <span>● Вывод средств</span>
        <span>15:34</span>
      </div>
      <div style={{ marginTop: 16 }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Заработано · 10 июня</div>
        <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>2 800 000 <span style={{ fontSize: 13, color: "var(--inverse-2)", fontWeight: 600 }}>сум</span></div>
      </div>
      <div style={{ marginTop: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Доступно · 70%</span>
          <span style={{ fontSize: 18, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em" }}>1 960 000</span>
        </div>
        <div style={{ marginTop: 8, height: 6, borderRadius: 999, background: "oklch(0.22 0.04 158)", overflow: "hidden" }}>
          <div style={{ width: "70%", height: "100%", background: "linear-gradient(90deg, var(--brand), oklch(0.85 0.20 145))" }}></div>
        </div>
      </div>
      <div style={{ height: 1, background: "oklch(0.28 0.04 158)", margin: "14px 0" }}></div>
      <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>Сумма вывода</div>
      <div style={{
        padding: "14px 16px", borderRadius: 14,
        background: "oklch(0.20 0.04 158)", border: "1px solid var(--brand)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontSize: 22, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em" }}>1 500 000</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--inverse-2)" }}>сум</span>
      </div>
      <button disabled style={{
        marginTop: 14, width: "100%", padding: "14px 18px", borderRadius: 14,
        background: "var(--brand)", color: "var(--brand-ink)", border: "none",
        fontFamily: "var(--f-sans)", fontWeight: 800, fontSize: 14,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "default",
      }}>
        Вывести 1 500 000 сум
        <Icon.arrow size={14}/>
      </button>
    </div>
  );
}

/* 5 — Commission (ujra) */
function MockCommission() {
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>◐ Тарифная сетка</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4 }}>UJRA</span>
      </div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { range: "до 500 000", fee: "12 500", pct: "2.5%" },
          { range: "500 000 – 1 000 000", fee: "20 000", pct: "2.0%" },
          { range: "1 000 000 – 3 000 000", fee: "45 000", pct: "1.5%" },
          { range: "от 3 000 000", fee: "75 000", pct: "1.2%" },
        ].map((t) => (
          <div key={t.range} style={{
            display: "grid", gridTemplateColumns: "1fr auto auto", gap: 10, alignItems: "center",
            padding: "10px 12px", borderRadius: 10,
            background: "var(--bg-sand)", border: "1px solid var(--line)",
          }}>
            <span style={{ fontSize: 12, color: "var(--ink)", fontWeight: 600 }}>{t.range}</span>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 700, color: "var(--brand-2)" }}>{t.fee}</span>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", minWidth: 32, textAlign: "right" }}>{t.pct}</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: "14px 16px", borderRadius: 14,
        background: "oklch(0.94 0.06 155)", border: "1px solid oklch(0.82 0.10 155)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.35 0.12 155)", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 700 }}>Ваша комиссия</div>
            <div style={{ marginTop: 2, fontSize: 11, color: "oklch(0.35 0.12 155)" }}>Вывод 1 500 000 сум</div>
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: "oklch(0.30 0.14 155)", letterSpacing: "-0.02em" }}>45 000</span>
        </div>
      </div>
    </div>
  );
}

/* 6 — Payroll withholding */
function MockWithholding() {
  return (
    <div style={{
      borderRadius: 18, padding: 18,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>⊞ ЛК работодателя</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4 }}>PAYDAY · 25.06</span>
      </div>
      <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>Ведомость удержаний</div>
      <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { name: "Иванов И.А.", body: "1 500 000", ujra: "45 000", total: "1 545 000" },
          { name: "Петров П.С.", body: "920 000", ujra: "20 000", total: "940 000" },
          { name: "Сидоров А.К.", body: "450 000", ujra: "12 500", total: "462 500" },
        ].map((r) => (
          <div key={r.name} style={{
            padding: "10px 12px", borderRadius: 10,
            background: "var(--bg-sand)", border: "1px solid var(--line)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink)" }}>{r.name}</span>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, fontWeight: 700, color: "var(--ink)" }}>{r.total}</span>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)" }}>тело: {r.body}</span>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand-2)" }}>ujra: {r.ujra}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: "12px 14px", borderRadius: 12,
        background: "var(--bg-deep)", color: "var(--inverse)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Итого к удержанию</span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 16, fontWeight: 800, color: "var(--brand)" }}>2 947 500</span>
      </div>
    </div>
  );
}

/* 7 — Return to Rizq */
function MockReturn() {
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid var(--brand)", color: "var(--inverse)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>⚡ Возврат · Цикл замкнут</span>
        <span style={{ fontSize: 9, fontWeight: 800, fontFamily: "var(--f-mono)", color: "var(--inverse-2)" }}>25.06 · 10:00</span>
      </div>
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { t: "1", v: "Работодатель начислил ЗП сотрудникам", s: "✓" },
          { t: "2", v: "Удержание по ведомости Rizq из ФОТ", s: "✓" },
          { t: "3", v: "Перевод удержанного на счёт Rizq Finance", s: "✓" },
          { t: "4", v: "Капитал восстановлен", s: "✓" },
        ].map((r) => (
          <div key={r.t} style={{
            display: "grid", gridTemplateColumns: "28px 1fr auto", gap: 10, alignItems: "center",
            padding: "10px 12px", borderRadius: 10,
            background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
          }}>
            <span style={{
              width: 22, height: 22, borderRadius: 6,
              background: "oklch(0.25 0.06 155)", color: "var(--brand)",
              display: "grid", placeItems: "center",
              fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 800,
            }}>{r.t}</span>
            <span style={{ fontSize: 12, color: "var(--inverse)" }}>{r.v}</span>
            <span style={{ color: "var(--brand)", fontWeight: 800 }}>{r.s}</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8,
      }}>
        <div style={{
          padding: "12px 10px", borderRadius: 12,
          background: "oklch(0.16 0.03 158)", border: "1px solid oklch(0.30 0.04 158)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 8, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Выдано</div>
          <div style={{ marginTop: 4, fontSize: 13, fontWeight: 800, color: "var(--inverse)" }}>2 870 000</div>
        </div>
        <div style={{
          padding: "12px 10px", borderRadius: 12,
          background: "oklch(0.16 0.03 158)", border: "1px solid oklch(0.30 0.04 158)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 8, color: "var(--brand)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Ujra</div>
          <div style={{ marginTop: 4, fontSize: 13, fontWeight: 800, color: "var(--brand)" }}>77 500</div>
        </div>
        <div style={{
          padding: "12px 10px", borderRadius: 12,
          background: "oklch(0.16 0.03 158)", border: "1px solid var(--brand)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 8, color: "var(--brand)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Возврат</div>
          <div style={{ marginTop: 4, fontSize: 13, fontWeight: 800, color: "var(--brand)" }}>2 947 500</div>
        </div>
      </div>
      <div style={{
        marginTop: 10, textAlign: "center", fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)",
      }}>
        Долг на работодателе → 0. Капитал Rizq → восстановлен.
      </div>
    </div>
  );
}

/* ============================================================
   MAIN SECTION — 7 steps
   ============================================================ */
function SB2BFlow() {
  const steps = [
    {
      n: "01", kicker: "Регистрация компании",
      ttl: "Работодатель подключается к Rizq",
      desc: "Компания регистрируется на платформе, проходит KYB-проверку и подписывает агентский договор. Rizq получает доступ к данным о сотрудниках через интеграцию с 1С / ERP.",
      pts: [
        "Регистрация по ИНН — автоматическая подгрузка данных компании",
        "KYB-верификация: проверка юридического статуса и благонадёжности",
        "Подписание агентского договора (вакала) с работодателем",
        "Настройка интеграции с бухгалтерской системой (1С / ERP)",
      ],
      Mock: MockCompanyReg,
    },
    {
      n: "02", kicker: "Внедрение сотрудников",
      ttl: "Сотрудники добавлены из 1С",
      desc: "Работодатель импортирует список сотрудников из 1С. Для каждого подтягиваются данные: ФИО, должность, оклад. Сотрудник скачивает приложение и проходит MyID.",
      pts: [
        "Массовый импорт сотрудников из 1С / ERP через API",
        "Автоматическая синхронизация окладов и должностей",
        "Каждый сотрудник проходит верификацию MyID (биометрия) в приложении",
        "Индивидуальный лимит — до 70% от оклада",
      ],
      Mock: MockEmployeeOnboarding,
    },
    {
      n: "03", kicker: "Расчёт отработанных дней",
      ttl: "Табель из 1С → баланс в приложении",
      desc: "Rizq ежедневно синхронизирует данные табеля из 1С работодателя. Каждый подтверждённый рабочий день увеличивает доступный баланс сотрудника.",
      pts: [
        "Ежедневная синхронизация табеля рабочего времени из 1С",
        "Дневной оклад = месячная ЗП ÷ рабочие дни в месяце",
        "Баланс растёт автоматически за каждый подтверждённый рабочий день",
        "Сотрудник видит детализацию: сколько дней отработано, сколько заработано",
      ],
      Mock: MockWorkedDays,
    },
    {
      n: "04", kicker: "Вывод денег",
      ttl: "Мгновенный перевод на карту",
      desc: "Сотрудник выводит заработанные деньги на карту Humo / Uzcard в любой момент. До 70% от начисленного баланса доступно к выводу.",
      pts: [
        "Вывод в один клик — 24/7, без ожидания payday",
        "Лимит: до 70% от заработанного на текущий день",
        "Перевод на привязанную карту Humo / Uzcard за ~5 минут",
        "Можно выводить несколько раз в месяц в пределах лимита",
      ],
      Mock: MockB2BWithdraw,
    },
    {
      n: "05", kicker: "Комиссия",
      ttl: "Фиксированная ujra за каждый вывод",
      desc: "За каждый вывод взимается фиксированная комиссия (ujra) по тарифной сетке. Не процент на остаток — а плата за услугу. Сотрудник видит сумму комиссии до подтверждения.",
      pts: [
        "Тарифная сетка: фиксированная сумма в зависимости от размера вывода",
        "Не процентная ставка — а плата за услугу агентирования",
        "Сотрудник видит точную сумму комиссии до нажатия «Вывести»",
        "Комиссия удерживается вместе с телом при payday",
      ],
      Mock: MockCommission,
    },
    {
      n: "06", kicker: "Удержание",
      ttl: "Бухгалтерия удерживает из ЗП",
      desc: "В день зарплаты работодатель получает ведомость от Rizq. Бухгалтерия удерживает тело выдачи + комиссию из начисленной зарплаты каждого сотрудника.",
      pts: [
        "Rizq формирует ведомость удержаний к payday автоматически",
        "Работодатель получает файл для загрузки в 1С",
        "Бухгалтерия удерживает: тело вывода + ujra из зарплаты сотрудника",
        "Сотрудник получает оставшуюся часть зарплаты как обычно",
      ],
      Mock: MockWithholding,
    },
    {
      n: "07", kicker: "Возврат",
      ttl: "Капитал Rizq восстановлен",
      desc: "Работодатель переводит удержанную сумму на счёт Rizq Finance. Цикл замкнут — капитал восстановлен, комиссия заработана, долг обнулён.",
      pts: [
        "Работодатель перечисляет удержанное на расчётный счёт Rizq Finance",
        "Тело возвращается в оборотный капитал для новых выдач",
        "Комиссия (ujra) — выручка Rizq за цикл",
        "Долг работодателя перед Rizq → 0. Цикл готов к повторению",
      ],
      Mock: MockReturn,
    },
  ];

  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_b2b num="02" kicker="Как это работает · B2B"
            title="Полный цикл — от подключения до возврата"
            lead="7 шагов. Работодатель подключается один раз — дальше всё автоматически. От регистрации компании до восстановления капитала в payday." />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {steps.map((s, i) => {
            const reverse = i % 2 === 1;
            const Mock = s.Mock;
            return (
              <Reveal key={s.n} delay={i * 60}>
                <div className="card b2b-flow-row" style={{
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
                      <Pill_b2b tone="brand">{s.kicker}</Pill_b2b>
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
          .b2b-flow-row { grid-template-columns: 1fr !important; gap: 22px !important; }
          .b2b-flow-row > * { order: initial !important; }
        }
      `}</style>
    </section>
  );
}

window.MVP_SB2BFlow = SB2BFlow;
