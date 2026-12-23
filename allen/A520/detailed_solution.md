# Detailed solution - A520

The switched-capacitor loop of [Fig. 1] doubles the held voltage on each clock cycle and subtracts or adds $V_{REF}$ depending on the comparator decision. Derive the per-cycle transfer relation by charge conservation, run the recursion from $v_{in}^* = 0.3\,V_{REF}$ to obtain the 8-bit digital word, and convert that word back to its equivalent analog value using the weighting that matches the bit-timing convention.

### Step 1 — Loop transfer relation and recursion

Let $V_{SH}$ be the voltage held at the S/H output during $\phi_1$, let node $X$ denote the common node of the left plate of $2C$ and the top plate of the reference capacitor $C$, and let $V_{D1}$ and $V_{D2}$ denote the voltages at the lower plate of the reference capacitor $C$ during $\phi_1$ and $\phi_2$, respectively. All elements are ideal ($V_{OS} = 0$, infinite op-amp gain).

- **During $\phi_1$:** Node $X$ is grounded ($V_X = 0$), the right plate of $2C$ is connected to $V_{SH}$, and the lower plate of the reference capacitor $C$ is at $V_{D1}$. Meanwhile, the $\phi_1$ switch across the feedback capacitor $C$ discharges it ($V_- = V_{out} = 0$, $Q_{fb}(\phi_1) = 0$). The total charge stored on the plates attached to node $X$ is
  $$
  Q_X(\phi_1) = 2C(0 - V_{SH}) + C(0 - V_{D1}) = -2CV_{SH} - CV_{D1}.
  $$
- **During $\phi_2$:** All $\phi_1$ switches open and the $\phi_2$ switches close. Node $X$ connects to the op-amp inverting input, which is held at virtual ground ($V_X = V_- = 0$); the right plate of $2C$ connects to ground; and the lower plate of the reference capacitor $C$ switches to $V_{D2}$. The total charge on the combined isolated virtual-ground node is
  $$
  Q(\phi_2) = 2C(0 - 0) + C(0 - V_{D2}) + C(0 - V_{out}) = -CV_{D2} - CV_{out}.
  $$
- **Charge conservation ($Q(\phi_2) = Q_X(\phi_1) + Q_{fb}(\phi_1)$):**
  $$
  -CV_{D2} - CV_{out} = -2CV_{SH} - CV_{D1} \implies V_{out} = 2V_{SH} + V_{D1} - V_{D2}.
  $$

With $V_{OS} = 0$, the comparator compares $V_{SH}$ against ground ($0\ \mathrm{V}$). From the switch-phasing logic in [Fig. 1]:

- When $V_{SH} > 0$, $v_C = 1$, so $\phi_x = \phi_2$ and $\phi_y = \phi_1$: $V_{D1} = 0$, $V_{D2} = V_{REF}$, giving $V_{out} = 2V_{SH} - V_{REF}$.
- When $V_{SH} \le 0$, $v_C = 0$, so $\phi_x = \phi_1$ and $\phi_y = \phi_2$: $V_{D1} = V_{REF}$, $V_{D2} = 0$, giving $V_{out} = 2V_{SH} + V_{REF}$.

Because the S/H samples $V_{out}$ during each $\phi_2$ phase starting from $V_0 = v_{in}^*$ loaded in the initial $\phi_2$ phase, the held voltages obey the bipolar recursion

$$
V_k = 2V_{k-1} - b_{k-1}V_{REF}, \qquad b_{k-1} = \begin{cases} +1, & V_{k-1} > 0, \\ -1, & V_{k-1} \le 0. \end{cases}
$$

### Step 2 — Residue sequence and 8-bit digital word

Starting from $V_0 = 0.3\,V_{REF}$ (all voltages below in units of $V_{REF}$):

- $V_1 = 2(0.3) - 1 = -0.4$ ($v_{C,0} = 1$),
- $V_2 = 2(-0.4) + 1 = +0.2$ ($v_{C,1} = 0$),
- $V_3 = 2(0.2) - 1 = -0.6$ ($v_{C,2} = 1$),
- $V_4 = 2(-0.6) + 1 = -0.2$ ($v_{C,3} = 0$),
- $V_5 = 2(-0.2) + 1 = +0.6$ ($v_{C,4} = 0$),
- $V_6 = 2(0.6) - 1 = +0.2$ ($v_{C,5} = 1$),

after which the four-value cycle $(+0.2,\ -0.6,\ -0.2,\ +0.6)$ repeats:

| $k$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $V_k / V_{REF}$ | $+0.3$ | $-0.4$ | $+0.2$ | $-0.6$ | $-0.2$ | $+0.6$ | $+0.2$ | $-0.6$ | $-0.2$ |
| Decision $v_{C,k}$ | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 0 |

The bits read at the eight successive $\phi_2$ phases after $v_{in}^*$ is loaded are the comparator decisions on the residues $V_1 \dots V_8$, giving the 8-bit word $d_1 \dots d_8 = \text{01001100}_2 = 76$.

### Step 3 — Equivalent analog value

For any positive input $0 < v_{in}^* < V_{REF}$, the initial sign decision is $b_0 = +1$. Telescoping $V_k = 2V_{k-1} - b_{k-1}V_{REF}$ over $k = 1 \dots 9$ with $b_0 = +1$ and $b_k = 2d_k - 1$ yields

$$
v_{in}^* = V_{REF}\left(\frac{1}{2} + \sum_{k=1}^{8}(2d_k - 1)2^{-(k+1)}\right) + \frac{V_9}{512} = V_{REF}\left(\sum_{k=1}^{8} d_k 2^{-k} + \frac{1}{512}\right) + \frac{V_9}{512},
$$

where $|V_9| < V_{REF}$ (here $V_9 = +0.6\,V_{REF}$). Hence $v_{in}^*$ lies inside the bin $\bigl[\sum_{k=1}^{8} d_k 2^{-k},\, \sum_{k=1}^{8} d_k 2^{-k} + 2^{-8}\bigr) V_{REF}$, meaning $d_1 \dots d_8$ are directly the first 8 binary digits of $v_{in}^*/V_{REF}$. Using standard straight-binary weighting ($1\ \mathrm{LSB} = V_{REF}/256 \approx 0.003906\,V_{REF}$):

$$
V_{analog} = V_{REF}\sum_{k=1}^{8} d_k\,2^{-k} = V_{REF}\left(\frac{1}{4} + \frac{1}{32} + \frac{1}{64}\right) = \frac{76}{256}\,V_{REF} = 0.296875\,V_{REF},
$$

which is $0.003125\,V_{REF}$ ($0.8\ \mathrm{LSB}$) below the input $0.3\,V_{REF}$ (within $1\ \mathrm{LSB}$). Under the code-centre convention (adding $+\frac{1}{2}\ \mathrm{LSB} = V_{REF}/512$), the equivalent analog value is $76.5\,V_{REF}/256 = 153\,V_{REF}/512 = 0.298828125\,V_{REF} \approx 0.2988\,V_{REF}$.

#### Alternative bipolar bit-timing reading

If the bit timing is read instead so that the first output bit is the decision on $v_{in}^*$ itself (decisions on $V_0 \dots V_7$), the 8-bit word is the offset-binary code $d_1' \dots d_8' = \text{10100110}_2 = 166$ covering $[-V_{REF}, +V_{REF}]$ with $1\ \mathrm{LSB}_{\text{bipolar}} = 2V_{REF}/256 = V_{REF}/128 = 0.0078125\,V_{REF}$. Telescoping $V_1 \dots V_8$ gives $v_{in}^* = V_{REF}\sum_{k=1}^{8}(2d_k' - 1)2^{-k} + V_8/256$:

- **Signed (mid-rise / code-centre) weighting:**
  $$
  V_{analog} = V_{REF}\sum_{k=1}^{8}(2d_k' - 1)2^{-k} = V_{REF}\left(\frac{1}{2} - \frac{1}{4} + \frac{1}{8} - \frac{1}{16} - \frac{1}{32} + \frac{1}{64} + \frac{1}{128} - \frac{1}{256}\right) = \frac{77}{256}\,V_{REF} = 0.30078125\,V_{REF} \approx 0.30078\,V_{REF},
  $$
  which lies $0.00078125\,V_{REF}$ ($0.1\ \mathrm{LSB}_{\text{bipolar}}$, within $\frac{1}{2}\ \mathrm{LSB}_{\text{bipolar}}$) above $0.3\,V_{REF}$.
- **Lower-edge offset-binary weighting:** shifting down by $\frac{1}{2}\ \mathrm{LSB}_{\text{bipolar}} = V_{REF}/256$ gives
  $$
  V_{analog} = V_{REF}\left(2\sum_{k=1}^{8} d_k'\,2^{-k} - 1\right) = V_{REF}\left(\frac{2 \times 166}{256} - 1\right) = \frac{76}{256}\,V_{REF} = 0.296875\,V_{REF},
  $$
  which lies $0.003125\,V_{REF}$ ($0.4\ \mathrm{LSB}_{\text{bipolar}}$) below $0.3\,V_{REF}$. Both readings are consistent with the circuit.
