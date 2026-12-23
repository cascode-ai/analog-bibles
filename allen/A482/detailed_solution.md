# Detailed solution - A482

The circuit is a successive-approximation ADC. Its DAC is formed by two resistor-string decoders and a capacitive subtraction at the comparator input, and the op amp serves both as an auto-zeroed comparator and, during $\phi_1$, as a unity-gain buffer. First derive what the comparator sees in each clock period, then follow the SAR through the four periods, and finally list the error sources.

### Step 1 — DAC voltages from the resistor string

The resistor string ($3R$ followed by $4\times R/4$, total $4R$) carries current $V_{REF}/(4R)$ when unloaded, giving taps at $V_{REF}$, $\tfrac34 V_{REF}$, $\tfrac12 V_{REF}$, $\tfrac14 V_{REF}$ across the upper $R$ section and $\tfrac4{16}V_{REF}$, $\tfrac3{16}V_{REF}$, $\tfrac2{16}V_{REF}$, $\tfrac1{16}V_{REF}$ across the lower $R/4$ section (with the junction at $\tfrac14 V_{REF} = \tfrac4{16}V_{REF}$ shared by both decoders). From the switch labels in [Fig. 1],

$$
V_1=\frac{2A+B+1}{4}V_{REF}\in\left\{\tfrac14,\tfrac12,\tfrac34,1\right\}V_{REF},\qquad
V_2=\frac{4-2C-D}{16}V_{REF}\in\left\{\tfrac4{16},\tfrac3{16},\tfrac2{16},\tfrac1{16}\right\}V_{REF}.
$$

Taking their difference cancels the common $\tfrac{4}{16}V_{REF}$ offset and yields a binary-weighted 4-bit DAC voltage:

$$
V_{DAC}\equiv V_1-V_2=\frac{4(2A+B+1)-(4-2C-D)}{16}V_{REF}=\frac{8A+4B+2C+D}{16}V_{REF}.
$$

### Step 2 — What happens in one clock period

**Phase $\phi_1$ ($0$ to $T/2$):** The feedback switch closes, placing the op amp in unity-gain negative feedback so $v_X$ sits at virtual ground ($v_X(\phi_1)=0$ ideally; with input-referred offset $V_{OS}$ and open-loop gain $A_0$, $v_{out}=A_0(V_{OS}-v_X)=v_X$ gives $v_X(\phi_1)=\tfrac{A_0}{1+A_0}V_{OS}\approx V_{OS}$, storing the offset on the capacitors). Simultaneously, the left plate of the upper capacitor $C$ is grounded and node $V_T$ (left plate of the lower $C$) is connected to $V_1$. The total charge on the plates connected to $v_X$ at the end of $\phi_1$ is

$$
Q_{\phi_1}=C\bigl[v_X(\phi_1)-0\bigr]+C\bigl[v_X(\phi_1)-V_1\bigr].
$$

**Phase $\phi_2$ ($T/2$ to $T$):** The $\phi_1$ switches (including the feedback switch) open, leaving $v_X$ as a floating node and turning the op amp into an open-loop comparator. The $\phi_2$ switches connect the upper $C$'s left plate to $V_{Analog}$ and $V_T$ to $V_2$. By charge conservation at $v_X$ ($Q_{\phi_2}=Q_{\phi_1}$, neglecting parasitic capacitance at $v_X$),

$$
C\bigl[v_X(\phi_2)-V_{Analog}\bigr]+C\bigl[v_X(\phi_2)-V_2\bigr]=C\bigl[v_X(\phi_1)-0\bigr]+C\bigl[v_X(\phi_1)-V_1\bigr],
$$

which rearranges to

$$
\Delta v_X \equiv v_X(\phi_2)-v_X(\phi_1)=\frac{C\,V_{Analog}+C(V_2-V_1)}{2C}=\frac{V_{Analog}-(V_1-V_2)}{2}=\frac{V_{Analog}-V_{DAC}}{2}.
$$

With finite $A_0$ and offset $V_{OS}$, the effective differential comparator input during $\phi_2$ is $V_{OS}-v_X(\phi_2)=\frac{V_{OS}}{1+A_0}-\Delta v_X$, so the auto-zero suppresses the offset by $1+A_0$ (leaving a residual input-referred offset of $\frac{2V_{OS}}{1+A_0}$). Ideally, $v_X(\phi_2)=\frac{V_{Analog}-V_{DAC}}{2}$; because $v_X$ drives the inverting input ($-$) while the noninverting input ($+$) is grounded, the comparator output is **low** if $V_{Analog}>V_{DAC}$ ($v_X(\phi_2)>0$) and **high** if $V_{Analog}<V_{DAC}$ ($v_X(\phi_2)<0$). The SAR latches this decision at the end of $\phi_2$ and updates the trial code before the next $\phi_1$.

### Step 3 — Complete conversion, period by period

Each clock period $k\in\{1,2,3,4\}$ repeats the $\phi_1$ auto-zero/sampling phase on $[(k-1)T,\ (k-\tfrac12)T]$ and the $\phi_2$ comparison phase on $[(k-\tfrac12)T,\ kT]$ for the next bit, MSB first:

| Period | Trial code ($ABCD$) | Tap voltages $(V_1,\,V_2)$ | $V_{DAC}=V_1-V_2$ compared with $V_{Analog}$ | Decision at end of $\phi_2$ |
|---|---|---|---|---|
| 1 ($0$–$T$) | $1000$ | $\bigl(\tfrac{3}{4},\,\tfrac{1}{4}\bigr)V_{REF}$ | $\tfrac{1}{2}V_{REF}$ | keep $A=1$ if output low ($V_{Analog}>V_{DAC}$), else $A=0$ |
| 2 ($T$–$2T$) | $A\,1\,0\,0$ | $\bigl(\tfrac{2A+2}{4},\,\tfrac{1}{4}\bigr)V_{REF}$ | $A\tfrac{V_{REF}}{2}+\tfrac{V_{REF}}{4}$ | keep $B=1$ if output low, else $B=0$ |
| 3 ($2T$–$3T$) | $A\,B\,1\,0$ | $\bigl(\tfrac{2A+B+1}{4},\,\tfrac{2}{16}\bigr)V_{REF}$ | $A\tfrac{V_{REF}}{2}+B\tfrac{V_{REF}}{4}+\tfrac{V_{REF}}{8}$ | keep $C=1$ if output low, else $C=0$ |
| 4 ($3T$–$4T$) | $A\,B\,C\,1$ | $\bigl(\tfrac{2A+B+1}{4},\,\tfrac{3-2C}{16}\bigr)V_{REF}$ | $A\tfrac{V_{REF}}{2}+B\tfrac{V_{REF}}{4}+C\tfrac{V_{REF}}{8}+\tfrac{V_{REF}}{16}$ | keep $D=1$ if output low, else $D=0$ |

After four clock periods ($4T$), the SAR holds the complete 4-bit digital word $ABCD$ (an additional period may be used to transfer the result and reset the register). Because the upper capacitor is discharged to ground in every $\phi_1$ and $V_{Analog}$ is applied anew in every $\phi_2$, $V_{Analog}$ must remain constant over the full conversion interval $4T$—that is, it must be supplied by an external sample-and-hold circuit.

### Step 4 — Sources of error

- Amplifier/comparator: finite open-loop gain and resolution (the input difference is halved at $v_X$, so $\tfrac{1}{2}$ LSB $=V_{REF}/32$ at the input is only $V_{REF}/64$ at $v_X$), unity-gain stability in $\phi_1$, gain-bandwidth, slew rate, overload recovery from rail saturation at the end of $\phi_2$, and settling within the nonoverlapping phase duration ($<T/2$), plus comparator noise; input offset is largely cancelled by the $\phi_1$ auto-zero, leaving only the finite-gain residue ($\frac{2C+C_p}{C}\frac{V_{OS}}{1+A_0}$ referred to the input).
- Matching: resistor mismatch in the string (causing tap voltage errors / INL and DNL, including mismatch in the $R$ to $R/4$ ratio between the coarse and fine decoders), and mismatch between the two capacitors ($C_1\ne C_2$), which shifts the comparison threshold to $V_{Analog}=(C_2/C_1)V_{DAC}$ and produces a gain error between $V_{Analog}$ and $V_{DAC}$.
- Switches: on-resistance $R_{on}$ combined with tap Thévenin resistance and capacitance (limiting RC settling within $<T/2$), plus charge injection and clock feedthrough, especially from the $\phi_1$ feedback switch opening onto the high-impedance floating node $v_X$.
- Parasitic capacitances: parasitic capacitance $C_p$ at $v_X$ attenuates the comparator input to $\Delta v_X=\frac{C}{2C+C_p}(V_{Analog}-V_{DAC})$ (making finite-gain and resolution errors worse); bottom-plate parasitics load the resistor-string taps and $V_{Analog}$ source, slowing settling.
- Reference: accuracy, stability/drift, and transient loading of $V_{REF}$ and the resistor string by the switched capacitors.
- Input and noise: $kT/C$ sampling noise, thermal noise of the resistor string and comparator, and any variation of $V_{Analog}$ during the $4T$ conversion if no sample-and-hold is used (as well as clock overlap if $\phi_1$ and $\phi_2$ are not strictly nonoverlapping).
