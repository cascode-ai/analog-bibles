# Detailed solution - A281

M10 is an n-channel transistor used as the nulling resistor in series with $C_c$. Its gate is tied to $V_{DD}$, its bulk is tied to $V_{SS}$, and its source and drain sit at the output node voltage $v_{\text{out}}$, so both its gate drive and its threshold voltage (through the body effect) vary with $v_{\text{out}}$. We first determine M10's operating point and cutoff voltage as a function of $v_{\text{out}}$, compare its on-resistance with the second-stage transconductance $1/g_{m6}$, explain how the compensation breaks down near $+1.5\text{ V}$, and then establish physically valid circuit fixes.

### Step 1 — Bias and body effect of M10

Because M10 is in series with the compensation capacitor $C_c$, it carries zero dc current. While conducting in the deep-triode region it has $V_{DS10} = 0$, so both its source and drain (node 17 and node 7) sit at the dc/low-frequency output voltage $v_{\text{out}}$. With $V_{G10} = V_{DD} = 2.5\text{ V}$ and $V_{B10} = V_{SS} = -2.5\text{ V}$,

$$
V_{GS10} = V_{DD} - v_{\text{out}} = 2.5\text{ V} - v_{\text{out}}, \qquad V_{SB10} = v_{\text{out}} - V_{SS} = v_{\text{out}} + 2.5\text{ V}.
$$

Including the body effect ($\gamma_N = 0.35\ \mathrm{V^{1/2}}$, $2|\phi_F| = 0.5\text{ V}$, $V_{TN} = 0.7\text{ V}$), the threshold voltage of M10 is

$$
V_{T10} = V_{TN} + \gamma_N\!\left(\sqrt{2|\phi_F| + V_{SB10}} - \sqrt{2|\phi_F|}\right)
= 0.7 + 0.35\!\left(\sqrt{0.5 + v_{\text{out}} + 2.5} - \sqrt{0.5}\right)\text{ V}.
$$

As $v_{\text{out}}$ rises, $V_{GS10}$ falls linearly while $V_{T10}$ rises due to the body effect, rapidly shrinking the overdrive voltage $V_{GS10} - V_{T10}$.

### Step 2 — On-resistance of M10 and comparison with $1/g_{m6}$

In the deep-triode region ($V_{DS10} \approx 0$), the small-signal channel resistance of M10 with $(W/L)_{10} = 1/1 = 1$ and $K'_N = 28\ \mu\mathrm{A/V^2}$ is

$$
R_{10} = \frac{1}{K'_N (W/L)_{10}(V_{GS10} - V_{T10})}.
$$

Evaluating $V_{GS10}$, $V_{T10}$, and $R_{10}$ across the $\pm 1.5\text{ V}$ swing gives:

| $v_{\text{out}}$ (V) | $V_{GS10}$ (V) | $V_{SB10}$ (V) | $V_{T10}$ (V) | $R_{10}$ |
| ---: | ---: | ---: | ---: | ---: |
| $-1.5$ | $4.00$ | $1.00$ | $0.88$ | $11.5\text{ k}\Omega$ |
| $0$ | $2.50$ | $2.50$ | $1.06$ | $24.8\text{ k}\Omega$ |
| $1.0$ | $1.50$ | $3.50$ | $1.15$ | $103\text{ k}\Omega$ |
| $1.32$ | $1.18$ | $3.82$ | $1.18$ | cutoff ($\to \infty$) |
| $1.5$ | $1.00$ | $4.00$ | $1.19$ | off |

Solving $V_{GS10} = V_{T10}$, i.e., $2.5 - v_{\text{out}} = 0.7 + 0.35(\sqrt{3.0 + v_{\text{out}}} - \sqrt{0.5})$, yields the turn-off voltage $v_{\text{out}} \approx 1.32\text{ V}$ (where $V_{T10} = V_{GS10} \approx 1.18\text{ V}$). At $v_{\text{out}} = 1.5\text{ V}$, $V_{GS10} = 1.0\text{ V} < V_{T10} \approx 1.19\text{ V}$, so M10 is firmly cut off.

To put $R_{10}$ in scale with the second stage (M6–M7) and find the quiescent voltage at node 4, solve the diode-connected bias string M9 ($W/L = 10/1$, PMOS, $V_{BS9} = 0$) and M8 ($W/L = 1/5$, NMOS, $V_{SB8} = 0$). Neglecting channel-length modulation ($\lambda = 0$) for a first-order estimate, $I_9 = I_8$ gives

$$
\frac{V_{GS8} - V_{TN}}{V_{SG9} - |V_{TP}|}
= \sqrt{\frac{K'_P (W/L)_9}{K'_N (W/L)_8}}
= \sqrt{\frac{8 \times 10}{28 \times (1/5)}} \approx 3.780,
$$

together with $(V_{GS8} - 0.7) + (V_{SG9} - 0.7) = V_{DD} - V_{SS} - 1.4 = 3.6\text{ V}$. Hence $V_{SG9} - 0.7 \approx 0.753\text{ V}$ ($V_{SG9} \approx 1.45\text{ V}$, $V_6 \approx 1.05\text{ V}$) and

$$
I_8 = I_9 = \frac{1}{2}K'_P\left(\frac{W}{L}\right)_9 (V_{SG9} - |V_{TP}|)^2
\approx \frac{1}{2}(8\ \mu\mathrm{A/V^2})(10)(0.753\text{ V})^2 \approx 22.7\ \mu\text{A}.
$$

M7 ($16/1$) mirrors M9 ($10/1$) to supply $I_7 = (16/10)I_9 \approx 36.3\ \mu\text{A}$. At dc balance $I_6 = I_7 \approx 36.3\ \mu\text{A}$ with $(W/L)_6 = 20/1$, so

$$
g_{m6} = \sqrt{2 K'_N (W/L)_6 I_6}
= \sqrt{2(28\ \mu\mathrm{A/V^2})(20)(36.3\ \mu\text{A})} \approx 202\ \mu\text{S}
\implies \frac{1}{g_{m6}} \approx 5.0\text{ k}\Omega,
$$
$$
V_{GS6} = V_{TN} + \sqrt{\frac{2 I_6}{K'_N (W/L)_6}} \approx 0.7 + 0.36 = 1.06\text{ V},
\qquad V_4 = V_{SS} + V_{GS6} \approx -1.44\text{ V}.
$$

(Including $\lambda_N = \lambda_P = 0.01\ \mathrm{V^{-1}}$ at $v_{\text{out}} = 0\text{ V}$ shifts these slightly to $I_8 \approx 23.4\ \mu\text{A}$, $I_7 \approx 37.8\ \mu\text{A}$, $1/g_{m6} \approx 4.8\text{ k}\Omega$, and $V_4 \approx -1.44\text{ V}$, leaving all conclusions unchanged.)

### Step 3 — Cause of the oscillation

With a nulling resistor $R_{10}$ in series with $C_c$, the transmission zero of the two-stage op amp is

$$
z_1 = \frac{1}{C_c\!\left(\frac{1}{g_{m6}} - R_{10}\right)} = -\frac{1}{C_c\!\left(R_{10} - \frac{1}{g_{m6}}\right)}.
$$

Because $R_{10} \ge 11.5\text{ k}\Omega > 1/g_{m6} \approx 5.0\text{ k}\Omega$ over the entire $\pm 1.5\text{ V}$ swing, $z_1$ is already in the **left half-plane (LHP)**—not the RHP. On the negative half-cycle ($v_{\text{out}} \le 0$), $R_{10}$ stays modest ($11.5\text{–}24.8\text{ k}\Omega$), placing $z_1$ usefully in the LHP while keeping strong Miller pole splitting, so the op amp is well stabilized.

In the unity-gain follower ($\beta = 1$, the most demanding feedback condition for stability), as $v_{\text{out}}$ swings above $+1.0\text{ V}$ toward $+1.5\text{ V}$:

- As $R_{10}$ climbs rapidly from $103\text{ k}\Omega$ at $1.0\text{ V}$ toward $\infty$ at $1.32\text{ V}$, the LHP zero $z_1 \approx -1/(R_{10} C_c)$ shifts down toward low frequency (extending the unity-gain frequency) while the high-frequency third pole $p_3 \approx -1/[R_{10}(C_I \| C_{II})]$ moves down sharply toward the second pole $p_2$, progressively undoing Miller pole splitting and collapsing the phase margin.
- Above $v_{\text{out}} \approx 1.32\text{ V}$, M10 is **cut off** ($R_{10} \to \infty$), disconnecting $C_c$ from the output node. The op amp then behaves as an uncompensated two-stage amplifier with two comparable high-impedance poles, so the unity-gain loop has near-zero (or negative, with parasitics) phase margin and rings across the positive peak of the $\pm 1.5\text{ V}$ sinusoid, exactly matching the observed waveform.

### Step 4 — Fixes

- **Move M10 to the node-4 side of $C_c$ (between node 4 and $C_c$):** Node 4 is the gate of M6 and stays nearly fixed at $V_4 = V_{SS} + V_{GS6} \approx -1.44\text{ V}$ (varying by only about $10\text{ mV}$ across the $\pm 1.5\text{ V}$ output swing). With M10's gate still at $V_{DD} = 2.5\text{ V}$ and bulk at $V_{SS} = -2.5\text{ V}$,
  $$V_{GS10} \approx 2.5 - (-1.44) = 3.94\text{ V}, \qquad V_{SB10} \approx 1.06\text{ V}, \qquad V_{T10} \approx 0.89\text{ V},$$
  giving a nearly constant $R_{10} \approx 11.7\text{ k}\Omega$ across the full swing and keeping the op amp unconditionally stable. Once M10 is moved to node 4, its gate can further be driven by a replica/tracking bias circuit referenced to $V_4$ so that $R_{10}$ accurately tracks $1/g_{m6}$ (or slightly larger to place $z_1$ in the LHP) over process, supply, and temperature. *(Note: a conventional $V_{DD}$-powered tracking bias circuit cannot rescue M10 if M10 remains at node 7, because its gate is already at the highest supply rail $V_{DD} = 2.5\text{ V}$ and $V_{DD} - 1.5\text{ V} = 1.0\text{ V} < V_{T10} \approx 1.19\text{ V}$.)*
- **Add a parallel PMOS transistor across M10 (CMOS transmission gate):** Place a p-channel transistor in parallel with M10 on the output side, with its gate tied to $V_{SS} = -2.5\text{ V}$ and its bulk tied to $V_{DD} = 2.5\text{ V}$. With $\gamma_P = 0.9\ \mathrm{V^{1/2}}$, the PMOS conducts for $v_{\text{out}} > -0.70\text{ V}$; at $v_{\text{out}} = +1.5\text{ V}$, $V_{SG,P} = 4.0\text{ V}$ and $|V_{TP}| = 0.7 + 0.9(\sqrt{1.5} - \sqrt{0.5}) \approx 1.17\text{ V}$. Because the PMOS conduction range ($v_{\text{out}} > -0.70\text{ V}$) overlaps the NMOS range ($v_{\text{out}} < +1.32\text{ V}$), the parallel pair stays on throughout the $\pm 1.5\text{ V}$ swing (sizing $(W/L)_P \approx (K'_N/K'_P)(W/L)_N = 3.5/1$ keeps the equivalent resistance within $11.5\text{–}15.9\text{ k}\Omega$).
- **Replace M10 with a passive resistor $R_z$:** A polysilicon or diffused resistor of order $1/g_{m6}$ (or somewhat larger for LHP zero placement) does not depend on $v_{\text{out}}$ and cannot cut off.
