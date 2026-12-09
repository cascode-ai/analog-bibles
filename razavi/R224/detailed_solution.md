# Detailed solution - R224

**Approach:** Use $v_X-v_Y$ as the differential output. The CMRR is the magnitude ratio of the differential gain $A_{DM}$ to the common-mode-to-differential gain $A_{CM-DM}$. First find whether the threshold mismatch changes the incremental load resistances.

### Step 1 — Bias currents, input transconductance, and tail resistance

Let P be the common source node. First use a saturation square-law model with $\lambda=\gamma=0$ for $M_1$–$M_4$, retaining the output resistance of the tail NMOS. At the common-mode bias the matched input devices have the same $V_{GS}$ and carry equal currents. By KCL at P they sum to $I_{SS}$, and each PMOS carries the current of the input device below it.

$$I_{D1}=I_{D2}=I_{D3}=I_{D4}=\frac{I_{SS}}{2}=0.25\ \mathrm{mA}.$$

From Table 2.1, the oxide thickness is $t_{ox}=9\ \mathrm{nm}$. Using $\epsilon_{ox}=3.9\epsilon_0$ gives $C_{ox}=\epsilon_{ox}/t_{ox}\simeq3.84\times10^{-3}\ \mathrm{F/m^2}$. The mobilities $350$ and $100\ \mathrm{cm^2/(V\,s)}$ are $0.035$ and $0.010\ \mathrm{m^2/(V\,s)}$. Multiplying by $C_{ox}$ gives $\mu_n C_{ox}\simeq134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\simeq38.4\ \mu\mathrm{A/V^2}$.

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

The differential gain is nonzero and the common-mode-to-differential gain is zero, so $\mathrm{CMRR}=\infty$ in this approximation. Including input-pair body effect alone changes the common-mode current increment equally in both branches, so their output increments still cancel.

### Step 5 — Finite CMRR with Table 2.1

With channel-length modulation, the dc load offset creates unequal $V_{DS}$ values and slightly unequal currents in the matched input devices. The PMOS incremental conductances can also differ. To quantify the conversion at a representative bias, use $V_{DD}=3\ \mathrm{V}$, set $V_{in,CM}=1.5\ \mathrm{V}$ and take the PMOS threshold magnitudes as $0.8005$ and $0.7995\ \mathrm{V}$.

Use the Level 1 saturation current magnitude $I_D=\tfrac12\mu C_{ox}(W/L)V_{ov}^2(1+\lambda V_{DS}^{*})$, with $V_{DS}^{*}=V_{DS}$ for NMOS and $V_{SD}$ for PMOS. For the grounded-bulk NMOS input pair, use $V_{THn}=0.7\ \mathrm{V}+\gamma_n(\sqrt{\phi_n+V_P}-\sqrt{\phi_n})$, with $\phi_n=0.9\ \mathrm{V}$ and $\gamma_n=0.45\ \mathrm{V^{1/2}}$. The PMOS bulks and sources are at $V_{DD}$, so their body bias is zero. Equate the NMOS and PMOS currents at X and Y, and set their sum to $I_{SS}$, which sets the dc tail bias. This gives $V_P\simeq0.509\ \mathrm{V}$, $V_X\simeq1.49198\ \mathrm{V}$ and $V_Y\simeq1.49290\ \mathrm{V}$. Thus $V_X-V_Y\simeq-0.920\ \mathrm{mV}$ and $I_{D1}-I_{D2}\simeq-20.9\ \mathrm{nA}$. The input devices have $V_{DS}\simeq0.98\ \mathrm{V}>V_{ov}\simeq0.184\ \mathrm{V}$, and the tail has $V_{DS}\simeq0.509\ \mathrm{V}>V_{ov}\simeq0.266\ \mathrm{V}$.

At that bias, let $g_{on,i}$ be the output conductance of input device $i$ and $g_{L,i}$ the diode load conductance $g_m+g_o$ of its PMOS. Use $g_o=\lambda I_D/(1+\lambda V_{DS}^{*})$ and $g_m=2I_D/V_{ov}$. The input bulk transconductance is $g_{mb,i}=g_{m,i}\gamma_n/(2\sqrt{\phi_n+V_P})$. For branch $i=1,2$, denote its output increment by $v_i$ ($v_X$ or $v_Y$). Equating its input-device current increment to its load current increment and applying KCL at P gives
$$
\begin{aligned}
(g_{L,i}+g_{on,i})v_i
&=-g_{m,i}v_{in,i}+(g_{m,i}+g_{mb,i}+g_{on,i})v_P,\\
g_{o,SS}v_P&=-g_{L,1}v_X-g_{L,2}v_Y .
\end{aligned}
$$
The tail gate bias is fixed for the small signal, so $g_{o,SS}=\lambda_n I_{SS}/(1+\lambda_n V_P)\simeq47.6\ \mu\mathrm{S}$. Substitute $v_i$ from the first equation into the equation at P to find $v_P$, then recover both outputs. Solving with gate increments $(1,1)v_{CM}$ and $(1/2,-1/2)v_{in}$ gives $A_{CM-DM}\simeq4.68\times10^{-6}$ and $A_{DM}\simeq-3.54\ \mathrm{V/V}$. Hence $\mathrm{CMRR}\simeq7.6\times10^5$, or $117.6\ \mathrm{dB}$ at the chosen bias. A unique finite value requires the dc input common-mode voltage.

**Common mistake:** Applying a fixed-$V_{SG}$ transconductance mismatch formula to the PMOS loads. In Step 2, the bias fixes the two load currents, and the threshold difference appears in the dc values of $V_{SG}$. With channel-length modulation, solve the two branch currents and output voltages together before finding the load conductances.
