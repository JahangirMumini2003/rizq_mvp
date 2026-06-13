/* mvp-deck-mount.jsx — assembles MVP Карта проекта */
/* global React, ReactDOM,
   MVPHeader, MVPFooter,
   MVP_S01, MVP_S02, MVP_S03, MVP_S04, MVP_S05, MVP_S07,
   MVP_S08, MVP_S09, MVP_S10, MVP_S12, MVP_S13, MVP_S14,
   MVP_SB2BFlow,
   MVP_StageDivider, MVP_SB2C1, MVP_SB2C2 */

function MVPApp() {
  return (
    <>
      <MVPHeader />
      <MVP_S01 />
      <MVP_SB2BFlow />
      <MVP_S03 />
      <MVP_S10 />
      <MVP_S04 />
      <MVP_S05 />
      <MVP_SInvestModel />

      <MVP_S13 />
      <MVP_StageDivider />
      <MVP_SB2C1 />
      <MVP_SB2C2 />
      <MVP_S14 />
      <MVPFooter />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<MVPApp />);
