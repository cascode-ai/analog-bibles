# Golden Solution - A216

## Reference answer

$A_v = \dfrac{g_{m1}}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}} \approx 0.903$ V/V; $R_{out} = \dfrac{1}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}} \approx 1.36$ kΩ.

- $g_{m1} = \sqrt{2K'_N(W/L)I_D} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(200\ \mu\mathrm A)} \approx 663.3$ µS.
- $V_{SB1} = 0 - (-5) = 5$ V: $g_{mbs1} = \dfrac{\gamma\,g_{m1}}{2\sqrt{2|\phi_F|+V_{SB1}}} = \dfrac{(0.4\ \mathrm{V^{1/2}})(663.3\ \mu\mathrm S)}{2\sqrt{5.7\ \mathrm V}} \approx 55.6$ µS.
- $g_{ds1} = g_{ds2} = \lambda I_D = (0.04\ \mathrm{V^{-1}})(200\ \mu\mathrm A) = 8.0$ µS.
- Sum $g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2} \approx 734.9$ µS: $A_v \approx 0.9026 \approx 0.903$ V/V, $R_{out} \approx 1361\ \Omega \approx 1.36$ kΩ.
- If the $(1+\lambda V_{DS})$ factor is kept in the bias ($V_{DS1} = V_{DS2} = 5$ V, $1+\lambda V_{DS} = 1.20$, $V_{OV1} \approx 0.550$ V), then $g_{m1} = 2I_D/V_{OV1} \approx 726.6$ µS and $g_{mbs1} \approx 60.9$ µS; with $g_{ds} = \lambda I_D = 8.0$ µS this gives $A_v \approx 0.904$ V/V and $R_{out} \approx 1.24$ kΩ, while with the exact Level-1 derivative $g_{ds} = \lambda I_D/(1+\lambda V_{DS}) \approx 6.67$ µS it gives $A_v \approx 0.907$ V/V and $R_{out} \approx 1.25$ kΩ. Both are equally correct.

## Grading notes

+2: $A_v$ 0.895–0.91 and $R_{out}$ 1.22–1.39 kΩ with the body effect at $V_{SB1} = 5$ V (0.903 V/V, 1.36 kΩ with $g_m = \sqrt{2K'_N(W/L)I_D}$ and $g_{ds} = \lambda I_D$; about 0.904–0.907 V/V and 1.24–1.25 kΩ if the $(1+\lambda V_{DS})$ factor is kept in the bias, giving $g_{m1} \approx 726.6$ µS; both are correct). +1: a small slip that leaves one quantity just outside these ranges, or $g_{ds}$ terms omitted (0.923 V/V, 1.39 kΩ). 0: body effect neglected (0.976 V/V, 1.47 kΩ); one quantity wrong by a computational slip with the right method; or a critical error confined to one of the two quantities (e.g. $R_{out} \approx r_{ds}$ with the gain right). −2 (asserted as fact): the follower misread so that both results are wrong (e.g. a common-source gain, or a gain > 1 together with $R_{out} \approx r_{ds}$).
