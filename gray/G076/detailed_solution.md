# Detailed solution - G076

Relate the saturation current to the base width for a uniformly doped base, then find the base-emitter voltage difference that makes the two collector currents, and hence the two outputs, equal.

### Step 1 — Saturation current and base width

Use the usual forward-active, short-base diffusion model. For a uniformly doped base with acceptor concentration $N_A$, the minority-electron profile is approximately linear across the base width $W_B$. The collector saturation current is

$$
I_S=\frac{qAD_nn_i^2}{N_AW_B}
\quad\Rightarrow\quad I_S\propto\frac{1}{W_B},
$$

where $q$ is the elementary charge, $A$ is the emitter area, $D_n$ is the electron diffusion coefficient in the base, and $n_i$ is the intrinsic carrier concentration.

All factors other than the base width are equal for the two transistors, so

$$
\frac{I_{S1}}{I_{S2}}=\frac{W_{B2}}{W_{B1}}.
$$

Writing $\Delta W_B=W_{B1}-W_{B2}$ and $\Delta I_S=I_{S1}-I_{S2}$, the first-order relative mismatch about the nominal values $W_B$ and $I_S$ is

$$
\frac{\Delta I_S}{I_S}\approx-\frac{\Delta W_B}{W_B}.
$$

### Step 2 — Offset condition

In Fig. 1, $Q_1$ and $Q_2$ share an emitter node of voltage $V_E$. Each collector is connected to $+V_{CC}$ through an equal resistance $R_C$. Thus,

$$
V_{o1}=V_{CC}-I_{C1}R_C,
\qquad
V_{o2}=V_{CC}-I_{C2}R_C.
$$

The input offset voltage is the differential input required for zero differential output, $V_{od}=V_{o1}-V_{o2}=0$. The above equations then require $I_{C1}=I_{C2}$.

The ideal input sources apply $V_{i1}$ and $V_{i2}$ directly to the bases. Since $V_{BE1}=V_{i1}-V_E$ and $V_{BE2}=V_{i2}-V_E$, define the offset at balance as

$$
V_{OS}=V_{i1}-V_{i2}=V_{BE1}-V_{BE2}.
$$

Using the forward-active collector-current law (neglecting the Early effect),

$$
I_C=I_S\exp(V_{BE}/V_T)
\quad\Rightarrow\quad
V_{BE}=V_T\ln\frac{I_C}{I_S},
$$

we obtain

$$
\begin{aligned}
V_{OS}
&=V_T\ln\frac{I_{C1}}{I_{S1}}
 -V_T\ln\frac{I_{C2}}{I_{S2}}\\
&=V_T\ln\frac{I_{S2}}{I_{S1}}\\
&=V_T\ln\frac{W_{B1}}{W_{B2}}.
\end{aligned}
$$

In the limit $R_{\text{TAIL}}\to\infty$, the resistor in parallel with the ideal tail current source is effectively open. The source still biases the pair with $I_{\text{TAIL}}$. The common emitter voltage cancels in the input difference, and the common collector current cancels in the logarithmic difference.

### Step 3 — Numerical value

For a small base-width mismatch, write $W_{B1}/W_{B2}=1+\Delta W_B/W_{B2}$. Linearizing $\ln(1+x)\approx x$ and using the nominal width $W_B$ in the denominator to first order gives

$$
V_{OS}\approx V_T\frac{\Delta W_B}{W_B}.
$$

Using the specified mismatch magnitude $|\Delta W_B|/W_B=0.1$ and $V_T=26$ mV,

$$
|V_{OS}|\approx(26\ \mathrm{mV})(0.1)=2.6\ \mathrm{mV}.
$$

If the wider base is exactly 1.1 times the narrower one, the logarithmic expression gives

$$
|V_{OS}|=(26\ \mathrm{mV})\ln 1.1\approx 2.5\ \mathrm{mV}.
$$

The transistor with the wider base has the smaller $I_S$ and needs the larger $V_{BE}$ to carry the same collector current. Hence $V_{OS}>0$ if $W_{B1}>W_{B2}$, and $V_{OS}<0$ if $W_{B1}<W_{B2}$.

The base-width mismatch can also change $\beta_F$. The ideal input sources shown in Fig. 1 drive the bases directly, so the resulting base-current difference produces no additional voltage drop at the inputs.