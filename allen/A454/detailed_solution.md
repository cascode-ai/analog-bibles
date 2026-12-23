# Detailed solution - A454

With a fixed relative capacitor matching accuracy (independent of capacitor area), the absolute charge error of each binary-weighted capacitor grows proportionally with its capacitance. Express the worst-case DNL and INL in LSB as functions of $N$, and find the largest integer $N$ for which both stay within $\pm 0.5\ \mathrm{LSB}$.

### Step 1 — Charge-transfer relation and error model

At the start of conversion, all capacitors are discharged (zero initial charge at the op-amp inverting input). During conversion, the reset switch opens, bit $b_i \in \{0,1\}$ ($i = 0, 1, \dots, N-1$, with $b_0$ the MSB and $b_{N-1}$ the LSB) switches the left plate of $C_i$ (nominal value $2^{N-1-i}C$) to $b_i V_{REF}$, and the ideal op amp maintains a virtual ground ($0\ \mathrm{V}$) at its inverting input. Charge conservation at the summing node gives

$$
\sum_{i=0}^{N-1} C_i\left(0 - b_i V_{REF}\right) + C_X\left(0 - v_{OUT}\right) = 0 \implies v_{OUT} = -\frac{V_{REF}}{C_X}\sum_{i=0}^{N-1} b_i C_i.
$$

With nominal capacitances $C_i = 2^{N-1-i}C$ and $C_X = 2^N C$, the ideal output magnitude for digital code $D = \sum_{i=0}^{N-1} b_i 2^{N-1-i} \in \{0, 1, \dots, 2^N - 1\}$ is

$$
|v_{OUT,\text{ideal}}(D)| = \frac{D}{2^N} V_{REF}, \qquad 1\ \mathrm{LSB} = \frac{V_{REF}}{2^N}.
$$

Model the $0.2\%$ capacitor matching accuracy (independent of capacitor size) by allowing each switched-capacitor ratio $C_i/C_X$ to deviate from its nominal value by up to $\varepsilon = \Delta C/C = 0.002$:

$$
\frac{C_i}{C_X} = \frac{2^{N-1-i}}{2^N}\left(1 + \delta_i\right), \qquad |\delta_i| \le \varepsilon = 0.002.
$$

Expressing the actual output magnitude in ideal LSBs, $y(D) = |v_{OUT}(D)|/\mathrm{LSB}$, gives

$$
y(D) = \sum_{i=0}^{N-1} b_i 2^{N-1-i}\left(1 + \delta_i\right) = D + \sum_{i=0}^{N-1} b_i 2^{N-1-i}\delta_i.
$$

Thus a capacitor of nominal size $2^k C$ ($k = N - 1 - i$) contributes an output error of $2^k \delta_i\ \mathrm{LSB}$, bounded in magnitude by $2^k \varepsilon\ \mathrm{LSB}$.

### Step 2 — Worst-case DNL

Consider any adjacent code transition $(D - 1) \to D$ where the $m$ least-significant bits ($0 \le m \le N - 1$) switch $1 \to 0$ and the bit of weight $2^m$ switches $0 \to 1$. The step size in LSBs is

$$
y(D) - y(D-1) = 1 + 2^m \delta_{N-1-m} - \sum_{j=0}^{m-1} 2^j \delta_{N-1-j},
$$

so its worst-case deviation from $1\ \mathrm{LSB}$ (when the turning-on capacitor and all turning-off capacitors err in opposite directions) is

$$
|\mathrm{DNL}(D)|_{\max} = \left[2^m + \left(2^m - 1\right)\right]\varepsilon = \left(2^{m+1} - 1\right)\varepsilon\ \mathrm{LSB}.
$$

This is maximized at $m = N - 1$, namely the MSB (major-carry) transition $0111\ldots1 \to 1000\ldots0$, where the MSB capacitor ($2^{N-1}C$) turns on while all smaller capacitors (total $(2^{N-1} - 1)C$) turn off:

$$
|\mathrm{DNL}|_{\max} = \left[2^{N-1} + \left(2^{N-1} - 1\right)\right]\varepsilon = \left(2^N - 1\right)\varepsilon\ \mathrm{LSB}.
$$

(Normalizing DNL to the actual endpoint LSB, $y(2^N-1)/(2^N-1) = 1 \pm \varepsilon/(2^N-1)$, changes this value by less than $2 \times 10^{-5}\ \mathrm{LSB}$ for $N \ge 7$ and does not alter the bound.)

### Step 3 — Worst-case INL

Two standard INL conventions can be checked:

1. **Ideal-line (unadjusted) INL** (deviation from $D\ \mathrm{LSB}$ without removing gain error): at full scale $D = 2^N - 1$, all $N$ switched capacitors are connected to $V_{REF}$. Because all capacitors are referred to $C_X$, if every switched capacitor is high (or low) by $\varepsilon$ relative to $C_X$, their errors add directly:

   $$
   |\mathrm{INL}_{\text{ideal}}|_{\max} = \left(2^{N-1} + 2^{N-2} + \cdots + 1\right)\varepsilon = \left(2^N - 1\right)\varepsilon\ \mathrm{LSB},
   $$

   giving the same limit as worst-case DNL.

2. **Endpoint-fit INL** (with gain error removed): if every switched capacitor shifts by $+\varepsilon$ relative to $C_X$, then $y(D) = (1 + \varepsilon)D$, which is a pure gain error and yields zero endpoint INL. Instead, the worst-case endpoint-fit INL occurs at midscale ($D = 2^{N-1}$ or $D = 2^{N-1} - 1$) when the MSB capacitor errs by $+\varepsilon$ and all lower-bit capacitors err by $-\varepsilon$ (or vice versa):

   $$
   |\mathrm{INL}_{\text{end}}|_{\max} = \frac{2^N\left(2^{N-1} - 1\right)}{2^N - 1}\,\varepsilon \approx 2^{N-1}\varepsilon\ \mathrm{LSB}.
   $$

   Under endpoint-fit INL alone, $N = 8$ would pass ($0.255\ \mathrm{LSB} \le 0.5\ \mathrm{LSB}$), but DNL at the MSB transition is not removed by gain calibration and still imposes $(2^N - 1)\varepsilon \le 0.5$.

### Step 4 — Maximum $N$

Requiring both $|\mathrm{DNL}|_{\max} \le 0.5\ \mathrm{LSB}$ and $|\mathrm{INL}|_{\max} \le 0.5\ \mathrm{LSB}$ with $\varepsilon = 0.002$ gives

$$
\left(2^N - 1\right)\times 0.002 \le 0.5 \implies 2^N - 1 \le 250 \implies 2^N \le 251.
$$

| $N$ | $|\mathrm{DNL}|_{\max} = |\mathrm{INL}_{\text{ideal}}|_{\max} = (2^N - 1)\varepsilon$ | $|\mathrm{INL}_{\text{end}}|_{\max}$ | Within $\pm 0.5\ \mathrm{LSB}$? |
|---|---|---|---|
| $7$ | $127 \times 0.002 = 0.254\ \mathrm{LSB}$ | $0.127\ \mathrm{LSB}$ | Yes |
| $8$ | $255 \times 0.002 = 0.51\ \mathrm{LSB}$ | $0.255\ \mathrm{LSB}$ | No (DNL $> 0.5\ \mathrm{LSB}$) |

$N = 8$ fails by a small margin ($0.51\ \mathrm{LSB} > 0.5\ \mathrm{LSB}$), so the maximum resolution for ideal operation is **$N = 7$** under either INL convention. Using only the single-bit MSB INL estimate $2^{N-1}\varepsilon \le 0.5$ (which gives $0.256\ \mathrm{LSB}$ at $N = 8$) or the looser monotonicity requirement $|\mathrm{DNL}|_{\max} \le 1\ \mathrm{LSB}$ ($0.51\ \mathrm{LSB} \le 1\ \mathrm{LSB}$ at $N = 8$) would overlook the $\pm 0.5\ \mathrm{LSB}$ DNL specification at the MSB transition.
