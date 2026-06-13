/* mvp-deck-c.jsx — slides 09-14, lawyer checklist, footer */
/* global React, RizqLogo, RizqMark, Icon, Reveal, EyebrowPill */

const labelCss_c = {
  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)",
};
const labelCss_cd = { ...labelCss_c, color: "var(--inverse-2)" };

function SecHead_c({ num, kicker, title, lead, dark = false, max = 880 }) {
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

function Pill_c({ children, tone = "brand" }) {
  const styles = {
    brand: { bg: "oklch(0.94 0.04 145)", fg: "var(--brand-2)" },
    dark: { bg: "oklch(0.25 0.04 158)", fg: "var(--brand)" },
    warn: { bg: "oklch(0.96 0.04 75)", fg: "oklch(0.45 0.14 65)" },
    danger: { bg: "oklch(0.97 0.025 25)", fg: "oklch(0.50 0.18 28)" },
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
   09 — BACKEND LOGIC · limit calculation
   ============================================================ */
function S09() {
  const blockers = [
    "Сотрудник не отработал ни одного дня",
    "Достиг месячного лимита",
    "Карта не привязана или невалидна",
    "Статус «уволен» или «отпуск без сохранения»",
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_c num="09" kicker="Логика бэкенда" title="Как считается доступный лимит"
            lead="Источник истины — 1С / ERP работодателя. Каждое утро тянем посещаемость и оклады, считаем «заработанное», умножаем на 70%." />
        </Reveal>

        {/* daily pull */}
        <Reveal>
          <div className="card" style={{ padding: 28, marginBottom: 18 }}>
            <Pill_c tone="brand">Источник · 1С / ERP</Pill_c>
            <h3 style={{ marginTop: 12, fontSize: 22, letterSpacing: "-0.02em" }}>Что забираем каждый день</h3>
            <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }} className="pull-grid">
              {[
                "Кто пришёл на работу, кто опоздал, кто болел, кто в отпуске",
                "Сколько каждый сотрудник зарабатывает в месяц",
                "Сколько в этом месяце рабочих дней",
                "Если у сотрудника были удержания — мы их видим",
              ].map((t) => (
                <div key={t} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{ flex: "none", marginTop: 8, width: 6, height: 6, borderRadius: "50%", background: "var(--brand)" }}/>
                  <span style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* example */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }} className="calc-ex-grid">
          <Reveal>
            <div style={{
              padding: 30, borderRadius: 24, background: "var(--bg-deep)", color: "var(--inverse)",
              position: "relative", overflow: "hidden",
            }}>
              <div aria-hidden style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, color: "oklch(0.30 0.07 155)", opacity: 0.5 }}>
                <RizqMark size={180} color="currentColor" />
              </div>
              <div style={{ position: "relative" }}>
                <Pill_c tone="dark">Пример расчёта</Pill_c>
                <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "auto auto", gap: "14px 18px", alignItems: "baseline" }}>
                  <div style={{ fontSize: 14, color: "var(--inverse-2)" }}>Оклад</div>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 22, fontWeight: 800, color: "var(--inverse)" }}>3 000 000 сум</div>
                  <div style={{ fontSize: 14, color: "var(--inverse-2)" }}>Рабочих дней</div>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 22, fontWeight: 800, color: "var(--inverse)" }}>22</div>
                  <div style={{ fontSize: 14, color: "var(--inverse-2)" }}>Отработано</div>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 22, fontWeight: 800, color: "var(--inverse)" }}>10</div>
                </div>
                <div style={{ height: 1, background: "oklch(0.30 0.04 158)", margin: "20px 0" }} />
                <div style={{ ...labelCss_cd }}>Заработано</div>
                <div style={{ marginTop: 8, fontFamily: "var(--f-mono)", fontSize: 14, color: "var(--inverse-2)" }}>3 000 000 ÷ 22 × 10</div>
                <div style={{ marginTop: 8, fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em", color: "var(--brand)" }}>~1 363 636 сум</div>
                <div style={{ marginTop: 22, padding: 16, borderRadius: 12, background: "oklch(0.20 0.04 158)", border: "1px solid var(--brand)" }}>
                  <div style={{ ...labelCss_cd, color: "var(--brand)" }}>Доступно к выводу · 70%</div>
                  <div style={{ marginTop: 6, fontSize: 26, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em" }}>~954 545 сум</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card" style={{ padding: 30, height: "100%" }}>
              <Pill_c tone="brand">Почему 70%</Pill_c>
              <p style={{ marginTop: 14, fontSize: 16, color: "var(--ink-2)", lineHeight: 1.7 }}>
                Это защитная подушка. Если человека уволят посередине месяца, у работодателя остаётся
                <b style={{ color: "var(--ink)" }}> 30% его заработанного</b> — этого хватит на налоги, ujra и выходное пособие.
              </p>
              <p style={{ marginTop: 12, fontSize: 16, color: "var(--ink-2)", lineHeight: 1.7 }}>
                И сам сотрудник в день зарплаты получит остаток, а не «ноль» на карту.
              </p>
              <div style={{ marginTop: 24 }}>
                <div style={labelCss_c}>Что блокирует вывод</div>
                <ul style={{ marginTop: 12, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                  {blockers.map((b) => (
                    <li key={b} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, color: "var(--ink-2)" }}>
                      <span style={{ flex: "none", marginTop: 2, color: "oklch(0.55 0.18 28)" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5 5l14 14"/></svg>
                      </span>
                      <span style={{ lineHeight: 1.5 }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .calc-ex-grid, .pull-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ============================================================
   10 — PAYDAY HOLDBACK · 3 mechanisms
   ============================================================ */
function S10() {
  const mechs = [
    { n: "01", kicker: "Юридический", t: "Удержание по согласию",
      desc: "При первом использовании сотрудник электронно подписывает согласие. По ТК РУз (ст. 161) удержания из ЗП возможны с письменного согласия работника.",
      quote: "«Я разрешаю своему работодателю в день начисления заработной платы удержать из моей зарплаты сумму ранее полученных выплат через сервис Rizq и комиссию (ujra). Возврат осуществляется одним удержанием в payday до перечисления остатка ЗП на мою карту.»",
      note: "Общая сумма удержаний по согласию работника + обязательных не может превышать 50% от ЗП. Поэтому лимит 70% от заработанного и установлен — чтобы после всех удержаний оставалась минимум половина чистыми." },
    { n: "02", kicker: "Технический", t: "Удержание в первую очередь",
      desc: "В payday бэкенд Rizq отправляет работодателю реестр удержаний. «Первым удержанием» — критично. Работодатель удерживает Rizq до того, как сотрудник получит остаток на карту.",
      code: ["Сотрудник Иванов (ПИНФЛ XXX):",
        "  выплачено в течение месяца: 1 500 000 сум",
        "  ujra к удержанию:               95 000 сум",
        "  итого к удержанию из ЗП:     1 595 000 сум",
        "",
        "  ПЕРВЫМ удержанием."],
      note: "При нашей схеме сотрудник физически не получает на карту сумму выводов. Деньги «возвращаются» Rizq автоматически через работодателя." },
    { n: "03", kicker: "Бухгалтерский", t: "Через расчётную ведомость",
      desc: "В 1С работодателя при формировании ведомости автоматически вставляется строка удержания Rizq. Без ручного вмешательства HR.",
      note: "Работодатель получает реестр (XLSX / CSV) и загружает в 1С. Или напрямую через API." },
  ];
  return (
    <section>
      <div className="container">
        <Reveal>
          <SecHead_c num="10" kicker="Удержание долга в payday" title="Три механизма. Один сценарий"
            lead="Это самая важная часть. Если механизм не работает — бизнеса нет. Поэтому здесь три уровня защиты: юридический, технический, бухгалтерский." />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 26 }}>
          {mechs.map((m, i) => (
            <Reveal key={m.n} delay={i * 80}>
              <div className="card" style={{ padding: 30 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <span style={{
                    fontFamily: "var(--f-mono)", fontSize: 13, fontWeight: 800,
                    width: 40, height: 40, borderRadius: 12,
                    background: "var(--bg-deep)", color: "var(--brand)",
                    display: "grid", placeItems: "center", letterSpacing: "-0.02em",
                  }}>{m.n}</span>
                  <span style={labelCss_c}>{m.kicker}</span>
                </div>
                <h3 style={{ marginTop: 14, fontSize: 24, letterSpacing: "-0.02em" }}>{m.t}</h3>
                <p style={{ marginTop: 12, fontSize: 15.5, color: "var(--ink-2)", lineHeight: 1.65 }}>{m.desc}</p>

                {m.quote && (
                  <div style={{
                    marginTop: 18, padding: "20px 24px", borderRadius: 16,
                    background: "var(--bg-sand)", borderLeft: "3px solid var(--brand)",
                    fontFamily: "var(--f-display)", fontStyle: "italic", fontSize: 17, lineHeight: 1.5, color: "var(--ink)",
                  }}>{m.quote}</div>
                )}

                {m.code && (
                  <pre style={{
                    marginTop: 18, padding: "20px 24px", borderRadius: 16,
                    background: "var(--bg-deep)", color: "var(--inverse)",
                    fontFamily: "var(--f-mono)", fontSize: 13, lineHeight: 1.6, overflow: "auto",
                    border: "1px solid oklch(0.30 0.04 158)",
                  }}>{m.code.join("\n")}</pre>
                )}

                {m.note && (
                  <p style={{ marginTop: 14, fontSize: 14, color: "var(--ink-3)", lineHeight: 1.6, fontStyle: m.n === "01" ? "italic" : "normal" }}>
                    <b style={{ color: "var(--brand-2)" }}>Важно:</b> {m.note}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* defense from non-return */}
        <Reveal>
          <div style={{
            padding: 30, borderRadius: 24,
            background: "oklch(0.97 0.04 75)", border: "1.5px dashed oklch(0.75 0.15 70)",
          }}>
            <Pill_c tone="warn">Защита от невозврата работодателем</Pill_c>
            <p style={{ marginTop: 12, fontSize: 15, color: "oklch(0.32 0.10 65)", lineHeight: 1.65 }}>
              Если работодатель не вернул деньги Rizq в течение 3 рабочих дней после payday:
            </p>
            <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }} className="def-grid">
              {[
                ["1", "Приостановка выдач новым сотрудникам"],
                ["2", "Досудебная претензия"],
                ["3", "Отключение от платформы при повторении"],
                ["4", "Судебное взыскание по договору"],
              ].map(([n, t]) => (
                <div key={n} style={{
                  padding: 16, borderRadius: 12, background: "oklch(0.99 0.02 75)",
                  border: "1px solid oklch(0.85 0.08 70)",
                }}>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 22, fontWeight: 800, color: "oklch(0.50 0.16 65)", letterSpacing: "-0.02em" }}>{n}</div>
                  <div style={{ marginTop: 6, fontSize: 13.5, color: "oklch(0.32 0.10 65)", lineHeight: 1.45 }}>{t}</div>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 16, fontSize: 13.5, color: "oklch(0.32 0.10 65)", fontStyle: "italic" }}>
              Работает на доверии и юридическом обязательстве. Без удержания средств работодателя как залога. Главное — выбирать стабильных работодателей при подключении (KYB).
            </p>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 800px) { .def-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .def-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ============================================================
   11 — SCENARIOS · what-if
   ============================================================ */
function S11() {
  const scens = [
    { ttl: "Сотрудник уволился до payday",
      pts: [
        "Работодатель в день увольнения проводит окончательный расчёт",
        "Из расчёта первым удержанием идут все выводы Rizq + ujra (по согласию)",
        "Если расчёта не хватает — остаток отражается как задолженность работодателя перед Rizq",
        "Сотрудник Rizq всё равно не должен ничего",
      ]},
    { ttl: "Работодатель не вернул в срок",
      pts: [
        "Срок возврата — 3 рабочих дня после payday",
        "Досудебная претензия",
        "Приостановка выдач новым сотрудникам",
        "При повторении — отключение от платформы",
        "Судебное взыскание по договору",
      ]},
    { ttl: "Сотрудник вывел больше чем заработал",
      pts: [
        "Не должно происходить — лимит блокирует",
        "Если всё-таки (баг): разница покрывается из операционных резервов Rizq",
        "Rizq возмещает работодателю",
        "Внутренний разбор и исправление",
      ]},
    { ttl: "Работодатель банкротится",
      pts: [
        "Зарплатные обязательства имеют приоритет по ТК РУз",
        "Rizq встаёт в очередь кредиторов по непогашенному",
        "Сотрудники не несут обязательств перед Rizq",
      ]},
    { ttl: "Сотрудник заявляет «я не выводил»",
      pts: [
        "Все операции логируются: устройство, IP, MyID-верификация, время",
        "В споре работодателя / сотрудника Rizq предоставляет лог",
        "При успешном споре в пользу сотрудника — Rizq возвращает ujra, работодатель компенсирует тело",
      ]},
    { ttl: "ЦБ начинает проверку",
      pts: [
        "Готовая документация: лицензия МФО, AML / KYC, отчётность",
        "Юридическая позиция: модель агентского договора, не микрозайм по существу",
        "Готовность отвечать на запросы регулятора в течение 3 рабочих дней",
      ]},
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_c num="11" kicker="Что произойдёт если…" title="Реальные сценарии и защита"
            lead="Шесть сценариев которые мы продумали до запуска. Каждый — с конкретным процессом реагирования." />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="scen-grid">
          {scens.map((s, i) => (
            <Reveal key={s.ttl} delay={(i % 2) * 60}>
              <div className="card" style={{ padding: 26, height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flex: "none",
                    background: "oklch(0.94 0.04 145)", color: "var(--brand-2)",
                    display: "grid", placeItems: "center",
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/></svg>
                  </div>
                  <h3 style={{ fontSize: 17, letterSpacing: "-0.02em" }}>{s.ttl}</h3>
                </div>
                <ul style={{ marginTop: 16, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.pts.map((p, idx) => (
                    <li key={idx} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5 }}>
                      <span style={{ flex: "none", marginTop: 7, width: 5, height: 5, borderRadius: "50%", background: "var(--brand-2)" }}/>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 760px) { .scen-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ============================================================
   12 — SIMPLE EXPLANATION (3 perspectives)
   ============================================================ */
function S12() {
  const views = [
    { kicker: "Работодатель", icon: Icon.building, t: "Что видит",
      body: [
        "У него личный кабинет на сайте Rizq. Туда один раз загружается список сотрудников.",
        "1С компании настраивается так, чтобы каждый день автоматически отправлять Rizq данные о посещаемости и зарплатах. Дальше всё работает само.",
        "Раз в месяц перед payday работодатель получает отчёт: «По таким-то сотрудникам удержите такие-то суммы». Загружается в 1С одним кликом.",
      ]},
    { kicker: "Сотрудник", icon: Icon.users, t: "Что видит",
      body: [
        "Скачивает приложение и видит свой «заработанный баланс». Баланс растёт каждый рабочий день — потому что человек отработал ещё один день.",
        "Когда нужны деньги — нажимает «Вывести». Выбирает сумму. Деньги приходят на карту через пять минут. Ujra показывается до подтверждения.",
        "В день зарплаты человек получает остаток. Без сюрпризов. Без долгов. Без процентов.",
      ]},
    { kicker: "Под капотом", icon: Icon.bolt, t: "Что происходит",
      body: [
        "Платформа Rizq каждый день забирает данные из 1С работодателя. Считает, сколько каждый сотрудник заработал. Показывает это в приложении.",
        "Когда сотрудник выводит — Rizq из своих средств переводит ему на карту и запоминает сколько.",
        "В payday работодатель удерживает эти суммы из ФОТ и возвращает Rizq. Цикл замкнут.",
      ]},
  ];
  return (
    <section>
      <div className="container">
        <Reveal>
          <SecHead_c num="12" kicker="Простое объяснение" title="Как работает механика — без технических деталей"
            lead="По-человечески. Три перспективы: что видит работодатель, что видит сотрудник, что происходит под капотом." />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="views-grid">
          {views.map((v, i) => (
            <Reveal key={v.kicker} delay={i * 80}>
              <div className="card" style={{ padding: 28, height: "100%" }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 14,
                  background: i === 2 ? "var(--bg-deep)" : "oklch(0.94 0.04 145)",
                  color: i === 2 ? "var(--brand)" : "var(--brand-2)",
                  display: "grid", placeItems: "center", marginBottom: 18,
                }}>{v.icon()}</div>
                <div style={labelCss_c}>{v.kicker}</div>
                <h3 style={{ marginTop: 8, fontSize: 22, letterSpacing: "-0.02em" }}>{v.t}</h3>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                  {v.body.map((p, idx) => (
                    <p key={idx} style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.6 }}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* sources of capital */}
        <Reveal>
          <div style={{
            marginTop: 22, padding: 30, borderRadius: 24,
            background: "var(--bg-deep)", color: "var(--inverse)",
            display: "grid", gridTemplateColumns: "auto 1fr 1fr", gap: 24, alignItems: "center",
          }} className="cap-grid">
            <div style={{
              width: 64, height: 64, borderRadius: 18, flex: "none",
              background: "oklch(0.20 0.04 158)", border: "1px solid var(--brand)",
              color: "var(--brand)", display: "grid", placeItems: "center",
            }}>
              <Icon.wallet/>
            </div>
            <div>
              <Pill_c tone="dark">Откуда деньги</Pill_c>
              <h3 style={{ marginTop: 10, fontSize: 22, color: "var(--inverse)", letterSpacing: "-0.02em" }}>Источники капитала для выплат</h3>
            </div>
            <div>
              <p style={{ fontSize: 15, color: "var(--inverse-2)", lineHeight: 1.6 }}>
                Собственный капитал <b style={{ color: "var(--inverse)" }}>Rizq Finance</b> + средства инвесторов под фиксированный процент годовых по договору займа.
                Деньги работают в обороте: выдаются, возвращаются, выдаются снова.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 900px) { .views-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 800px) { .cap-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ============================================================
   13 — ROADMAP · 5 phases
   ============================================================ */
function S13() {
  const phases = [
    { n: "01", ttl: "Запуск как классический EWA-сервис", tone: "brand", badge: "🚀 СТАРТ",
      items: [
        "Регистрация Rizq Tech (ООО) и подача документов в IT Park",
        "Регистрация Rizq Finance (ООО) с уставным капиталом 2 млрд сум",
        "Запуск продукта на базе агентского договора по ГК РУз — классический EWA без ожидания сертификации",
        "SaaS-контракт Tech ↔ Finance",
        "Шаблоны договоров с работодателями и согласий сотрудников",
        "AML / KYC политики",
        "Юр. заключение от 2–3 фирм (Azizov, Centil, Dentons UZ)",
      ]},
    { n: "02", ttl: "Технология и продукт",
      items: [
        "Бэкенд: пользователи, ПИНФЛ-поиск, расчёт лимитов, история",
        "Интеграция с 1С для типовых конфигураций",
        "Интеграция с MyID",
        "Мобильное приложение и Telegram Mini App",
        "Личный кабинет работодателя",
        "Тестовая среда для пилота",
      ]},
    { n: "03", ttl: "Подготовка пилота",
      items: [
        "Подключение первого работодателя (NDA)",
        "Загрузка списка сотрудников",
        "Тестовая синхронизация 1С",
        "Тестовые транзакции на ограниченную группу",
        "Обучение HR работодателя",
        "Сбор обратной связи",
      ]},
    { n: "04", ttl: "Открытый пилот + подача на лицензию МФО", badge: "🕌 → HALAL",
      items: [
        "Открытие сервиса для всех сотрудников пилотной компании",
        "Ежедневный мониторинг операций",
        "Подача документов на лицензию МФО в ЦБ РУз (4–6 мес.)",
        "Запуск процедуры сертификации Шариатским советом",
        "Подготовка кейса с цифрами",
      ]},
    { n: "05", ttl: "Получение МФО · Halal-статус · Масштабирование", tone: "brand", badge: "✅ HALAL-CERTIFIED",
      items: [
        "Получение лицензии МФО — официальный финтех-статус",
        "Открытие Исламского окна (ЗРУ-765) — перевод комиссии в Ujrah",
        "Одобрение Шариатским советом — 100% Halal-certified продукт",
        "Подключение 5–10 компаний из пайплайна",
        "Привлечение оборотного капитала (займ $300–500K)",
        "Масштабирование команды",
      ]},
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <Reveal>
          <SecHead_c num="13" kicker="План запуска" title="Пять фаз — от инфраструктуры до расширения"
            lead="Запускаемся сразу как классический EWA на базе ГК РУз — продукт работает с первого дня. Параллельно в фазах 4–5 получаем лицензию МФО, открываем Исламское окно и становимся полностью Halal-certified." />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {phases.map((p, i) => {
            const highlight = p.tone === "brand";
            return (
              <Reveal key={p.n} delay={i * 70}>
                <div style={{
                  padding: 28, borderRadius: 24,
                  background: highlight ? "var(--bg-deep)" : "var(--card)",
                  color: highlight ? "var(--inverse)" : "var(--ink)",
                  border: highlight ? "none" : "1px solid var(--line)",
                  display: "grid", gridTemplateColumns: "auto 1fr 2fr", gap: 24, alignItems: "flex-start",
                }} className="phase-row">
                  <div style={{
                    width: 64, height: 64, borderRadius: 16,
                    background: highlight ? "oklch(0.20 0.04 158)" : "oklch(0.94 0.04 145)",
                    color: highlight ? "var(--brand)" : "var(--brand-2)",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--f-mono)", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em",
                    border: highlight ? "1px solid var(--brand)" : "none",
                  }}>{p.n}</div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <div style={{ ...labelCss_c, color: highlight ? "var(--brand)" : "var(--brand-2)" }}>Фаза {p.n}</div>
                      {p.badge && <span style={{
                        padding: "3px 10px", borderRadius: 8,
                        background: highlight ? "oklch(0.22 0.06 158)" : "oklch(0.94 0.06 145)",
                        border: highlight ? "1px solid var(--brand)" : "1px solid oklch(0.82 0.10 145)",
                        fontFamily: "var(--f-mono)", fontSize: 9, fontWeight: 700,
                        color: highlight ? "var(--brand)" : "var(--brand-2)",
                        letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap",
                      }}>{p.badge}</span>}
                    </div>
                    <h3 style={{ marginTop: 8, fontSize: 22, letterSpacing: "-0.02em", color: highlight ? "var(--inverse)" : "var(--ink)" }}>{p.ttl}</h3>
                  </div>
                  <ul style={{ padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                    {p.items.map((it) => (
                      <li key={it} style={{ display: "flex", gap: 12, fontSize: 14, color: highlight ? "var(--inverse-2)" : "var(--ink-2)", lineHeight: 1.5 }}>
                        <span style={{ flex: "none", marginTop: 7, width: 5, height: 5, borderRadius: "50%", background: highlight ? "var(--brand)" : "var(--brand-2)" }}/>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .phase-row { grid-template-columns: 1fr !important; gap: 14px !important; }
        }
      `}</style>
    </section>
  );
}

/* ============================================================
   14 — ASK
   ============================================================ */
function S14() {
  return (
    <section style={{ background: "var(--bg-deep)", color: "var(--inverse)", position: "relative", overflow: "hidden" }}>
      <div className="mesh" aria-hidden style={{ position: "absolute", inset: 0, opacity: 0.5 }} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <SecHead_c dark num="14" kicker="Что нужно от инвестора" title={<>Раунд <span className="display-serif" style={{ color: "var(--brand)" }}>$300K</span> — на запуск MVP и регуляторку</>}
            lead="Это не оборотный капитал на выдачи. Это венчурные деньги на запуск компаний, получение лицензии, разработку и операционку первых 4–6 месяцев." />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: 22 }} className="ask-grid">
          {/* Headline ask card */}
          <Reveal>
            <div style={{
              padding: 36, borderRadius: 28,
              background: "linear-gradient(140deg, oklch(0.22 0.06 158), oklch(0.18 0.04 158))",
              border: "1px solid var(--brand)",
              position: "relative", overflow: "hidden",
            }}>
              <div aria-hidden style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, color: "oklch(0.30 0.07 155)", opacity: 0.4 }}>
                <RizqMark size={280} color="currentColor"/>
              </div>
              <div style={{ position: "relative" }}>
                <div style={{ marginTop: 0, display: "flex", alignItems: "baseline", gap: 10 }}>
                  <span style={{ fontSize: 84, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.04em", lineHeight: 1 }}>$300K</span>
                </div>
                <p style={{ marginTop: 18, fontSize: 17, color: "var(--inverse-2)", lineHeight: 1.65, maxWidth: "52ch" }}>
                  В обмен — <b style={{ color: "var(--inverse)" }}>доля в Rizq Tech (холдинг)</b>. Не в МФО,
                  не в каких-то будущих юрлицах. В холдинге, который владеет всем.
                </p>
                <p style={{ marginTop: 14, fontSize: 15, color: "var(--inverse-2)", lineHeight: 1.65, maxWidth: "52ch" }}>
                  Оценка раунда обсуждается, ориентир — на основе готового продукта, команды, рынка.
                </p>

                <div style={{
                  marginTop: 26, padding: "16px 20px", borderRadius: 14,
                  background: "oklch(0.16 0.03 158)", border: "1px solid oklch(0.32 0.04 158)",
                  display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
                }}>
                  <Pill_c tone="dark">Дальше</Pill_c>
                  <div style={{ fontSize: 14, color: "var(--inverse-2)", lineHeight: 1.5 }}>
                    После MVP и первых результатов — следующий раунд <b style={{ color: "var(--brand)" }}>$1–2M</b> на масштабирование и оборотный капитал.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Where money goes */}
          <Reveal delay={120}>
            <div style={{
              padding: 30, borderRadius: 28, height: "100%",
              background: "oklch(0.18 0.03 158)", border: "1px solid oklch(0.30 0.04 158)",
            }}>
              <div style={labelCss_cd}>На что идут $300K</div>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  ["$170K", "уставный капитал МФО (Rizq Finance)", true],
                  ["$90K", "продукт и разработка (платформа, инфра, интеграции)", false],
                  ["$40K", "юр. оформление, лицензия, sales, маркетинг", false],
                ].map(([k, v, accent]) => (
                  <div key={k} style={{
                    display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center",
                    padding: "12px 16px", borderRadius: 12,
                    background: accent ? "oklch(0.22 0.05 158)" : "oklch(0.20 0.04 158)",
                    border: accent ? "1px solid var(--brand)" : "1px solid oklch(0.30 0.04 158)",
                  }}>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 18, fontWeight: 800, color: "var(--brand)", letterSpacing: "-0.02em", minWidth: 64 }}>{k}</div>
                    <div style={{ fontSize: 13.5, color: "var(--inverse-2)", lineHeight: 1.4 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .ask-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ============================================================
   LAWYER CHECKLIST
   ============================================================ */
function SLawyer() {
  const items = [
    { n: "01", t: "Применимость агентского договора к выплате зарплаты",
      d: "В ГК РУз есть глава об агентском договоре (831–840) и о поручении (817–832). Юрист должен подтвердить какая форма подходит точнее и есть ли практика применения именно к зарплате." },
    { n: "02", t: "Удержания из ЗП по согласию работника",
      d: "ТК РУз ст. 161. Нужно подтверждение, что удержание «в пользу третьего лица по согласию работника» допустимо и в каких пределах (50%, 70%, другая планка)." },
    { n: "03", t: "Квалификация модели ЦБ", crit: true,
      d: "Самый важный пункт. Направить официальный запрос разъяснения в ЦБ РУз: подпадает ли описанная модель под действие ЗРУ-765 (О МФО) и нужна ли лицензия? Без письменного ответа — не запускать массово." },
    { n: "04", t: "Шариатский комплаенс",
      d: "Получить фатву от шариатского совета (например, при ИАБ Узбекистан или Совете улемов) на конструкцию вакала + ujra." },
    { n: "05", t: "ПДн и обмен данными с 1С",
      d: "Закон ЗРУ-547. Проверить корректность согласий, договорной обмен данными, локализацию хранения." },
    { n: "06", t: "AML / KYC требования",
      d: "Закон ЗРУ-660. Понять полный объём обязательств МФО по верификации и мониторингу." },
  ];
  return (
    <section>
      <div className="container">
        <Reveal>
          <SecHead_c num="✱" kicker="Что проверить с юристом до запуска" title="Обязательная часть"
            lead="Конструкция выстроена логично, но финальное слово — за юристом по узбекскому праву. Каждый пункт — отдельная задача для консультации." />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 26 }} className="law-grid">
          {items.map((it, i) => (
            <Reveal key={it.n} delay={(i % 2) * 60}>
              <div className="card" style={{
                padding: 26, height: "100%",
                background: it.crit ? "oklch(0.97 0.025 25)" : "var(--card)",
                border: it.crit ? "1.5px solid oklch(0.75 0.16 28)" : "1px solid var(--line)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{
                    fontFamily: "var(--f-mono)", fontSize: 13, fontWeight: 800,
                    width: 38, height: 38, borderRadius: 10,
                    background: it.crit ? "oklch(0.50 0.18 28)" : "oklch(0.94 0.04 145)",
                    color: it.crit ? "var(--inverse)" : "var(--brand-2)",
                    display: "grid", placeItems: "center", letterSpacing: "-0.02em",
                  }}>{it.n}</span>
                  {it.crit && <Pill_c tone="danger">Критический</Pill_c>}
                </div>
                <h3 style={{ marginTop: 14, fontSize: 18, letterSpacing: "-0.02em" }}>{it.t}</h3>
                <p style={{ marginTop: 10, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.6 }}>{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p style={{
            marginTop: 24, fontSize: 13.5, color: "var(--ink-3)", lineHeight: 1.6,
            maxWidth: "82ch", fontStyle: "italic",
          }}>
            Без этих 6 пунктов запускаться рискованно. Юридическая подготовка заложена в раунд $300K.
          </p>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .law-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function MVPFooter() {
  return (
    <footer style={{ background: "var(--bg-deep)", color: "var(--inverse)", padding: "44px 0 36px" }}>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 22, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <RizqMark size={24} color="var(--brand)" />
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.03em" }}>Rizq · MVP Карта</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--inverse-2)", fontFamily: "var(--f-mono)", maxWidth: "60ch" }}>
          Внутренний документ · Republic of Uzbekistan · 2026
        </div>
      </div>
    </footer>
  );
}

window.MVP_S09 = S09;
window.MVP_S10 = S10;
window.MVP_S11 = S11;
window.MVP_S12 = S12;
window.MVP_S13 = S13;
window.MVP_S14 = S14;
window.MVP_SLawyer = SLawyer;
window.MVPFooter = MVPFooter;
