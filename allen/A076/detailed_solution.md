# Detailed solution - A076

The $\phi_1$ pulse must stay high long enough for $C_1$ to settle to the $2.0\ \mathrm{V}$ source voltage. Express the settling time through the ON resistance of M1 and the capacitance $C_1$, then examine how each proposed change affects both the feedthrough and the required pulse width.

### Step 1 — What sets the minimum pulse width

While $\phi_1$ is high ($5\ \mathrm{V}$) and $C_1$ charges toward $2.0\ \mathrm{V}$, M1 operates in the nonsaturation (triode) region ($v_{GS} - V_T > v_{DS}$). Near the end of charging ($v_{out} \to 2.0\ \mathrm{V}$, $v_{DS} \to 0$, $V_{GS} = 5\ \mathrm{V} - 2.0\ \mathrm{V} = 3.0\ \mathrm{V}$, with $V_T$ including body effect at $V_{SB} = 2.0\ \mathrm{V}$), its worst-case ON resistance is

$$
r_{ON}=\frac{1}{K'(W/L)(V_{GS}-V_T)}=\frac{L}{K'W(V_{GS}-V_T)},
$$

where $K' = \mu_n C_{ox}$ is the transconductance parameter and $W/L$ is the aspect ratio of M1. $C_1$ charges with time constant $\tau = r_{ON}C_1$. Settling to a given relative error $\varepsilon$ requires a fixed number of time constants, $t = \tau\ln(1/\varepsilon)$ (e.g., $\approx 4.6\tau$ for $\varepsilon = 1\%$, i.e., 99% settling). Even in the exact large-signal charging equation $C_1\,\mathrm{d}v_{out}/\mathrm{d}t = K'(W/L)\,g(v_{out})$, the transient time scales identically with $C_1 L / W$. Thus the minimum high time of $\phi_1$ scales as

$$
t_{\phi_1}\propto r_{ON}C_1\propto\frac{C_1L}{W}.
$$

### Step 2 — Effect of the two changes

For a MOS switch already kept at minimum channel length $L = L_{\min}$, reducing the size of M1 means reducing its width $W$. The charge feedthrough error on $C_1$ shrinks as the switch overlap and channel charges ($W\cdot\mathrm{CGDO}$ and $WLC_{ox}$) decrease or as the hold capacitance $C_1$ increases: in the fast-edge limit it scales roughly as $(W\cdot\mathrm{CGDO}+WLC_{ox}/2)/C_1$, while in the slow-edge regime the turn-off channel term scales as $\sqrt{W/C_1}$ and the off-state overlap term still scales as $(W\cdot\mathrm{CGDO})/C_1$. In either regime, the two remedies affect the required pulse width as follows:

| Change | Feedthrough | $r_{ON}$ or $C_1$ | Required $\phi_1$ width |
|---|---|---|---|
| Smaller M1 (smaller $W$ at fixed $L_{\min}$) | smaller (less overlap and channel charge) | $r_{ON}\propto 1/W$ rises | longer |
| Larger $C_1$ | smaller (same charge on a larger capacitor) | $\tau\propto C_1$ rises | longer |

For example, halving $W$ or doubling $C_1$ doubles $\tau$ and therefore doubles the required high time of $\phi_1$. (Increasing $L$ also raises $r_{ON}$, but it enlarges M1 and adds channel charge $WLC_{ox}$, so it worsens rather than reduces feedthrough; conversely, switches are already kept at $L_{\min}$ because reducing $L$ lowers both $r_{ON}$ and channel charge.)

### Step 3 — Conclusion

Both changes require a wider (longer) $\phi_1$ pulse, because both increase the charging time constant $\tau = r_{ON}C_1$ that the high phase of the pulse must cover. The reduction in charge feedthrough is bought with speed: the maximum clock rate of the switched circuit decreases as the required pulse width grows.
