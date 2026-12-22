# Detailed solution - G070

### 1. Find the DC bias

Each NPN collector connects through $R_C$ to $+V_{CC}$. For the modified circuit, each emitter connects through its own $R_E$ to the common tail node $V_X$. The current sink points from that node toward $-V_{EE}$ and is in parallel with $R_{\text{TAIL}}$. Both bases are at 0 V, so the two transistors carry equal DC currents.

Using the forward-active exponential model and $I_E=I_C+I_B$, write the base-emitter and emitter-resistor voltage drops and apply Kirchhoff's current law at the tail node.

$$
\begin{aligned}
V_{BE}&\simeq V_T\ln\!\left(\frac{I_C}{I_S}\right),&
I_C&=\frac{\beta_F}{\beta_F+1}I_E,\\
V_X&=-V_{BE}-I_ER_E,&
2I_E&=I_{\text{TAIL}}+\frac{V_X+V_{EE}}{R_{\text{TAIL}}}.
\end{aligned}
$$

Start with $I_E=I_{\text{TAIL}}/2=10.00\,\mu\mathrm{A}$. This gives $I_C\simeq9.950\,\mu\mathrm{A}$ and $V_{BE}\simeq0.5567\,\mathrm{V}$. The tail-node equation then updates $I_E$ to about $10.220\,\mu\mathrm{A}$. Using that current to reevaluate the voltages gives

$$
\begin{aligned}
I_C&\simeq\frac{200}{201}(10.220\,\mu\mathrm{A})=10.169\,\mu\mathrm{A},\\
V_{BE}&\simeq(26\,\mathrm{mV})\ln\!\left(\frac{10.169\,\mu\mathrm{A}}{5\,\mathrm{fA}}\right)=0.5573\,\mathrm{V},\\
V_X&\simeq-0.5573\,\mathrm{V}-(10.220\,\mu\mathrm{A})(4\,\mathrm{k\Omega})
=-0.5981\,\mathrm{V}.
\end{aligned}
$$

The tail resistor carries $(V_X+V_{EE})/R_{\text{TAIL}}\simeq(4.402\,\mathrm{V})/(10\,\mathrm{M\Omega})=0.440\,\mu\mathrm{A}$ toward $-V_{EE}$. This confirms $2I_E\simeq20.440\,\mu\mathrm{A}$. The base-emitter junction is forward biased. The collector voltage $V_C=V_{CC}-I_CR_C\simeq3.98\,\mathrm{V}$ is above the base voltage, so the collector-base junction is reverse biased and the forward-active assumption holds.

### 2. Derive the small-signal half-circuit relations

Use the hybrid-$\pi$ model with $r_b$, $r_o$, and $r_\mu$ omitted as specified. The bias current sets

$$
g_m=\frac{I_C}{V_T}\simeq\frac{10.169\,\mu\mathrm{A}}{26\,\mathrm{mV}}=0.3911\,\mathrm{mS},
\qquad
r_\pi=\frac{\beta_0}{g_m}\simeq\frac{200}{0.3911\,\mathrm{mS}}=511.3\,\mathrm{k\Omega}.
$$

The supply rails are at ac ground and the ideal tail current source is open in the small-signal circuit. Let $R_{E,\mathrm{tot}}$ be the equivalent resistance from one emitter to ac ground for the mode under consideration. The signal currents are $i_b=v_{be}/r_\pi$, $i_c=g_mv_{be}$, and $i_e=i_c+i_b$. Thus $i_e=(g_m+1/r_\pi)v_{be}=(\beta_0+1)i_b$. The base and collector voltages obey

$$
v_i=v_{be}+i_eR_{E,\mathrm{tot}}
=v_{be}\big[1+g_mR_{E,\mathrm{tot}}(1+1/\beta_0)\big],\qquad
v_o=-i_cR_C=-g_mR_Cv_{be}.
$$

Dividing the collector voltage by the base voltage gives the gain. Using $v_{be}=i_br_\pi$ in the base equation gives the input resistance looking into one base.

$$
\frac{v_o}{v_i}=-\frac{g_mR_C}{1+g_mR_{E,\mathrm{tot}}(1+1/\beta_0)},\qquad
\frac{v_i}{i_b}=r_\pi+(\beta_0+1)R_{E,\mathrm{tot}}.
$$

### 3. Differential-mode gain and input resistance

For a pure differential input, $v_{i1}=-v_{i2}=v_{id}/2$. Symmetry makes the two emitter signal currents equal and opposite. Their sum through $R_{\text{TAIL}}$ is zero, so the tail node is at ac ground and $R_{E,\mathrm{tot}}=R_E$. The output voltages also satisfy $v_{o2}=-v_{o1}$. The full differential gain therefore equals the gain from $v_{i1}$ to $v_{o1}$.

$$
\begin{aligned}
A_{dm}&=\frac{2v_{o1}}{2v_{i1}}
=-\frac{g_mR_C}{1+g_mR_E(1+1/\beta_0)}\\
&\simeq-\frac{(0.3911\,\mathrm{mS})(100\,\mathrm{k\Omega})}
{1+(0.3911\,\mathrm{mS})(4\,\mathrm{k\Omega})(1.005)}
=-\frac{39.11}{2.572}\simeq-15.2\,\mathrm{V/V}.
\end{aligned}
$$

The $i_b$ in the definition of $R_{id}$ can be taken as the first base current $i_{b1}$. The voltage across the two inputs is twice the voltage at the first base, so $R_{id}$ is twice the resistance looking into one base.

$$
R_{id}=\frac{2v_{i1}}{i_{b1}}
=2[r_\pi+(\beta_0+1)R_E]
\simeq2[511.3\,\mathrm{k\Omega}+201(4\,\mathrm{k\Omega})]
\simeq2.63\,\mathrm{M\Omega}.
$$

### 4. Common-mode gain and input resistance

For a pure common-mode input, $v_{i1}=v_{i2}=v_{ic}$. Each emitter delivers the same signal current $i_e$ to the tail node. The tail resistor carries $2i_e$, giving a tail-node signal voltage $v_x=2i_eR_{\text{TAIL}}$. The signal voltage at either emitter is $i_eR_E+v_x$, so the effective emitter resistance for each half is $R_{E,\mathrm{tot}}=R_E+2R_{\text{TAIL}}=20.004\,\mathrm{M\Omega}$. Both collectors have the same signal voltage, hence $v_{oc}=v_{o1}=v_{o2}$. The input resistance is defined per base.

$$
\begin{aligned}
A_{cm}&=\frac{v_{o1}}{v_{ic}}=-\frac{g_mR_C}{1+g_m(R_E+2R_{\text{TAIL}})(1+1/\beta_0)}\\
&\simeq-\frac{39.11}{7.864\times10^3}=-4.97\times10^{-3}\,\mathrm{V/V},\\[4pt]
R_{ic}&=\frac{v_{ic}}{i_b}=r_\pi+(\beta_0+1)(R_E+2R_{\text{TAIL}})\\
&\simeq0.5113\,\mathrm{M\Omega}+201(20.004\,\mathrm{M\Omega})
\simeq4.02\,\mathrm{G\Omega}.
\end{aligned}
$$

### 5. Common-mode rejection ratio

The common numerator $g_mR_C$ cancels when taking the magnitude of the gain ratio. Since CMRR is a voltage-gain ratio, multiply its base-10 logarithm by 20 for the result in decibels.

$$
\begin{aligned}
\mathrm{CMRR}
&=\left|\frac{A_{dm}}{A_{cm}}\right|
=\frac{1+g_m(R_E+2R_{\text{TAIL}})(1+1/\beta_0)}
{1+g_mR_E(1+1/\beta_0)}
\simeq\frac{7.864\times10^3}{2.572}\simeq3.06\times10^3,\\
20\log_{10}(\mathrm{CMRR})&\simeq69.7\,\mathrm{dB}.
\end{aligned}
$$
