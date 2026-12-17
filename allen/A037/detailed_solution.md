# Detailed solution - A037

As shown in the cross section and equivalent schematic of Fig. P2.4-7, a diffused resistor placed inside an isolated n-well on a p-type substrate is implemented as a $\mathrm{p}^+$ diffused strip ($R_1$), while the two $\mathrm{n}^+$ diffusion taps at the ends of the n-well are shorted by Metal 1 directly to the two terminals ($v_{in}$ and $v_{out}$) of $R_1$, placing the n-well resistance $R_{\text{n-well}}$ in parallel with $R_1$. Compare the local junction reverse bias across the diffused resistor when the n-well is tied to a fixed $5\ \mathrm{V}$ supply versus when it is connected as in Fig. P2.4-7.

### Step 1 — Origin of the voltage coefficient with a fixed $5\ \mathrm{V}$ well bias

A diffused $\mathrm{p}^+$ resistor conducts through its undepleted vertical cross-section. Its pn junction with the surrounding n-well forms a depletion region whose width scales as $\sqrt{\phi_0 + V_R}$, where $\phi_0$ is the built-in potential and $V_R$ is the local reverse-bias voltage. Increasing $V_R$ widens the depletion layer into the strip, narrowing the conducting channel and raising the resistance.

When the n-well is tied to a fixed $5\ \mathrm{V}$ supply, the nominal divider has $R_{1,\text{nom}} = R_2 = 10\ \mathrm{k\Omega}$, so the output voltage is $v_{out} \approx v_{in}\,R_2/(R_{1,\text{nom}} + R_2) = v_{in}/2 = 1.25\ \mathrm{V}$. The local reverse bias at position $x$ along $R_1$ is

$$
V_R(x) = 5\ \mathrm{V} - v_{p^+}(x),
$$

where $v_{p^+}(x)$ drops from $v_{in} = 2.5\ \mathrm{V}$ to $v_{out} \approx 1.25\ \mathrm{V}$, giving $V_R(x) \approx 2.5\text{–}3.75\ \mathrm{V}$. Because $V_R(x)$ varies directly with $v_{in}$ and $v_{out}$, the depletion thickness and hence $R_1$ vary with the terminal voltages, producing the diffused resistor's voltage coefficient ($K_1 = 200\ \mathrm{ppm/V}$).

### Step 2 — Bootstrapping effect of Fig. P2.4-7

In Fig. P2.4-7, Metal 1 ties the left $\mathrm{n}^+$ well contact to the left end of the $\mathrm{p}^+$ strip ($v_{in}$) and the right $\mathrm{n}^+$ well contact to the right end of the $\mathrm{p}^+$ strip ($v_{out}$). Because both the $\mathrm{p}^+$ strip and the underlying n-well act as uniform resistive paths between the same two terminal voltages, both potential profiles drop linearly along the resistor length $L$:

$$
v_{\text{well}}(x) \approx v_{p^+}(x) = v_{in} - \frac{x}{L}(v_{in} - v_{out})
\quad\Longrightarrow\quad
V_R(x) = v_{\text{well}}(x) - v_{p^+}(x) \approx 0\ \mathrm{V}
$$

everywhere along the resistor, regardless of $v_{in}$ and $v_{out}$. Because the n-well potential tracks (is bootstrapped to) the local resistor potential, the $\mathrm{p}^+$/n-well depletion width remains fixed at its zero-bias value and never forward-biases or conducts. Consequently, the depletion-modulation voltage dependency of the diffused resistor $R_1$ itself is eliminated to first order.

### Step 3 — Resulting divider behavior

With $R_1$ and $R_{\text{n-well}}$ connected in parallel between $v_{in}$ and $v_{out}$, the unloaded voltage divider relation becomes

$$
v_{out} = v_{in}\,\frac{R_2}{(R_1 \parallel R_{\text{n-well}}) + R_2}.
$$

To first order $R_1$ itself is now independent of voltage, so $v_{out}$ is linear in $v_{in}$ provided the residual voltage dependence of the parallel n-well path is negligible. Because $R_1 \parallel R_{\text{n-well}} < R_1 = 10\ \mathrm{k\Omega}$, the output voltage at $v_{in} = 2.5\ \mathrm{V}$ rises slightly above $1.25\ \mathrm{V}$ unless $R_1$ is resized so that $R_1 \parallel R_{\text{n-well}} = 10\ \mathrm{k\Omega}$.

### Step 4 — Second-order circuit trade-offs and net voltage coefficient

- Nonlinearity of the parallel n-well: The n-well itself forms a reverse-biased junction with the grounded $\mathrm{p}^-$ substrate ($V_{R,\text{sub}}(x) = v_{\text{well}}(x)$), so $R_{\text{n-well}}$ still exhibits its own large voltage coefficient $K_{\text{n-well}}$. Differentiating $1/R_{\text{eq}} = 1/R_1 + 1/R_{\text{n-well}}$ with respect to voltage while taking $dR_1/dV \approx 0$ (bootstrapped $R_1$) yields the equivalent voltage coefficient of the parallel combination:

$$
K_{\text{eq}} = \frac{1}{R_{\text{eq}}}\frac{dR_{\text{eq}}}{dV} \approx \frac{R_1}{R_1 + R_{\text{n-well}}}\,K_{\text{n-well}}.
$$

Thus the net voltage coefficient is smaller than the original $K_1 = 200\ \mathrm{ppm/V}$ only if $R_{\text{n-well}}/R_1 > K_{\text{n-well}}/K_1 - 1$, and much smaller than $K_1$ only if $R_{\text{n-well}}/R_1 \gg K_{\text{n-well}}/K_1 - 1$. Although the n-well sheet resistance ($\sim 1\ \mathrm{k\Omega/\square}$) is roughly $10\times$ larger than that of the $\mathrm{p}^+$ diffusion ($\sim 100\ \mathrm{\Omega/\square}$), the well must enclose the $\mathrm{p}^+$ strip ($W_{\text{well}} > W_{p^+}$), so $R_{\text{n-well}}/R_1$ is typically only $\sim 3\text{–}10$. Because a typical CMOS n-well has $K_{\text{n-well}} \sim 5000\text{–}10000\ \mathrm{ppm/V}$ ($25\text{–}50\times$ larger than $K_1$), the overall $K_{\text{eq}}$ of $R_1 \parallel R_{\text{n-well}}$ is not guaranteed to be smaller than $200\ \mathrm{ppm/V}$ and can even exceed it if $R_{\text{n-well}}$ is not sufficiently large.
- Parasitic capacitance: Whereas tying the n-well to $5\ \mathrm{V}$ AC-grounded the well-to-substrate capacitance, bootstrapping the n-well connects the large n-well/$\mathrm{p}^-$ substrate junction capacitance directly to the signal nodes $v_{in}$ and $v_{out}$. (The $\mathrm{p}^+$/n-well junction capacitance is at its zero-bias maximum, but carries almost zero AC voltage drop because both sides track together.)

In summary, the Fig. P2.4-7 connection essentially eliminates the diffused resistor $R_1$'s own depletion-modulation voltage dependency, at the cost of a parallel $R_{\text{n-well}}$ path (whose own voltage coefficient sets a residual $K_{\text{eq}} \approx [R_1/(R_1 + R_{\text{n-well}})]K_{\text{n-well}}$ that may remain significant or even exceed $K_1$ depending on process parameters) and added substrate parasitic capacitance.
