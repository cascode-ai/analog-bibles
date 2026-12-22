# Detailed solution - A528

A comparator must swing fully for an input only half an LSB from its threshold, even when its offset opposes the decision. Refer the swing requirement to the input, add the offset, and find the largest $N$ whose half-LSB covers both.

### Step 1 — Requirement for a correct decision

With $A_{cm}=0$,

$$
v_o=1000\,(v_{id}+V_{OS}),\qquad 0\le v_o\le5\ \mathrm V .
$$

For an input $0.5$ LSB above the threshold, the output must reach 5 V even when the 40-mV offset opposes the decision ($V_{OS}=-40\ \mathrm{mV}$):

$$
1000\,(0.5\ \text{LSB}-40\ \mathrm{mV})\ge5\ \mathrm V
\;\Longrightarrow\;
0.5\ \text{LSB}\ge40\ \mathrm{mV}+5\ \mathrm{mV}=45\ \mathrm{mV},
$$

so $1\ \text{LSB}\ge90\ \mathrm{mV}$.

For an input $0.5$ LSB below the threshold with an opposing offset ($V_{OS}=+40\ \mathrm{mV}$), the asymmetric transfer model reaches the 0-V rail as soon as $v_{id}+V_{OS}\le0$:

$$
1000\,(-0.5\ \text{LSB}+40\ \mathrm{mV})\le0\ \mathrm V
\;\Longrightarrow\;
0.5\ \text{LSB}\ge40\ \mathrm{mV},
$$

giving the looser bound $1\ \text{LSB}\ge80\ \mathrm{mV}$. The worst-case requirement is therefore set by the $+5\ \mathrm V$ direction: $1\ \text{LSB}\ge90\ \mathrm{mV}$.

### Step 2 — Number of bits

With the 3-V input range,

$$
\frac{3\ \mathrm V}{2^N}\ge90\ \mathrm{mV}
\;\Longrightarrow\;
2^N\le33.3
\;\Longrightarrow\;
N=5 .
$$

At 5 bits, 1 LSB $=3\ \mathrm V/32=93.75$ mV satisfies the bound; at 6 bits, $46.9$ mV would not.

The offset dominates: requiring only $40\ \mathrm{mV}\le0.5$ LSB (ignoring the 5-mV swing term) gives 1 LSB $\ge80$ mV and the same $N=5$.
