# Detailed solution - R056

**Approach:** Convert Table 2.1 once, derive the saturation and output-resistance constraints, then apply the textbook 0.5-μm process convention to obtain the first-order minimum-size design. Use the same symbols and numerical baseline for all folded-device capacitances.

### Step 1 — Convert the process data and define symbols

Let $L_{\mathrm{eff}}$ be effective channel length, $W$ the total width of both gate fingers, and $V_{ov}=V_{GS}-V_{TH}$ the overdrive. From TOX, $t_{ox}=9\,\mathrm{nm}$; from UO, $\mu_n=350\,\mathrm{cm^2/(V\,s)}=0.035\,\mathrm{m^2/(V\,s)}$. With $\varepsilon_{ox}=3.9\varepsilon_0$ and $\varepsilon_0\simeq8.854\times10^{-12}\,\mathrm{F/m}$,

$$C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}
=\frac{3.9(8.854\times10^{-12}\,\mathrm{F/m})}{9\times10^{-9}\,\mathrm m}
\simeq3.83673\times10^{-3}\,\mathrm{F/m^2}
=3.83673\,\mathrm{fF/\mu m^2},$$

$$\mu_nC_{ox}\simeq(0.035\,\mathrm{m^2/(V\,s)})
(3.83673\times10^{-3}\,\mathrm{F/m^2})
=134.29\,\mathrm{\mu A/V^2}.$$

Retain unrounded values in the calculations. Map the remaining table entries once:

| Table entry | Symbol used below | Converted value |
|---|---|---|
| LAMBDA | $\lambda$ | $0.1\,\mathrm{V^{-1}}$ |
| LD | $L_D$ | $0.08\,\mathrm{\mu m}$ |
| CGDO | $C_{ov}$ | $0.4\,\mathrm{fF/\mu m}$ |
| CJ | $C_j$ | $0.56\,\mathrm{fF/\mu m^2}$ |
| CJSW | $C_{jsw}$ | $0.0035\,\mathrm{fF/\mu m}$ |
| PB | $V_j$ | $0.9\,\mathrm V$ |
| MJ, MJSW | $m_j,\ m_{jsw}$ | $0.45,\ 0.2$ |

Assume the usual symmetric overlap, $C_{GSO}=C_{GDO}=C_{ov}$. In particular, $1\,\mathrm{F/m}=10^9\,\mathrm{fF/\mu m}$, so the given sidewall coefficient $0.35\times10^{-11}\,\mathrm{F/m}$ is only $0.0035\,\mathrm{fF/\mu m}$.

### Step 2 — Saturation boundary and aspect-ratio constraint

A conducting long-channel NMOS is saturated when $V_{DS}\ge V_{ov}>0$. Operation down to $V_{DS,\min}=0.4\,\mathrm V$ therefore requires

$$0<V_{ov}\le0.4\,\mathrm V.$$

The first-order square law gives

$$I_D=\frac{\mu_nC_{ox}}2\frac{W}{L_{\mathrm{eff}}}V_{ov}^2,\qquad
\frac{W}{L_{\mathrm{eff}}}
=\frac{2I_D}{\mu_nC_{ox}V_{ov}^2}
\ge\frac{2(0.5\,\mathrm{mA})}
{(134.29\,\mathrm{\mu A/V^2})(0.4\,\mathrm V)^2}
\simeq46.54.$$

Choose $V_{ov}=0.4\,\mathrm V$ for minimum width at a given length. A smaller overdrive adds saturation margin but increases width as $1/V_{ov}^2$.

For comparison, if the specified $0.5\,\mathrm{mA}$ is the actual current at $V_{DS}=0.4\,\mathrm V$, retaining channel-length modulation gives

$$I_D=\frac{\mu_nC_{ox}}2\frac{W}{L_{\mathrm{eff}}}V_{ov}^2(1+\lambda V_{DS}),
\qquad \frac{W}{L_{\mathrm{eff}}}\ge\frac{46.54}{1.04}\simeq44.75.$$

These are bounds within the respective stated models. Saturation constrains the overdrive, not $V_{GS}$ itself.

### Step 3 — Output resistance and effective length

The first-order output resistance is

$$r_O\simeq\frac1{\lambda I_D}\ge20\,\mathrm{k\Omega}
\quad\Longrightarrow\quad
\lambda\le\frac1{(20\,\mathrm{k\Omega})(0.5\,\mathrm{mA})}
=0.1\,\mathrm{V^{-1}}.$$

For the consistent model $I_D=I_{D0}(1+\lambda V_{DS})$, with $I_{D0}$ fixed when differentiating,

$$g_{ds}=\lambda I_{D0}=\frac{\lambda I_D}{1+\lambda V_{DS}},\qquad
r_O=\frac{1+\lambda V_{DS}}{\lambda I_D}.$$

At $V_{DS}=0.4\,\mathrm V$, $\lambda=0.1\,\mathrm{V^{-1}}$ and actual $I_D=0.5\,\mathrm{mA}$ this gives $r_O=20.8\,\mathrm{k\Omega}$. Equivalently, the exact inequality at that operating point is $\lambda\le[\,I_Dr_{O,\min}-V_{DS}\,]^{-1}=0.104167\,\mathrm{V^{-1}}$.

The printed table alone does not identify the reference length of $\lambda$; $L_D$ is lateral diffusion, so that literal reading supplies the aspect ratio but not an absolute device size. For the textbook 0.5-μm process convention used here, take $\lambda=0.1\,\mathrm{V^{-1}}$ at $L_{\mathrm{eff,ref}}=0.5\,\mathrm{\mu m}$ and $\lambda\propto1/L_{\mathrm{eff}}$.

Thus the first-order constraint gives

$$\lambda=(0.1\,\mathrm{V^{-1}})
\frac{0.5\,\mathrm{\mu m}}{L_{\mathrm{eff}}}
\le0.1\,\mathrm{V^{-1}}
\quad\Longrightarrow\quad L_{\mathrm{eff}}\ge0.5\,\mathrm{\mu m}.$$

At fixed overdrive, $W\propto L_{\mathrm{eff}}$ and channel area grows as $L_{\mathrm{eff}}^2$, so choose $L_{\mathrm{eff}}=0.5\,\mathrm{\mu m}$. The first-order width is $W\simeq46.54(0.5\,\mathrm{\mu m})=23.27\,\mathrm{\mu m}$; at the same length, retaining the 1.04 current factor gives $W\simeq22.38\,\mathrm{\mu m}$. If drawn length is reported, $L_{\mathrm{drawn}}=L_{\mathrm{eff}}+2L_D=0.66\,\mathrm{\mu m}$.

“Minimum size” here refers to the first-order design criterion. The CLM comparison keeps this same 0.5-μm effective length and has output-resistance margin; it is not a new optimization of the exact resistance inequality, which would permit $L_{\mathrm{eff}}=0.48\,\mathrm{\mu m}$ under the same inverse-length scaling.

### Step 4 — Saturation gate capacitances

In the quasi-static saturation approximation, the channel contribution appears in $C_{GS}$ with factor $2/3$, while $C_{GD}$ contains the overlap:

$$C_{GS}=\frac23WL_{\mathrm{eff}}C_{ox}+WC_{ov},\qquad
C_{GD}=WC_{ov}.$$

Using the unrounded first-order width, $WL_{\mathrm{eff}}C_{ox}\simeq44.6429\,\mathrm{fF}$ and $WC_{ov}\simeq9.3085\,\mathrm{fF}$, hence

$$C_{GS}\simeq\frac23(44.6429\,\mathrm{fF})+9.3085\,\mathrm{fF}
=39.07\,\mathrm{fF}\simeq39.1\,\mathrm{fF},\qquad
C_{GD}\simeq9.31\,\mathrm{fF}.$$

For the same-length CLM width, the corresponding values are $37.57\,\mathrm{fF}$ and $8.95\,\mathrm{fF}$.

### Step 5 — Folded drain junction: zero and reverse bias

The two fingers of width $W/2$ share one central drain region of width $E=3\,\mathrm{\mu m}$. Counting all four sides as in the textbook junction-capacitance model,

$$A_D=\frac{WE}{2},\qquad P_D=W+2E.$$

The first-order design gives $A_D\simeq34.9069\,\mathrm{\mu m^2}$ and $P_D\simeq29.2713\,\mathrm{\mu m}$. At zero bias,

$$C_{DB}(0)=A_DC_j+P_DC_{jsw}
\simeq19.5479\,\mathrm{fF}+0.10245\,\mathrm{fF}
=19.6503\,\mathrm{fF}\simeq19.7\,\mathrm{fF}.$$

For reverse bias $V_{DB}\ge0$, use both table exponents:

$$C_{DB}(V_{DB})=
\frac{A_DC_j}{(1+V_{DB}/V_j)^{m_j}}+
\frac{P_DC_{jsw}}{(1+V_{DB}/V_j)^{m_{jsw}}}.$$

With source and bulk at the same reference potential, the minimum operating bias is $V_{DB}=V_{DS}=0.4\,\mathrm V$. Thus

$$C_{DB}(0.4\,\mathrm V)
\simeq\frac{19.5479\,\mathrm{fF}}{(1+0.4/0.9)^{0.45}}
+\frac{0.10245\,\mathrm{fF}}{(1+0.4/0.9)^{0.2}}
=16.6618\,\mathrm{fF}\simeq16.7\,\mathrm{fF}.$$

The two sizing conventions give:

| Quantity | First-order sizing | CLM current sizing at the same length |
|---|---|---|
| $L_{\mathrm{eff}}$ ($\mathrm{\mu m}$) | 0.50 | 0.50 |
| $W$ ($\mathrm{\mu m}$) | 23.27 | 22.38 |
| $C_{GS}$ (fF) | 39.1 | 37.6 |
| $C_{GD}$ (fF) | 9.31 | 8.95 |
| $C_{DB}(0)$ (fF) | 19.7 | 18.9 |
| $C_{DB}(0.4\,\mathrm V)$ (fF) | 16.7 | 16.0 |

If the two gate-facing edges are excluded, use $P_D=2E$ instead. The first-order zero-bias result changes by $WC_{jsw}\simeq0.0814\,\mathrm{fF}$ (about $0.0757\,\mathrm{fF}$ at 0.4 V reverse bias). State the convention; do not double the shared-drain area to $WE$. Longer channels or smaller overdrive are also valid designs with margin, at the cost of increased size and capacitance.
