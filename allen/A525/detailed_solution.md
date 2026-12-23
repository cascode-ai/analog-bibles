# Detailed solution - A525

In the proposed converter each comparator's inverting input is a resistive summing node between $V^*_{IN}$ and $-V_{REF}$, and its threshold is the input at which that node passes through ground. Find the threshold as a function of $R_k$, match it to the resistor-string taps, and then weigh the two structures.

### Step 1 — Threshold of a summing-node comparator

The comparator draws no input current, so node X of comparator $k$ is set by the divider formed by $R$ (to $V^*_{IN}$) and $R_k$ (to $-V_{REF}$). Superposition gives

$$
V_X=V^*_{IN}\frac{R_k}{R+R_k}-V_{REF}\frac{R}{R+R_k}=\frac{V^*_{IN}R_k-V_{REF}R}{R+R_k}.
$$

With its + input grounded, the comparator changes state when $V_X$ crosses zero:

$$
V_{th,k}=V_{REF}\,\frac{R}{R_k}.
$$

Its output is high when $V_X<0$, i.e. for $V^*_{IN}$ below the threshold, the complement of the conventional comparator; the encoder takes this into account.

### Step 2 — Resistor values

The equal-resistor string of the conventional converter sets the thresholds of comparators 1, 2 and 3 at $3V_{REF}/4$, $V_{REF}/2$ and $V_{REF}/4$. Matching $R/R_k=V_{th,k}/V_{REF}$:

| Comparator | Threshold | $R/R_k$ | $R_k$ |
|---|---|---|---|
| 1 | $3V_{REF}/4$ | 3/4 | $R_1=\tfrac43R$ |
| 2 | $V_{REF}/2$ | 1/2 | $R_2=2R$ |
| 3 | $V_{REF}/4$ | 1/4 | $R_3=4R$ |

$$
R_1=\tfrac43R,\qquad R_2=2R,\qquad R_3=4R .
$$

### Step 3 — Conventional converter: advantages and disadvantages

**Advantages.** All resistors are equal, which gives good matching and small area ($4R$ total here), and the series string guarantees the order of the thresholds and hence monotonicity. $V^*_{IN}$ drives only the high-impedance comparator inputs and supplies no dc current, while $V_{REF}$ supplies a constant dc current $V_{REF}/(4R)$. The input goes straight to the comparators without resistive attenuation or an extra series $RC$ delay, only a single positive reference is needed, and comparator offset shifts the threshold directly ($\times 1$).

**Disadvantages.** Each comparator switches at a different input common-mode level ($V_{REF}/4$ to $3V_{REF}/4$), so finite CMRR and common-mode input-range limits cause threshold errors. For an $N$-bit ladder with unit resistor $R$, tap $k$ ($k=1,\dots,2^N-1$ from the top) has Thevenin resistance $\frac{k(2^N-k)}{2^N}R$—here $3R/4$, $R$, and $3R/4$ for $N=2$—which peaks at $2^{N-2}R$ at midscale as $N$ increases, making higher-resolution ladders sensitive to comparator kickback (which also couples between adjacent taps along the shared string) and slow to recover when disturbed.

### Step 4 — Proposed converter: advantages and disadvantages

**Advantages.** With the $+$ input grounded, $V_X=0$ at each comparator's switching threshold, so every comparator makes its decision at the same ground common-mode level ($0\text{ V}$). Thresholds are therefore insensitive to finite CMRR and common-mode-dependent offset, and simpler comparators can be used. Each summing node has Thevenin impedance
$$
R\parallel R_k=\frac{2^N}{2^{N+1}-k}\,R \qquad (k=1,\dots,2^N-1),
$$
which for $N=2$ equals $4R/7\approx0.57R$, $2R/3\approx0.67R$, and $4R/5=0.80R$—comparable to the conventional taps ($0.75R$, $R$, $0.75R$, with node 3 slightly higher than tap 3)—but stays bounded in $(R/2,R)$ as $N$ increases (for fixed $R$) instead of growing as $2^{N-2}R$. Moreover, each summing node connects directly to $V^*_{IN}$ and $-V_{REF}$ rather than sharing a series ladder, reducing inter-comparator kickback coupling when those sources have low impedance.

**Disadvantages.**

- $V^*_{IN}$ must supply current: X is not a virtual ground (away from its trip point $V_X$ swings away from $0\text{ V}$, ranging from $-3V_{REF}/7$ at $V^*_{IN}=0$ on comparator 1 up to $+3V_{REF}/5$ at $V^*_{IN}=V_{REF}$ on comparator 3). Each branch places $R+R_k$ between $V^*_{IN}$ and $-V_{REF}$, giving signal-dependent branch currents $(V^*_{IN}+V_{REF})/(R+R_k)$ that load both $V^*_{IN}$ and $-V_{REF}$, and an incremental input resistance
$$
R_{in}=\tfrac{7}{3}R\parallel3R\parallel5R=\frac{105}{101}R\approx1.04R ,
$$
which falls roughly as $1/2^N$ for $N$ bits.
- A negative reference $-V_{REF}$ is needed, and because $V_X$ swings below ground whenever $V^*_{IN}<V_{th,k}$, a negative (dual) supply is also required if ground is the reference.
- Signal attenuation and input-referred offset multiplication: node X sees only the fraction $R_k/(R+R_k)$ of $V^*_{IN}$ through $R\parallel R_k$, which adds an input $RC$ delay with the comparator's input capacitance, reduces the available overdrive, and shifts the threshold by $(1+R/R_k)V_{OS}$ for a comparator offset $V_{OS}$—i.e., by $7/4$, $3/2$, and $5/4$ times $V_{OS}$ for comparators 1 to 3.
- More and unequal resistors are needed: $6$ resistors totaling $31R/3\approx10.3R$ here, and $2(2^N-1)$ in general. With the top-to-bottom comparator index $k=1,\dots,2^N-1$ (threshold $\frac{2^N-k}{2^N}V_{REF}$),
$$
R_k=\frac{2^N}{2^N-k}\,R ,
$$
so the resistor values span from $R$ up to $2^NR$, a spread of $2^N$ that grows exponentially with $N$. Each threshold depends on its own independent ratio $R/R_k$, so mismatch can reorder thresholds and produce nonmonotonic behavior or missing codes. The extra resistors also add area and thermal noise.
