# Detailed solution - A397

To compare fairly against an open-loop comparator with the same core gain $A$ and frequency response, first derive the transfer relation of the switched-capacitor comparator in [Fig. 1]. Charge conservation at the inverting input between $\phi_1$ and $\phi_2$ quantifies both the offset reduction and the attenuation caused by $C_p$; the remaining advantages and disadvantages follow directly from the clocked, feedback-switched operation.

### Step 1 — Phase $\phi_1$: autozeroing and offset storage

Modeling the comparator in its linear region as $V_{out} = A(V_{OS} - v_-)$, closing the $\phi_1$ feedback switch places it in unity-gain negative feedback, $V_{out}(\phi_1) = v_-(\phi_1)$ (assuming unity-gain stability and negligible DC input current). Solving $v_-(\phi_1) = A\bigl[V_{OS} - v_-(\phi_1)\bigr]$ gives the settled inverting-node voltage:

$$
v_-(\phi_1) = \frac{A}{1+A}V_{OS}.
$$

Simultaneously, the $\phi_1$ input switch connects the left plate of $C$ to $V_1$, so the voltage across $C$ (with the polarity shown in [Fig. 1]) is $V_C(\phi_1) = V_1 - v_-(\phi_1) = V_1 - \frac{A}{1+A}V_{OS}$, while $C_p$ is charged to $v_-(\phi_1)$. Thus the offset voltage is stored on both $C$ and $C_p$ together with the sampled input $V_1$.

### Step 2 — Phase $\phi_2$: open-loop comparison

During $\phi_2$, both $\phi_1$ switches open and the $\phi_2$ switch connects the left plate of $C$ to $V_2$. Under ideal switching, the inverting node is floating and its total charge is conserved from the end of $\phi_1$ to $\phi_2$:

$$
C\bigl[v_-(\phi_2) - V_2\bigr] + C_p\,v_-(\phi_2) = C\bigl[v_-(\phi_1) - V_1\bigr] + C_p\,v_-(\phi_1).
$$

Solving for $v_-(\phi_2)$ shows that the input step $V_2 - V_1$ couples through the capacitive divider formed by $C$ and $C_p$, while $v_-(\phi_1)$ is preserved without attenuation:

$$
v_-(\phi_2) = v_-(\phi_1) + \frac{C}{C+C_p}(V_2 - V_1)
= \frac{A}{1+A}V_{OS} + \frac{C}{C+C_p}(V_2 - V_1).
$$

Because the comparator now operates open loop, its linear-region output is

$$
V_{out}(\phi_2) = A\bigl[V_{OS} - v_-(\phi_2)\bigr]
= \frac{A}{1+A}V_{OS} - A\frac{C}{C+C_p}(V_2 - V_1).
$$

Sanity check: when $V_2 = V_1$, nothing moves at the left plate of $C$, so $V_{out}(\phi_2) = \frac{A}{1+A}V_{OS} = V_{out}(\phi_1)$ (instead of the open-loop value $A V_{OS}$).
- Referred to the **comparator's internal input** (dividing the $V_2 = V_1$ output by $A$), the residual offset is $V_{OS}/(1+A)$, reduced by $1+A$.
- Referred to the **external differential input** $V_2 - V_1$ (the trip point where $V_{out}(\phi_2) = 0$), the residual offset is

$$
(V_2 - V_1)\Big|_{V_{out}=0} = \frac{C+C_p}{C}\frac{V_{OS}}{1+A},
$$

while the effective open-loop gain from $V_2 - V_1$ to $V_{out}$ is reduced to $A_{\mathrm{eff}} = A\frac{C}{C+C_p}$. For $A \gg 1$, the finite-gain residual offset becomes negligible and $V_{out}(\phi_2) \approx -A\frac{C}{C+C_p}(V_2 - V_1)$.

### Step 3 — Advantages over an open-loop comparator

- **Offset cancellation (autozeroing).** From Step 2, the finite-gain input-referred offset drops from $V_{OS}$ to $V_{OS}/(1+A)$ at the comparator input (or $\frac{C+C_p}{C}\frac{V_{OS}}{1+A}$ referred to $V_2 - V_1$). Low-frequency ($1/f$) noise and thermal/supply drift that vary slowly compared with the clock period are suppressed by the same correlated double-sampling action.
- **Relaxed input common-mode range (ICMR).** The external noninverting terminal stays grounded (so the comparator's $+$ input stays fixed at $V_{OS}$), and the inverting node stays near $v_- \approx V_{OS}$ during $\phi_1$ and near the comparison threshold ($V_2 \approx V_1$) during $\phi_2$. Because $V_1$ and $V_2$ are AC-coupled through $C$, their common-mode level can span a range far wider than the amplifier core's own ICMR (limited mainly by the input switches).
- **Single-ended core and built-in sample-and-hold.** Because the $+$ input is held at a fixed reference (ground), two signals (or a signal and a reference) can be compared using a simple single-ended inverting amplifier (such as a CMOS inverter) instead of a differential input stage. In addition, $V_1$ is naturally sampled onto $C$ at the end of $\phi_1$ and held during $\phi_2$ for comparison against $V_2$.

### Step 4 — Disadvantages

- **Discrete-time operation and speed penalty.** Switches and a two-phase nonoverlapping clock ($\phi_1, \phi_2$) are required, so comparisons occur only in discrete time. Part of every clock period must be allocated to autozeroing ($\phi_1$) plus nonoverlap dead time, limiting the maximum comparison rate compared with a continuous-time open-loop comparator of the same bandwidth.
- **Switch charge injection, clock feedthrough, and $kT/C$ noise.** When the $\phi_1$ feedback switch opens, channel charge injection and clock feedthrough dump an error charge $\Delta Q$ onto the floating inverting node, shifting $v_-(\phi_2)$ by $\Delta Q/(C+C_p)$ (equivalently an input-referred offset of $-\Delta Q/C$ at $V_2 - V_1$). This switch-induced residual offset typically sets the practical accuracy floor rather than $V_{OS}/(1+A)$. Sampling onto $C$ and $C_p$ also aliases broadband switch thermal noise, adding $kT/C$ noise.
- **Unity-gain stability requirement.** During $\phi_1$, the comparator operates in unity-gain negative feedback and must therefore be stable at unity loop gain. An uncompensated high-speed open-loop comparator with the same frequency response may oscillate or ring excessively in $\phi_1$; compensating it for unity-gain stability reduces its bandwidth and slows down comparison.
- **Parasitic attenuation, area, settling time, and dynamic input loading.** The parasitic capacitance $C_p$ attenuates the signal and effective gain by $\frac{C}{C+C_p}$ (and enlarges the $(V_2 - V_1)$-referred residual offset by $\frac{C+C_p}{C}$), forcing $C \gg C_p$. Adding $C$, the switches, and the clock generator increases area and introduces $RC$ settling time in both phases, while switching $C$ between $V_1$ and $V_2$ draws transient charging current from the input sources (finite dynamic input impedance).

In short, compared with an open-loop comparator of the same gain and frequency response, the switched-capacitor comparator trades continuous-time operation, speed, simplicity, and switch-error immunity for strong offset cancellation, wide input common-mode range, and single-ended sampled comparison.
