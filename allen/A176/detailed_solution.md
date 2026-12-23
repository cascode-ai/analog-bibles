# Detailed solution - A176

To compare the static power dissipation of the six cascode amplifiers in [Fig. 1], evaluate $P = V_{DD}I_{DD}$ for each circuit, where $I_{DD}$ is the total dc current drawn from the common supply rail $V_{DD}$. Because MOSFET gates carry zero dc current (none of $V_{BP1}$, $V_{BP2}$, $V_{BN2}$, $V_{BN1}$, or $v_{\text{IN}}$ draws dc current) and the output node $v_{\text{OUT}}$ is open-circuited at dc, every circuit's static power is determined solely by its supply current $I_{DD}$, which we find by inspecting the dc branches and applying KCL.

### Step 1 — Supply current of each circuit

Every current-source (or current-sink) transistor and every cascode transistor carries the same bias current $I$. Tracing the dc paths between $V_{DD}$ and ground in [Fig. 1]:

- **Circuit 1:** One vertical branch from $V_{DD}$ to ground: p-channel current source ($V_{BP1}$) → $v_{\text{OUT}}$ → n-channel cascode ($V_{BN2}$) → n-channel input ($v_{\text{IN}}$). All three devices are in series, so $I_{DD,1} = I$.
- **Circuit 2:** One vertical branch from $V_{DD}$ to ground: p-channel input ($v_{\text{IN}}$) → p-channel cascode ($V_{BP2}$) → $v_{\text{OUT}}$ → n-channel current sink ($V_{BN1}$). All three devices are in series, so $I_{DD,2} = I$.
- **Circuit 3:** One vertical branch from $V_{DD}$ to ground: p-channel current source ($V_{BP1}$) → p-channel cascode ($V_{BP2}$) → $v_{\text{OUT}}$ → n-channel cascode ($V_{BN2}$) → n-channel input ($v_{\text{IN}}$). All four devices are in series, so $I_{DD,3} = I$.
- **Circuit 4:** One vertical branch from $V_{DD}$ to ground: p-channel input ($v_{\text{IN}}$) → p-channel cascode ($V_{BP2}$) → $v_{\text{OUT}}$ → n-channel cascode ($V_{BN2}$) → n-channel current sink ($V_{BN1}$). All four devices are in series, so $I_{DD,4} = I$.
- **Circuit 5:** Two p-channel current sources (both biased at $V_{BP1}$) connect to $V_{DD}$: the right load source supplies $I$ through $v_{\text{OUT}}$ and the n-channel cascode ($V_{BN2}$), while the left auxiliary source injects an additional $I$ directly into the intermediate node (cascode source / input drain). By KCL at that node, both currents combine through the n-channel input transistor ($v_{\text{IN}}$) to ground, which carries $2I$. The total current drawn from $V_{DD}$ is $I_{DD,5} = I + I = 2I$.
- **Circuit 6:** Two n-channel current sinks (both biased at $V_{BN1}$) connect to ground: the right load sink draws $I$ from $v_{\text{OUT}}$ through the p-channel cascode ($V_{BP2}$), while the left auxiliary sink pulls an additional $I$ directly from the intermediate node (input drain / cascode source). By KCL at that node, the p-channel input transistor ($v_{\text{IN}}$) must supply both branches from $V_{DD}$ and therefore carries $2I$, giving $I_{DD,6} = 2I$.

### Step 2 — Static power dissipation and sanity check

Since all six circuits share the same supply voltage $V_{DD}$,

$$
P_{1} = P_{2} = P_{3} = P_{4} = V_{DD}I, \qquad P_{5} = P_{6} = 2V_{DD}I.
$$

As a consistency check using individual device dissipation, any single-branch stack of $N$ series transistors ($N=3$ in Circuits 1 and 2; $N=4$ in Circuits 3 and 4) carrying current $I$ between $V_{DD}$ and ground obeys KVL, $\sum_{k=1}^{N} |V_{DS,k}| = V_{DD}$, so

$$
P = \sum_{k=1}^{N} I|V_{DS,k}| = I\sum_{k=1}^{N}|V_{DS,k}| = V_{DD}I.
$$

Thus adding a series cascode transistor (Circuits 3 and 4 vs. Circuits 1 and 2) does not change static power at fixed $V_{DD}$ and $I$, nor do $K'_N/K'_P$, $\lambda_P/\lambda_N$, or device polarity.

### Step 3 — Conclusion

**Circuits 1, 2, 3, and 4 have the lowest power dissipation**, each dissipating $V_{DD}I$. Circuits 5 and 6 are current-bleeding (shunted) straight cascodes—the input and cascode transistors still have the same channel type (not folded cascodes)—where an auxiliary parallel current source (Circuit 5) or current sink (Circuit 6) injects or removes an extra bias current $I$ at the intermediate node. That boosts the input transistor's bias current to $2I$ (increasing $g_m$ without raising the cascode and load current $I$), at the cost of doubling the total supply current and static power to $2V_{DD}I$.
