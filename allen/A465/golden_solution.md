# Golden Solution - A465

## Reference answer

$x = 28/3 \approx 9.33$.

Derivation ($1\,\mathrm{LSB} = V_{REF}/64$; code $k = 8m + n$, $m \in \{0,\dots,7\}$ MSB value, $n \in \{0,\dots,7\}$ LSB value):
- Output: $v_{OUT} = (m/8)V_{REF} + (n/8)(V_{REF}/x) = (8m + 8n/x)\,\mathrm{LSB}$.
- Steps inside a group ($n \to n+1$): $(8/x)\,\mathrm{LSB} \implies \mathrm{DNL}_g = (8/x - 1)\,\mathrm{LSB}$ (strictly within $(-1, +1)\,\mathrm{LSB}$ for all $x > 4$).
- Steps at a group transition ($n$: $7 \to 0$, $m \to m+1$): $(8 - 56/x)\,\mathrm{LSB} \implies \mathrm{DNL}_t = (7 - 56/x)\,\mathrm{LSB} = -7\,\mathrm{DNL}_g$.
- Because $|\mathrm{DNL}_t| = 7|\mathrm{DNL}_g| \ge |\mathrm{DNL}_g|$ for all $x \neq 0$, the overall DNL is always $|\mathrm{DNL}_t| = |7 - 56/x|\,\mathrm{LSB}$.
- For $x > 8$ the transition DNL is positive and grows with $x$; it reaches $+1\,\mathrm{LSB}$ at $7 - 56/x = 1$, i.e. $x = 56/6 = 28/3 \approx 9.33$ (where $\mathrm{DNL}_g = -\frac{1}{7}\,\mathrm{LSB} \approx -0.14\,\mathrm{LSB}$). On the lower side, $|\mathrm{DNL}| = 1\,\mathrm{LSB}$ is reached at $x = 7$ ($\mathrm{DNL}_t = -1\,\mathrm{LSB}$, $\mathrm{DNL}_g = +\frac{1}{7}\,\mathrm{LSB} \approx +0.14\,\mathrm{LSB}$). Thus $7 \le x \le 28/3 \approx 9.33$ keeps $|\mathrm{DNL}| \le 1\,\mathrm{LSB}$, and the largest $x$ giving a $1\,\mathrm{LSB}$ DNL is $28/3 \approx 9.33$.

## Grading notes

- +2: $x = 28/3 \approx 9.33$ ($\pm 0.05$) with the group-transition step $(8 - 56/x)\,\mathrm{LSB}$ (or $\mathrm{DNL}_t = (7 - 56/x)\,\mathrm{LSB}$, or equivalent) identified. Mentioning the lower limit $x = 7$ is a plus, not required.
- +1: correct method and transition-step expression with a minor arithmetic slip in the final value, or only the range $7 \le x \le 28/3$ (or $7$–$9.33$) given without singling out $28/3 \approx 9.33$ as the largest value.
- 0: correct in-group analysis with an incorrect transition-step expression giving a different value, or correct transition equation with only the lower root $x = 7$ given instead of $28/3 \approx 9.33$, with sound reasoning otherwise.
- −2 (asserted as fact): $x = 6$ (the value for $M = K = 2$), $x = 4$ (from setting only $\mathrm{DNL}_g = +1\,\mathrm{LSB}$ while ignoring the $-7\,\mathrm{LSB}$ group transition), $x = 16$ (from setting $\mathrm{DNL}_g = -0.5\,\mathrm{LSB}$), or another value from a wrong model.
