# Detailed solution - A487

Each block of the diagram computes $v_i=b_iV_{REF}+\tfrac12v_{i+1}$ ($b_i=\pm 1$) and delays it. A switched-capacitor gain stage realizes this directly: two input capacitors sample $\pm V_{REF}$ and the previous stage's output, and in the next phase their charge is transferred onto a reset feedback capacitor, with the capacitor ratios setting the weights $1$ and $1/2$. Cascading one such cell per bit and clocking adjacent cells on opposite nonoverlapping phases ensures that each cell samples its predecessor while that output is valid.

### Step 1 — The cell for bit $i$

Each cell uses an op amp with its noninverting input grounded and three switched-capacitor branches around its inverting input (summing node), clocked by its sampling phase $\phi_s$ and transfer phase $\phi_t$:

| Element | Value | Sampling phase ($\phi_s$) | Transfer phase ($\phi_t$) |
|---|---|---|---|
| Feedback capacitor $C_F$ | $C$ | shorted by a reset switch (op amp in unity-gain feedback, output $=0$) | connected between summing node and output $v_i$ |
| Reference capacitor $C_R$ | $C$ ($C_R/C_F=1$) | left plate to $V_{REF}$ ($S_{a,i}$) if $b_i=+1$, to ground ($S_{b,i}$) if $b_i=-1$; right plate to ground | left plate to ground ($S_{b,i}$) if $b_i=+1$, to $V_{REF}$ ($S_{a,i}$) if $b_i=-1$; right plate to summing node |
| Inter-stage capacitor $C_P$ | $C/2$ ($C_P/C_F=\tfrac12$) | left plate to previous output $v_{i+1}$; right plate to ground | left plate to ground; right plate to summing node |

(Alternatively, if both $+V_{REF}$ and $-V_{REF}$ are available, the left plate of $C_R=C$ can sample $+V_{REF}$ for $b_i=+1$ or $-V_{REF}$ for $b_i=-1$ during $\phi_s$ and always connect to ground during $\phi_t$; if instead the left plate swings directly between $+V_{REF}$ and $-V_{REF}$ across the two phases, the step doubles to $\pm 2V_{REF}$ and $C_R$ must be halved to $C/2$.) The left plates of $C_R$ and $C_P$ are always driven by low-impedance voltage sources ($V_{REF}$, ground, or the previous op-amp output), while the right plates connect only to ground or the virtual ground, never to a floating node; therefore, the cell is insensitive to stray capacitances on both plates.

### Step 2 — Charge transfer in one cell

At the end of the sampling phase $\phi_s$, $C_F$ is discharged ($q_F=0$) and the right plates of $C_R$ and $C_P$ are at $0\text{ V}$, holding charges $-C_RV_s$ and $-C_Pv_{i+1}$, where $V_s$ is the sampled left-plate voltage of $C_R$. During the transfer phase $\phi_t$, the reset switch opens and the right plates of $C_R$ and $C_P$ connect to the summing node, which the op amp holds at virtual ground ($0\text{ V}$). Letting $V_t$ denote the transfer-phase left-plate voltage of $C_R$, charge conservation at the summing node gives

$$
-C_RV_t-C_Fv_i=-C_RV_s-C_Pv_{i+1}
\quad\Longrightarrow\quad
v_i=\frac{C_R}{C_F}\left(V_s-V_t\right)+\frac{C_P}{C_F}v_{i+1}.
$$

With $(V_s,V_t)=(V_{REF},0)$ for $b_i=+1$ and $(0,V_{REF})$ for $b_i=-1$, we have $V_s-V_t=b_iV_{REF}$ ($b_i=\pm 1$). Substituting $C_R/C_F=1$ and $C_P/C_F=1/2$ yields

$$
v_i=b_iV_{REF}+\frac12v_{i+1},\qquad b_i=\pm1,
$$

which settles by the end of $\phi_t$ and is held across the nonoverlap interval until the cell is reset in its next sampling phase $\phi_s$. Because $C_F$ remains connected around the op amp throughout the nonoverlap interval, the op amp never operates open-loop. The charge transfer is noninverting, so no sign correction is required between stages.

### Step 3 — Cascade and clock phasing

- Cell $N-1$ (LSB) has a $0$ input on its $1/2$ path, so $C_P$ is omitted; cell $0$ (MSB) drives the output $v_{OUT}=v_0$.
- Successive cells operate on opposite phases of a two-phase nonoverlapping clock ($\phi_1, \phi_2$):
  - Cell $N-1$ samples on $\phi_1$ and transfers on $\phi_2$.
  - Cell $N-2$ samples on $\phi_2$—while cell $N-1$ is in its transfer phase and settling to $v_{N-1}$—capturing $v_{N-1}$ at the falling edge of $\phi_2$, and transfers on $\phi_1$, when cell $N-1$ is resetting and cell $N-2$'s $C_P$ is already disconnected from cell $N-1$.
  - Cell $N-3$ samples on $\phi_1$ and transfers on $\phi_2$, and so on, alternating down to cell $0$, whose sampling/transfer pair $(\phi_s,\phi_t)$ is $(\phi_1,\phi_2)$ for odd $N$ and $(\phi_2,\phi_1)$ for even $N$.
- Nonoverlapping $\phi_1$ and $\phi_2$ ensure both that no cell shorts its own reset and transfer switches simultaneously and that no cell samples a predecessor that has begun resetting.

![Complete schematic of the two-phase switched-capacitor pipeline algorithmic DAC with alternating nonoverlapping clock phases phi_1 and phi_2, capacitor ratios C_R/C_F = 1 and C_P/C_F = 1/2, b_i = +-1 reference switching table, and timing diagram](/q/A487/solution-01.svg)

### Step 4 — Timing of the bits, $z^{-1}$ delay, and output

Each alternating-phase cell introduces half a clock period ($T/2$) of delay from sampling to transfer, so each $z^{-1}$ block in Fig. 1 corresponds to one half-period ($T/2$) of the two-phase clock. Because the single-$V_{REF}$/ground interchange uses $b_i$ during both $\phi_s$ and $\phi_t$, each bit $b_i$ is held constant for one full clock period $T$ spanning cell $i$'s sampling and transfer phases, and the bits of a word are applied to successive cells staggered by $T/2$ ($b_{N-1}$ first, $b_0$ last). A new digital word can therefore enter the pipeline every full clock period $T$, with total latency $NT/2$. (If a literal full-clock-period delay $z^{-1}=e^{-sT}$ per stage is desired, each cell can be followed by a half-period unity-gain SC sample-and-hold so that every stage samples on $\phi_1$ and transfers on $\phi_2$.)

The analog output is taken from cell $0$ during its transfer phase $\phi_t$, or buffered through a final sample-and-hold so that it is available continuously:

$$
v_{OUT}=V_{REF}\left(b_0+\tfrac12b_1+\tfrac14b_2+\cdots+2^{-(N-1)}b_{N-1}\right).
$$

If inverting (standard) charge transfer were used instead, each cell would produce $v_i=-(\tilde{b}_iV_{REF}+\tfrac12v_{i+1})$; cascading $N$ inverting stages gives $v_0=V_{REF}\sum_{i=0}^{N-1}(-1)^{i+1}2^{-i}\tilde{b}_i$, which is compensated by inverting the polarity of $b_i$ in alternate cells (specifically $\tilde{b}_i=-b_i$ for even $i=0,2,\dots$ and $\tilde{b}_i=+b_i$ for odd $i=1,3,\dots$) so that $v_{OUT}$ retains the positive sign.
