# Golden Solution - A431

## Reference answer

$R_1 = 2R_0$, $R_2 = 4R_0$, $R_3 = 8R_0$, $R_4 = 16R_0$; a normalized offset $|V_{OS}/V_{REF}| > 1/62 \approx 0.0161$ (equivalently $|V_{OS}| > V_{REF}/62$ for $V_{REF} > 0$) causes an output error larger than $\pm 0.5\ \mathrm{LSB}$.

- Ideal inverting summer ($V_{OS} = 0$): $v_{out} = -R_0 V_{REF}\sum_{i=0}^{3} b_i/R_{i+1}$, so matching $R_0/R_{i+1} = 1/2^{i+1}$ gives $R_1 = 2R_0$, $R_2 = 4R_0$, $R_3 = 8R_0$, $R_4 = 16R_0$, with $1\ \mathrm{LSB} = |V_{REF}|/16$ and $0.5\ \mathrm{LSB} = |V_{REF}|/32$.
- With $V_{OS}$ at the noninverting input, virtual short holds the inverting input at $V_{OS}$ while open switches ($b_i = 0$) carry zero current, giving $v_{out} = -D\,V_{REF} + (1 + D)\,V_{OS}$ where $D = \sum_{i=0}^{3} b_i/2^{i+1} \in [0, 15/16]$. The output error $(1 + D)\,V_{OS}$ equals $V_{OS}$ multiplied by the code-dependent noise gain $1 + R_0\sum_{i=0}^{3} b_i/R_{i+1} = 1 + D$.
- Worst case is full-scale code 1111 ($D = 15/16$, noise gain $31/16$): staying within $\pm 0.5\ \mathrm{LSB}$ requires $(31/16)|V_{OS}| \le |V_{REF}|/32 \Rightarrow |V_{OS}/V_{REF}| \le 1/62 \approx 0.0161$; hence $|V_{OS}/V_{REF}| > 1/62 \approx 0.0161$ causes an error.

## Grading notes

+2: correct binary-weighted design ($R_1 = 2R_0$, $R_2 = 4R_0$, $R_3 = 8R_0$, $R_4 = 16R_0$) and normalized offset threshold $|V_{OS}/V_{REF}| > 1/62 \approx 0.0161$ (accepting threshold value $0.0161 \pm 3\%$, i.e. $0.0156$–$0.0166$, or equivalent $|V_{OS}| > V_{REF}/62$) obtained from the code-dependent worst-case noise gain $31/16$ at code 1111. +1: correct resistor design and threshold ($1/62 \approx 0.0161$) with an incomplete or sloppy justification (e.g. assuming a constant noise gain of $31/16$ across all codes as if open switches were grounded, which gives the same limit) or minor omission of normalization/absolute-value signs. 0: correct resistor design, but offset limit derived without the noise gain ($|V_{OS}/V_{REF}| = 1/32 \approx 0.0313$), evaluated at a non-worst-case code, or using $1\ \mathrm{LSB}$ instead of $0.5\ \mathrm{LSB}$ with the correct noise gain ($1/31 \approx 0.0323$). −2 (asserted as fact): wrong resistor design (e.g. $R_1 = R_0$ or reversed bit weights), or a fundamentally wrong offset expression (e.g. dividing instead of multiplying by the noise gain to get $31/512 \approx 0.0605$, or claiming $V_{OS}$ causes no output error).
