# Detailed solution - A439

At low frequencies the only imperfection is the finite dc gain of the op amp. Replace the ladder by its Norton equivalent at the op amp's inverting input, find the resulting relative gain error of the current-to-voltage conversion, and require the absolute error at the worst-case code to stay within $0.5\ \mathrm{LSB}$.

### Step 1 — Low-frequency op-amp gain

At $s\to0$,

$$
A_0=A_{vd}(0)=\frac{10^6\ \mathrm{rad/s}}{100\ \mathrm{rad/s}}=10^4 .
$$

### Step 2 — Norton equivalent of the ladder at the summing node

Because the ideal current sinks have infinite output resistance (open circuits whether connected to the ladder or to ground), the ladder resistance seen from the inverting input $v_-$ is independent of the digital code. Starting at the leftmost node $N$, the terminating resistor $R$ to ground is in series with the horizontal $R$ toward node $N-1$, presenting $R+R=2R$ looking left from node $N-1$; in parallel with node $N-1$'s vertical $2R$ to ground this gives $2R\parallel2R=R$. Repeating this step toward the op amp, every node $k\in\{1,\dots,N-1\}$ sees $2R$ looking left (away from the op amp), so node 1's resistance to ground is $2R\parallel2R=R$. Adding the series $R$ between node 1 and $v_-$ gives the Norton resistance

$$
R_S=R+(2R\parallel2R)=R+R=2R .
$$

To find the Norton short-circuit current $i_\Sigma$ drawn out of $v_-$ with $v_-=0$, note that at node 1 the path to $v_-=0$ has resistance $R$, equal to the resistance $2R\parallel2R=R$ looking up and left to ground, so $S_1$ draws half of $I$ from $v_-$. Moving one stage farther from the op amp halves the fraction reaching $v_-$ at each step (equivalently by reciprocity, a test voltage $v_t$ at $v_-$ divides by $2$ at every stage, giving $v_k=2^{-k}v_t$ at node $k$ for all $k=1,\dots,N$). Superposing all $N$ switches gives

$$
i_\Sigma=I\sum_{i=1}^{N} b_i 2^{-i}
$$

drawn out of the summing node in parallel with $R_S=2R$.

<!-- diagram: diagram-01.cir -->

The equivalent circuit is: node $v_-$ with the current source $i_\Sigma$ pulling current out of it to ground, $R_S=2R$ from $v_-$ to ground, the feedback resistor $R$ from $v_-$ to $v_{OUT}$, and the op amp output $v_{OUT}=-A_0v_-$.

### Step 3 — Gain error from finite $A_0$

KCL at $v_-$, with $v_-=-v_{OUT}/A_0$:

$$
\frac{v_{OUT}-v_-}{R}=i_\Sigma+\frac{v_-}{2R}
\;\Longrightarrow\;
v_{OUT}\left(1+\frac{1}{A_0}+\frac{1}{2A_0}\right)=Ri_\Sigma
\;\Longrightarrow\;
v_{OUT}=\frac{Ri_\Sigma}{1+\dfrac{1}{A_0\beta}},\qquad
\beta=\frac{R_S}{R_S+R}=\frac{2}{3}.
$$

With ideal output $v_{OUT,\mathrm{ideal}}=Ri_\Sigma$ and loop gain $A_0\beta=10^4\times\tfrac{2}{3}=\tfrac{20000}{3}\approx6667$, the actual output is low by the code-independent relative fraction

$$
\varepsilon=\frac{v_{OUT,\mathrm{ideal}}-v_{OUT}}{v_{OUT,\mathrm{ideal}}}=1-\frac{1}{1+\dfrac{1}{A_0\beta}}=\frac{1}{1+A_0\beta}=\frac{3}{20003}\approx1.50\times10^{-4}.
$$

### Step 4 — Worst-case code and maximum $N$

Because $\varepsilon$ is constant across codes, the absolute error $\varepsilon\,v_{OUT,\mathrm{ideal}}$ is largest at the all-ones (full-scale) code, where $v_{OUT,\mathrm{ideal}}=RI(1-2^{-N})$. With $1\ \mathrm{LSB}=RI/2^N$, the worst-case error in LSB is $\varepsilon(2^N-1)$, so requiring the error to lie within $\pm0.5\ \mathrm{LSB}$ gives

$$
\varepsilon\left(2^N-1\right)\le0.5
\quad\Longrightarrow\quad
2^N\le1+\frac{0.5}{\varepsilon}=1+\frac{1+A_0\beta}{2}=1+\frac{20003}{6}\approx3334.8
$$

(equivalently $2^{N+1}\le3+A_0\beta=\tfrac{20009}{3}\approx6670$). Evaluating the exact full-scale error $\varepsilon(2^N-1)$ with $\varepsilon=3/20003$:

| $N$ | Error at full scale |
|---|---|
| 11 | $2047\times\dfrac{3}{20003}\approx0.31\ \mathrm{LSB}$ ($0.307\ \mathrm{LSB}$) |
| 12 | $4095\times\dfrac{3}{20003}\approx0.61\ \mathrm{LSB}$ ($0.614\ \mathrm{LSB}$) |

Hence the converter can resolve at most $N=11$ bits; ignoring the ladder ($\beta=1$) would overestimate the loop gain by 50% and erroneously allow $N=12$.
