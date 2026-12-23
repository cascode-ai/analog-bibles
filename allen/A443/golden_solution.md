# Golden Solution - A443

## Reference answer

$$
v_{OUT} = \frac{2C}{2C + C_L}\left(\frac{b_0}{2} + \frac{b_1}{4} + \cdots + \frac{b_{N-1}}{2^N}\right)V_{REF} = \frac{1}{1 + C_L/(2C)}\sum_{i=0}^{N-1} b_i 2^{-(i+1)}V_{REF}.
$$

- **Derivation summary**: The total array capacitance (binary-weighted bit capacitors plus the terminating capacitor $C/2^{N-1}$) is $\sum_{i=0}^{N-1} C/2^i + C/2^{N-1} = 2C$. During $\varphi_1$, all capacitors (including $C_L$) are discharged, so the initial charge on the top-plate node is zero. During $\varphi_2$, let $C_{eq} = \sum_{i=0}^{N-1} b_i C/2^i$ be the total capacitance whose bottom plate connects to $V_{REF}$; the remaining capacitance $(2C - C_{eq}) + C_L$ connects to ground. Charge conservation on the floating top-plate node gives $C_{eq}(V_{REF} - v_{OUT}) = (2C - C_{eq} + C_L)v_{OUT}$, hence $v_{OUT} = \dfrac{C_{eq}}{2C + C_L}V_{REF}$.
- **Influence of $C_L$**: A nonzero $C_L$ attenuates every output level by the same code-independent factor $\dfrac{2C}{2C + C_L} = \dfrac{1}{1 + C_L/(2C)} < 1$, introducing a pure gain error without offset error or nonlinearity (and reducing to the ideal DAC characteristic when $C_L = 0$).

## Grading notes

+2: the expression above or an equivalent form ($v_{OUT} = C_{eq}V_{REF}/(2C + C_L)$ with $C_{eq} = \sum_{i=0}^{N-1} b_i C/2^i$ explicitly defined; noting that $C_L$ scales every output by the uniform factor $2C/(2C + C_L)$ is helpful, though the explicit formula already displays this effect). +1: correct divider form $2C/(2C + C_L)$ (or $1/(1 + C_L/(2C))$) and method with a minor slip in the bit weights or index bounds. 0: correct charge-conservation method, but omitting the terminating capacitor $C/2^{N-1}$ or replacing it by $C_L$ instead of placing them in parallel (giving denominator $(2 - 2^{-(N-1)})C + C_L$), making a sign/algebra slip in the denominator (e.g., $2C - C_L$), or leaving the answer as $C_{eq}V_{REF}/(2C + C_L)$ without expressing $C_{eq}$ in terms of $b_i$ and $C$. −2 (asserted as fact): $C_L$ placed in the numerator (e.g., $(C_{eq} + C_L)/(2C + C_L)$), claiming $v_{OUT}$ is unaffected by $C_L$, or taking the total array capacitance as $C$ instead of $2C$.
