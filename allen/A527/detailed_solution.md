# Detailed solution - A527

A comparator must swing fully for an input only half an LSB from its threshold, even when the common-mode term pushes the output the wrong way. Evaluate both decision directions under the given asymmetric transfer model, refer the governing worst-case requirement to the input, and find the largest $N$ whose half-LSB still covers it.

### Step 1 — Requirement for a correct decision

With $V_{OS}=0$ and $A_{cm}=1\ \mathrm{V/V}$, the comparator transfer model is

$$
v_o=1000\,v_{id}+A_{cm}v_{cm},\qquad 0\le v_o\le5\ \mathrm{V} .
$$

Because the analog input range is $1\ \mathrm{V}$ to $4\ \mathrm{V}$ (so $v_{cm}$ lies within $1\ \mathrm{V}$ to $4\ \mathrm{V}$), the largest magnitude of the common-mode term is

$$
|A_{cm}v_{cm}|_{\max}=(1\ \mathrm{V/V})(4\ \mathrm{V})=4\ \mathrm{V}.
$$

For an input $0.5\ \text{LSB}$ above the threshold ($v_{id}=+0.5\ \text{LSB}$), the output must reach $+5\ \mathrm{V}$ even when the worst-case common-mode term opposes the decision ($-4\ \mathrm{V}$):

$$
1000\,(0.5\ \text{LSB})-4\ \mathrm{V}\ge5\ \mathrm{V}.
$$

For an input $0.5\ \text{LSB}$ below the threshold ($v_{id}=-0.5\ \text{LSB}$) with the opposing common-mode term ($+4\ \mathrm{V}$), the asymmetric transfer model reaches the 0-V rail as soon as the unclipped output is $\le 0\ \mathrm{V}$:

$$
1000\,(-0.5\ \text{LSB})+4\ \mathrm{V}\le0\ \mathrm{V}.
$$

### Step 2 — Input-referred budget

Dividing the $+5\ \mathrm{V}$ condition by the differential gain $A_{vd}=1000$:

$$
0.5\ \text{LSB}\ge\frac{5\ \mathrm{V}}{1000}+\frac{4\ \mathrm{V}}{1000}=5\ \mathrm{mV}+4\ \mathrm{mV}=9\ \mathrm{mV}
\;\Longrightarrow\;
1\ \text{LSB}\ge18\ \mathrm{mV}.
$$

The first term ($5\ \mathrm{mV}$) is the differential overdrive needed for a full 5-V output swing; the second ($4\ \mathrm{mV}$) is the worst-case common-mode error referred to the input.

Dividing the $0\ \mathrm{V}$ condition by $1000$ gives only

$$
0.5\ \text{LSB}\ge\frac{4\ \mathrm{V}}{1000}=4\ \mathrm{mV}
\;\Longrightarrow\;
1\ \text{LSB}\ge8\ \mathrm{mV},
$$

which is a looser bound because $v_o=0\ \mathrm{V}$ already coincides with $v_{id}=0$ when the common-mode term is absent. The governing worst-case requirement is therefore set by the $+5\ \mathrm{V}$ direction: $1\ \text{LSB}\ge18\ \mathrm{mV}$.

### Step 3 — Number of bits

With $V_{REF}=4\ \mathrm{V}-1\ \mathrm{V}=3\ \mathrm{V}$ and $1\ \text{LSB}=V_{REF}/2^N$,

$$
\frac{3\ \mathrm{V}}{2^N}\ge18\ \mathrm{mV}
\;\Longrightarrow\;
2^N\le\frac{3\ \mathrm{V}}{18\ \mathrm{mV}}=\frac{500}{3}\approx166.7
\;\Longrightarrow\;
N=7 .
$$

Checking the boundary values confirms the result:

- At $N=7$ bits, $1\ \text{LSB}=3\ \mathrm{V}/128=23.4375\ \mathrm{mV}\approx23.4\ \mathrm{mV}$ ($0.5\ \text{LSB}\approx11.72\ \mathrm{mV}\ge9\ \mathrm{mV}$). In the worst case, $1000\,(+0.5\ \text{LSB})-4\ \mathrm{V}\approx+7.72\ \mathrm{V}$ (clamped to $+5\ \mathrm{V}$) and $1000\,(-0.5\ \text{LSB})+4\ \mathrm{V}\approx-7.72\ \mathrm{V}$ (clamped to $0\ \mathrm{V}$), so both rails are reached.
- At $N=8$ bits, $1\ \text{LSB}=3\ \mathrm{V}/256=11.71875\ \mathrm{mV}\approx11.7\ \mathrm{mV}$ ($0.5\ \text{LSB}\approx5.86\ \mathrm{mV}<9\ \mathrm{mV}$). In the worst case, $1000\,(+0.5\ \text{LSB})-4\ \mathrm{V}\approx+1.86\ \mathrm{V}<5\ \mathrm{V}$, failing to drive the comparator output to $+5\ \mathrm{V}$.
