# Detailed solution - A244

PSRR compares the small-signal gain from the differential signal input to the output with the small-signal gain from a power supply to the output. Just like the offset voltage $V_{OS}$ and the CMRR source $v_1/\mathrm{CMRR}$ in [Fig. 1], each supply coupling path can be represented by an input-referred voltage-controlled voltage source (VCVS) whose value, multiplied by the open-loop gain $A_v(s)$, reproduces the output variation caused by that supply. We extract the required supply gains from the definition, insert the two sources with consistent polarity into the model of [Fig. 1], and verify the result.

### Step 1 — Supply gains implied by the definition

Denote the small-signal output voltage by $v_{out}$ (written $V_o$ in the problem statement), the differential input by $v_{in} = v_1 - v_2$, and the small-signal variations of $V_{DD}$ and $V_{SS}$ by $v_{dd}$ and $v_{ss}$ (written $V_{dd}$ and $V_{ss}$ in the problem statement). With the signal inputs grounded ($v_1 = v_2 = 0$, hence $v_{in} = 0$) and $v_{ss} = 0$, let $A_{dd}(s) = v_{out}/v_{dd}$ be the small-signal gain from the positive supply to the unloaded output, and let $A_v(s) = v_{out}/v_{in}\big|_{v_{dd}=v_{ss}=0}$ be the differential open-loop voltage gain. The given definition reads

$$
\mathrm{PSRR}^+(s)=\frac{v_{out}/v_{in}\ (v_{dd}=0)}{v_{out}/v_{dd}\ (v_{in}=0)}=\frac{A_v(s)}{A_{dd}(s)}
\quad\Rightarrow\quad A_{dd}(s)=\frac{A_v(s)}{\mathrm{PSRR}^+(s)}.
$$

Analogously, for the negative supply ($v_{dd} = 0$, $v_1 = v_2 = 0$),

$$
\mathrm{PSRR}^-(s)=\frac{v_{out}/v_{in}\ (v_{ss}=0)}{v_{out}/v_{ss}\ (v_{in}=0)}=\frac{A_v(s)}{A_{ss}(s)}
\quad\Rightarrow\quad A_{ss}(s)=\frac{A_v(s)}{\mathrm{PSRR}^-(s)}.
$$

### Step 2 — Input-referred supply sources and polarity

In [Fig. 1], both $v_1/\mathrm{CMRR}$ and $V_{OS}$ are placed in series with the inverting ($v_2$) input branch with `+` on the left (toward $v_2$) and `−` on the right (toward the ideal op amp's inverting terminal). Following the exact same convention, insert two voltage-controlled voltage sources in series with the $v_2$ branch next to $V_{OS}$ and $v_1/\mathrm{CMRR}$:

$$
\frac{v_{dd}}{\mathrm{PSRR}^+}\qquad\text{and}\qquad\frac{v_{ss}}{\mathrm{PSRR}^-},
$$

each oriented `+` on the left and `−` on the right (or equivalently in series with the noninverting $v_1$ branch oriented `−` on the left and `+` on the right).

![Modified nonideal op-amp model incorporating PSRR+ and PSRR- as input-referred voltage-controlled voltage sources in series with the inverting input](/q/A244/solution-01.svg)

Reversing a source's polarity (or carrying the sign in $\mathrm{PSRR}^\pm$) accounts for a negative supply gain $A_{dd}$ or $A_{ss}$. To capture frequency-dependent power-supply rejection, the gains become $s$-domain transfer functions, so the two sources are written $v_{dd}/\mathrm{PSRR}^+(s)$ and $v_{ss}/\mathrm{PSRR}^-(s)$.

### Step 3 — Verification against the definition

Apply the small-signal PSRR$^+$ test to the modified model: ground both signal inputs through ideal zero-impedance connections ($v_1 = v_2 = 0$), set $v_{ss} = 0$, leave the output unloaded (no current through $R_{out}$), and zero DC offset, noise, and bias currents for incremental superposition. Because $v_1 = 0$, the CMRR source $v_1/\mathrm{CMRR} = 0$, and KVL along the two input branches yields

$$
v_+ = 0,\qquad v_- = -\frac{v_{dd}}{\mathrm{PSRR}^+}
\quad\Rightarrow\quad v_{id} = v_+ - v_- = \frac{v_{dd}}{\mathrm{PSRR}^+}.
$$

The ideal op amp therefore produces

$$
v_{out}=A_v\,v_{id}=A_v\frac{v_{dd}}{\mathrm{PSRR}^+}\quad\Rightarrow\quad \frac{v_{out}}{v_{dd}}=\frac{A_v}{\mathrm{PSRR}^+}=A_{dd},
$$

which gives $\dfrac{v_{out}/v_{in}\ (v_{dd}=0)}{v_{out}/v_{dd}\ (v_{in}=0)} = \dfrac{A_v}{A_{dd}} = \mathrm{PSRR}^+$, matching Step 1 exactly. Setting $v_{dd} = 0$ and applying $v_{ss}$ identically gives $v_- = -v_{ss}/\mathrm{PSRR}^-$, $v_{out}/v_{ss} = A_v/\mathrm{PSRR}^- = A_{ss}$, and reproduces $\mathrm{PSRR}^-$.

### Step 4 — Complete small-signal model and output-referred equivalent

With ideal voltage sources at $v_1$ and $v_2$, an unloaded output, and noise ($e_n^2, i_n^2$) and bias currents ($I_{B1}, I_{B2}$) neglected, KVL at the ideal op amp terminals gives

$$
v_+ = v_1,\qquad v_- = v_2 - \frac{v_1}{\mathrm{CMRR}} - V_{OS} - \frac{v_{dd}}{\mathrm{PSRR}^+} - \frac{v_{ss}}{\mathrm{PSRR}^-},
$$

so by superposition (using the $v_1/\mathrm{CMRR} \approx v_{cm}/\mathrm{CMRR}$ approximation from the figure's CMRR model),

$$
v_{out}\approx A_v\Big[v_1-v_2+\frac{v_1}{\mathrm{CMRR}}+V_{OS}+\frac{v_{dd}}{\mathrm{PSRR}^+}+\frac{v_{ss}}{\mathrm{PSRR}^-}\Big].
$$

Equivalently, one could instead add two output-referred VCVSes of values $A_{dd}v_{dd} = (A_v/\mathrm{PSRR}^+)v_{dd}$ and $A_{ss}v_{ss} = (A_v/\mathrm{PSRR}^-)v_{ss}$ in series with the ideal op amp's output **before** $R_{out}$; this yields the exact same transfer function under both output loading and negative feedback, whereas the input-referred representation directly matches the structure of [Fig. 1].
