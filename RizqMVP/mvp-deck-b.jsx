/* mvp-deck-b.jsx — slides 04-08 */
/* global React, RizqLogo, RizqMark, Icon, Reveal, EyebrowPill, MVP_S03 */

const labelCss_b = {
  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)",
};
const labelCss_bd = { ...labelCss_b, color: "var(--inverse-2)" };

function SecHead_b({ num, kicker, title, lead, dark = false, max = 880 }) {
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

/* ============================================================
   04 — DOCUMENTS
   ============================================================ */
function S04() {
  const docs = [
    {
      ttl: "Договор с работодателем", sub: "Агентский договор / вакала",
      desc: "О предоставлении услуги досрочной выплаты заработной платы.",
      items: [
        "Rizq назначается агентом работодателя на выплату заработанной части ЗП",
        "Лимит выплат на компанию (например, 30% от месячного ФОТ)",
        "Лимит на одного сотрудника (70% от уже отработанной части)",
        "Размер ujra по тарифной сетке",
        "Порядок передачи данных о заработанном (из 1С)",
        "Порядок удержания в payday",
        "Сроки возврата (3 рабочих дня после payday)",
        "Ответственность за невозврат",
      ],
    },
    {
      ttl: "Согласие сотрудника", sub: "Согласие на услугу и удержание",
      desc: "Не договор займа. Согласие на:",
      items: [
        "Получение досрочных выплат через сервис Rizq",
        "Удержание ujra и тела из начисленной ЗП работодателем (ссылка на ст. 161 ТК РУз)",
        "Обработку персональных данных (закон ЗРУ-547)",
        "Доступ Rizq к информации о заработанной части (через 1С работодателя)",
      ],
    },
    {
      ttl: "SaaS-контракт", sub: "Rizq Tech ↔ Rizq Finance",
      desc: "Лицензия на использование платформы.",
      items: [
        "Стоимость — 25–35% от выручки Rizq Finance",
        "Описание услуг: приложение, ЛК, API, поддержка, обновления",
        "Обоснование рыночной цены (бенчмарк Mambu, Finastra)",
      ],
    },
    {
      ttl: "Договор с инвестором", sub: "Финансовый займ",
      desc: "Условия инвестиционного капитала:",
      items: [
        "Сумма, ставка, срок, график выплат",
        "Rizq как налоговый агент (5% НДФЛ — ст. 381 НК РУз)",
        "Право проверки",
      ],
    },
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_b num="04" kicker="Юридические документы" title="Стек договоров и согласий"
            lead="Каждая сторона связана отдельным документом. Никаких устных договорённостей и неявных обязательств." />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 30 }} className="docs-grid">
          {docs.map((d, i) => (
            <Reveal key={d.ttl} delay={i * 60}>
              <div className="card" style={{ padding: 28, height: "100%" }}>
                <div style={labelCss_b}>{d.sub}</div>
                <h3 style={{ marginTop: 8, fontSize: 22, letterSpacing: "-0.02em" }}>{d.ttl}</h3>
                <p style={{ marginTop: 8, fontSize: 14.5, color: "var(--ink-2)" }}>{d.desc}</p>
                <ul style={{ marginTop: 16, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  {d.items.map((it) => (
                    <li key={it} style={{ display: "flex", gap: 12, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5 }}>
                      <span style={{ flex: "none", marginTop: 7, width: 5, height: 5, borderRadius: "50%", background: "var(--brand)" }}/>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>



      </div>
      <style>{`
        @media (max-width: 860px) {
          .docs-grid { grid-template-columns: 1fr !important; }

        }
      `}</style>
    </section>
  );
}

/* ============================================================
   05 — ORG STRUCTURE
   ============================================================ */
function OrgTable({ rows, dark = false }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {rows.map(([k, v], i) => (
        <div key={k} style={{
          display: "grid", gridTemplateColumns: "minmax(140px, 38%) 1fr", gap: 16,
          padding: "12px 0",
          borderTop: i === 0 ? "none" : `1px solid ${dark ? "oklch(0.30 0.04 158)" : "var(--line)"}`,
        }}>
          <div style={{ ...labelCss_b, color: dark ? "var(--inverse-2)" : "var(--ink-3)" }}>{k}</div>
          <div style={{ fontSize: 14.5, color: dark ? "var(--inverse)" : "var(--ink)", lineHeight: 1.5 }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

function S05() {
  return (
    <section>
      <div className="container">
        <Reveal>
          <SecHead_b num="05" kicker="Организационная структура" title="Два юрлица. Каждое — на своём месте"
            lead="Технология и финансы разделены не для «оптимизации», а по сути деятельности. У каждой компании свой регулятор, свой режим и свой профиль рисков." />
        </Reveal>

        {/* two cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 30 }} className="org-grid">
          {/* Rizq Tech */}
          <Reveal>
            <div className="card" style={{ padding: 30 }}>
              <Pill_b tone="brand">Материнская · холдинг</Pill_b>
              <h3 style={{ marginTop: 14, fontSize: 26, letterSpacing: "-0.02em" }}>Rizq Tech</h3>
              <div style={{ marginTop: 4, fontSize: 14, color: "var(--brand-2)", fontWeight: 600 }}>Резидент IT Park</div>
              <p style={{ marginTop: 12, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55 }}>
                Разработка платформы, IP, операционка холдинга, инвестиции в дочерние юрлица.
              </p>
              <div style={{ marginTop: 18 }}>
                <OrgTable rows={[
                  ["Форма", "ООО"],
                  ["Юрисдикция", "Резидент IT Park"],
                  ["Уставный капитал", "от 1.5 млрд сум (инвестиции)"],
                  ["Назначение", "Платформа, операционка, инвестиции"],
                  ["Налоги", "0% прибыль · 0% НДС · 1% соцналог · 7.5% НДФЛ"],
                  ["Команда", "9 человек — разработка, продукт, дизайн"],
                  ["Доход", "SaaS-контракт от Rizq Finance"],
                ]}/>
              </div>
            </div>
          </Reveal>

          {/* Rizq Finance */}
          <Reveal delay={120}>
            <div style={{
              padding: 30, borderRadius: 24,
              background: "var(--bg-deep)", color: "var(--inverse)",
              position: "relative", overflow: "hidden",
            }}>
              <div aria-hidden style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, color: "oklch(0.30 0.07 155)", opacity: 0.5 }}>
                <RizqMark size={200} color="currentColor" />
              </div>
              <div style={{ position: "relative" }}>
                <Pill_b tone="dark">Дочерняя · 100% Rizq Tech</Pill_b>
                <h3 style={{ marginTop: 14, fontSize: 26, letterSpacing: "-0.02em", color: "var(--inverse)" }}>Rizq Finance</h3>
                <div style={{ marginTop: 4, fontSize: 14, color: "var(--brand)", fontWeight: 600 }}>МФО · лицензия ЦБ РУз</div>
                <p style={{ marginTop: 12, fontSize: 14.5, color: "var(--inverse-2)", lineHeight: 1.55 }}>
                  Финансовые операции, выдача, возврат, ujra. Регулируется Центробанком.
                </p>
                <div style={{ marginTop: 18 }}>
                  <OrgTable dark rows={[
                    ["Форма", "ООО"],
                    ["Юрисдикция", "Стандартная (МФО в IT Park нельзя)"],
                    ["Уставный капитал", "2 млрд сум (требование ЗРУ-765)"],
                    ["Лицензия", "МФО от ЦБ РУз"],
                    ["Налоги", "20% прибыль · 15% НДС · 12% соцналог"],
                    ["Команда", "5 человек — директор, комплаенс, бухгалтер, 2 sales"],
                    ["Доход", "Ujra от каждой транзакции"],
                  ]}/>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Logic */}
        <Reveal>
          <div className="card" style={{ padding: 30 }}>
            <h3 style={{ fontSize: 20, letterSpacing: "-0.02em" }}>Логика разделения</h3>
            <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }} className="logic-grid">
              {[
                ["Технология", "Вся технология, IP, разработка — в Rizq Tech. Это IT-компания с льготным режимом. Платформа разрабатывается там."],
                ["Лицензия", "Финансовая операционная деятельность — в Rizq Finance. Это финансовая компания, регулируется ЦБ."],
                ["SaaS", "Rizq Finance покупает у Rizq Tech право использования платформы. ~30% выручки МФО уходит в IT-компанию. Это разделение функций, а не оптимизация."],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ ...labelCss_b, color: "var(--brand-2)" }}>{k}</div>
                  <p style={{ marginTop: 8, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .org-grid, .logic-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Pill_b({ children, tone = "brand" }) {
  const styles = {
    brand: { bg: "oklch(0.94 0.04 145)", fg: "var(--brand-2)" },
    dark: { bg: "oklch(0.25 0.04 158)", fg: "var(--brand)" },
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
   06 — FINANCIAL STRUCTURE
   ============================================================ */
function S06() {
  const lines = [
    { k: "Уставный капитал Rizq Finance (МФО)", v: "$155K", n: "2 млрд сум", note: "", emph: true },
    { k: "Уставный капитал Rizq Tech", v: "$12K", n: "150 млн сум", note: "" },
    { k: "Юр. оформление обеих компаний", v: "$7K", n: "регистрация, нотариат" },
    { k: "Получение лицензии МФО", v: "$5K", n: "госпошлина, оформление" },
    { k: "AML / KYC инфраструктура", v: "$8K", n: "софт, интеграции" },
    { k: "Старт разработки и инфры", v: "$25K", n: "серверы, сервисы, инструменты" },
    { k: "Маркетинг и B2B-продажи", v: "$15K", n: "первые подключения, контент" },
    { k: "Подушка операционки 4–6 мес.", v: "$73K", n: "ЗП команды до выручки" },
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_b num="06" kicker="Финансовая структура запуска" title={<>Раунд: <span className="display-serif" style={{ color: "var(--brand-2)" }}>$300K</span> на запуск</>}
            lead="Венчурные деньги на запуск компаний, регуляторику и операционку первых 4–6 месяцев. Не оборотный капитал на выдачи." />
        </Reveal>

        <Reveal>
          <div className="card" style={{ padding: 0, overflow: "hidden", marginBottom: 22 }}>
            <div style={{
              display: "grid", gridTemplateColumns: "1.6fr 0.6fr 1fr",
              padding: "16px 24px", background: "var(--bg-deep)", color: "var(--inverse)",
              ...labelCss_bd, fontSize: 10,
            }} className="fin-row">
              <span>Статья</span>
              <span style={{ textAlign: "right" }}>Сумма</span>
              <span>Куда</span>
            </div>
            {lines.map((r, i) => (
              <div key={r.k} className="fin-row" style={{
                display: "grid", gridTemplateColumns: "1.6fr 0.6fr 1fr",
                padding: "16px 24px", alignItems: "center",
                borderTop: "1px solid var(--line)",
                background: r.emph ? "oklch(0.94 0.04 145 / 0.4)" : "var(--card)",
              }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: r.emph ? 700 : 600, color: "var(--ink)" }}>{r.k}</div>
                  {r.n && <div style={{ marginTop: 2, fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--f-mono)" }}>{r.n}</div>}
                </div>
                <div style={{ textAlign: "right", fontFamily: "var(--f-mono)", fontSize: 18, fontWeight: 800, color: r.emph ? "var(--brand-2)" : "var(--ink)", letterSpacing: "-0.02em" }}>{r.v}</div>
                <div style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.4 }}>{r.note}</div>
              </div>
            ))}
            <div className="fin-row" style={{
              display: "grid", gridTemplateColumns: "1.6fr 0.6fr 1fr",
              padding: "18px 24px", borderTop: "2px solid var(--bg-deep)",
              background: "var(--bg-deep)", color: "var(--inverse)",
            }}>
              <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em" }}>Итого раунд</div>
              <div style={{ textAlign: "right", fontFamily: "var(--f-mono)", fontSize: 26, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.03em" }}>~$300K</div>
              <div/>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="card" style={{ padding: 30, display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ flex: "0 0 240px" }}>
              <Pill_b tone="brand">Что НЕ покрывают $300K</Pill_b>
              <h3 style={{ marginTop: 12, fontSize: 22, letterSpacing: "-0.02em" }}>Оборотный капитал на выдачи</h3>
            </div>
            <div style={{ flex: "1 1 320px" }}>
              <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.65 }}>
                Это отдельная категория — привлекаем от инвесторов в Rizq Finance под <b>18–20% годовых</b> по договору займа.
                Начинаем с <b>$300K–$500K</b> и наращиваем по мере роста.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .fin-row { grid-template-columns: 1fr !important; gap: 6px !important; }
          .fin-row > *:nth-child(2) { text-align: left !important; }
        }
      `}</style>
    </section>
  );
}

/* ============================================================
   07 — MONEY FLOW
   ============================================================ */
function S07() {
  const flow = [
    { who: "Сотрудник", what: "вывел", v: "$125", tone: "neutral" },
    { who: "Rizq Finance", what: "перевёл на карту", v: "$125 − ujra", tone: "brand" },
    { who: "Сотрудник", what: "получил", v: "~$122", tone: "neutral" },
    { who: "⏳ Payday", what: "ждём", v: "", tone: "muted" },
    { who: "Работодатель", what: "удержал из ЗП", v: "$125 + ujra", tone: "neutral" },
    { who: "Работодатель", what: "перевёл Rizq Finance", v: "$125 + ujra", tone: "neutral" },
    { who: "Капитал восстановлен", what: "ujra осталась доходом", v: "", tone: "brand" },
  ];
  const eom = [
    ["25–30%", "→ Rizq Tech по SaaS"],
    ["18–20%", "→ инвесторам (−5% НДФЛ)"],
    ["ФОТ", "команды МФО"],
    ["Опекс", "офис, юристы"],
    ["20%", "налог на прибыль с остатка"],
  ];
  const tech = [
    ["ФОТ", "IT-команда (1% соц · 7.5% НДФЛ)"],
    ["Инфра", "серверы, сервисы"],
    ["Прибыль", "0% налог · IT Park"],
  ];

  const ToneColor = (tone, dark) => {
    if (dark) {
      return { brand: "var(--brand)", neutral: "var(--inverse)", muted: "var(--inverse-2)" }[tone];
    }
    return { brand: "var(--brand-2)", neutral: "var(--ink)", muted: "var(--ink-3)" }[tone];
  };

  return (
    <section style={{ background: "var(--bg-deep)", color: "var(--inverse)" }}>
      <div className="container">
        <Reveal>
          <SecHead_b dark num="07" kicker="Связь между компаниями" title="Как двигаются деньги"
            lead="Один цикл выдачи. От тапа сотрудника до возврата капитала и распределения выручки в конце месяца." />
        </Reveal>

        {/* Flow column */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)", gap: 22 }} className="flow-grid">
          {/* Steps */}
          <Reveal>
            <div style={{
              padding: 26, borderRadius: 24,
              background: "oklch(0.18 0.03 158)", border: "1px solid oklch(0.30 0.04 158)",
            }}>
              <div style={labelCss_bd}>Цикл одной транзакции</div>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                {flow.map((f, i) => (
                  <React.Fragment key={i}>
                    <div style={{
                      display: "grid", gridTemplateColumns: "1fr auto", gap: 14, alignItems: "center",
                      padding: "14px 18px", borderRadius: 14,
                      background: f.tone === "brand" ? "oklch(0.22 0.05 158)" : "oklch(0.20 0.04 158)",
                      border: f.tone === "brand" ? "1px solid var(--brand)" : "1px solid oklch(0.30 0.04 158)",
                    }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: ToneColor(f.tone, true), letterSpacing: "-0.01em" }}>{f.who}</div>
                        <div style={{ marginTop: 2, fontSize: 13, color: "var(--inverse-2)" }}>{f.what}</div>
                      </div>
                      {f.v && <div style={{ fontFamily: "var(--f-mono)", fontSize: 18, fontWeight: 800, color: ToneColor(f.tone, true), letterSpacing: "-0.02em" }}>{f.v}</div>}
                    </div>
                    {i < flow.length - 1 && (
                      <div style={{ textAlign: "center", color: "oklch(0.55 0.10 158)", transform: "rotate(90deg)", margin: "-4px 0" }}>
                        <Icon.arrow size={14}/>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Reveal>

          {/* End-of-month breakdown */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Reveal>
              <div style={{
                padding: 26, borderRadius: 24,
                background: "oklch(0.18 0.03 158)", border: "1px solid oklch(0.30 0.04 158)",
              }}>
                <div style={labelCss_bd}>Конец месяца · Rizq Finance</div>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                  {eom.map(([k, v]) => (
                    <div key={k} style={{
                      display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center",
                      padding: "12px 16px", borderRadius: 12,
                      background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
                    }}>
                      <div style={{ fontFamily: "var(--f-mono)", fontSize: 17, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em", minWidth: 70 }}>{k}</div>
                      <div style={{ fontSize: 14, color: "var(--inverse-2)" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div style={{
                padding: 26, borderRadius: 24,
                background: "oklch(0.16 0.03 158)", border: "1px solid var(--brand)",
              }}>
                <div style={{ ...labelCss_bd, color: "var(--brand)" }}>Rizq Tech получает</div>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                  {tech.map(([k, v]) => (
                    <div key={k} style={{
                      display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center",
                      padding: "12px 16px", borderRadius: 12,
                      background: "oklch(0.20 0.04 158)", border: "1px solid oklch(0.30 0.04 158)",
                    }}>
                      <div style={{ fontFamily: "var(--f-mono)", fontSize: 15, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em", minWidth: 70 }}>{k}</div>
                      <div style={{ fontSize: 14, color: "var(--inverse-2)" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Strategic logic */}
        <Reveal>
          <div style={{
            marginTop: 26, padding: 30, borderRadius: 24,
            background: "linear-gradient(120deg, oklch(0.22 0.06 158), oklch(0.18 0.04 158))",
            border: "1px solid var(--brand)",
          }}>
            <Pill_b tone="dark">Главная стратегическая логика</Pill_b>
            <p style={{ marginTop: 14, fontSize: 16, color: "var(--inverse)", lineHeight: 1.65, maxWidth: "78ch" }}>
              Маржа концентрируется в Rizq Tech. Там нулевые налоги. Это легально, потому что Rizq Tech реально разрабатывает и эксплуатирует платформу — без неё бизнеса нет. SaaS-контракт обоснован.
            </p>
            <p style={{ marginTop: 12, fontSize: 16, color: "var(--inverse-2)", lineHeight: 1.65, maxWidth: "78ch" }}>
              Rizq Finance работает на достаточной марже для покрытия процентов инвесторам и регуляторных требований ЦБ. Не на максимизации прибыли.
            </p>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 900px) { .flow-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ============================================================
   08 — EMPLOYEE FLOW (9 steps)
   ============================================================ */
function S08() {
  const steps = [
    { n: "01", t: "Компания подключилась", d: "Работодатель подписал договор, загрузил список сотрудников, синхронизировал 1С / ERP. В системе Rizq есть все ПИНФЛ сотрудников этой компании." },
    { n: "02", t: "Сотрудник скачивает приложение", d: "App Store, Google Play или Telegram Mini App. Приложение бесплатное." },
    { n: "03", t: "Сотрудник вводит ПИНФЛ", d: "Это первое что делает приложение. Только ПИНФЛ. Без паспортов, без сканов, без анкет." },
    { n: "04", t: "Проверка в нашей базе", d: "Бэкенд Rizq делает поиск ПИНФЛ в базе подключённых сотрудников. Бесплатно и мгновенно. Если не нашли — «расскажите HR о Rizq» и стоп. Не тратим бюджет на верификацию людей которые не наши клиенты.", emph: true },
    { n: "05", t: "Платная верификация MyID", d: "Только теперь Rizq отправляет запрос в MyID. Стоит 5–10K сум за один запрос. Selfie + сравнение с паспортом. Это требование AML / KYC." },
    { n: "06", t: "Привязка карты", d: "Сотрудник вводит данные карты для выплат. Любой банк, любая система — Humo, Uzcard, Visa, Mastercard." },
    { n: "07", t: "Доступен баланс заработанного", d: "Главный экран: «Вы заработали к сегодня 1 200 000 сум. Доступно к выводу 840 000 (70%)». Сумма обновляется каждый день после загрузки табеля из 1С." },
    { n: "08", t: "Вывод", d: "Тап «Вывести». Сумма от 50K до доступного лимита. Деньги на карте через 5 минут. Ujra рассчитывается по тарифной сетке и показывается до подтверждения." },
    { n: "09", t: "Payday", d: "В день зарплаты работодатель удерживает все выводы + ujra из начисленной ЗП. На карту сотрудника приходит остаток." },
  ];
  return (
    <section>
      <div className="container">
        <Reveal>
          <SecHead_b num="08" kicker="Сторона сотрудника" title="Полная механика — от установки до payday"
            lead="9 шагов. Никакой бумаги, никакого офиса. Всё в телефоне, всё прозрачно, всё под лимитом 70%." />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }} className="emp-grid">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 60}>
              <div className="card" style={{
                padding: 24, height: "100%",
                background: s.emph ? "oklch(0.97 0.04 145 / 0.5)" : "var(--card)",
                border: s.emph ? "1.5px solid var(--brand)" : "1px solid var(--line)",
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{
                    fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
                    color: "var(--brand-2)", background: "oklch(0.94 0.04 145)",
                    padding: "4px 10px", borderRadius: 6, letterSpacing: "0.08em",
                  }}>{s.n}</span>
                  {s.emph && <span style={{ fontSize: 11, fontWeight: 700, color: "var(--brand-2)", fontFamily: "var(--f-mono)", textTransform: "uppercase", letterSpacing: "0.1em" }}>ключевое</span>}
                </div>
                <h3 style={{ marginTop: 14, fontSize: 17, letterSpacing: "-0.02em" }}>{s.t}</h3>
                <p style={{ marginTop: 8, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.55 }}>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .emp-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 560px) { .emp-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

window.MVP_S04 = S04;
window.MVP_S05 = S05;
window.MVP_S06 = S06;
window.MVP_S07 = S07;
window.MVP_S08 = S08;
