/* Section 1.3.2: bilingual lesson, guided path, experiment and reference data. */
(() => {
  const { pair, formula, question, symbol, p, stage, step, sym, block, q, origin, P, S, commonSymbols, corrSymbols } = window.FourierSectionBuilders;
  const properties = [
    stage(["换序", "Swap inputs"], ["先观察同一对有限窗，想象交换 f 与 h 的角色；x 不变。", "For the same two finite windows, exchange the roles of f and h without changing x."], { ...origin, a: 1.5, x0: 0.5 }, [["积分值不变", "Integral stays the same"], ["符号必变号", "Its sign must reverse"], ["只有中心相等", "Equal only at zero"]], 0, [["对。换元 u=x−τ 可使两个因子互换。", "Yes. Substitution u=x−τ interchanges the two factors."], ["卷积积分是乘积的积分，不因交换顺序变号。", "Interchanging factors does not change its sign."], ["换元对每个 x 都有效，不只中心。", "The substitution works at every x."]]),
    stage(["加上另一输入", "Add another input"], ["把 f 分成两束 f₁+f₂，先各自同 h 卷积，再比较求和。", "Split f into f₁+f₂; convolve each with h, then compare their sum."], { ...origin, x0: -0.5 }, [["输出逐项相加", "Outputs add term by term"], ["输出应相乘", "Outputs must multiply"], ["只有等宽窗可分配", "Only equal-width windows distribute"]], 0, [["对。积分对被积函数的加法是线性的。", "Yes. Integration is linear in the input."], ["这里用的是线性积分，不是输出相乘。", "The integral is linear, not a multiplication of outputs."], ["只要积分存在，分配律不要求矩窗等宽。", "No equal-width requirement; integrals must exist."]]),
    stage(["三次叠加", "Three factors"], ["加入第三个响应 k；比较先算 f*h 还是先算 h*k。", "Add a third response k. Compare computing f*h first or h*k first."], { ...origin, a: 2 }, [["合适的可积条件下结果相同", "Same result under suitable integrability"], ["只有 h 是 δ 才相同", "Same only if h is delta"], ["积分次序可任意改变而不需条件", "Reordering needs no conditions"]], 0, [["对。可绝对积分等条件允许交换积分顺序，再整理变量。", "Yes. Conditions such as absolute integrability permit swapping integral order."], ["δ 是特例，不是结合律前提。", "Delta is a special case, not the requirement."], ["换积分次序需要可积条件，不能省略。", "Changing integral order needs an integrability condition."]]),
    stage(["看输出含义", "Interpret the output"], ["两扇有限矩窗卷积的输出是否仍然只占原来的宽度？", "Does the output of two finite rectangles occupy only the original width?"], { ...origin, a: 2, x0: 1 }, [["支撑宽度通常相加", "Support widths generally add"], ["输出支撑一定更窄", "Support must shrink"], ["平移不能改变重叠", "Shift cannot affect overlap"]], 0, [["对。两个支撑相加形成更宽的非零位移范围。", "Yes. The supports add to a broader range of nonzero shifts."], ["卷积的支撑可扩展；不等同尖锐化。", "Convolution can broaden support rather than sharpen it."], ["平移改变交集，正是本节图板的观察量。", "Shift changes overlap, the observable in this chart."]]),
    stage(["换模型检验", "Transfer to a new model"], ["将 h 换成宽 2 的非负窗、f 宽 1；在中心先预测 f*h 与 h*f 谁大。", "Use a nonnegative width-2 h and width-1 f. Predict which order is larger at center before seeing the readout."], { ...origin, a: 2 }, [["相等", "Equal"], ["f*h 更大", "f*h larger"], ["h*f 更大", "h*f larger"]], 0, [["对。换序不改变卷积，输入宽度不同也一样。", "Yes. Commutativity holds even for different input widths."], ["先算的因子不会让交叠面积增大。", "The order of factors does not enlarge the overlap."], ["宽窗放在前面也不改变积分结果。", "A wider first factor does not alter the integral."]])
  ];
  const item = {
      id: "1.3.2", title: ["卷积运算定律", "Convolution laws"], pages: "14", pdf: "16", firstPage: 16,
      lead: ["已知道卷积怎么算；交换两输入、拆成两束或串联多个响应，输出会怎样？", "Now that convolution has a definition, what changes when you swap inputs, split them or chain responses?"],
      bridge: [["先前通过重叠面积求出了单次卷积。", "Previously we computed one convolution from overlap area."], ["现在把积分的换元、线性与交换积分次序变成可检验的规则。", "Now test substitutions, linearity and permissible integration-order changes."], ["随后用理想 δ 检验这些规则的物理解释。", "Then test the rules with ideal impulses."]],
      question: ["三个滤波步骤能随意换顺序和分组吗？", "Can three filtering stages always be reordered and regrouped?"], setup: ["本节先对积分存在且可适当交换次序的函数使用卷积定律；图中有限矩窗满足条件。", "Use the laws for functions with existing integrals and justifiable interchange; the plotted finite rectangles satisfy them."], terms: [["交换律：换两个卷积因子的顺序，不改变输出。", "Commutativity: swapping two convolution factors leaves the output unchanged."], ["分配律来自积分对加法的线性；结合律换积分次序前需要可积条件。", "Distributivity follows from linear integration; associativity needs integrability to exchange integral order."]],
      observe: ["用宽度不同的两矩窗试 x=0.5，先预测交换角色后读数是否变化。", "Use two rectangles of unequal widths at x=0.5; predict whether swapping their roles changes the value."], stages: properties,
      recap: [["交换律由 u=x−τ 换元得出；图中宽窗和窄窗交换不改变输出。", "Commutativity follows from u=x−τ; swapping wide and narrow windows leaves the output unchanged."], ["分配律允许把和拆开分别卷积，再把结果相加。", "Distributivity splits a sum into separate convolutions and adds the results."], ["结合律需要对积分存在与交换次序的条件作出说明。", "Associativity requires conditions permitting interchange of the integrals."]],
      blocks: [
        block(["交换两个输入", "Swap the inputs"],["回顾上一节：固定输出位置 x，把每个输入位置 τ 的输入值 f(τ)，乘以相对间距 x−τ 处的响应 h(x−τ)，再对整条输入累加；得到输出 g(x)。下面用换元比较 f*h 与 h*f。", "Recall the previous section: hold output position x fixed. Multiply each input value f(τ) by response h(x−τ) at relative distance x−τ, then integrate over the input. This gives output g(x). Use substitution below to compare f*h and h*f."], String.raw`(f*h)(x)=(h*f)(x)`,["这表示每个输出位置 x 的卷积值相同，因此整条输出函数相同。", "The convolution values agree at every x, so the whole output functions agree."],["x 固定，令新积分变量 z 等于 x−τ。响应因子因此变成 h(z)，输入因子变成 f(x−z)；还要同时改变微分和上下限。", "Hold x fixed and introduce z=x−τ. The response becomes h(z) and the input f(x−z); also change the differential and the integration limits."], ["f=[1,2]、h=[1,1] 时，按编号 0、1、2 逐项算：$1\\times1=1$；$1\\times1+2\\times1=3$；$2\\times1=2$。换序后第1号改算 h[0]×f[1]+h[1]×f[0]=1×2+1×1=3；第0、2号分别为1×1=1、1×2=2。两个长度 2 的序列卷成 3 个输出项，序列仍是一维的。", "For f=[1,2] and h=[1,1], compute by indices 0,1,2: $1\\times1=1$; $1\\times1+2\\times1=3$; $2\\times1=2$. After swapping, index 1 uses h[0]×f[1]+h[1]×f[0]=1×2+1×1=3; indices 0 and 2 give 1×1=1 and 1×2=2. Two length-2 sequences produce three output entries; they are still one-dimensional sequences."], ["既然交换两个因子不改变输出，下一步问：一个输入若能写成两项之和，能否先分别计算再相加？", "Since swapping the two factors does not change the output, next ask whether a sum of two inputs can be convolved separately and then added."], ["目标：从定义证明整条输出函数相同。固定 x，引入新变量 $z=x-\\tau$，同时跟踪 τ 到 z 的映射、微分和积分上下限。", "Goal: prove equality of the whole output functions from the definition. Hold x fixed, introduce $z=x-\\tau$, and track the map from τ to z, the differential and the integration limits."], String.raw`\begin{aligned}
(f*h)(x)
&=\int_{-\infty}^{\infty}f(\tau)h(x-\tau)\,d\tau\\
&=\int_{\infty}^{-\infty}f(x-z)h(z)\,(-dz)\\
&=\int_{-\infty}^{\infty}h(z)f(x-z)\,dz\\
&=(h*f)(x)
\end{aligned}`, ["由 $z=x-\\tau$ 得 $\\tau=x-z$、$d\\tau=-dz$。当 τ 从 $-\\infty$ 增至 $\\infty$ 时，z 从 $\\infty$ 减至 $-\\infty$；上下限互换与 $d\\tau=-dz$ 的负号相消。现在 h(z) 扮演输入，f(x−z) 扮演响应；普通乘法交换两因子后，最后的积分正是 h*f 在同一个 x 处的定义。", "From $z=x-\\tau$, $\\tau=x-z$ and $d\\tau=-dz$. As τ increases from $-\\infty$ to $\\infty$, z decreases from $\\infty$ to $-\\infty$; reversing the limits cancels the minus sign in $d\\tau=-dz$. Now h(z) acts as input and f(x−z) as response. After exchanging the ordinary factors, the last integral is exactly the definition of h*f at the same x."]),
        block(["把输入拆成两路", "Split the input into two paths"],["设 u、v 是两路输入，h 是共同响应。固定 x，在同一个输入位置 τ 先把两路值相加，再乘同一个响应值。每个位置都可按普通乘法的分配律拆开；接着分别积分。", "Let u and v be two input paths with the same response h. At fixed x and one input position τ, add their values and multiply by the shared response value. Ordinary multiplication distributes at every position; then integrate each term."], String.raw`(u+v)*h=u*h+v*h`,["右边得到两个输出函数，再在同一个输出位置相加。若第二路输入乘常数 c，第二路输出也乘 c；c 可以为负。", "Add the two output functions at matching output positions. If a constant c multiplies the second input, it also multiplies that output. Negative c is allowed."],["两条路线共用相同的响应和相对间距；先在每个 τ 处展开乘法，再对 τ 积分，便能认出两个独立卷积。", "Both paths share the same response and relative distance. Expand the product at each τ and integrate over τ to recognize the two independent convolutions."], ["u=[1,0]、v=[0,2]、h=[1,1] 时，先相加得到 u+v=[1,2]，卷积为 [1,3,2]。分别卷积得到 u*h=[1,1,0] 与 v*h=[0,2,2]，按编号相加也是 [1,3,2]。例如编号 1 是 $1+2=3$。", "With u=[1,0], v=[0,2] and h=[1,1], adding first gives u+v=[1,2] and convolution [1,3,2]. Convolving separately gives u*h=[1,1,0] and v*h=[0,2,2], whose indexwise sum is also [1,3,2]. For example, index 1 is $1+2=3$."], ["分配律处理的是“输入相加”；若把两个响应依次串联，就会遇到先算哪一对卷积的分组问题。", "Distributivity handles added inputs; chaining two responses raises a different question: which pair of convolutions is computed first."], ["目标：证明两路输入的总响应等于两路响应之和。固定输出位置 x，对同一个 τ 展开输入和，再利用积分对加法的线性。", "Goal: prove that the response to added inputs equals the sum of the two responses. Hold output x fixed, expand the input sum at the same τ, and use linearity of the integral over addition."], String.raw`\begin{aligned}
((u+v)*h)(x)
&=\int_{-\infty}^{\infty}[u(\tau)+v(\tau)]h(x-\tau)\,d\tau\\
&=\int_{-\infty}^{\infty}u(\tau)h(x-\tau)\,d\tau\\
&\quad+\int_{-\infty}^{\infty}v(\tau)h(x-\tau)\,d\tau\\
&=(u*h)(x)+(v*h)(x)
\end{aligned}`, ["每一行的 h 都取在 $x-\\tau$，没有漏掉平移。两个积分分别等于 u*h 与 v*h 在 x 处的值；它们各自存在时，右端相加才有意义。这里 u、v 是函数名，不是前面换元用的变量。", "Every line samples h at $x-\\tau$, so no shift is lost. The two integrals are the values of u*h and v*h at x; their sum is meaningful when both exist. Here u and v are function names, not substitution variables."]),
        block(["把多次作用重新分组", "Regroup cascading responses"],["现在有 u、v、h 三个函数。左边先算 u*v，再与 h 卷积；右边先算 v*h，再与 u 卷积。s 和 τ 是两层积分的扫描位置，x 固定。下面展开左边，说明改变分组需要什么运算。", "There are three functions u, v, and h. The left side convolves u*v with h; the right convolves u with v*h. The coordinates s and τ scan the two integrals, while x stays fixed. Expand the left side below to see what regrouping requires."], String.raw`((u*v)*h)(x)=(u*(v*h))(x)`,["只要卷积存在并允许相应的积分重排，两条路线的最终函数相同；中间函数不必相同。", "When the convolutions exist and the interchange is justified, both final functions agree. Their intermediate functions need not agree."],["先把中间函数 u*v 的定义代入外层，再合法交换积分顺序。随后固定 s，令 z=τ−s，识别内层为 v*h；不能只移动括号而跳过这一步。", "Insert the definition of u*v into the outer integral and justify interchanging the integrals. Then hold s fixed and set z=τ−s to identify v*h inside. Moving brackets alone skips this essential operation."], ["取 f=[1,2]、h=[1,1]、k=[1,0,1]。先算 f*h=[1,3,2]，再与 k 卷积得 [1,3,3,3,2]；另一条路线先算 h*k=[1,1,1,1]，再与 f 卷积，最终相同。左路线中间长度为 $2+2-1=3$，最终长度为 $3+3-1=5$；右路线中间长度为 $2+3-1=4$，最终为 $2+4-1=5$。两路先配对的对象不同，所以中间长度不同；这只是有限序列变长，不是从二维变成三维。", "Take f=[1,2], h=[1,1] and k=[1,0,1]. First f*h=[1,3,2], then convolution with k gives [1,3,3,3,2]; the other route first gives h*k=[1,1,1,1], then convolution with f, with the same final result. The left intermediate length is $2+2-1=3$, then the final length is $3+3-1=5$. The right intermediate length is $2+3-1=4$, then the final length is $2+4-1=5$. The first pair differs, so the intermediate lengths differ; this is a longer finite sequence, not a change from two dimensions to three."], ["括号改变先算哪一对，不改变最终的线性累加；但这并不自动允许任意发散积分重排。下一步说明何时可以合法换序。", "Brackets change which pair is computed first, not the final linear accumulation; this does not automatically permit arbitrary divergent integrals to be reordered. The next step states when the interchange is valid."], ["目标：展开左边结合方式，合法交换两层积分，再识别内层。先写出 $(u*v)$ 后再与 h 卷积的双积分，以下积分都在全直线上。", "Goal: expand the left association, legally interchange the two integrals, and identify the inner one. First write the double integral that convolves $(u*v)$ with h; all integrals below are over the whole line."], String.raw`\begin{aligned}
((u*v)*h)(x)
&=\int\left[\int u(s)v(\tau-s)\,ds\right]h(x-\tau)\,d\tau\\
&=\iint u(s)v(\tau-s)h(x-\tau)\,ds\,d\tau\\
&=\iint u(s)v(z)h(x-s-z)\,dz\,ds\\
&=\int u(s)\left[\int v(z)h(x-s-z)\,dz\right]ds\\
&=(u*(v*h))(x)
\end{aligned}`, ["固定 s，令 $z=\\tau-s$，则 $\\tau=s+z$、$d\\tau=dz$，z 的积分范围仍是整条直线。内层中的 $h(x-s-z)$ 正是 $(v*h)(x-s)$ 所需的自变量；外层因此是 u 与 $v*h$ 的卷积。交换 s、τ 积分次序须由绝对可积等条件保证。", "At fixed s, set $z=\\tau-s$, so $\\tau=s+z$ and $d\\tau=dz$, with z still integrated over the whole line. The inner $h(x-s-z)$ is exactly the response argument in $(v*h)(x-s)$; the outer integral is therefore the convolution of u with $v*h$. Absolute integrability or a similar condition must justify interchanging the s and τ integrals."]),
        block(["这三条何时可以这样用", "When these laws may be used"],["有限序列只有有限项；连续卷积还需检查全域积分是否存在。先说明一个常用充分条件：把每个函数取绝对值后，全域积分都是有限数。下面用三角不等式求出有限上界。", "Finite sequences have finitely many terms. Continuous convolution also requires existing full-domain integrals. One standard sufficient condition is a finite integral of the absolute value of every input function. The triangle inequality below gives a finite bound."], String.raw`f,h\in L^1\quad\Rightarrow\quad\|f*h\|_1\le\|f\|_1\|h\|_1`,["L¹ 表示全域绝对值积分有限的函数类。各输入都满足这个条件，可保证对应积分恒等式；在一般 L¹ 情形，函数等式按几乎处处的意义理解，即允许在不贡献积分的零测集（例如有限个点）上不同。当前有限窗算例的每个位置均可直接计算。", "L¹ denotes functions with finite full-domain absolute integral. Requiring this for each input guarantees the integral identities. For general L¹ functions, the identities hold almost everywhere: they may differ on sets of zero measure, such as finitely many points, which do not affect the integral. Every position in these finite-window examples can be computed directly."],["三角不等式把相消后的绝对值，控制在所有贡献绝对值的总和之下。对 x 积分后，固定 τ 令 z=x−τ，内层的 h 积分与 τ 无关。", "The triangle inequality bounds the absolute net result by the sum of absolute contributions. Integrate over x, then hold τ fixed and set z=x−τ. The inner integral of h is independent of τ."], ["高 1、宽 1 的矩窗有 $\\|f\\|_1=1$；高 1、宽 2 的矩窗有 $\\|h\\|_1=2$，所以它们的卷积满足上述充分条件；三个这样的有限窗也都在 $L^1$ 中。对照之下，若在全直线上取 f=h=1，则任意固定 x 处的 $(f*h)(x)=\\int 1\\,d\\tau$ 已经发散；截断到 [-L,L] 只得到 2L，它随 L 增大而无界，不能当作一个有限卷积值。", "A height-1, width-1 rectangle has $\\|f\\|_1=1$; a height-1, width-2 rectangle has $\\|h\\|_1=2$, so their convolution meets the sufficient condition; three such finite windows are also in $L^1$. By contrast, if f=h=1 on the whole line, then $(f*h)(x)=\\int 1\\,d\\tau$ already diverges at every fixed x; truncating to [-L,L] gives only 2L, which grows without bound and is not a finite convolution value."], ["有限和只能帮助看清运算路线，不能证明一般连续积分存在。下一节把理想 δ 作为特殊的卷积核，改用它对测试函数的积分作用来理解。", "Finite sums help expose the operations but do not prove existence for general continuous integrals. The next section treats the ideal δ as a special convolution kernel using its action on test functions."], ["目标：说明为什么绝对可积能排除常数函数的发散，并给出卷积范数的上界。先定义 $L^1$ 范数，再对输出取绝对值并换元。", "Goal: explain why absolute integrability rules out the constant-function divergence and gives a bound on the convolution norm. First define the $L^1$ norm, then bound the absolute output and substitute."], String.raw`\begin{aligned}
\|f\|_1&=\int_{-\infty}^{\infty}|f(\tau)|\,d\tau,\\
\int_{-\infty}^{\infty}|(f*h)(x)|\,dx
&\le\iint |f(\tau)|\,|h(x-\tau)|\,d\tau\,dx\\
&=\left(\int_{-\infty}^{\infty}|f(\tau)|\,d\tau\right)
\left(\int_{-\infty}^{\infty}|h(z)|\,dz\right)\\
&=\|f\|_1\,\|h\|_1<\infty
\end{aligned}`, ["第二行用三角不等式；第三行固定 τ，令 $z=x-\\tau$，所以 $dx=dz$，内层积分与 τ 无关。先对非负绝对值被积函数交换积分，再由两范数有限得到有限上界。这个有限上界是充分条件带来的结论，不表示所有可积函数都只能满足这一条件，也不表示有限数组演示已经证明了连续情形。", "The second line uses the triangle inequality. In the third line, hold τ fixed and set $z=x-\\tau$, so $dx=dz$ and the inner integral is independent of τ. Interchange is valid for this nonnegative absolute-value integrand; the finite input norms then make the bound finite. This finite bound follows from the sufficient condition; it does not say every admissible function must meet this condition, nor does a finite-array demonstration prove the continuous case."]),
      ],
      questions: [q("1.3.2:q1", ["对于可积函数，哪条表示卷积的交换律？", "Which equation is convolution's commutative law?"], [["f*h=h*f", "f*h=h*f"], ["f*h=−h*f", "f*h=−h*f"], ["f*h=f+h", "f*h=f+h"]], 0, [["对，由 z=x−τ 换元。", "Yes, substitute z=x−τ."], ["换元不会产生整体负号。", "No global minus sign survives the change of limits."], ["卷积不是两函数直接相加。", "Convolution is not addition."]]), q("1.3.2:q2", ["把输入 u+v 与 h 卷积应如何展开？", "How should (u+v)*h expand?"], [["u*h+v*h", "u*h+v*h"], ["(u*h)(v*h)", "(u*h)(v*h)"], ["u+v+h", "u+v+h"]], 0, [["对，积分关于加法线性。", "Yes, integration is linear."], ["两路输出应相加而不是相乘。", "The outputs add, not multiply."], ["每一路仍需与 h 卷积。", "Each path still needs convolution with h."]]), q("1.3.2:q3", ["结合律变换积分次序时需要什么？", "What is needed to exchange integration order for associativity?"], [["合适的可积条件", "Suitable integrability"], ["两个函数图像完全相同", "Identical input graphs"], ["只要用字母 u,v,h 就一定成立", "It always holds merely by using symbols"]], 0, [["对，绝对可积是常见充分条件。", "Yes; absolute integrability is a useful sufficient condition."], ["不要求相同。", "The inputs need not match."], ["积分重排不能脱离收敛前提。", "Integral reordering depends on convergence."]])]
    };
  item.symbols = item.id.startsWith("1.3") ? [...commonSymbols] : [...corrSymbols];
  window.FourierLessons.push({
    id: item.id, title: p(...item.title), pages: item.pages, pdf: item.pdf, firstPage: item.firstPage,
    lead: p(...item.lead), challenge: p(...item.question), choices: item.stages[0].choices,
    choiceFeedback: item.stages[0].feedback,
    transfer: { stem: item.stages.at(-1).task, choices: item.stages.at(-1).choices, answer: item.stages.at(-1).answer, feedback: item.stages.at(-1).feedback },
    labHint: p(...item.observe), symbols: item.symbols || [], recap: item.recap.map(v => p(...v)),
    notes: item.blocks.map(b => b.note), questions: item.questions
  });
  window.FourierGuides[item.id] = {
    bridge: item.bridge.map(v => p(...v)), question: p(...item.question), setup: p(...item.setup),
    terms: item.terms.map(v => p(...v)), observe: p(...item.observe), stages: item.stages,
    steps: item.blocks.map(b => b.guide)
  };
  window.FourierIndependentLabData["1.3.2"] = [
    S(["先算清每个数，再换序", "Compute every entry, then swap"],
      ["先看一维有限序列 f=[1,2]、h=[1,1]。点击“查看说明”，跟着编号配对与乘加表算清为什么输出有3项、再与 k 卷积有5项，再勾选换序比较。元素值及编号均为无量纲。", "Use finite 1D sequences f=[1,2] and h=[1,1]. Open “View explanation” and follow the index pairs and product tables to see why there are 3 outputs, then 5 after convolution with k. Select swap to compare. Entries and indices are dimensionless."],
      "laws", { law: "commute", swap: false, gain: 1 }, ["swap"],
      [["两种次序都是[1,3,2]", "Both orders give [1,3,2]"], ["换序会反号", "Swapping negates the result"], ["只有中心相等", "Only the central value agrees"]], 0,
      [["对。有限和里每对乘积只是重新编号。", "Yes. The finite sum reindexes the same products."], ["普通乘法交换不会引入负号。", "Swapping ordinary factors adds no minus sign."], ["逐项比较可见所有编号都一致。", "Every output index agrees."]],
      ["离散例子用于看清运算，不代替连续积分证明；讲义用 z=x−τ 完成换元。", "This discrete example illustrates the operation, not a proof for continuous integrals; the notes use z=x−τ."],
      ["换序不改变输出。接着把 f=[1,2] 拆成两路，比较加法放在卷积前后会怎样。", "Swapping preserves output. Next split f=[1,2] into two paths and compare adding before or after convolution."]),
    S(["两路输入先相加", "Add the input paths first"],
      ["沿用响应 h=[1,1]，把原输入分成 u=[1,0]、v=[0,2]。c 是第二路系数，初值1。路线甲先算 u+cv 再与 h 卷积；路线乙先算 u*h、v*h，再相加为 u*h+c(v*h)。跟着两张路线表计算，再改变 c 作对照。", "Keep h=[1,1] and split the old input into u=[1,0] and v=[0,2]. The second-path coefficient c starts at 1. Path A forms u+cv, then convolves with h. Path B computes u*h and v*h, then adds u*h+c(v*h). Follow both route tables before varying c."],
      "laws", { law: "distribute", gain: 1 }, ["gain"],
      [["两条路线逐项相等", "The paths agree at every index"], ["应把两路输出相乘", "Multiply the path outputs"], ["c为负就不成立", "Fails for negative c"]], 0,
      [["对。每个输入值都按相同线性乘加处理。", "Yes. The same linear multiply-add rule acts on every value."], ["输入是相加，线性运算得到输出相加。", "Input addition leads to output addition under a linear operation."], ["带符号权重仍服从分配律。", "Signed coefficients still obey distributivity."]],
      ["输出相加可以相消；非负亮度只是特殊应用，不是代数定律的前提。", "Outputs may cancel. Nonnegative brightness is a special application, not a requirement of the algebra."],
      ["两路相加可拆开计算。接着保持输入不变，新增第三个响应，比较两次卷积的分组。", "The input sum can be split. Next keep the inputs and add a third response to compare grouping two convolutions."], String.raw`(u+c\,v)*h=u*h+c(v*h)`),
    S(["把中间结果展开", "Expose intermediate results"],
      ["前一步改变加法顺序；现在改变两次卷积的先后分组。沿用 f=[1,2]、h=[1,1]，新增响应 k=[1,0,1]。甲先算 f*h，再与 k 卷积；乙先算 h*k，再与 f 卷积。切换括号，对照两条路线的每个中间值与最终值。", "After rearranging addition, now regroup two convolutions. Keep f=[1,2] and h=[1,1], and add response k=[1,0,1]. A computes f*h, then convolves with k. B computes h*k, then convolves with f. Select a grouping and compare every intermediate and final entry."],
      "laws", { law: "associate", group: "left", gain: 1 }, ["group"],
      [["中间不同，最后均为[1,3,3,3,2]", "Different intermediates; final [1,3,3,3,2]"], ["中间也必须完全一样", "Intermediate arrays must also match"], ["括号随便移，任何积分都允许", "Any integral permits arbitrary regrouping"]], 0,
      [["对。分组改变先算谁，不改最终乘积的累加。", "Yes. Grouping changes what is computed first, not the final accumulated products."], ["f*h 和 h*k 的输入不同，中间当然可不同。", "f*h and h*k use different inputs and may differ."], ["有限和可重排，连续积分还需要交换积分次序的条件。", "Finite sums can be reordered; continuous integrals need interchange conditions."]],
      ["连续情形可用绝对可积作为充分条件。这里不把有限数组计算当作一般存在性证明。", "Absolute integrability is a sufficient continuous-case condition. Finite arrays do not prove general existence."],
      ["三因子分组结果相同。接着回到两路输入，将第二路系数设为负数，看看相加如何产生相消。", "Both groupings agree. Next return to two input paths and make the second coefficient negative to inspect cancellation."], String.raw`(f*h)*k=f*(h*k)`),
    S(["看见相消", "See cancellation"],
      ["沿用两路分配模型，把 c 设为−1。查看中间编号处的正贡献和负贡献。", "Keep the two-path model, set c=−1, and inspect positive and negative contributions at the middle index."],
      "laws", { law: "distribute", gain: -1 }, ["gain"],
      [["中间值为−1，两路仍相等", "Middle value −1; the paths still agree"], ["卷积永远非负", "Convolution is always nonnegative"], ["负系数必须取绝对值", "Take the absolute value of negative coefficients"]], 0,
      [["1−2=−1，两条路线得到同一数。", "1−2=−1 along both paths."], ["只有特定非负输入才保证非负。", "Nonnegativity requires appropriate nonnegative inputs."], ["取绝对值会改掉原来的线性问题。", "Taking absolute values changes the linear problem."]],
      ["相消说明“卷积就是交叠面积”的直观有适用条件。", "Cancellation limits the intuition that convolution is simply overlap area."],
      ["负值也按普通加法处理。接着回到非负连续矩窗，检查输出在哪些位置非零。", "Signed values still follow ordinary addition. Next return to nonnegative continuous rectangles and locate nonzero output positions."]),
    S(["回到连续窗：输出在哪儿非零", "Return to windows: where is output nonzero?"],
      ["前一步允许正负相消；现在专看高度为1的非负连续矩窗，乘积积分可直接用交叠长度计算。f 宽1，h 全宽 a=2。x 是求输出的位置，不是输出值。先跟着上下图找交集，再改变 a 和 x；判断按初始 a=2。", "After signed cancellation, return to nonnegative continuous rectangles of height 1, where overlap length gives the product integral. Input f has width 1 and h has full width a=2. The coordinate x selects an output location, not its value. Follow the two charts, then vary a and x. Answer for the initial a=2."],
      "lawWindows", { a: 2, lag: 0 }, ["a", "lag"],
      [["a=2 时仅 |x|<1.5 有正交叠", "At a=2, positive overlap only for |x|<1.5"], ["输出全宽等于较窄的1", "Full output width equals the narrower 1"], ["峰高总等于宽度和3", "Peak always equals width sum 3"]], 0,
      [["对。两个半宽相加为1.5。", "Yes. The half-widths sum to 1.5."], ["较窄的窗限制峰值，不限制总支撑宽度。", "The narrower rectangle limits peak overlap, not full support."], ["宽度和是支撑范围，不是乘积积分峰值。", "The width sum describes support, not peak integral."]],
      ["正矩窗的支撑宽度相加；带符号函数可能相消，通常只能给包含关系。", "Positive rectangles have additive support widths; signed functions may cancel, so generally use support inclusion."],
      ["最后检查连续运算的使用条件。", "Check conditions for continuous operations."]),
    S(["把充分条件说完整", "State sufficient conditions"],
      ["有限窗积分有有限范围；若换成全域恒为1的 f、h 会怎样？拖动截断半宽 L，观察只算[−L,L]时的结果是否趋于有限值，再判断有限例能说明什么。", "Finite windows have bounded contributions. What if f and h are 1 everywhere? Vary truncation half-width L and observe whether the integral over [−L,L] approaches a finite value. Then judge what the finite examples establish."],
      "lawConditions", { limit: 1 }, ["limit"],
      [["有限和演示恒等关系；连续情形另核实存在与可换序", "Finite sums illustrate identities; check existence/interchange for integrals"], ["程序算得出就证明所有积分存在", "A program result proves all integrals exist"], ["三定律只适用于矩窗", "The laws apply only to rectangles"]], 0,
      [["对。数值例和一般证明是不同证据。", "Yes. A numerical example and a general proof are different evidence."], ["离散截断不能证明无限积分收敛。", "A finite truncation cannot prove convergence of an infinite integral."], ["矩窗是例子，不是定律的适用范围。", "Rectangles are examples, not the full domain of the laws."]],
      ["讲义补全二维一般式及换元、分配、交换积分的依据。", "The notes supply the 2D forms and the reasons for substitution, distribution and integral interchange."],
      ["换一组系数，独立做一次分配。", "Apply distributivity at a new coefficient."]),
    S(["隐藏结果的两路系统", "Two paths with hidden results"],
      ["新输入 u+2v，其中u=[1,0]、v=[0,2]、h=[1,1]。预测第1号输出（编号从0开始）。", "New input u+2v, with u=[1,0], v=[0,2], h=[1,1]. Predict output index 1, counting from zero."],
      "laws", { law: "distribute", gain: 2 }, [],
      [["5", "5"], ["3", "3"], ["4", "4"]], 0,
      [["u*h 在此为1，2(v*h)在此为4，合计5。", "u*h gives 1 here; 2(v*h) gives 4: total 5."], ["3漏掉了新系数2。", "3 omits the new coefficient 2."], ["4只保留第二路，漏掉第一路1。", "4 retains only the second path, missing 1."]],
      ["定律的价值是重排计算，不能丢掉任何一路或系数。", "The laws rearrange computation; they do not discard a path or coefficient."],
      ["在图解回顾中比较三条计算路线。", "Compare all three routes in the recap."]),
  ];
  // Add the new condition control without discarding saved answers or step indices.
  try {
    const key = "fourier-independent-labs-v1";
    const saved = JSON.parse(localStorage.getItem(key));
    let changed = false;
    for (const group of [saved?.["1.3.2"]?.values, saved?.["1.3.2"]?.notes]) {
      if (group?.[5] && group[5].limit === undefined) { group[5].limit = 1; changed = true; }
    }
    if (changed) localStorage.setItem(key, JSON.stringify(saved));
  } catch { /* Persistence is optional for local file reading. */ }
  window.FourierIndependentRecaps["1.3.2"] = [
      ["输入与换序", "Inputs and swapping", "laws", { law: "commute" }],
      ["先算两路再相加", "Convolve paths, then add", "laws", { law: "distribute", gain: 1 }],
      ["显示左括号中间结果", "Expose left-group intermediate", "laws", { law: "associate", group: "left" }],
      ["改括号，保留最终结果", "Regroup, retain final result", "laws", { law: "associate", group: "right" }],
    ];
  window.FourierIndependentNotes.setups["1.3.2"] = P("1.3.1 已经用过“固定输出位置，把输入与翻转平移的响应相乘再积分”。这里先用有限一维序列核对两条计算路线，再把同一乘加规则写成连续卷积并检验三条定律。像 [1,2] 这样的记号表示有 2 个元素的一维序列，不是二维空间；[1,3,2] 表示编号 0、1、2 上的 3 个输出值。", "Section 1.3.1 used “hold the output position, multiply the input by the flipped, shifted response, then integrate.” Here we first check calculation routes with finite one-dimensional sequences, then write the same multiply-and-add rule as continuous convolution and test the three laws. A notation such as [1,2] is a one-dimensional sequence with 2 entries, not a two-dimensional space; [1,3,2] gives 3 output values at indices 0, 1 and 2.");
  window.FourierIndependentNotes.preludes["1.3.2:0"] = { text: P("读数组时先看“长度”和“编号”，不要把它当作几何维度。长度为 $n_a$ 的序列 a 与长度为 $n_b$ 的序列 b 做离散卷积，输出编号从 0 开始，共有 $n_a+n_b-1$ 项。输出第 n 项是所有满足 i+j=n 的乘积 $a[i]b[j]$ 之和；没有被列出的下标视为 0。", "When reading an array, track its length and indices rather than calling them geometric dimensions. A sequence a of length $n_a$ convolved with a sequence b of length $n_b$ has $n_a+n_b-1$ outputs, with indices starting at 0. Output entry n is the sum of all products $a[i]b[j]$ with i+j=n; omitted indices are treated as zero."), tex: String.raw`n_{a*b}=n_a+n_b-1` };
  window.FourierIndependentNotes.preludes["1.3.2:1"] = { text: P("这里 x 是固定的输出位置，τ 是输入位置的积分变量；u(τ)、v(τ) 是两个输入在该位置的值，h(x−τ) 是同一个响应在“输出减输入”这个间距处的值。先把输入在该点相加，再乘同一个响应。c 是第二路的常数系数，可以为负。", "Here x is the fixed output position and τ is the integration variable for input position; u(τ) and v(τ) are the values of two inputs at that position, while h(x−τ) is the same response evaluated at output minus input. Add the inputs at that point first, then multiply by the same response. The coefficient c multiplies the second path and may be negative."), tex: String.raw`(u+v)(\tau)=u(\tau)+v(\tau)` };
  window.FourierIndependentNotes.preludes["1.3.2:2"] = { text: P("在结合律中，u、v、h 是三个函数，s 是第一层卷积的积分位置，τ 是第二层卷积的积分位置，x 仍固定为输出位置。左边的内层先形成 v(τ−s)，外层再用 h(x−τ)。为了在固定 s 时识别内层，令 z=τ−s；这样 τ=s+z、dτ=dz，而 h 的自变量变成 x−s−z。", "In associativity, u, v and h are three functions, s is the integration position in the first convolution, τ is the integration position in the second, and x remains the fixed output position. The left inner integral forms v(τ−s), then the outer integral uses h(x−τ). To identify the inner integral at fixed s, set z=τ−s; then τ=s+z, dτ=dz, and the h argument becomes x−s−z."), tex: String.raw`z=\tau-s,\quad \tau=s+z,\quad d\tau=dz` };
  window.FourierIndependentNotes.preludes["1.3.2:3"] = { text: P("先定义 $\\|f\\|_1=\\int|f(\\xi)|\\,d\\xi$：把函数逐点取绝对值，再在全直线积分；结果为有限数时称 f 绝对可积。绝对值消除了正负相消，三角不等式便能把卷积的绝对值控制住。", "First define $\\|f\\|_1=\\int|f(\\xi)|\\,d\\xi$: take the pointwise absolute value and integrate over the whole line; a finite result means f is absolutely integrable. Absolute values prevent sign cancellation, so the triangle inequality can bound the absolute convolution."), tex: String.raw`\|f\|_1=\int_{-\infty}^{\infty}|f(\xi)|\,d\xi` };
  window.FourierIndependentNotes.supplements["1.3.2"] = { text: P("二维卷积里，$(\\xi,\\eta)$ 是输入平面上被扫描的取样点，$(x,y)$ 是固定的输出观察点；响应取在位移 $(x-\\xi,\\,y-\\eta)$ 处，两个坐标分量要一起平移，不能只保留一个方向。$d\\xi\\,d\\eta$ 是输入平面上的面积元。交换律改变两个函数在卷积号两侧的角色；分配律针对同一响应 h 下的输入相加；结合律先形成中间函数，再与第三个函数卷积，重排其两层面积积分需要相应的可积或交换次序条件。三条等式都是完整的二维函数等式，而不是只在一个像素处成立。", "In two-dimensional convolution, $(\\xi,\\eta)$ scans a sample point in the input plane and $(x,y)$ is the fixed output observation point. The response is evaluated at displacement $(x-\\xi,\\,y-\\eta)$: both coordinate components shift together, so neither direction is discarded. $d\\xi\\,d\\eta$ is the input-plane area element. Commutativity exchanges the roles of the two functions in the convolution; distributivity adds inputs under the same response h; associativity first forms an intermediate function and then convolves it with the third function, with integrability or interchange conditions needed to reorder the two area integrals. Each equality is an identity between full 2D functions, not merely at one pixel."), tex: String.raw`\begin{aligned}
(f*h)(x,y)&=\iint f(\xi,\eta)h(x-\xi,y-\eta)\,d\xi\,d\eta,\\
(f*h)(x,y)&=(h*f)(x,y),\\
((u+v)*h)(x,y)&=(u*h)(x,y)+(v*h)(x,y),\\
((u*v)*h)(x,y)&=(u*(v*h))(x,y).
\end{aligned}` };
  window.FourierSectionSymbolOverrides["1.3.2"] = [
      ["n,i,j", "一维有限序列的输出编号与两个输入编号；配对满足 i+j=n", "1D sequence output index and two input indices; pair with i+j=n", "无量纲整数", "Dimensionless integers"],
      ["L", "常数函数对照中的截断积分半宽；不是有限序列长度", "Truncation half-width in the constant-function contrast, not sequence length", "无量纲模型值", "Dimensionless model value", "limit"],
      ["a", "连续响应矩窗的全宽；输入窗全宽固定为1", "Full width of the continuous response; input full width is fixed at 1", "无量纲模型值", "Dimensionless model value", "a"],
      ["x,\\tau", "连续输出位置与输入积分坐标", "Continuous output position and input integration coordinate", "长度；数组例编号无量纲", "Length; array indices dimensionless"],
      ["u,v,h,k", "函数或有限数组的名称", "Names of functions or finite arrays", "随模型确定", "Model-dependent"],
      ["c", "第二路输入的系数", "Second-path input coefficient", "无量纲", "Dimensionless", "gain"],
      ["*", "卷积；不是相关或共轭", "Convolution, not correlation or conjugation", "运算符", "Operator"],
      ["\\|f\\|_1", "全域绝对值积分", "Integral of absolute value over the domain", "[f]乘坐标单位", "[f] times coordinate unit"],
    ];
  const line = (zh, en, tex, resultZh, resultEn) => ({ lead: p(zh, en), tex, read: p(resultZh, resultEn) });
  const auditEntries = [
    ["(1-31)", line("换元前先对应变量：x 固定，z=x−τ，因此 τ=x−z；下面列出微分和积分方向。", "Before substitution, hold x fixed: z=x−τ gives τ=x−z. Track the differential and integration direction.", String.raw`z=x-\tau,\quad d\tau=-dz,\quad \tau:-\infty\to\infty\Rightarrow z:\infty\to-\infty`, "完整演算如下：负号与积分限翻转抵消，再交换两个普通乘法因子。", "In the calculation below the minus sign cancels the reversed limits; ordinary multiplication then exchanges the factors.")],
    ["(1-32)", line("先在同一个输入位置展开普通乘法；这里 u、v 是函数名。", "Expand ordinary multiplication at one input position; u and v are function names.", String.raw`[u(\tau)+v(\tau)]h(x-\tau)=u(\tau)h(x-\tau)+v(\tau)h(x-\tau)`, "每项保留同一响应取值。下面分别积分，再识别两路卷积。", "Both terms retain the same response argument. Integrate each, then identify the two convolutions.")],
    ["(1-33)", line("先写出中间函数在 τ 处的值，再将它代入外层卷积。", "First express the intermediate function at τ, then insert it in the outer convolution.", String.raw`(u*v)(\tau)=\int_{-\infty}^{\infty}u(s)v(\tau-s)\,ds`, "下面的推导会把两层积分重排；这一步需要可积和换序依据。", "The next calculation interchanges the two integrals; it requires integrability and justified interchange.")],
    ["本课充分条件，非教材独立定理", line("绝对值表示忽略正负号后累计贡献。相消不会超过总绝对贡献，这就是此处使用的三角不等式。", "Absolute values accumulate contributions without signs. Cancellation cannot exceed the total absolute contribution: this is the triangle inequality used here.", String.raw`|(f*h)(x)|\le\int|f(\tau)|\,|h(x-\tau)|\,d\tau`, "下面再对 x 积分，说明输出绝对值积分为何有有限上界。", "Integrate over x below to obtain a finite bound on the absolute output integral.")],
  ];
  if (auditEntries.length !== window.FourierGuides["1.3.2"].steps.length) throw new Error("Incomplete textbook audit: 1.3.2");
  auditEntries.forEach(([source, intermediate], i) => {
    window.FourierLessons.find(lesson => lesson.id === "1.3.2").notes[i].source = source;
    window.FourierGuides["1.3.2"].steps[i].proof.unshift(intermediate);
  });
  window.FourierIndependentLabData["1.3.2"][5].insight = P("一般定律要另查条件：L¹表示全域绝对值积分有限；本步窗口与常数函数的差别在于全域总量是否有限。f、h、k都在L¹是常用充分条件，允许在相应积分意义下重排。它不是唯一可能条件，也不是从有限数组图中证明出来的。", "Check the general conditions separately. L¹ means finite full-domain absolute integral. f,h,k in L¹ is a standard sufficient condition for the integral identities and rearrangements, not the only condition and not something proved by the finite-array picture.");
  window.FourierLessons.find(lesson => lesson.id === "1.3.2").symbols = window.FourierSectionSymbolOverrides["1.3.2"].map(([tex, zh, en, unitZh, unitEn, control]) => ({
    tex, meaning: P(zh, en), unit: P(unitZh, unitEn),
    condition: P("按当前实验步骤；未显示读数表示本步未指定", "Current experiment step; no reading means unspecified in this step"), control,
  }));

  // Section-owned chart models, explanations, controls and notes mapping.
  window.FourierSectionRuntime["1.3.2"] = {
    legacyPlot: {
      label: ["蓝：第一窗 · 红：第二窗 · 橙：卷积输出", "Blue: first window · red: second window · orange: convolution"],
      axisLabel: ["输出位移", "output shift"],
      marker: state => state.x0,
      norm: (state, x) => Math.max(0, Math.min(.5, x + state.a / 2) - Math.max(-.5, x - state.a / 2)),
      signal: (state, { line, gauss, rect, xSvg }) => `${rect(0, 1, 1, "#58a8de")}${rect(state.x0, state.a, 1, "#b74739")}`,
    },
    models: ["laws", "lawWindows", "lawConditions"],
    noteStages: [0, 1, 2, 5],
      controls: {
      a: ["a", P("响应矩窗全宽 a", "Full response width a"), .5, 3, .25],
      limit: ["limit", P("截断积分半宽 L", "Truncation half-width L"), 1, 8, 1],
      gain: ["gain", P("第二路系数 c", "Second-path coefficient c"), -1, 2, .5],
      lag: ["lag", P("试探位移 x", "Trial lag x"), -3, 3, .25],
      group: ["group", P("先算哪一组", "Compute which group first"), [["left", "(f*h)*k"], ["right", "f*(h*k)"]]],
      swap: ["swap", P("交换两个输入", "Swap inputs"), "check"],
    },
    create(tools) {
      const { P, text, t, fmt, overlap, convolve, add, graph, stems, legend, equation, math } = tools;
      const array = a => `\\left[${a.map(fmt).join(', ')}\\right]`;
      const value = x => x < 0 ? `(${fmt(x)})` : fmt(x);
      const para = (zh, en) => `<p>${t(zh, en)}</p>`;
      function lawValues(s) {
        const f = [1, 2], g = [1, 1], k = [1, 0, 1];
        if (s.law === 'commute') return { first: s.swap ? g : f, second: s.swap ? f : g, left: convolve(f, g), right: convolve(g, f) };
        if (s.law === 'distribute') {
          const u = [1, 0], v = [0, 2 * s.gain];
          return { first: convolve(u, g), second: convolve(v, g), left: convolve(add(u, v), g), right: add(convolve(u, g), convolve(v, g)) };
        }
        return { first: s.group === 'right' ? convolve(g, k) : convolve(f, g), second: s.group === 'right' ? f : k, left: convolve(convolve(f, g), k), right: convolve(f, convolve(g, k)) };
      }
      function convolutionTable(a, b, nameA, nameB, showIndices = false) {
        const out = convolve(a, b);
        const rows = out.map((result, n) => {
          const pairs = [];
          a.forEach((x, i) => {
            const j = n - i;
            if (j >= 0 && j < b.length) pairs.push({ i, j, x, y: b[j] });
          });
          if (showIndices) return `<tr><th scope="row">${n}</th><td>${pairs.map(p => math(`${p.i}+${p.j}`)).join('<br>')}</td><td>${math(pairs.map(p => `${value(p.x)}\\times${value(p.y)}`).join('+') + `=${fmt(result)}`)}</td></tr>`;
          return `<tr><th scope="row">${n}</th><td>${math(pairs.map(p => `${value(p.x)}\\times${value(p.y)}`).join('+'))}</td><td><b>${fmt(result)}</b></td></tr>`;
        }).join('');
        return `<div class="il-comparison law-products"><table><caption>${math(showIndices ? `${nameA}*${nameB}` : `${nameA}*${nameB}=${array(out)}`)}</caption><thead><tr><th>${t('输出编号 n', 'Output index n')}</th><th>${showIndices ? t('输入编号相加', 'Add input indices') : t('代入：先乘再相加', 'Substitute: multiply, then add')}</th><th>${showIndices ? t('对应数值相乘，再求和', 'Multiply values, then sum') : t('值', 'Value')}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      }
      function sequenceIntroduction() {
        return `<section class="law-sequence-intro"><h3>${t('先弄清：哪些数相乘，输出有几项？', 'First: which values multiply, and how many outputs?')}</h3>`
          + para('方括号按编号列出数值，编号从0开始。例如 f[0] 读作“f 的第0号数”，方括号里的0是位置编号，取出的值是1。', 'Arrays list values by index, starting at 0. For example, f[0] means “entry 0 of f”: 0 is its index and 1 is its value.')
          + equation('f=[1,2]')
          + equation('f[0]=1,\\quad f[1]=2')
          + equation('h=[1,1]')
          + equation('h[0]=1,\\quad h[1]=1')
          + para('星号 * 表示卷积。规则是：从两条序列各取一个数；编号相加，决定这对数贡献给哪个输出；数值相乘，得到这对数的贡献。同一输出收到的贡献全部相加。这里把 f 的编号叫 i、h 的编号叫 j、输出编号叫 n，因此只收集 i+j=n 的配对；这也就是“取 f[i] 与 h[n−i] 相乘”。范围外的数按0处理。', 'The star * denotes convolution. Take one entry from each sequence. Add their indices to decide which output receives their product. Multiply their values to get that contribution, then add all contributions to the same output. Call the f index i, the h index j, and the output index n: collect pairs with i+j=n, equivalently multiply f[i] by h[n−i]. Entries outside the arrays are zero.')
          + para('先把 f 与 h 的输出叫 p。两条输入都只有编号0、1，所以编号和最小是0+0=0，最大是1+1=2。依次计算0、1、2，共3项；第1号有两对贡献，不能只把相同编号的数相乘。', 'Call the output of f and h p. Both inputs have only indices 0 and 1. Their smallest sum is 0+0=0 and largest is 1+1=2. Compute indices 0, 1, 2: three entries. Index 1 receives two products; multiplying only entries with matching indices would miss this.')
          + convolutionTable([1, 2], [1, 1], 'f', 'h', true)
          + equation('p=f*h=[1,3,2]')
          + para('再用同一规则算 p 与 k 的卷积。这里 k 是第三条序列的名字；它的中间数是0，编号1仍然保留。', 'Apply the same rule to p and k. Here k names a third sequence. Its middle value is zero, but index 1 is retained.')
          + equation('p[0]=1,\\quad p[1]=3')
          + equation('p[2]=2')
          + equation('k=[1,0,1]')
          + equation('k[0]=1,\\quad k[1]=0')
          + equation('k[2]=1')
          + para('p 和 k 都有编号0、1、2，编号和从0+0=0到2+2=4，因此要算0、1、2、3、4，共5项。表中每一对编号，都取对应数值相乘；例如第2号收集0+2、1+1、2+0这三对。', 'Both p and k have indices 0, 1, 2. Their sums run from 0+0=0 to 2+2=4, so compute indices 0, 1, 2, 3, 4: five entries. Each index pair selects the values to multiply. For example, index 2 collects pairs 0+2, 1+1, and 2+0.')
          + convolutionTable([1, 3, 2], [1, 0, 1], 'p', 'k', true)
          + equation('p*k=[1,3,3,3,2]')
          + para('长度规律由编号范围得到：若两条输入长度分别为 M、N，最后编号分别为 M−1、N−1；最大的输出编号就是 M+N−2。从0数到这里，要再加1，共 M+N−1 项。这是保留全部输出位置的完整线性卷积；即使某项算出0，也保留该位置。', 'The length rule follows from the index range. If input lengths are M and N, their last indices are M−1 and N−1, so the last output index is M+N−2. Counting from 0 adds one, giving M+N−1 entries. This is full linear convolution, retaining every output position even when its value is zero.')
          + equation('2+2-1=3')
          + equation('3+3-1=5')
          + para('算清长度和数值后，再看交换律：下面交换 f、h 的先后次序，比较同一编号的输出。上面的 p 与 k 是后面结合律会沿用的算例。', 'With lengths and values established, compare commutativity below: exchange f and h and compare outputs at matching indices. The p and k example will be reused for associativity.')
          + '</section>';
      }
      function sumTable(a, b, c) {
        return `<div class="il-comparison"><table><caption>${t('两路输出按相同编号相加', 'Add the two outputs at matching indices')}</caption><thead><tr><th>n</th><th>${math('u*h')}</th><th>${math('c(v*h)')}</th><th>${t('相加', 'Add')}</th></tr></thead><tbody>${a.map((x, n) => `<tr><th scope="row">${n}</th><td>${fmt(x)}</td><td>${math(`${value(c)}\\times${value(b[n])}=${fmt(c * b[n])}`)}</td><td>${math(`${value(x)}+${value(c * b[n])}=${fmt(x + c * b[n])}`)}</td></tr>`).join('')}</tbody></table></div>`;
      }
      function sequenceGuide() {
        return para('这些是一维序列，元素个数不是维度。编号从0开始；把编号和相同的乘积相加，得到对应输出。范围外元素取0，* 表示卷积。', 'These are 1D sequences; entry count is not dimension. Indices start at 0. Add products with the same index sum to form that output. Entries outside the arrays are zero; * means convolution.');
      }
      function route(titleZh, titleEn, content, active = false) {
        return `<section class="law-route${active ? ' law-selected' : ''}"><h3>${t(titleZh, titleEn)}${active ? ` · ${t('当前选中', 'Selected')}` : ''}</h3>${content}</section>`;
      }
      function routes(s) {
        const f = [1, 2], h0 = [1, 1], k = [1, 0, 1];
        if (s.law === 'commute') {
          return sequenceIntroduction()
            + route('路线乙：h 与 f 卷积', 'Path B: convolve h with f', convolutionTable(h0, f, 'h', 'f'), Boolean(s.swap))
            + para('对照同一行：第1号输出在甲中是 1×1+2×1，在乙中是 1×2+1×1。只是同样的贡献换了次序，三行依次都得到1、3、2。勾选换序，只切换当前关注的路线。', 'Compare each row: at index 1, A adds 1×1+2×1 and B adds 1×2+1×1. The same contributions appear in another order. All three rows give 1, 3, 2. The swap control selects which route to follow.');
        }
        if (s.law === 'distribute') {
          const c = s.gain, u = [1, 0], v = [0, 2], combined = [1, 2 * c];
          return route('路线甲：先相加，再卷积', 'Path A: add first, then convolve',
            para('① 先算 cv，再与 u 按编号相加，得到 w。', '① Form cv, then add to u by index to get w.')
            + equation(`cv=${array([0, 2 * c])}`)
            + equation(`w=u+cv=${array(combined)}`)
            + para('② 将 w 与 h 卷积。', '② Convolve w with h.')
            + convolutionTable(combined, h0, 'w', 'h'))
            + route('路线乙：分别卷积，再相加', 'Path B: convolve separately, then add',
              para('① 先算 u*h 和 v*h。此处 v 仍是[0,2]，系数 c 留到下一步。', '① Compute u*h and v*h. Here v stays [0,2]; apply c in the next step.')
              + convolutionTable(u, h0, 'u', 'h') + convolutionTable(v, h0, 'v', 'h')
              + para('② 将第二路输出乘 c，再按相同编号加到第一路。', '② Multiply the second output by c, then add to the first at matching indices.')
              + sumTable(convolve(u, h0), convolve(v, h0), c))
            + para('每个输入长2，输出长2+2−1=3；仍是一维序列。末尾0保留以便对齐。', 'Each input has length 2, so output length is 2+2−1=3. It stays 1D; trailing zeros keep entries aligned.');
        }
        const fh = convolve(f, h0), hk = convolve(h0, k);
        return para('沿用 f=[1,2]、h=[1,1]，新增第三个响应 k=[1,0,1]。括号表示先算哪一对；这里 k 是数组名，输出编号始终用 n。', 'Keep f=[1,2] and h=[1,1], and add a third response k=[1,0,1]. Brackets select the first pair to convolve. Here k names an array; the output index is always n.')
          + route('路线甲：先算 f*h', 'Path A: compute f*h first',
            convolutionTable(f, h0, 'f', 'h')
            + para('把上表结果命名为 p，再将 p 与 k 卷积。p 只是中间输出。', 'Name that result p, then convolve p with k. The array p is an intermediate output.')
            + equation(`p=${array(fh)}`) + convolutionTable(fh, k, 'p', 'k'), s.group !== 'right')
          + route('路线乙：先算 h*k', 'Path B: compute h*k first',
            convolutionTable(h0, k, 'h', 'k')
            + para('把上表结果命名为 q，再将 f 与 q 卷积。q 与 p 的长度和值可以不同。', 'Name that result q, then convolve f with q. The length and values of q may differ from p.')
            + equation(`q=${array(hk)}`) + convolutionTable(f, hk, 'f', 'q'), s.group === 'right')
          + para('两条路线最后都有5个元素：长度2、2、3依次卷积，得到2+2+3−2=5。比较的是最后每个编号，而不是要求中间数组相同。', 'Both paths end with five entries: lengths 2, 2, and 3 give 2+2+3−2=5 after two convolutions. Compare every final index; the intermediate arrays need not match.');
      }
      function conditions(s) {
        const L = s.limit;
        return para('前面有限序列只加有限个数；第五步的有限窗也只在有限区间贡献。要推广到无限连续函数，先检查总贡献能否得到有限值。', 'Finite sequences add finitely many values. The finite windows contribute only over bounded intervals. For functions on an infinite domain, first check whether total contributions can stay finite.')
          + para('“绝对可积”指先取绝对值，再对全域积分，结果有限；不能先靠正负相消掩盖无限总量。单位高、宽1的矩窗，其绝对值积分就是1×1=1。', 'Absolutely integrable means the integral of the absolute value over the entire domain is finite. Do not rely on cancellation to hide an infinite total. A height-1, width-1 rectangle has absolute integral 1×1=1.')
          + equation(String.raw`\|f\|_1=\int_{-\infty}^{\infty}|f(\tau)|\,d\tau<\infty`)
          + para('对照：现在另取全域恒为1的 f 和 h。它们没有有限宽度；任意位置的乘积也恒为1。先只加区间[−L,L]，L 是可调截断半宽。', 'Contrast: now take f and h equal to 1 everywhere. Their width is infinite and their product is always 1. First integrate only over [−L,L], where L is the adjustable truncation half-width.')
          + para('图中蓝线是恒为1的乘积，向左右无限延伸。填色仅标出当前纳入积分的区间，不表示输入在区间外变为0。固定输出位置 x=0；横轴 τ 是输入位置。', 'Blue is the product 1, extending indefinitely in both directions. Shading marks only the current integration interval; the inputs do not become zero outside it. Output position x=0 is fixed; horizontal τ is input position.')
          + `<svg class="il-graph" viewBox="0 0 550 150" role="img" aria-label="${t('截断积分：高度1，宽度2L', 'Truncated integral: height 1, width 2L')}"><rect x="${275-L*25}" y="35" width="${L*50}" height="65" fill="#d4dfb8"/><path d="M35 100H515M35 35H515" fill="none" stroke="#245b66" stroke-width="2"/><text x="18" y="40">1</text><text x="${275-L*25}" y="122" text-anchor="middle">−${L}</text><text x="${275+L*25}" y="122" text-anchor="middle">${L}</text><text x="275" y="122" text-anchor="middle">0</text><text x="520" y="122">τ</text></svg>`
          + equation(`I_L=\\int_{-${fmt(L)}}^{${fmt(L)}}1\\,d\\tau=2\\times${fmt(L)}=${fmt(2 * L)}`)
          + `<div class="il-comparison"><table><caption>${t('逐渐纳入更大区间', 'Include a larger interval')}</caption><thead><tr><th>L</th><th>${t('区间长度', 'Interval length')}</th><th>${t('部分积分', 'Partial integral')}</th></tr></thead><tbody>${[1, 2, 4, 8].map(l => `<tr><th>${l}</th><td>${2 * l}</td><td>${2 * l}</td></tr>`).join('')}</tbody></table></div>`
          + para('这里固定输出位置 x=0；因为 f、h 全域恒为1，换成别的 x 乘积也仍为1。L 每扩大一倍，积分也扩大一倍，没有有限极限。因此“在有限区间算得出”不能证明全域卷积存在。f、h、k 的全域绝对值积分都有限，是保证三条定律在相应积分意义下成立的常用充分条件。', 'Hold output position x=0 here. Since f and h equal 1 everywhere, every other x also gives product 1. Doubling L doubles the integral; there is no finite limit. A finite partial result cannot establish a full-domain convolution. Finite absolute integrals for f, h, and k are a standard sufficient condition for the three identities in the corresponding integral sense.');
      }
      function windowCalculation(s) {
        const left = Math.max(-.5, s.lag - s.a / 2), right = Math.min(.5, s.lag + s.a / 2), length = Math.max(0, right - left);
        return para('这一步从有限序列回到上一节的连续矩窗，用同一“输入×响应再累加”规则检查输出范围。f 固定在[−0.5,0.5]，高1、宽1；h 高1、全宽 a，中心起初在0。所有坐标是无量纲模型值。', 'Return from finite sequences to the continuous rectangles of the preceding section. The same input-times-response accumulation now checks output extent. Fixed f is height 1 and width 1 on [−0.5,0.5]. The response h is height 1, full width a, and initially centered at 0. Coordinates are dimensionless model values.')
          + para('τ 是上图横轴的输入位置；x 是当前选定的输出位置。固定 x 后，折转并平移的响应 h(x−τ) 位于[x−a/2,x+a/2]。两窗同时为1处，乘积才为1。', 'The top horizontal coordinate τ is an input position; x is the selected output position. At fixed x, the reversed and shifted response h(x−τ) lies on [x−a/2,x+a/2]. Their product is 1 only where both windows are 1.')
          + equation(`\\ell=\\max(-0.5,x-a/2)`)
          + equation(`r=\\min(0.5,x+a/2)`)
          + equation(`\\ell=${fmt(left)},\\quad r=${fmt(right)}`)
          + para(length > 0 ? `当前交叠区间为[${fmt(left)},${fmt(right)}]。` : '当前无正长度交叠，输出为0。', length > 0 ? `Current overlap interval: [${fmt(left)},${fmt(right)}].` : 'There is no positive-length overlap; the output is zero.')
          + para('左端 ℓ 取两左端中较大的，右端 r 取两右端中较小的。把交叠长度记为 d：若右端不大于左端，d 为0；否则用右端减左端。积分等于乘积高度1乘 d。', 'The left endpoint ℓ is the larger left endpoint; r is the smaller right endpoint. Call the overlap length d. If r does not exceed ℓ, d is zero; otherwise subtract ℓ from r. The integral is product height 1 times d.')
          + equation(`d=\\max(0,r-\\ell)=${fmt(length)}`)
          + equation(`g(${fmt(s.lag)})=1\\times${fmt(length)}=${fmt(length)}`)
          + para('下图把不同 x 的积分排成整条输出 g(x)。有正交叠需两中心距离小于半宽之和，所以本例输出全宽1+a。刚接触时交集只有一个点，长度为0，输出也为0。', 'The bottom chart collects these integrals over x to form g(x). Positive overlap requires center distance below the sum of half-widths, giving full output width 1+a. At first contact the intersection is a single point, so its length and the output are zero.')
          + equation(`|x|<\\frac{1+a}{2}=${fmt((1 + s.a) / 2)}`);
      }
      function drawScene(model, s) {
        if (model === 'laws') {
          const v = lawValues(s), range = Math.max(4, ...v.left.map(Math.abs));
          const inputs = s.law === 'commute' ? equation('f=[1,2]') + equation('h=[1,1]') : s.law === 'distribute' ? equation('u=[1,0],\\quad v=[0,2]') + equation(`h=[1,1],\\quad c=${fmt(s.gain)}`) : equation('f=[1,2],\\quad h=[1,1]') + equation('k=[1,0,1]');
          const paths = s.law === 'commute'
            ? equation('f*h='+array(v.left)) + equation('h*f='+array(v.right))
            : s.law === 'distribute'
              ? para('甲：先加后卷积；乙：分别卷积后相加。', 'A: add, then convolve. B: convolve each path, then add.') + equation('A='+array(v.left)) + equation('B='+array(v.right))
              : para(s.group === 'right' ? '当前先算 h*k，再与 f 卷积。' : '当前先算 f*h，再与 k 卷积。', s.group === 'right' ? 'Selected: compute h*k, then convolve with f.' : 'Selected: compute f*h, then convolve with k.') + equation('(f*h)*k='+array(v.left)) + equation('f*(h*k)='+array(v.right));
          return { graphic: `<div class="law-worked">${inputs}${paths}${para('元素个数不是维度；逐项计算见“查看说明”。', 'Entry count is not dimension. Open the explanation for each calculation.')}${stems(v.left.map((x, i) => [i, x]), text(P('输出值；横轴为编号', 'Output values; horizontal axis is index')), -range, range)}</div>`, readout: `${t('逐项差值', 'Indexwise differences')}: ${math(array(v.left.map((x, i) => x - v.right[i])))}` };
        }
        if (model === 'lawConditions') return { graphic: para('固定 f=h=1、x=0；截断半宽 L 可调。计算步骤见说明。', 'Fixed f=h=1 and x=0; truncation half-width L is adjustable. See the explanation for the calculation.') + legend('蓝线：部分积分随截断半宽 L 的变化；竖虚线标出当前 L。纵轴是部分积分值。', 'Blue: partial integral versus truncation half-width L; vertical dashes mark the current L. The vertical axis is the partial integral.') + graph([{ fn: x => 2 * x }], { xmin: 0, xmax: 8, ymin: 0, ymax: 16, marker: s.limit, axis: 'L' }), readout: `${t('当前截断半宽', 'Current truncation half-width')} L=${fmt(s.limit)} · ${t('部分积分', 'Partial integral')}=${fmt(2 * s.limit)}` };
        if (model === 'lawWindows') {
          const fn = x => overlap(-.5, .5, x - s.a / 2, x + s.a / 2);
          const xmin = Math.min(-3, s.lag - s.a / 2 - .5), xmax = Math.max(3, s.lag + s.a / 2 + .5);
          return { graphic: `<div class="law-worked">${para(`固定：f 高1、宽1；h 高1。当前响应全宽 a=${s.a}，输出位置 x=${s.lag}（可调）。先在上图找共同为1的区间，再看下图同一 x 的积分值。`, `Fixed: f has height 1 and width 1; h has height 1. Current full response width a=${s.a} and output position x=${s.lag} are adjustable. Find the shared interval in the top chart, then read its integral at the same x below.`)}${legend('上图：蓝 f(τ)，橙 h(x−τ)，紫色虚线为两者乘积；横轴是输入位置 τ。', 'Top: blue f(τ), orange h(x−τ), purple dashes their product; horizontal axis is input position τ.')}${graph([{ fn: x => Math.abs(x) <= .5 ? 1 : 0 }, { fn: x => Math.abs(x - s.lag) <= s.a / 2 ? 1 : 0 }, { fn: x => Math.abs(x) <= .5 && Math.abs(x - s.lag) <= s.a / 2 ? 1 : 0, dash: true }], { xmin, xmax, marker: s.lag, axis: 'τ' })}${legend('下图：蓝线是输出 g(x)，横轴是输出位置 x；竖虚线标出当前 x。', 'Bottom: blue is output g(x); the horizontal axis is output position x, and vertical dashes mark the selected x.')}${graph([{ fn }], { xmin, xmax, marker: s.lag })}</div>`, readout: `${t('当前位置的卷积', 'Convolution at the selected position')}: ${math(`g(${fmt(s.lag)})=${fmt(fn(s.lag))}`)} · ${t('非零输出范围', 'Nonzero output range')}: ${math(`|x|<${fmt((1 + s.a) / 2)}`)}` };
        }
      }
      function explanation(model, s) {
        if (model === 'lawWindows') return `<section class="il-explanation"><h3>${t('从交集到输出', 'From intersection to output')}</h3>${windowCalculation(s)}</section>`;
        if (model === 'lawConditions') return `<section class="il-explanation"><h3>${t('有限计算与全域积分', 'Finite computations and full-domain integrals')}</h3>${conditions(s)}</section>`;
        if (model !== 'laws') return '';
        return `<section class="il-explanation law-worked"><h3>${t('按本步路线逐行核算', 'Check this step row by row')}</h3>${sequenceGuide()}${routes(s)}${para('有限序列用于逐项检验三条规则；连续函数还要检查积分存在及换序条件，见第六步与完整讲义。', 'Finite sequences check the rules entry by entry. Continuous functions also require existing integrals and justified interchange; see step six and the full notes.')}</section>`;
      }
      return { drawScene, explanation, calculate: { lawValues } };
    },
  };
})();
