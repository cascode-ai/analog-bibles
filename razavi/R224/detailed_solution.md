# Detailed solution - R224

**Approach:** Use $v_X-v_Y$ as the differential output. The CMRR is the magnitude ratio of the differential gain $A_{DM}$ to the common-mode-to-differential gain $A_{CM-DM}$. First find whether the threshold mismatch changes the incremental load resistances.

### Step 1 — Bias currents, input transconductance, and tail resistance

Let P be the common source node. At the common-mode bias, the matched $M_1$ and $M_2$ have the same $V_{GS}$. With both in saturation and with channel-length modulation and body effect neglected, their currents are equal. By KCL at P they sum to $I_{SS}$, and each PMOS carries the current of the input device below it.

$$I_{D1}=I_{D2}=I_{D3}=I_{D4}=\frac{I_{SS}}{2}=0.25\ \mathrm{mA}.$$

For the saturated square-law model, $I_D=\tfrac12\mu C_{ox}(W/L)V_{ov}^2$ and $g_m=2I_D/V_{ov}=\sqrt{2\mu C_{ox}(W/L)I_D}$, where $V_{ov}$ is the positive overdrive and $I_D$ is the magnitude of the drain current. With $(W/L)_{1,2}=100$,

$$g_{m1}=g_{m2}=g_m=\sqrt{2(134\ \mu\mathrm{A/V^2})(100)(0.25\ \mathrm{mA})}\simeq2.588\ \mathrm{mS}.$$

Channel-length modulation is retained for the tail NMOS. Its small-signal output resistance is

$$R_{SS}\simeq\frac{1}{\lambda I_{SS}}=\frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})}=20\ \mathrm{k}\Omega.$$

### Step 2 — Load resistances and dc offset

The diode connection ties each PMOS gate to its drain. For a conducting load, $V_{SD}=V_{SG}\ge V_{SG}-|V_{TH}|$, which satisfies the saturation criterion. Its overdrive follows from the square-law model in Step 1. With $(W/L)_{3,4}=20$,

$$V_{ov3}=V_{ov4}
=\sqrt{\frac{2I_{D3}}{\mu_p C_{ox}(W/L)_{3,4}}}
=\sqrt{\frac{2(0.25\ \mathrm{mA})}{(38.4\ \mu\mathrm{A/V^2})(20)}}
\simeq0.807\ \mathrm{V}.$$

Since $V_{SG}=|V_{TH}|+V_{ov}$ and each source is at $V_{DD}$, the dc differential output is

$$V_X-V_Y=-(V_{SG3}-V_{SG4})=-(|V_{TH3}|-|V_{TH4}|),\qquad |V_X-V_Y|=1\ \mathrm{mV}.$$

For example, $X$ sits 1 mV below $Y$ if $|V_{TH3}|$ is the larger magnitude. At equal current and equal overdrive, the transconductances are

$$g_{m3}=g_{m4}=\frac{2I_{D3}}{V_{ov3}}\simeq\frac{2(0.25\ \mathrm{mA})}{0.807\ \mathrm{V}}\simeq0.620\ \mathrm{mS}.$$

With their sources at ac ground, a drain-voltage increment $v$ changes the current magnitude of $M_j$ ($j=3,4$) by $-g_{mj}v$ because $v_{sg}=-v$. The resulting small-signal resistances seen at X and Y are $1/g_{m3}=1/g_{m4}\simeq1.61\ \mathrm{k}\Omega$.

### Step 3 — Common-mode-to-differential gain

Apply $v_{CM}$ to both gates. Each branch has the same current increment $i=g_m(v_{CM}-v_P)$, taken downward through the input device. The tail carries $v_P/R_{SS}$, so KCL at P gives

$$2g_m(v_{CM}-v_P)=\frac{v_P}{R_{SS}}
\quad\Longrightarrow\quad
v_P=\frac{2g_m R_{SS}}{1+2g_m R_{SS}}v_{CM},\qquad
\frac{i}{v_{CM}}=\frac{g_m}{1+2g_m R_{SS}}.$$

<!-- diagram: diagram-01.cir -->

Using $g_m$ and $R_{SS}$ from Step 1 gives $i/v_{CM}\simeq24.8\ \mu\mathrm{S}$. At X and Y, KCL gives $v_X=-i/g_{m3}$ and $v_Y=-i/g_{m4}$, yielding about $-0.040v_{CM}$ at each output. Their difference gives

$$A_{CM-DM}=\frac{v_X-v_Y}{v_{CM}}=-\frac{g_m}{1+2g_m R_{SS}}\left(\frac{1}{g_{m3}}-\frac{1}{g_{m4}}\right)=0.$$

### Step 4 — Differential gain and CMRR

For a differential input $v_{in}$, apply $+v_{in}/2$ to the gate of $M_1$ and $-v_{in}/2$ to that of $M_2$. The branch current increments sum to $-2g_mv_P$, so KCL gives $-2g_mv_P=v_P/R_{SS}$ and hence $v_P=0$. The current increments are therefore $+g_mv_{in}/2$ and $-g_mv_{in}/2$. Using the load relations from Step 3, the differential gain is

$$A_{DM}=\frac{v_X-v_Y}{v_{in}}
=-\frac{g_m}{2}\left(\frac{1}{g_{m3}}+\frac{1}{g_{m4}}\right)
=-\frac{g_m}{g_{m3}}\simeq-\frac{2.588\ \mathrm{mS}}{0.620\ \mathrm{mS}}\simeq-4.18\ \mathrm{V/V}.$$

The differential gain is nonzero and the common-mode-to-differential gain is zero, so the CMRR is infinite in the stated model. Finite CMRR from omitted effects, such as input-device channel-length modulation or unequal load values of $\mu_pC_{ox}(W/L)$, cannot be quantified from the given data.

**Common mistake:** Applying a fixed-$V_{SG}$ transconductance mismatch formula to the PMOS loads. The two branches impose equal load currents at the common-mode bias, so the threshold difference appears in the dc values of $V_{SG}$ while the load transconductances stay equal.
