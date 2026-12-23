# Detailed solution - A443

During $\varphi_2$, the $\varphi_1$ reset switch is open and the ideal unity-gain buffer draws no input current, so the top-plate node is floating and its total charge is conserved. We evaluate the total charge on the top-plate node at the end of $\varphi_1$ and during $\varphi_2$, equate the two to solve for the top-plate voltage $v_X$, and copy $v_X$ through the unity-gain buffer to $v_{OUT}$.

### Step 1 — Charge at the end of φ1

During $\varphi_1$, the $\varphi_1$ switch grounds the top-plate node while the bottom plates of all bit capacitors, the terminating capacitor $C/2^{N-1}$, and the parallel load capacitor $C_L$ are also connected to ground. Every capacitor connected to the top-plate node has zero voltage across it, so the total top-plate charge at the end of $\varphi_1$ is

$$
Q_{top}(\varphi_1) = 0.
$$

### Step 2 — Total array capacitance and capacitor grouping during φ2

First compute the total capacitance of the $N$-bit binary-weighted array together with the terminating capacitor $C/2^{N-1}$:

$$
C_{\mathrm{array}}
= \sum_{i=0}^{N-1}\frac{C}{2^{i}} + \frac{C}{2^{N-1}}
= C\frac{1 - 2^{-N}}{1 - 1/2} + \frac{C}{2^{N-1}}
= 2C\left(1 - 2^{-N}\right) + \frac{C}{2^{N-1}}
= 2C.
$$

During $\varphi_2$, switch $S_i$ connects the bottom plate of $C/2^i$ to $V_{REF}$ if $b_i = 1$ and to ground if $b_i = 0$. Let $C_{eq}$ denote the total capacitance whose bottom plate is switched to $V_{REF}$:

$$
C_{eq} = \sum_{i=0}^{N-1} b_i\frac{C}{2^{i}}.
$$

The remaining array capacitance, $C_{\mathrm{array}} - C_{eq} = 2C - C_{eq}$ (all bit capacitors with $b_i = 0$ plus the permanently grounded terminating capacitor $C/2^{N-1}$), has its bottom plate at ground, and $C_L$ is likewise connected from the top-plate node to ground. Thus the top-plate node, at voltage $v_X$, sees $C_{eq}$ to $V_{REF}$ and $(2C - C_{eq}) + C_L$ to ground.

### Step 3 — Charge conservation on the top-plate node

With the top-plate node floating during $\varphi_2$ (assuming an ideal unity-gain buffer with infinite input impedance and any top-plate parasitic capacitance absorbed into $C_L$), the net charge on the top plates must equal $Q_{top}(\varphi_1) = 0$:

$$
Q_{top}(\varphi_2) = C_{eq}(v_X - V_{REF}) + (2C - C_{eq} + C_L)v_X = 0.
$$

Notice that the $\pm C_{eq}v_X$ terms cancel, leaving

$$
(2C + C_L)v_X = C_{eq}V_{REF}
\quad\Longrightarrow\quad
v_X = \frac{C_{eq}}{2C + C_L}V_{REF}.
$$

Equivalently, $C_{eq}$ and $(2C - C_{eq} + C_L)$ form a capacitive voltage divider from $V_{REF}$ to ground, with total capacitance connected to the top-plate node equal to $2C + C_L$.

### Step 4 — Output voltage and influence of $C_L$

The ideal unity-gain buffer enforces $v_{OUT} = v_X$. Substituting $C_{eq} = \sum_{i=0}^{N-1} b_i C/2^i$ and using $C/2^i = 2C \cdot 2^{-(i+1)}$ gives

$$
v_{OUT}
= \frac{2C}{2C + C_L}\left(\frac{b_0}{2} + \frac{b_1}{4} + \cdots + \frac{b_{N-1}}{2^N}\right)V_{REF}
= \frac{1}{1 + C_L/(2C)}\sum_{i=0}^{N-1} b_i 2^{-(i+1)}V_{REF}.
$$

**Sanity checks and physical interpretation**:
- When $C_L = 0$, the prefactor becomes $1$ and $v_{OUT}$ reduces to the ideal charge-scaling DAC output $\sum_{i=0}^{N-1} b_i 2^{-(i+1)} V_{REF}$.
- When all bits are $0$ ($C_{eq} = 0$), $v_{OUT} = 0$ regardless of $C_L$, so no offset error is introduced.
- As $C_L \to \infty$, $v_{OUT} \to 0$ as the top-plate node is effectively shorted to ground.
- For any finite $C_L > 0$, every code output is multiplied by the same code-independent attenuation factor $\dfrac{2C}{2C + C_L} = \dfrac{1}{1 + C_L/(2C)} < 1$: thus $C_L$ introduces a pure gain error (reducing full-scale output and LSB step size uniformly) without degrading linearity.
