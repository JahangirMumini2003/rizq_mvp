/* mvp-deck-invest-model.jsx — Привлечение финансирования
   Loaded AFTER ui.jsx
*/
/* global React, Icon, Reveal */

const lbl_inv = {
  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)",
};
const lbl_inv_d = { ...lbl_inv, color: "var(--inverse-2)" };

function SecHead_inv({ num, kicker, title, lead, dark = false, max = 880 }) {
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

function Pill_inv({ children, tone = "brand" }) {
  const styles = {
    brand: { bg: "oklch(0.94 0.04 145)", fg: "var(--brand-2)" },
    dark: { bg: "oklch(0.25 0.04 158)", fg: "var(--brand)" },
    sand: { bg: "var(--bg-sand)", fg: "var(--ink-2)" },
    gold: { bg: "oklch(0.95 0.04 85)", fg: "oklch(0.40 0.12 75)" },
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

/* 1 — Investor → Rizq Tech */
function MockInvestorToTech() {
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>◐ Контур 1</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "oklch(0.40 0.12 75)", background: "oklch(0.95 0.04 85)", padding: "3px 7px", borderRadius: 4 }}>Договор займа</span>
      </div>
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Investor */}
        <div style={{
          padding: "14px 16px", borderRadius: 14,
          background: "oklch(0.95 0.04 85)", border: "1px solid oklch(0.85 0.08 80)",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "oklch(0.40 0.12 75)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Инвестор</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: "oklch(0.28 0.08 75)" }}>Физ. / Юр. лицо</div>
          <div style={{ marginTop: 2, fontSize: 11, color: "oklch(0.40 0.10 75)" }}>Целевой / конвертируемый заём</div>
        </div>
        {/* Arrow */}
        <div style={{ textAlign: "center", color: "var(--brand-2)", transform: "rotate(90deg)", lineHeight: 0 }}>
          <Icon.arrow size={22}/>
        </div>
        {/* Rizq Tech */}
        <div style={{
          padding: "14px 16px", borderRadius: 14,
          background: "oklch(0.94 0.04 145)", border: "1px solid oklch(0.82 0.10 145)",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand-2)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Заёмщик</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: "var(--brand-2)" }}>Rizq Tech</div>
          <div style={{ marginTop: 2, fontSize: 11, color: "var(--brand-2)" }}>IT Park · резидент</div>
        </div>
      </div>
      <div style={{
        marginTop: 12, padding: "10px 14px", borderRadius: 10,
        background: "var(--bg-sand)", border: "1px solid var(--line)",
        fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", textAlign: "center",
      }}>
        Долговое обязательство · гарант возврата — Rizq Tech
      </div>
    </div>
  );
}

/* 2 — Rizq Tech → Rizq МФО */
function MockTechToMFO() {
  return (
    <div style={{
      borderRadius: 22, padding: 18,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid oklch(0.30 0.04 158)",
      color: "var(--inverse)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>● Контур 2</span>
        <span style={{ fontSize: 9, fontWeight: 800, fontFamily: "var(--f-mono)", color: "var(--brand)", letterSpacing: "0.06em" }}>ВНУТРИГРУППОВОЙ</span>
      </div>
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{
          padding: "12px 14px", borderRadius: 12,
          background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.35 0.06 158)",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.06em", fontWeight: 700 }}>УЧРЕДИТЕЛЬ</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700 }}>Rizq Tech</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, alignItems: "center" }}>
          <div style={{ flex: 1, height: 1, borderTop: "1px dashed oklch(0.35 0.06 158)" }}></div>
          <div style={{ color: "var(--brand)", transform: "rotate(90deg)", lineHeight: 0 }}><Icon.arrow size={18}/></div>
          <div style={{ flex: 1, height: 1, borderTop: "1px dashed oklch(0.35 0.06 158)" }}></div>
        </div>
        <div style={{
          padding: "12px 14px", borderRadius: 12,
          background: "oklch(0.22 0.05 158)", border: "1px solid var(--brand)",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.06em", fontWeight: 700 }}>ДОЧЕРНЕЕ ЮЛ</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: "var(--brand)" }}>Rizq МФО</div>
          <div style={{ marginTop: 2, fontSize: 11, color: "var(--inverse-2)" }}>Лицензия ЦБ РУз</div>
        </div>
      </div>
      <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div style={{
          padding: "10px 12px", borderRadius: 10,
          background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 8, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Форма 1</div>
          <div style={{ marginTop: 4, fontSize: 11, fontWeight: 700, color: "var(--inverse)" }}>Внутригруп. заём</div>
        </div>
        <div style={{
          padding: "10px 12px", borderRadius: 10,
          background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 8, color: "var(--inverse-2)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Форма 2</div>
          <div style={{ marginTop: 4, fontSize: 11, fontWeight: 700, color: "var(--inverse)" }}>Взнос в УК</div>
        </div>
      </div>
    </div>
  );
}

/* 3 — МФО → Clients */
function MockMFOToClients() {
  return (
    <div style={{
      borderRadius: 18, padding: 18,
      background: "var(--card)", border: "1px solid var(--line)",
      boxShadow: "var(--sh-soft)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>◐ Контур 3 · Операционный</span>
        <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--f-mono)", color: "var(--brand-2)", background: "oklch(0.94 0.04 145)", padding: "3px 7px", borderRadius: 4 }}>EWA</span>
      </div>
      <div style={{ marginTop: 14, padding: "14px 16px", borderRadius: 14, background: "var(--bg-deep)", color: "var(--inverse)" }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.06em", fontWeight: 700 }}>RIZQ МФО</div>
        <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700 }}>Операционный капитал</div>
      </div>
      <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { name: "B2B · EWA выдачи", sum: "85%", desc: "Досрочные выплаты ЗП" },
          { name: "B2C · EWA выдачи", sum: "10%", desc: "Прямые выдачи сотрудникам" },
          { name: "Резерв NPL", sum: "5%", desc: "Покрытие невозвратов" },
        ].map((r) => (
          <div key={r.name} style={{
            padding: "10px 12px", borderRadius: 10,
            background: "var(--bg-sand)", border: "1px solid var(--line)",
            display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "center",
          }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink)" }}>{r.name}</div>
              <div style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 1 }}>{r.desc}</div>
            </div>
            <span style={{ fontFamily: "var(--f-mono)", fontSize: 14, fontWeight: 800, color: "var(--brand-2)" }}>{r.sum}</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: "10px 14px", borderRadius: 10,
        background: "oklch(0.94 0.06 155)", border: "1px solid oklch(0.82 0.10 155)",
        display: "flex", alignItems: "center", gap: 8, justifyContent: "center",
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "oklch(0.45 0.16 155)" }}></span>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "oklch(0.35 0.12 155)", fontWeight: 700 }}>
          Клиенты возвращают тело + комиссию → МФО
        </span>
      </div>
    </div>
  );
}

/* 4 — Return: МФО → Tech → Investor */
function MockReturnFlow() {
  return (
    <div style={{
      borderRadius: 18, padding: 20,
      background: "linear-gradient(160deg, oklch(0.18 0.03 158), oklch(0.13 0.03 158))",
      border: "1px solid var(--brand)", color: "var(--inverse)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>⚡ Обратный контур</span>
        <span style={{ fontSize: 9, fontWeight: 800, fontFamily: "var(--f-mono)", color: "var(--inverse-2)" }}>Возврат</span>
      </div>
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { from: "Rizq МФО", to: "Rizq Tech", desc: "Возврат внутригруппового займа + %", icon: "1" },
          { from: "Rizq Tech", to: "Инвестор", desc: "Погашение основного долга + доход", icon: "2" },
        ].map((r) => (
          <div key={r.icon}>
            <div style={{
              padding: "12px 14px", borderRadius: 12,
              background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{
                  width: 24, height: 24, borderRadius: 7, flexShrink: 0,
                  background: "oklch(0.25 0.06 155)", color: "var(--brand)",
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 800,
                }}>{r.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "var(--brand)" }}>{r.from}</span>
                    <span style={{ color: "var(--brand)", lineHeight: 0 }}><Icon.arrow size={12}/></span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "var(--inverse)" }}>{r.to}</span>
                  </div>
                  <div style={{ marginTop: 3, fontSize: 11, color: "var(--inverse-2)" }}>{r.desc}</div>
                </div>
              </div>
            </div>
            {r.icon === "1" && (
              <div style={{ display: "flex", justifyContent: "center", padding: "4px 0" }}>
                <div style={{ color: "oklch(0.45 0.08 158)", transform: "rotate(90deg)", lineHeight: 0 }}><Icon.arrow size={14}/></div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 14, padding: "14px 16px", borderRadius: 14,
        background: "oklch(0.16 0.03 158)", border: "1px solid var(--brand)",
      }}>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--brand)", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>Альтернативные формы выплат</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          <div style={{
            padding: "8px 10px", borderRadius: 8,
            background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
            textAlign: "center",
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--inverse)" }}>% по займу</div>
            <div style={{ fontSize: 9, color: "var(--inverse-2)", marginTop: 2 }}>регулярные выплаты</div>
          </div>
          <div style={{
            padding: "8px 10px", borderRadius: 8,
            background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
            textAlign: "center",
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--inverse)" }}>Дивиденды</div>
            <div style={{ fontSize: 9, color: "var(--inverse-2)", marginTop: 2 }}>от дочернего ЮЛ</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN SECTION — Investment Model
   ============================================================ */
function SInvestModel() {
  const circuits = [
    {
      n: "01", kicker: "Привлечение капитала",
      ttl: "Инвестор → Rizq Tech",
      desc: "Капитал привлекается на уровень материнской IT-компании Rizq Tech по договору займа. Это позволяет обойти жёсткие регуляторные ограничения ЦБ на прямое инвестирование в МФО.",
      pts: [
        "Инвестор (физ. или юр. лицо) предоставляет средства Rizq Tech по договору займа",
        "Формы: целевой процентный заём, беспроцентный заём или конвертируемый заём",
        "Заёмщик и гарант возврата — технологическая компания Rizq Tech",
        "Нет необходимости в согласовании с ЦБ на каждого нового инвестора",
      ],
      Mock: MockInvestorToTech,
    },
    {
      n: "02", kicker: "Внутригрупповое финансирование",
      ttl: "Rizq Tech → Rizq МФО",
      desc: "Полученные от инвестора средства материнская компания передаёт на баланс МФО для операционной деятельности. Это легальный способ финансирования без нарушения нормативов ЦБ.",
      pts: [
        "Rizq Tech как учредитель предоставляет внутригрупповой заём в пользу Rizq МФО",
        "Альтернатива — взнос в уставный капитал (увеличение чистых активов)",
        "МФО имеют право привлекать займы от учредителей по законодательству РУз",
        "МФО не может привлекать вклады от населения, но может брать займы от юрлиц / учредителей",
      ],
      Mock: MockTechToMFO,
    },
    {
      n: "03", kicker: "Операционная деятельность",
      ttl: "Rizq МФО → Конечные клиенты",
      desc: "Rizq МФО распределяет полученный капитал на EWA-выдачи сотрудникам через B2B и B2C каналы. Клиенты возвращают средства с комиссией на расчётный счёт МФО.",
      pts: [
        "B2B канал: досрочные выплаты зарплат через работодателей",
        "B2C канал: прямые выдачи сотрудникам без работодателя",
        "Клиенты возвращают тело + комиссию (ujra) → расчётный счёт МФО",
        "Операционная маржа формируется на уровне МФО",
      ],
      Mock: MockMFOToClients,
    },
    {
      n: "04", kicker: "Возврат и доходность",
      ttl: "Rizq МФО → Rizq Tech → Инвестор",
      desc: "Возврат капитала и выплата инвестиционного дохода происходят в зеркальном порядке. МФО возвращает заём материнской компании, а та — выплачивает инвестору по графику.",
      pts: [
        "Rizq МФО → Rizq Tech: возврат внутригруппового займа с процентами или дивиденды",
        "Rizq Tech → Инвестор: погашение основного долга + инвестиционный доход",
        "Выплаты по графику, утверждённому в первоначальном договоре займа",
        "Капитал восстановлен — цикл привлечения можно повторить",
      ],
      Mock: MockReturnFlow,
    },
  ];

  const advantages = [
    {
      ttl: "Минимизация регуляторных рисков",
      desc: "Центр тяжести по работе с инвесторами перенесён на IT-компанию. МФО освобождена от согласования каждого заёмодавца в ЦБ.",
    },
    {
      ttl: "Гибкость структурирования",
      desc: "На уровне Rizq Tech можно использовать различные виды обязательств, включая элементы английского права (IT-Парк / МФЦА).",
    },
    {
      ttl: "Изоляция лицензии",
      desc: "Риски взаимоотношений с инвесторами не угрожают напрямую операционной лицензии МФО.",
    },
  ];

  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_inv num="06" kicker="Привлечение финансирования"
            title="Инвестиционная модель: 4 контура движения капитала"
            lead="Разделение контуров привлечения и размещения капитала. Инвестор работает с IT-компанией, МФО работает с клиентами. Лицензия изолирована, регуляторные риски минимизированы." />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {circuits.map((s, i) => {
            const reverse = i % 2 === 1;
            const Mock = s.Mock;
            return (
              <Reveal key={s.n} delay={i * 60}>
                <div className="card inv-row" style={{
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
                      <Pill_inv tone="brand">{s.kicker}</Pill_inv>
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

        {/* Advantages */}
        <Reveal>
          <h3 style={{ fontSize: 22, letterSpacing: "-0.02em", marginTop: 40, marginBottom: 16 }}>Ключевые преимущества модели</h3>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }} className="inv-adv-grid">
          {advantages.map((a, i) => (
            <Reveal key={a.ttl} delay={i * 70}>
              <div className="card" style={{ padding: 24, height: "100%" }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: "oklch(0.94 0.04 145)", color: "var(--brand-2)",
                  display: "grid", placeItems: "center",
                }}>
                  <Icon.shield/>
                </div>
                <h4 style={{ marginTop: 14, fontSize: 17, letterSpacing: "-0.02em", fontWeight: 700 }}>{a.ttl}</h4>
                <p style={{ marginTop: 8, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.55 }}>{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .inv-row { grid-template-columns: 1fr !important; gap: 22px !important; }
          .inv-row > * { order: initial !important; }
          .inv-adv-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

window.MVP_SInvestModel = SInvestModel;
