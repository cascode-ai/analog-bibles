# Detailed solution - A027

With the same gate oxide, the unit-area oxide capacitance $C_{ox} = \varepsilon_{ox}/t_{ox}$ is identical for both devices, so the performance differences arise directly from carrier mobility. Express the transconductance parameter and intrinsic speed metrics in terms of $\mu$, and evaluate the ratio $\mu_n/\mu_p$.

### Step 1 — Transconductance parameter $K'$

In the square-law MOS model, the transconductance parameter is $K' = \mu C_{ox}$. With equal $C_{ox}$,

$$
\frac{K'_N}{K'_P} = \frac{\mu_n C_{ox}}{\mu_p C_{ox}} = \frac{\mu_n}{\mu_p} = \frac{500\ \mathrm{cm^2/(V\cdot s)}}{200\ \mathrm{cm^2/(V\cdot s)}} = 2.5 .
$$

Defining the overdrive voltage magnitude $V_{ov} = |V_{GS} - V_T|$, the saturation drain current and transconductance are $I_D = \tfrac12 K'(W/L)V_{ov}^2$ and $g_m = K'(W/L)V_{ov} = \sqrt{2K'(W/L)I_D}$. Consequently:

- for the same $W/L$ and $V_{ov}$, the NMOS carries $2.5$ times the drain current and provides $2.5$ times the transconductance $g_m$;
- for the same $W/L$ and bias current $I_D$, the NMOS provides $\sqrt{2.5} \approx 1.58$ times the transconductance $g_m$;
- to match the NMOS drain current or $g_m$ at the same $L$ and $V_{ov}$, the PMOS requires $2.5$ times the channel width $W$.

### Step 2 — Intrinsic speed ($\tau$ and $f_T$)

A carrier crossing a channel of length $L$ at drift speed $v_d = \mu E$ under an average lateral electric field $E \approx V_{ov}/L$ has a channel transit time

$$
\tau = \frac{L}{v_d} \approx \frac{L^2}{\mu V_{ov}} .
$$

Equivalently, using the saturation gate–source capacitance $C_{gs} \approx \tfrac23 WLC_{ox}$, the unity-current-gain transition frequency is

$$
f_T = \frac{g_m}{2\pi C_{gs}} = \frac{\mu C_{ox}(W/L)V_{ov}}{2\pi \cdot \tfrac23 WLC_{ox}} = \frac{3\mu V_{ov}}{4\pi L^2}.
$$

Both speed metrics scale linearly with $\mu$: for equal $L$ and $V_{ov}$, $\tau_N/\tau_P = \mu_p/\mu_n = 0.4$ and $f_{T,N}/f_{T,P} = \mu_n/\mu_p = 2.5$, so the n-channel transistor is intrinsically $2.5$ times faster. (At equal $W$, $L$, and bias current $I_D$, $C_{gs}$ is the same while $g_{m,N}/g_{m,P} = \sqrt{2.5}$, so $f_{T,N}/f_{T,P} = \sqrt{2.5} \approx 1.58$.)

### Step 3 — Circuit-level consequence

When a PMOS transistor is sized $2.5$ times wider to match the current drive or $g_m$ of an NMOS transistor (or reduce its on-resistance $R_{on} \propto 1/[\mu C_{ox}(W/L)V_{ov}]$ to the same value), its gate capacitance, source/drain junction capacitances, and layout area all increase by roughly a factor of $2.5$. That extra parasitic capacitance loads both the driving stage and the output node, further reducing circuit bandwidth and increasing switching delay ($RC$). Designers therefore prefer n-channel devices for high-speed signal paths and transconductance stages, using p-channel devices where circuit topology requires complementary pull-up, active loads, or level shifting.
