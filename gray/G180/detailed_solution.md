# Detailed solution - G180

Compare how the transconductance of one differential pair depends on its tail current in bipolar and strong-inversion MOS technologies. In both versions, the steering branch ($Q_5$ / $M_5$) and the 1:1 current mirror ($Q_7$–$Q_6$ / $M_7$–$M_6$, with matched degeneration resistors $R_7 = R_6$) keep the total tail current $I = I_p + I_n$ constant, and merely shift how $I$ splits between the p-type pair ($I_p$) and the n-type pair ($I_n$) as $V_{IC}$ moves through the transition region. Under pure differential input excitation ($v_{i+} = +v_{id}/2$, $v_{i-} = -v_{id}/2$), symmetry keeps the common emitter/source node of the p-type pair and the steering device at AC ground, so no differential signal enters the steering path, and the folded-cascode load adds the two pairs' signal currents constructively.

### Step 1 — Bipolar: transconductance proportional to current

For a bipolar differential pair with tail current $I_{\text{pair}}$ and negligible base current ($\alpha \approx 1$), each transistor carries $I_C = I_{\text{pair}}/2$, giving single-device transconductance $g_m = I_C/V_T = I_{\text{pair}}/(2V_T)$. Each branch delivers $\pm \tfrac{1}{2}g_m v_{id}$, so the pair's differential transconductance (differential output current $i_{od} = i_{o+} - i_{o-}$ per unit $v_{id}$, equivalently the half-circuit transconductance) is $G_m = g_m = I_{\text{pair}}/(2V_T)$, which is linear in the tail current and independent of device geometry or carrier mobility. Summing both pairs,

$$
G_{m,\text{tot}} = g_{mp} + g_{mn} = \frac{I_p}{2V_T} + \frac{I_n}{2V_T} = \frac{I_p + I_n}{2V_T} = \frac{I}{2V_T},
$$

which is independent of the current split and therefore independent of $V_{IC}$.

### Step 2 — MOS in strong inversion: transconductance proportional to $\sqrt{I}$

In strong inversion (square-law model, neglecting channel-length modulation), a MOSFET's drain current is

$$
I_D = \frac{1}{2}k'\frac{W}{L}V_{ov}^2,
$$

where $k' = \mu C_{ox}$ is the process transconductance parameter and $V_{ov} = |V_{GS} - V_t|$ is the overdrive voltage. At $I_D = I_{\text{pair}}/2$, each transistor has

$$
g_m = \sqrt{2k'\frac{W}{L}I_D} = \sqrt{k'\frac{W}{L}I_{\text{pair}}},
$$

so each pair's transconductance $G_m = g_m$ grows only as the square root of its tail current. Letting $K_p = k'_p(W/L)_p$ and $K_n = k'_n(W/L)_n$, the combined stage transconductance is

$$
G_{m,\text{tot}} = \sqrt{K_p I_p} + \sqrt{K_n I_n}, \qquad I_p + I_n = I.
$$

Even when the two pairs are sized for equal transconductance parameters, $K_p = K_n = k'(W/L)$,

$$
G_{m,\text{tot}}(I_p) = \sqrt{k'(W/L)}\,\bigl(\sqrt{I_p} + \sqrt{I - I_p}\bigr).
$$

Because $\sqrt{\,\cdot\,}$ is strictly concave,

$$
\frac{d^2 G_{m,\text{tot}}}{dI_p^2} = -\frac{1}{4}\sqrt{k'(W/L)}\left(I_p^{-3/2} + (I - I_p)^{-3/2}\right) < 0 \qquad (0 < I_p < I),
$$

so $\sqrt{I_p} + \sqrt{I_n}$ is not constant along $I_p + I_n = I$; setting $dG_{m,\text{tot}}/dI_p = 0$ gives its unique maximum at $I_p = I_n = I/2$. Denoting the steering gate bias of $M_5$ by $V_{G5}$ (which replaces the bipolar 0.8-V base bias of $Q_5$ and depends on the MOS bias network $M_{12}$, $M_8$, and $R_8$):

| Operating condition | Current split | $G_{m,\text{tot}}$ (equal $k'(W/L)$) |
|---|---|---|
| $V_{IC}$ well below $V_{G5}$ (p pair only) | $I_p = I$, $I_n = 0$ | $\sqrt{k'(W/L)I}$ |
| middle of the transition | $I_p = I_n = I/2$ | $2\sqrt{k'(W/L)(I/2)} = \sqrt{2}\,\sqrt{k'(W/L)I}$ |
| $V_{IC}$ well above $V_{G5}$ (n pair only) | $I_p = 0$, $I_n = I$ | $\sqrt{k'(W/L)I}$ |

### Step 3 — Why the revised transconductance depends on $V_{IC}$

The split of the constant tail current $I$ between the two pairs is controlled by $V_{IC}$, and in the strong-inversion MOS version $G_{m,\text{tot}}$ depends directly on that split. For matched $k'(W/L)$, $G_{m,\text{tot}}$ is constant only far from the transition region and rises by a factor of up to $\sqrt{2}$ (about 41% higher) where both pairs share the current equally. The op amp's open-loop gain and unity-gain frequency vary accordingly with $V_{IC}$.

If the n- and p-channel pairs do not have equal $k'(W/L)$ (for example, because $\mu_n \neq \mu_p$ and the widths are not scaled to compensate), then $G_{m,\text{tot}}$ also differs between the two ends of the $V_{IC}$ range ($\sqrt{K_p I}$ at low $V_{IC}$ versus $\sqrt{K_n I}$ at high $V_{IC}$) and still peaks inside the transition at $I_p/I = K_p/(K_p + K_n)$ with $G_{m,\max} = \sqrt{(K_p + K_n)I}$. Thus the bipolar circuit's constant-$G_m$ property relies fundamentally on the linear $g_m$–$I$ relation, which MOS devices exhibit only in weak inversion ($g_m \propto I$).
