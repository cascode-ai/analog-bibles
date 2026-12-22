# Detailed solution - G074

Figure 1 shows two matched NPN transistors. Each collector connects through $R_C$ to $+V_{CC}$, and the emitters share a node. With the tail current source set to zero, the only path from that node to $-V_{EE}$ is through $R_{\text{TAIL}}$. Use the forward-active hybrid-$\pi$ model, neglecting $r_b$, $r_\mu$, and $r_o$ as specified. First find the bias current and resistances from the small-signal specifications, then check the dc operating point.

### 1. Find the bias current from the input resistance

The differential drive applies $+v_{id}/2$ to the base of $Q_1$ and $-v_{id}/2$ to the base of $Q_2$. By symmetry the two incremental emitter currents are equal and opposite, so their sum through the tail resistor is zero. The shared emitter node is therefore at ac ground for this drive. If $i_b$ is the incremental current entering the base of $Q_1$, then $i_b=(v_{id}/2)/r_\pi$ and $R_{id}=2r_\pi$.

The model gives $r_\pi=\beta_0/g_m$ and $g_m=I_C/V_T$, where $I_C$ is the quiescent collector current of each transistor. Hence
$$
r_\pi=\frac{R_{id}}{2}=\frac{2\,\mathrm{M\Omega}}{2}=1.00\,\mathrm{M\Omega},\qquad
g_m=\frac{\beta_0}{r_\pi}=\frac{200}{1.00\,\mathrm{M\Omega}}=0.200\,\mathrm{mS},
$$
$$
I_C=g_mV_T=(0.200\,\mathrm{mS})(26\,\mathrm{mV})=5.20\,\mathrm{\mu A}.
$$

### 2. Find the collector resistance from the differential gain

Each collector voltage changes by $-g_mR_Cv_\pi$, where $v_\pi$ is that transistor's incremental base–emitter voltage. With the emitter node at ac ground, $v_{c1}=-g_mR_Cv_{id}/2$ and $v_{c2}=+g_mR_Cv_{id}/2$. The polarity in Fig. 1 gives
$$
A_{dm}=\frac{v_{c1}-v_{c2}}{v_{id}}=-g_mR_C,\qquad
R_C=\frac{|A_{dm}|}{g_m}=\frac{500}{0.200\,\mathrm{mS}}=2.50\,\mathrm{M\Omega}.
$$

### 3. Find the tail resistance from the CMRR

For the specified finite CMRR, use the differential-output $A_{dm}$ from step 2 and define $A_{cm}$ as the gain from a common input to either collector relative to ground. The common-mode collector voltage changes are equal and cancel in the ideal differential output.

Apply the same small-signal voltage $v_{cm}$ to both bases. The two incremental emitter currents are equal. If $i_e$ denotes either of them and $v_e$ denotes the shared emitter's incremental voltage, Kirchhoff's current law gives
$$
v_e=2R_{\text{TAIL}}i_e,\qquad
i_e=i_c+i_b=g_m\left(1+\frac{1}{\beta_0}\right)v_\pi,\qquad
v_\pi=v_{cm}-v_e.
$$
The factor of two comes from both currents flowing through the same tail resistor. Substituting into the last relation and using $v_c=-g_mR_Cv_\pi$ at either collector gives
$$
A_{cm}=\frac{v_c}{v_{cm}}
=\frac{-g_mR_C}{1+2g_m(1+1/\beta_0)R_{\text{TAIL}}}.
$$
The gain ratio thus fixes the tail resistance:
$$
\mathrm{CMRR}=1+2g_m(1+1/\beta_0)R_{\text{TAIL}},\qquad
R_{\text{TAIL}}
=\frac{\mathrm{CMRR}-1}{2g_m(1+1/\beta_0)}
=\frac{499}{2(0.200\,\mathrm{mS})(201/200)}
\approx1.241\,\mathrm{M\Omega}.
$$
Approximating $1+1/\beta_0$ by 1 gives $R_{\text{TAIL}}\approx1.25\,\mathrm{M\Omega}$.

### 4. Find the lower limit of the positive supply

At zero signal both bases are at $V_B=0$. Each collector is at $V_C=V_{CC}-I_CR_C$, with a resistor drop of $(5.20\,\mathrm{\mu A})(2.50\,\mathrm{M\Omega})=13.0\,\mathrm V$. For an NPN transistor with its emitter junction forward biased, the boundary of collector–base reverse bias is $V_{CB}=V_C-V_B=0$. Therefore
$$
V_{CC,\min}=V_B+I_CR_C=13.0\,\mathrm V.
$$
At this limit $V_C=V_B=0$. A supply $V_{CC}>13.0\,\mathrm V$ places both collector–base junctions strictly in reverse bias.

### 5. Find the negative supply required for the bias current

Use the given $V_{BE(\mathrm{on})}\approx0.70\,\mathrm V$ for the dc bias. Then the shared emitter voltage is $V_E=V_B-V_{BE(\mathrm{on})}\approx-0.70\,\mathrm V$. The tail resistor carries both dc emitter currents, each given by $I_E=I_C+I_C/\beta_F$. Its voltage drop from the emitter node to the negative rail is $V_E+V_{EE}$, so
$$
\frac{V_E+V_{EE}}{R_{\text{TAIL}}}=2I_C(1+1/\beta_F),\qquad
V_{EE}=V_{BE(\mathrm{on})}+2I_C(1+1/\beta_F)R_{\text{TAIL}}.
$$
The total emitter current is $2(5.20\,\mathrm{\mu A})(201/200)=10.452\,\mathrm{\mu A}$. Using the tail resistance from step 3 gives
$$
V_{EE}\approx0.70\,\mathrm V+(10.452\,\mathrm{\mu A})(1.241\,\mathrm{M\Omega})
\approx13.67\,\mathrm V.
$$
With the resistances fixed, this magnitude of the negative rail sets the bias current required by the input-resistance specification. The base–emitter junctions are forward biased, and the collector–base reverse-bias condition is set by step 4.
