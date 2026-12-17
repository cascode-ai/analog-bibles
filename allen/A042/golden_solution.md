# Golden Solution - A042

## Reference answer

Modeling the $0.05\ \mu\mathrm{m}$ edge variation as a side-length tolerance $|\delta| \le 0.05\ \mu\mathrm{m}$ on each square top plate of drawn side $d$, the side must satisfy $d \ge 200.1\ \mu\mathrm{m} \approx 200\ \mu\mathrm{m}$, giving a capacitor size of $\approx 200\ \mu\mathrm{m} \times 200\ \mu\mathrm{m} = 4\times 10^4\ \mu\mathrm{m}^2$ ($\approx 40\ \mathrm{pF}$ at $1\ \mathrm{fF/\mu m^2}$).

- Square-plate capacitance (uniform oxide, fringing neglected): $C = C_{\mathrm{area}}(d \pm 0.05\ \mu\mathrm{m})^2$; worst-case pair mismatch occurs when $C_1$ is at $d + 0.05\ \mu\mathrm{m}$ and $C_2$ is at $d - 0.05\ \mu\mathrm{m}$.
- Exact $0.1\%$ bound: $\left(\dfrac{d + 0.05}{d - 0.05}\right)^2 \le 1.001 \implies \dfrac{d + 0.05}{d - 0.05} \le \sqrt{1.001} \approx 1.0005 \implies d \ge \dfrac{0.05(1 + 1.0005)}{0.0005} = 200.1\ \mu\mathrm{m}$.
- Small-error approximation: $\dfrac{\Delta C}{C} \approx \dfrac{4\delta}{d} = \dfrac{0.20\ \mu\mathrm{m}}{d} \le 0.001 \implies d \ge 200\ \mu\mathrm{m}$. (If $0.1\%$ applies to a single capacitor's deviation from nominal, $2\delta/d \le 0.001 \implies d \ge 100\ \mu\mathrm{m}$; if $\pm 0.05\ \mu\mathrm{m}$ acts independently on each of two opposite edges so each side varies by $\pm 0.10\ \mu\mathrm{m}$, the required side doubles.)

## Grading notes

+2: side ≈ 200 µm (195–205 µm) from the worst-case opposite deviations of the two capacitors (area ≈ 4×10⁴ µm²; 400 µm also accepted if a ±0.05 µm shift on each of two opposite edges, i.e. ±0.10 µm per side, is explicitly stated). +1: 100 µm with a clearly stated assumption that each capacitor alone must stay within 0.1% (or that only one varies), or 200 µm with a muddled derivation. 0: correct expression for C but no final size, or a final size off by a slip. −2 (asserted as fact): sizes of a few µm to tens of µm (e.g. 50 µm from δ/d = 0.001), or a claim that matching is independent of size.
