# Detailed solution - G046

### Step 1 — Identify the shared voltages

In Fig. 1 the input connects to both gates, the upper node connects to both drains, and the lower node connects to both sources. Use the same body bias for both devices. If each body is tied to its source, $V_{SB}=0$ for both. Thus $V_{GS}$, $V_{DS}$ and $V_{SB}$ are the same for the pair. The devices also share the length $L$ and the process transconductance parameter $k'$. Their threshold voltage $V_t$ is the same, including any shift due to the common $V_{SB}$.

### Step 2 — Find the current per unit width

Use the long-channel square-law model, with zero cutoff current and channel-length modulation neglected ($\lambda=0$). Write the equations for an NMOS with $V_{DS}\ge 0$. For PMOS use source-to-gate and source-to-drain voltages and current and threshold magnitudes. For device $k$ of width $W_k$ ($k=1,2$), the model gives

$$
I_{Dk}=\frac{k'W_k}{L}
\begin{cases}
0, & V_{GS}\le V_t \quad \text{(cutoff)},\\[4pt]
(V_{GS}-V_t)V_{DS}-\dfrac{V_{DS}^2}{2},
& V_{GS}>V_t,\quad 0\le V_{DS}<V_{GS}-V_t \quad \text{(triode)},\\[8pt]
\dfrac{(V_{GS}-V_t)^2}{2},
& V_{GS}>V_t,\quad V_{DS}\ge V_{GS}-V_t \quad \text{(saturation)}.
\end{cases}
$$

First compare $V_{GS}$ with $V_t$ to check whether the device is on. If it is on, compare $V_{DS}$ with $V_{GS}-V_t$ to distinguish triode from saturation. At $V_{DS}=V_{GS}-V_t>0$, substitution into the triode expression gives $(V_{GS}-V_t)^2/2$ inside the brackets, the same value as in saturation. Both comparisons use only shared quantities, so the two devices always select the same branch.

After factoring out $W_k$, the remaining expression is the current per unit width $f(V_{GS},V_{DS},V_{SB})$. Since $k'$, $L$ and the bias-dependent threshold are common, $I_{Dk}=W_k f$ with the same $f$ for both devices.

### Step 3 — Sum the drain currents

Apply Kirchhoff's current law at the common drain node. The current into the pair is

$$
I_D=I_{D1}+I_{D2}=W_1 f+W_2 f=(W_1+W_2)f.
$$

A single transistor at those same terminal voltages, with length $L$ and width $W_1+W_2$, has this current in each region. The same sum applies if the saturation current includes the factor $1+\lambda V_{DS}$ with common $\lambda$, since that factor is shared. The usual weak-inversion model also gives the same sum, since its current is proportional to $W/L$ at fixed terminal voltages.

### Step 4 — Small-signal parameters and capacitances

The current equality also gives equality of its voltage derivatives where they exist. For example, differentiating with respect to $V_{GS}$ with $V_{DS}$ and $V_{SB}$ fixed gives $g_{m,\mathrm{eq}}=g_{m1}+g_{m2}$. The body transconductance $g_{mb}$ and output conductance $1/r_o$ add by the same argument, using the body and drain voltages, respectively. To first order, the channel-related gate capacitance scales with the gate area $WL$ and the gate overlap capacitance scales with $W$. Both therefore add as for the single wider device in this approximation, which neglects narrow-width edge effects.
