# Detailed solution - A465

Write all output levels in LSBs of the 6-bit DAC as functions of $x$. There are only two kinds of adjacent-code steps—inside a group of eight codes and at a group transition—so the overall DNL is the larger magnitude of two simple functions of $x$; set it to $1\,\mathrm{LSB}$ and pick the largest root.

### Step 1 — Output in LSBs

With $1\,\mathrm{LSB}=V_{REF}/64$ and code $k=8m+n$ ($m=4b_0+2b_1+b_2\in\{0,\dots,7\}$ the MSB-subDAC value and $n=4b_3+2b_4+b_5\in\{0,\dots,7\}$ the LSB-subDAC value):

$$
v_{OUT}=\frac{m}{8}V_{REF}+\frac{n}{8}\cdot\frac{V_{REF}}{x}=\left(8m+\frac{8n}{x}\right)\mathrm{LSB}.
$$

For $x=8$ this reduces to $k\,\mathrm{LSB}$, the ideal 6-bit characteristic.

### Step 2 — DNL of the two kinds of steps

$$
\begin{aligned}
\text{in-group }(n\to n+1):&\quad \Delta v_g=\frac{8}{x}\,\mathrm{LSB},&\quad \mathrm{DNL}_g&=\left(\frac{8}{x}-1\right)\mathrm{LSB},\\
\text{group transition }(n=7\to 0,\ m\to m+1):&\quad \Delta v_t=\left(8-\frac{56}{x}\right)\mathrm{LSB},&\quad \mathrm{DNL}_t&=\left(7-\frac{56}{x}\right)\mathrm{LSB}.
\end{aligned}
$$

Because the seven in-group steps and one group-transition step across each MSB increment always sum to $8\,\mathrm{LSB}$, the two DNL expressions satisfy $\mathrm{DNL}_t = -7\,\mathrm{DNL}_g$. Hence $|\mathrm{DNL}_t| = 7|\mathrm{DNL}_g| \ge |\mathrm{DNL}_g|$ for all $x \neq 0$, so the overall DAC DNL is always governed by the group transitions:

$$
\mathrm{DNL}=\max\!\left(|\mathrm{DNL}_g|,\,|\mathrm{DNL}_t|\right)=|\mathrm{DNL}_t|=\left|7-\frac{56}{x}\right|\mathrm{LSB}.
$$

### Step 3 — Where the DNL reaches 1 LSB

Both expressions vanish at $x=8$. For $x>8$ the transition DNL is positive and increases monotonically with $x$, while $|\mathrm{DNL}_g|<1\,\mathrm{LSB}$ for all $x>4$. The transition DNL reaches $+1\,\mathrm{LSB}$ at

$$
7-\frac{56}{x}=1\quad\Longrightarrow\quad x=\frac{56}{6}=\frac{28}{3}\approx 9.33,
$$

where the in-group DNL is only $\mathrm{DNL}_g = (8/(28/3)-1)\,\mathrm{LSB} = -\frac{1}{7}\,\mathrm{LSB} \approx -0.14\,\mathrm{LSB}$. For $x<8$ the transition DNL becomes negative and reaches $-1\,\mathrm{LSB}$ at $7-56/x=-1$, i.e. $x=7$ (where $\mathrm{DNL}_g = (8/7-1)\,\mathrm{LSB} = +\frac{1}{7}\,\mathrm{LSB} \approx +0.14\,\mathrm{LSB}$ and $\Delta v_t = 0\,\mathrm{LSB}$). For all $x < 7$ (including $x < 0$), $|\mathrm{DNL}_t| > 1\,\mathrm{LSB}$; in particular, at $x = 4$ where $\mathrm{DNL}_g = +1\,\mathrm{LSB}$, the transition DNL is already $-7\,\mathrm{LSB}$. Thus $|\mathrm{DNL}|\le 1\,\mathrm{LSB}$ for $7\le x\le 28/3\approx 9.33$.

| $x$ | $\mathrm{DNL}_g$ (LSB) | $\mathrm{DNL}_t$ (LSB) |
|---|---|---|
| $7$ | $+1/7 \approx +0.14$ | $-1$ |
| $8$ | $0$ | $0$ |
| $28/3 \approx 9.33$ | $-1/7 \approx -0.14$ | $+1$ |

The largest divisor that causes a $1\,\mathrm{LSB}$ DNL is $x=28/3\approx 9.33$; any larger $x$ makes the DNL exceed $1\,\mathrm{LSB}$ at the group transitions.
