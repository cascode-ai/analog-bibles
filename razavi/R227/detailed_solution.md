# Detailed solution - R227

**Approach:** Use the nominal current to find the overdrive. The divider holds the gate voltage fixed, so the threshold change directly changes the overdrive used in the saturation current law.

### Step 1 — Nominal overdrive

The source is grounded as drawn; assuming standard grounded NMOS bulk ($V_{SB}=0$), the nominal threshold is $V_{TH0}=0.7\ \mathrm{V}$. The unloaded divider gives $V_{GS}=V_{DD}R_2/(R_1+R_2)$. From Table 2.1 (`UO` $=350\ \mathrm{cm^2/V/s}$, `TOX` $=9\times10^{-9}\ \mathrm{m}$) and $\varepsilon_{ox}=3.9\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.837\ \mathrm{mF/m^2}$ and $\mu_n C_{ox}\approx134.3\ \mu\mathrm{A/V^2}\approx134\ \mu\mathrm{A/V^2}$. Write $V_{ov,0}$ and $I_{out,0}$ for the nominal overdrive and current. With $\lambda=0$ and $W/L=50/0.5=100$, the saturation model is $I_{out}=\tfrac12\mu_n C_{ox}(W/L)(V_{GS}-V_{TH})^2$. For the nominal point take the positive root:

$$V_{ov,0}=\sqrt{\frac{2I_{out,0}}{\mu_n C_{ox}(W/L)}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(100)}}
\approx0.27318\ \mathrm{V}.$$

Thus $V_{GS}=0.7\ \mathrm{V}+V_{ov,0}\approx0.97318\ \mathrm{V}$, which remains fixed when $V_{TH}$ changes.

### Step 2 — Finite change in current

Let $\Delta V_{TH}$ be the new threshold minus its nominal value. The new overdrive is $V_{ov,0}-\Delta V_{TH}$. Dividing the new current by the nominal current cancels the common square-law coefficient:

$$\frac{I_{out}}{I_{out,0}}=\left(1-\frac{\Delta V_{TH}}{V_{ov,0}}\right)^2,\qquad
\Delta I_{out}=I_{out}-I_{out,0}.$$

For a threshold increase, $I_{out}=(0.5\ \mathrm{mA})[1-(50\ \mathrm{mV})/(273.18\ \mathrm{mV})]^2\approx0.334\ \mathrm{mA}$. Using the same expression with the negative shift gives the other case.

| Threshold shift | New overdrive | New current | Change from nominal |
| --- | --- | --- | --- |
| $+50\ \mathrm{mV}$ | $0.22318\ \mathrm{V}$ | $0.334\ \mathrm{mA}$ | $-0.166\ \mathrm{mA}$ ($-33.3\%$) |
| $-50\ \mathrm{mV}$ | $0.32318\ \mathrm{V}$ | $0.700\ \mathrm{mA}$ | $+0.200\ \mathrm{mA}$ ($+40.0\%$) |

Both overdrives are positive. In each case the saturation law requires $V_{DS}$ to be at least the corresponding new overdrive.

### Step 3 — Linear estimate and asymmetry

Expansion gives
$$\Delta I_{out}=-g_m\Delta V_{TH}+\tfrac12\mu_n C_{ox}(W/L)(\Delta V_{TH})^2,\qquad
g_m=\mu_n C_{ox}(W/L)V_{ov,0}\approx3.66\ \mathrm{mS}.$$

The first term alone gives about $-0.183\ \mathrm{mA}$ or $+0.183\ \mathrm{mA}$ (about 37% in magnitude). The second term adds about $0.017\ \mathrm{mA}$ for either sign, so the current increase is larger in magnitude than the current decrease.
