---
title: "Kazhdan–Lusztig polynomial"
description: "Kazhdan-Lusztig polynomial을 Hecke algebra 위에서 정의하고 기본 성질을 정리한다. Schubert variety의 교차 코호몰로지 차원과의 관계도 다룬다."
excerpt: "KL basis로 정의되는 다항식과 Schubert variety의 특이점"

categories: [Math / Lie Theory]
permalink: /ko/math/lie_theory/kazhdan_lusztig
sidebar:
    nav: "Lie_theory-ko"

date: 2025-01-07
weight: 16
published: false
---

Schubert variety $X_w \subseteq G/B$는 일반적으로 singular point를 갖는 projective variety이며, 그 singular point의 양상은 단순한 차원 정보만으로는 포착되지 않는다. 1979년 Kazhdan과 Lusztig는 [§Bruhat decomposition](/ko/math/lie_theory/bruhat_decomposition){: data-lid="xknfm" }의 조합적 구조 위에 정의되는 일군의 정수계수 다항식을 도입하였고, 1980년 $X_w$의 local intersection cohomology의 점별 차원이 이 다항식들로 완전히 인코딩됨을 보였다. 이 *Kazhdan-Lusztig polynomial*은 한편으로는 Hecke algebra의 한 특별한 basis로부터 순수히 조합적으로 정의되며, 다른 한편으로는 Schubert variety의 singular point와 semisimple Lie algebra의 infinite-dimensional representation에 대한 직접적인 cohomological 정보를 담는다. 본 글에서는 이 다항식의 정의와 기본 성질을 정리하고, Schubert variety와의 관계를 statement 수준에서 정리한다.

## Coxeter group과 Bruhat order 복습

이 글에서 우리는 $(W, S)$를 finite Coxeter system이라 한다. 즉, $W$는 simple reflection들의 집합 $S = \{s_1, \ldots, s_r\}$에 의해 생성되며 ([§Bruhat decomposition, ⁋명제 2](/ko/math/lie_theory/bruhat_decomposition#prop2){: data-lid="p6pp8" })

$$s_i^2 = e,\qquad (s_i s_j)^{m_{ij}} = e\quad (i\neq j,\quad m_{ij} \in \mathbb{Z}_{\ge 2})$$

의 관계를 만족한다. 각 $w \in W$에 대해 *length function* $\ell(w)$는 $w$를 $S$의 원소들의 곱으로 나타낼 때의 최소 길이로 정의되며, 이로부터 *Bruhat order* $\le$가 자연스럽게 결정된다. 구체적으로 $v \le w$라는 것은 $w$의 어떤 reduced expression $w = s_{i_1} \cdots s_{i_\ell}$의 부분수열을 골라 $v$의 reduced expression을 얻을 수 있음을 의미하며, 이는 [§Bruhat decomposition](/ko/math/lie_theory/bruhat_decomposition){: data-lid="prffw" }에서 살펴 본 Schubert variety 사이의 포함 관계와 정확히 대응된다.

본 글의 모든 논의는 이 추상적 Coxeter 데이터만 사용하여 진행되지만, 독자는 항상 $W = N_G(T)/T$가 reductive group $G$의 Weyl group이고 $\le$가 flag variety $G/B$ 위의 Schubert variety 포함 관계를 인코딩하는 상황을 염두에 두어도 좋다.

## Hecke algebra

Kazhdan–Lusztig polynomial은 $W$ 자체가 아니라 그 *Hecke deformation*인 Hecke algebra 위에서 정의된다. 우리는 매개변수 $q$를 도입하여, group algebra $\mathbb{Z}[W]$의 $q$-deformation을 다음과 같이 정의한다.

::: 정의 1
Coxeter system $(W, S)$에 대하여, *Iwahori–Hecke algebra<sub>이와호리-헤케 대수</sub>* $H = H_q(W)$는 $\mathcal{A} = \mathbb{Z}[q^{1/2}, q^{-1/2}]$ 위의 associative algebra로서, $s \in S$에 대응하는 generator $T_s$들에 의해 생성되며 다음 관계를 만족한다.

1. *Quadratic relation<sub>이차 관계식</sub>*: $T_s^2 = (q - 1) T_s + q$ for all $s \in S$.
2. *Braid relation<sub>꼬임 관계식</sub>*: $\underbrace{T_s T_t T_s \cdots}_{m_{st} \text{ terms}} = \underbrace{T_t T_s T_t \cdots}_{m_{st} \text{ terms}}$ for $s \neq t \in S$.
:::

Braid relation 덕분에 임의의 reduced expression $w = s_{i_1} \cdots s_{i_\ell}$에 대해 $T_w := T_{s_{i_1}} \cdots T_{s_{i_\ell}}$는 reduced expression의 선택에 의존하지 않고 well-defined이다. 이는 $w$의 임의의 두 reduced expression이 braid relation만을 반복하여 서로 옮겨진다는 Matsumoto의 정리에서 나온다. 우리는 이렇게 정의된 $\{T_w\}_{w \in W}$를 *standard basis*라 부르며, $H$는 $\mathcal{A}$-module로서 이를 free basis로 갖는다. Matsumoto의 정리와, $\{T_w\}_{w\in W}$가 $H$의 free basis라는 것은 증명 없이 받아들인다. $T_w$의 정의와 quadratic relation으로부터 $s\in S$와 $w\in W$에 대하여

$$T_sT_w = \begin{cases} T_{sw}, & \text{if } sw > w, \\ (q - 1) T_w + q T_{sw}, & \text{if } sw < w \end{cases}$$

가 성립한다.

Quadratic relation으로부터 $T_s(T_s - (q-1)) = q$이 성립하므로 $T_s$는 가역이며, 그 역원은 다음의 식

$$T_s^{-1} = q^{-1} T_s + (q^{-1} - 1)$$

으로 명시적으로 주어진다. 보다 일반적으로, 임의의 $w \in W$에 대해 $T_w$는 가역이고 $T_w^{-1} = T_{s_{i_\ell}}^{-1} \cdots T_{s_{i_1}}^{-1}$로 표현된다.

::: 참고 2
Quadratic relation $T_s^2 = (q-1)T_s + q$는 $q = 1$일 때 $T_s^2 = 1$로 환원되며, 이 경우 $H$는 group algebra $\mathbb{Z}[W]$가 된다. 즉 Hecke algebra는 $\mathbb{Z}[W]$의 1-parameter 변형으로 이해할 수 있다. 한편 일부 문헌은 $q^{1/2}$ 대신 변수 $v$를 도입하여 $q = v^2$로 두거나, generator를 $\widetilde{T}_s = q^{-1/2} T_s$로 재normalize하여 quadratic relation을 $\widetilde{T}_s^2 = (q^{1/2} - q^{-1/2}) \widetilde{T}_s + 1$로 대칭화하기도 한다. 이러한 표기의 차이는 본질적인 수학적 내용에 영향을 주지 않는다.
:::

## Bar involution

Kazhdan–Lusztig basis를 단일화하는 핵심 장치는 $H$ 위의 *bar involution*이다.

::: 정의 3
*Bar involution* $\overline{\cdot} : H \rightarrow H$는 $\mathbb{Z}$-algebra automorphism으로서, 다음의 식

$$\overline{q^{1/2}} = q^{-1/2},\qquad \overline{T_s} = T_s^{-1}$$

으로 정의된다.
:::

Bar involution이 well-defined임을 확인하기 위해서는 $T_s^{-1}$이 $T_s$가 만족하는 모든 관계를 만족함을 보이면 충분하다. 우선 quadratic relation의 경우, $T_s^{-1} = q^{-1} T_s + (q^{-1} - 1)$로부터

$$\begin{aligned}
(T_s^{-1})^2 &= (q^{-1} T_s + q^{-1} - 1)^2 \\
&= q^{-2} T_s^2 + 2 q^{-1}(q^{-1} - 1) T_s + (q^{-1} - 1)^2 \\
&= q^{-2}\bigl((q-1) T_s + q\bigr) + 2 q^{-1}(q^{-1} - 1) T_s + (q^{-1} - 1)^2 \\
&= (q^{-2} - q^{-1}) T_s + (q^{-2} - q^{-1} + 1) \\
&= (q^{-1} - 1) T_s^{-1} + q^{-1}
\end{aligned}$$

가 성립하고, 이는 변수 $q$를 $q^{-1}$로 치환한 quadratic relation과 정확히 일치한다. Braid relation은 $T_s^{-1}$들이 $T_s$들과 같은 braid relation을 만족함을 직접 확인할 수 있다. Bar involution은 $\overline{T_w} = T_{w^{-1}}^{-1}$로 standard basis 위에서 작용한다.

## Kazhdan–Lusztig basis

이제 Hecke algebra $H$ 위에서 bar involution에 의해 고정되는 특별한 basis를 도입한다. 이 basis의 존재성과 유일성이 본 글의 핵심 정리이다.

::: 정리 4 (Kazhdan–Lusztig 1979)
각 $w \in W$에 대하여, 다음 두 조건을 만족하는 유일한 원소 $C_w \in H$가 존재한다.

1. *Self-duality*: $\overline{C_w} = C_w$.
2. *Triangularity*: 어떤 다항식 $P_{v, w}(q) \in \mathbb{Z}[q]$가 존재하여

   $$C_w = q^{-\ell(w)/2} \sum_{v \le w} P_{v, w}(q) T_v$$

   가 성립하며, $P_{w, w} = 1$이고 $v < w$에 대해 $\deg P_{v, w} \le (\ell(w) - \ell(v) - 1)/2$이다.

이 때 $P_{v, w}(q)$를 $v, w$에 대한 *Kazhdan–Lusztig polynomial*이라 부른다.
:::

편의상 $v\not\le w$이면 $P_{v,w}=0$으로 둔다. 뒤에서 볼 [정리 8](#thm8){: data-lid="7zp2q" }에서 $C_w$는 Schubert variety의 intersection cohomology sheaf에 대응하며, 이 때 조건 1은 그 sheaf의 self-duality에, 조건 2의 degree bound는 그 stalk cohomology의 차수에 대한 조건에 대응한다.

아래의 증명에서는 Bruhat order의 다음 성질을 사용한다. $s\in S$와 $sw<w$인 $w$에 대하여, $v\le sw$이면 $v\le w$이고 $sv\le w$이다. 거꾸로 $v\le w$이면 $v$와 $sv$ 중 길이가 짧은 것은 $sw$ 이하이다. 이는 $v\le w$이면 $w$의 어느 reduced expression에서든 그 부분수열로 $v$의 reduced expression을 얻을 수 있다는 것에서 나오며, 이 사실은 증명 없이 받아들인다. $w$의 reduced expression으로 $s$로 시작하는 것을 택하자. 앞의 주장은 $sw$의 reduced expression의 부분수열로 쓰인 $v$의 reduced expression 앞에 $s$를 덧붙이거나, $sv<v$인 경우 $sv\le v$를 쓰면 된다. 뒤의 주장에서 $v$의 reduced expression을 $w$의 부분수열로 택했을 때, 맨 앞의 $s$를 쓰지 않았다면 $v\le sw$이고 두 원소 중 짧은 것도 그러하다. 맨 앞의 $s$를 썼다면 $sv<v$이고 이를 뺀 것이 $sv$의 reduced expression이므로 $sv\le sw$이다.

::: 증명
증명은 $\ell(w)$에 대한 induction과 명시적인 recursion으로 진행된다.

**기저.** $w = e$인 경우 $C_e = T_e = 1$로 두면 $\overline{C_e} = 1 = C_e$이고, $P_{e, e} = 1$로 모든 조건이 자명하게 만족된다.

**귀납 단계.** $\ell(w) \ge 1$이라 하고, $\ell(w') < \ell(w)$인 모든 $w'$에 대해 $C_{w'}$와 $P_{v, w'}$가 유일하게 결정되었다고 가정하자. $s \in S$를 $sw < w$가 성립하도록 (즉 $\ell(sw) = \ell(w) - 1$가 되도록) 선택한다. 그럼 정리 4 조건 2의 형태로 normalize한 generator

$$C_s := q^{-1/2}(T_s + 1) = q^{-1/2} T_s + q^{-1/2}$$

를 도입하면, $\overline{C_s} = q^{1/2} T_s^{-1} + q^{1/2} = q^{1/2}(q^{-1} T_s + q^{-1} - 1) + q^{1/2} = q^{-1/2} T_s + q^{-1/2} = C_s$이므로 $C_s$는 bar-invariant이며, 실제로 $C_s$는 정리 4가 보장하는 $w = s$에 대응하는 원소이다.

이제 곱 $C_s \cdot C_{sw}$를 생각하면 이는 bar-invariant이다. $\ell(sw)=\ell(w)-1$이므로

$$q^{\ell(w)/2}C_s\cdot C_{sw}=(T_s+1)\sum_{u\le sw}P_{u,sw}(q)T_u$$

이고, $T_sT_u$에 대한 식을 대입하면 우변에서 $T_v$의 계수는

$$\begin{cases} P_{sv,sw}(q)+qP_{v,sw}(q), & \text{if } sv<v,\\ P_{v,sw}(q)+qP_{sv,sw}(q), & \text{if } sv>v\end{cases}\tag{1}$$

이다. 이것이 $0$이 아니면 $v\le sw$이거나 $sv\le sw$이므로 $v\le w$이고, $T_w$의 계수는 $P_{sw,sw}=1$이다.

$v<w$라 하고 식 (1)의 각 항의 degree를 $(\ell(w)-\ell(v)-1)/2$와 비교하자. $P_{u,sw}$에 대한 degree bound를 쓰면, $sv<v$일 때의 $P_{sv,sw}$와 $sv>v$일 때의 $P_{v,sw}$, $qP_{sv,sw}$는 모두 degree가 $(\ell(w)-\ell(v)-1)/2$ 이하이다. ($sv>v$이고 $v=sw$이면 $P_{v,sw}=1$이고 $\ell(w)-\ell(v)-1=0$이므로 이 때에도 성립한다.) 남은 것은 $sv<v$일 때의 $qP_{v,sw}$인데, 이 때 $v\neq sw$이므로 이것의 degree는

$$1+\frac{\ell(sw)-\ell(v)-1}{2}=\frac{\ell(w)-\ell(v)}{2}$$

이하이다. $z<sw$에 대하여 $P_{z,sw}(q)$의 $(\ell(sw)-\ell(z)-1)/2$차 계수를 $\mu(z,sw)$라 하고, 이 수가 정수가 아니면 $\mu(z,sw)=0$이라 하자. 그럼 $sv<v<sw$인 $v$에서 식 (1)의 항 가운데 degree bound를 넘는 것은 $\mu(v,sw)q^{(\ell(w)-\ell(v))/2}$뿐이다. 이제 $C_w$를

$$C_w = C_s \cdot C_{sw} - \sum_{\substack{z < sw \\ sz < z}} \mu(z, sw) C_z$$

으로 정의하면, 우변의 각 항이 bar-invariant이므로 $C_w$도 bar-invariant이다. $q^{\ell(w)/2}\mu(z,sw)C_z$에서 $T_v$의 계수는 $v\le z$일 때 $\mu(z,sw)q^{(\ell(w)-\ell(z))/2}P_{v,z}(q)$이고, $\mu(z,sw)\neq 0$이면 $\ell(w)-\ell(z)$가 짝수이므로 이는 정수계수 polynomial이다. $v=z$일 때 이는 식 (1)에서 degree bound를 넘는 항과 정확히 상쇄되고, $v<z$일 때에는 그 degree가

$$\frac{\ell(w)-\ell(z)}{2}+\frac{\ell(z)-\ell(v)-1}{2}=\frac{\ell(w)-\ell(v)-1}{2}$$

이하이다. 또 $z<w$이므로 $T_w$의 계수는 변하지 않는다. 따라서 $C_w$는 조건 2를 만족한다.

**유일성.** $C_w$와 $C_w'$이 모두 정리 4의 조건을 만족한다고 하고, 각각에 나타나는 polynomial을 $P_{v, w}$, $P_{v, w}'$이라 하자. 그럼 $D = C_w - C_w'$은 bar-invariant이고, $T_w$의 계수가 $0$이므로

$$D = \sum_{v < w} q^{-\ell(v)/2} a_v T_v,\qquad a_v = q^{(\ell(v) - \ell(w))/2}\bigl(P_{v, w}(q) - P_{v, w}'(q)\bigr)$$

로 쓸 수 있다. 이 때 degree bound에 의해 각각의 $a_v$에는 $q^{-1/2}$의 양의 거듭제곱만 나타난다. 이제 $D \neq 0$이라 하고, $a_v \neq 0$인 $v$ 중 Bruhat order에서 maximal인 것을 택하자. 임의의 $x$에 대하여 $\overline{T_x}$는 $q^{-\ell(x)} T_x$와 $T_y$ ($y < x$)들의 일차결합의 합이다. 이는 $\ell(x)$에 대한 귀납법으로 보인다. $sx<x$인 $s$를 택하면 $\overline{T_x}=T_s^{-1}\overline{T_{sx}}$이고, $y\le sx$에 대하여 $T_s^{-1}T_y=q^{-1}T_sT_y+(q^{-1}-1)T_y$는 $T_y$와 $T_{sy}$의 일차결합인데 $y,sy\le x$이며, $T_x$는 $y=sx$일 때의 $q^{-1}T_sT_{sx}=q^{-1}T_x$에서만 나타나기 때문이다. 그러므로 $\overline{D}$에서 $T_v$의 계수는 $x = v$인 항에서만 나온다. 따라서 $\overline{D} = D$의 양변에서 $T_v$의 계수를 비교하면

$$q^{\ell(v)/2} \overline{a_v} \cdot q^{-\ell(v)} = q^{-\ell(v)/2} a_v$$

이고, 곧 $\overline{a_v} = a_v$이다. 그런데 좌변에는 $q^{1/2}$의 양의 거듭제곱만, 우변에는 $q^{-1/2}$의 양의 거듭제곱만 나타나므로 $a_v = 0$이 되어 모순이다.
:::

위 증명에서 등장한 정수 $\mu(v, w)$는 *KL $\mu$-coefficient*라 불리며, KL polynomial의 leading-degree 계수로서 그 자체가 풍부한 조합적 정보를 담는다. 또 임의의 $v \le w$에 대해 $P_{v, w}(0) = 1$이다. 이를 $\ell(w)$에 대한 귀납법으로 보이자. $w=e$이면 자명하다. $sw<w$인 $s$를 택하면, 증명에서 뺀 보정 항에는 $\ell(w)-\ell(z)\geq 2$이므로 $q$의 양의 거듭제곱이 곱해져 있고, 따라서 식 (1)에서 $P_{v,w}(0)$은 $sv<v$이면 $P_{sv,sw}(0)$, $sv>v$이면 $P_{v,sw}(0)$이다. $v\le w$이면 $v$와 $sv$ 중 짧은 것이 $sw$ 이하이므로, 귀납 가정에 의해 이 값은 $1$이다.

::: 참고 5
정리 4의 $C_w$는 Kazhdan–Lusztig 1979 원논문에서 $C_w'$으로 적는 원소이다. 원논문의 $C_w$는 이와 달리 $T_v$의 계수에 부호 $(-1)^{\ell(w) - \ell(v)}$가 붙는 원소로, 가령 $w = s$이면 $q^{-1/2} T_s - q^{1/2}$이며, 두 원소는 부호가 들어간 $H$의 involution으로 서로 옮겨진다. 한편 Soergel을 비롯한 현대 categorification 문헌에서 $\underline{H}_w$ 또는 $b_w$로 표기하는 것은 이 글의 $C_w$와 같은 원소이며, 다만 변수를 $v = q^{-1/2}$로 두고 generator를 $H_s = v T_s$로 normalize하여 적는다.
:::

## R-polynomial과 inversion formula

KL polynomial과 짝을 이루는 또 하나의 중요한 다항식 family는 *R-polynomial*이다. 이는 bar involution이 standard basis 위에서 어떻게 작용하는지를 기술한다.

::: 정의 6
$v, w \in W$에 대하여, *R-polynomial<sub>$R$-다항식</sub>* $R_{v, w}(q) \in \mathbb{Z}[q]$는 다음의 전개

$$\overline{T_w} = T_{w^{-1}}^{-1} = q^{-\ell(w)} \sum_{v \le w} (-1)^{\ell(w) - \ell(v)} R_{v, w}(q) T_v$$

에서 유일하게 결정되는 다항식으로 정의된다. 즉, $R_{v, w}(q)$는 standard basis 위에서 bar involution을 standard basis로 다시 전개할 때 등장하는 계수이다.
:::

R-polynomial은 다음의 recursion으로 효율적으로 계산된다: $sw < w$인 $s \in S$를 고를 때,

$$R_{v, w}(q) = \begin{cases} R_{sv, sw}(q), & \text{if } sv < v, \\ (q - 1) R_{v, sw}(q) + q R_{sv, sw}(q), & \text{if } sv > v. \end{cases}$$

이는 $\overline{T_w}=T_s^{-1}\overline{T_{sw}}$에 $\overline{T_{sw}}$의 전개를 대입하고, $su<u$이면 $T_s^{-1}T_u=T_{su}$, $su>u$이면 $T_s^{-1}T_u=q^{-1}T_{su}-q^{-1}(q-1)T_u$임을 써서 $T_v$의 계수를 비교한 것이다. 또한 $R_{w, w} = 1$이며, $v \not\le w$이면 $R_{v, w} = 0$이다.

KL polynomial과 R-polynomial은 다음의 *inversion formula*를 통해 서로를 결정한다.

::: 명제 7
임의의 $v \le w$에 대하여,

$$q^{\ell(w) - \ell(v)} \overline{P_{v, w}(q)} - P_{v, w}(q) = \sum_{v < z \le w} R_{v, z}(q) P_{z, w}(q)$$

가 성립한다. 여기서 $\overline{P_{v, w}(q)} = P_{v, w}(q^{-1})$이며, 이 식의 좌변은 KL polynomial의 명시적인 항등식을 통해 R-polynomial들의 합으로 표현된다.
:::
::: 증명
KL basis의 self-duality $\overline{C_w} = C_w$를 [정리 4](#thm4){: data-lid="jpb67" } 조건 2의 standard basis 표현에 대입하면

$$q^{-\ell(w)/2} \sum_{v \le w} P_{v, w}(q) T_v = \overline{q^{-\ell(w)/2} \sum_{v \le w} P_{v, w}(q) T_v} = q^{\ell(w)/2} \sum_{v \le w} \overline{P_{v, w}(q)} \cdot \overline{T_v}$$

가 성립한다. 우변의 합의 첨자를 $z$로 바꾸고 $\overline{T_z}$에 [정의 6](#def6){: data-lid="on93l" }의 전개를 대입하여 $T_v$의 계수를 비교하면

$$P_{v,w}(q)=\sum_{v\le z\le w}(-1)^{\ell(z)-\ell(v)}q^{\ell(w)-\ell(z)}R_{v,z}(q)\overline{P_{z,w}(q)}\tag{2}$$

이다. 한편 R-polynomial은

$$\overline{R_{v,z}(q)}=(-1)^{\ell(z)-\ell(v)}q^{\ell(v)-\ell(z)}R_{v,z}(q)$$

를 만족한다. 이는 $\ell(z)$에 대한 귀납법으로 보인다. $z=e$이면 자명하다. $sz<z$인 $s$를 택하고 $n=\ell(z)-\ell(v)$라 하자. $sv<v$이면 $R_{v,z}=R_{sv,sz}$이고 $\ell(sz)-\ell(sv)=n$이므로 귀납 가정에서 곧바로 나온다. $sv>v$이면 $\ell(sz)-\ell(v)=n-1$이고 $\ell(sz)-\ell(sv)=n-2$이므로

$$\begin{aligned}
\overline{R_{v,z}}&=(q^{-1}-1)\overline{R_{v,sz}}+q^{-1}\overline{R_{sv,sz}}\\
&=(-1)^{n-1}(q^{-1}-1)q^{1-n}R_{v,sz}+(-1)^{n-2}q^{1-n}R_{sv,sz}\\
&=(-1)^nq^{-n}\bigl((q-1)R_{v,sz}+qR_{sv,sz}\bigr)=(-1)^nq^{-n}R_{v,z}
\end{aligned}$$

이다. 이제 식 (2)의 양변에 bar를 취하고 이 관계식을 대입하면

$$\overline{P_{v,w}(q)}=\sum_{v\le z\le w}(-1)^{\ell(z)-\ell(v)}q^{\ell(z)-\ell(w)}\overline{R_{v,z}(q)}P_{z,w}(q)=q^{\ell(v)-\ell(w)}\sum_{v\le z\le w}R_{v,z}(q)P_{z,w}(q)$$

이다. 양변에 $q^{\ell(w)-\ell(v)}$를 곱하고 $R_{v,v}=1$인 $z=v$항을 좌변으로 옮기면 원하는 식을 얻는다.
:::

이 inversion formula는 작은 Coxeter group에 대해 KL polynomial을 손으로 계산할 때 가장 직접적인 도구가 되며, 또한 KL polynomial의 여러 항등식의 출발점이 된다.

## Schubert variety의 intersection cohomology

지금까지 정의한 KL polynomial은 순수히 조합적인 대상이지만, 본 글의 motivation에서 언급한 대로 이는 Schubert variety의 singular point에 대한 깊은 기하학적 정보를 담고 있다. 본 절에서는 그 핵심 statement만을 정리한다.

$G$를 complex reductive algebraic group, $B$를 그 Borel subgroup, $W$를 Weyl group이라 하고, [§Bruhat decomposition, ⁋정의 16](/ko/math/lie_theory/bruhat_decomposition#def16){: data-lid="v93c3" }에서와 같이 Schubert variety $X_w = \overline{BwB/B} \subseteq G/B$를 생각한다. $X_w$ 위의 *intersection cohomology sheaf* $\operatorname{IC}_{X_w}$는 ([\[층론\] §Perverse 층, ⁋정의 10](/ko/math/sheaf_theory/perverse_sheaves#def10){: data-lid="6ceb5" }) $X_w$가 smooth한 경우에는 constant sheaf $\underline{\mathbb{C}}$와 일치하지만, singular point가 있는 경우에는 이를 적절히 보정하여 Poincaré duality를 회복시키는 derived category $D^b_c(X_w)$의 ([\[층론\] §Verdier duality, ⁋정의 6](/ko/math/sheaf_theory/verdier_duality#def6){: data-lid="4x3us" }) object로 정의된다. 여기서 우리는 smooth locus에서 degree $0$에 놓인 $\underline{\mathbb{C}}$와 일치하도록 normalize하였으며, 따라서 perverse sheaf가 되는 것은 이를 shift한 $\operatorname{IC}_{X_w}[\ell(w)]$이다. 인용한 정의의 IC sheaf가 바로 이 $\operatorname{IC}_{X_w}[\ell(w)]$이다. 점 $p \in X_w$의 어떤 근방의 모든 점에서 $\operatorname{IC}_{X_w}$의 stalk cohomology가 degree $0$에 집중되고 그 차원이 $1$일 때 $X_w$가 $p$에서 *rationally smooth*하다고 한다. Smooth한 점은 항상 rationally smooth하지만 그 역은 일반적으로 성립하지 않는다.

::: 정리 8 (Kazhdan–Lusztig 1980)
Schubert variety $X_w \subseteq G/B$와 그 안의 점 $v B/B \in X_v^\circ \subseteq X_w$ ($v \le w$)에 대하여, intersection cohomology sheaf의 stalk cohomology의 Poincaré 다항식은 KL polynomial로 주어진다.

$$\sum_{i \ge 0} \dim \mathcal{H}^i(\operatorname{IC}_{X_w})_{vB/B} \cdot q^{i/2} = P_{v, w}(q)$$

특히 $X_w$가 점 $vB/B$에서 rationally smooth한 것은 $v \le x \le w$인 모든 $x$에 대해 $P_{x, w}(q) = 1$인 것과 동치이다.
:::

::: 증명
증명의 개요만 적는다. 첫째 주장은 $X_w$를 유한체 위에서 정의된 것으로 보고 Frobenius의 작용까지 기억하여 얻는다. 우선 $G/B$ 위의 $B$-equivariant sheaf에 대하여, cell $X_v^\circ$ 위에서의 stalk cohomology에 대한 Frobenius의 alternating trace를 $T_v$의 계수로 하는 $H$의 원소를 대응시키면, *Grothendieck group* 수준에서 Verdier duality가 ([\[층론\] §Verdier duality, ⁋정의 2](/ko/math/sheaf_theory/verdier_duality#def2){: data-lid="ckv8e" }) bar involution에 대응한다. 그런데 $\operatorname{IC}_{X_w}[\ell(w)]$는 (Tate twist까지 고려하여) self-dual이므로, $\operatorname{IC}_{X_w}$에 대응하는 원소에 $q^{-\ell(w)/2}$를 곱한 것은 bar-invariant이다. 한편 $\operatorname{IC}_{X_w}$의 stalk cohomology는 홀수 차수에서 $0$이고 $2j$차에서는 Frobenius가 $q^j$로 작용한다. Verdier duality가 bar involution에 대응한다는 것과 stalk cohomology에 대한 이 두 사실은 증명 없이 받아들인다. 그럼 이 원소에서 $T_v$의 계수는 $q^{-\ell(w)/2}$와 정리의 좌변에 있는 polynomial의 곱이다. 마지막으로 IC sheaf의 support 조건에 의하여 $v < w$이면 $\mathcal{H}^i(\operatorname{IC}_{X_w})_{vB/B}$는 $i < \ell(w) - \ell(v)$에서만 $0$이 아닐 수 있고, 따라서 이 polynomial의 degree는 $(\ell(w) - \ell(v) - 1)/2$ 이하이다. 즉 이 원소는 [정리 4](#thm4){: data-lid="3nl03" }의 두 조건을 모두 만족하므로 유일성에 의해 $C_w$와 같고, 이로부터 원하는 식을 얻는다.

둘째 주장은 $vB/B$의 충분히 작은 근방이 만나는 Schubert cell이 정확히 $v \le x \le w$인 $X_x^\circ$들이고, stalk cohomology의 차원이 각 cell 위에서 일정하다는 것으로부터 따라온다.
:::

이로부터 다음 판정 기준이 즉시 따른다.

::: 따름정리 9
Schubert variety $X_w$가 rationally smooth한 것은 모든 $v \le w$에 대해 $P_{v, w}(q) = 1$인 것과 동치이다.
:::
::: 증명
$X_w$가 rationally smooth하다는 것은 모든 점 $vB/B \in X_w$에서 $\operatorname{IC}_{X_w}$의 stalk cohomology가 degree $0$에 집중된다는 것, 즉 모든 $v \le w$에 대해 $\mathcal{H}^i(\operatorname{IC}_{X_w})_{vB/B}$가 $i = 0$에서만 1차원이고 다른 degree에서는 $0$임을 뜻한다. [정리 8](#thm8){: data-lid="5igtm" }에 의해 이는 $P_{v, w}(q) = 1$과 동치이다.
:::

이 따름정리는 rational smoothness 판정 문제가 KL polynomial의 계산으로 환원됨을 보여준다. 일반적으로 smoothness는 rational smoothness보다 강한 조건이지만 simply-laced type $A$, $D$, $E$에서는 두 조건이 일치하며 (Peterson), type $A$의 경우 이는 Lakshmibai–Sandhya 정리에 의해 permutation $w$가 패턴 $3412$와 $4231$을 피한다는 것, 곧 $w$의 one-line notation에서 순서대로 고른 네 항의 대소 관계가 $3412$나 $4231$과 같은 경우가 없다는 것과 동치이다. 이 두 결과는 증명 없이 받아들인다. 다른 type에 대해서도 유사한 조합적 판정이 알려져 있다.

한편 [정리 8](#thm8){: data-lid="0h4hi" }은 표현론에서 *Kazhdan–Lusztig conjecture*를 증명하는 데에 쓰인다. $G$가 semisimple이라 하고 그 Lie algebra $\mathfrak{g}$를 생각하자. $\mathfrak{g}$의 positive root들의 합의 절반을 $\rho$라 하고, highest weight $-w\rho - \rho$의 Verma module을 $M_w$, 그 irreducible quotient를 $L_w$라 하면 ([§최고 무게 가군, ⁋정의 5](/ko/math/lie_theory/highest_weight_modules#def5){: data-lid="3xb6b" }) 이들의 formal character 사이에

$$\operatorname{ch} L_w = \sum_{y \le w} (-1)^{\ell(w) - \ell(y)} P_{y, w}(1) \operatorname{ch} M_y$$

가 성립한다는 것이 Kazhdan–Lusztig가 1979년 논문에서 제시한 conjecture이며, 이는 1981년 Beilinson–Bernstein과 Brylinski–Kashiwara가 독립적으로 증명하였다. 여기에서는 이를 증명 없이 받아들이고 [정리 8](#thm8){: data-lid="kwbyj" }이 쓰이는 곳만을 살펴본다. 증명은 *Beilinson–Bernstein localization*을 통해 위의 module들을 flag variety $G/B$ 위의 holonomic $D$-module로 옮기고, 다시 *Riemann–Hilbert correspondence*를 통해 이들을 perverse sheaf로 옮기는 것으로 이루어진다. 이 때 $L_w$는 $\operatorname{IC}_{X_w}[\ell(w)]$에 대응하고, $M_y$는 cell $X_y^\circ$ 위의 $\underline{\mathbb{C}}[\ell(y)]$를 cell 밖에서 $0$으로 확장한 perverse sheaf에 대응하므로, 두 character 사이의 관계는 $\operatorname{IC}_{X_w}$의 stalk cohomology의 차원으로 환원되고 이를 [정리 8](#thm8){: data-lid="0s7sc" }이 계산해 준다.

## 작은 예시

KL polynomial이 어떻게 행동하는지 감을 잡기 위해, 가장 작은 비자명한 예시들을 살펴본다.

::: 예시 10
$W = S_3$, 즉 $A_2$ type Weyl group을 생각하자. $S = \{s_1, s_2\}$이고 $\lvert W\rvert = 6$이다. 이 경우 모든 $v \le w$에 대해 $P_{v, w}(q) = 1$이 성립한다. $\ell(w)-\ell(v)\leq 2$이면 degree bound에 의해 $P_{v,w}$는 상수이고, 상수항이 $1$이므로 $P_{v,w}=1$이다. 남은 것은 $v=e$, $w=s_1s_2s_1$인 경우이다. $s=s_1$로 두면 식 (1)은 $P_{e,s_2s_1}+qP_{s_1,s_2s_1}=1+q$이고, 보정 항은 $z=s_1$에서만 나타나며 $\mu(s_1,s_2s_1)=1$이므로 $qP_{e,s_1}=q$이다. 따라서 $P_{e,w}=1$이다. [따름정리 9](#cor9){: data-lid="7blyp" }에 의해 이는 $GL_3$의 모든 Schubert variety $X_w \subseteq GL_3/B$가 rationally smooth함을 의미하고, type $A$에서는 rational smoothness와 smoothness가 일치하므로 이들은 실제로 모두 매끄럽다.
:::

::: 예시 11
$W = S_4$, 즉 $A_3$ type Weyl group을 생각하자. 이 경우에도 거의 모든 $P_{v, w}$가 1로 주어지며, 비자명한 KL polynomial은 $w = 3412$와 $w = 4231$의 두 경우에만 등장한다. 우선 $w = s_2 s_1 s_3 s_2$ (one-line notation으로 $w = 3412$, $\ell(w) = 4$) 를 잡으면, $v \le s_2$인 $v$, 곧 $v = e$와 $v = s_2$에 대하여

$$P_{v, w}(q) = 1 + q$$

가 성립하고 나머지 $v \le w$에 대해서는 $P_{v, w}(q) = 1$이다. 이를 확인하기 위해 $s=s_2$로 두면 $sw=s_1s_3s_2$이고, 앞에서와 같은 계산으로 모든 $u\le sw$에 대해 $P_{u,sw}=1$이다. 따라서 식 (1)은 $v$와 $s_2v$가 모두 $sw$ 이하이면 $1+q$, 하나만 그러하면 $1$인데, 앞의 경우는 $v=e,s_2$뿐이다. 보정 항의 후보는 $s_2z<z<sw$인 $z=s_2$뿐이고 $\ell(sw)-\ell(s_2)-1=1$이 홀수이므로 $\mu(s_2,sw)=0$이다. [정리 8](#thm8){: data-lid="17b54" }에 의해 이는 $X_w = X_{3412}$가 $X_{s_2} \cong \mathbb{P}^1$의 모든 점에서 singular하다는 것을 의미하며, 그 점들에서의 stalk intersection cohomology가 0차와 2차에서 각각 1차원임을 알려준다. 한편 $w = s_1 s_3 s_2 s_1 s_3$ ($w = 4231$, $\ell(w) = 5$) 의 경우에는 $v \le s_1 s_3$인 네 원소 $v = e, s_1, s_3, s_1 s_3$에 대하여 $P_{v, 4231}(q) = 1 + q$이고 나머지 $v \le w$에 대해서는 $P_{v, 4231}(q) = 1$이다. 이번에는 $s=s_1$로 두면 $sw=s_3s_2s_1s_3$이고 모든 $u\le sw$에 대해 $P_{u,sw}=1$이다. $v$와 $s_1v$가 모두 $sw$ 이하인 것이 위의 네 원소이고, $s_1z<z<sw$인 $z$는 $s_1$과 $s_1s_3$뿐인데 $\ell(sw)-\ell(z)\geq 2$이고 $P_{z,sw}=1$이므로 $\mu(z,sw)=0$이 되어 보정 항은 없다. 따라서 type $A_3$에서 smooth하지 않은 Schubert variety는 $X_{3412}$와 $X_{4231}$의 둘뿐이다. 이는 앞서 언급한 Lakshmibai–Sandhya의 pattern $3412, 4231$ avoidance 정리의 가장 작은 사례이다.
:::

위의 [예시 11](#ex11){: data-lid="nwovj" }에서 처음으로 등장한 다항식 $1 + q$는 매우 단순한 형태이지만, 일반적인 Weyl group에서는 KL polynomial이 매우 복잡한 형태를 가질 수 있다. 사실 KL polynomial의 계수가 항상 비음 (non-negative) 이라는 추측 (KL positivity conjecture) 은 [정리 8](#thm8){: data-lid="txrra" }의 기하학적 해석에서 곧장 따라오지만, 이 해석은 $W$가 Weyl group이어서 flag variety를 쓸 수 있는 경우에 한정된다. Weyl group이 아닌 Coxeter group에 대해서는 매우 어려운 문제였고, Elias–Williamson의 Soergel bimodule 이론을 통해 비로소 일반적으로 증명되었다.

KL polynomial은 본 시리즈의 다른 글들과도 직접적으로 연결된다. [§Richardson variety와 Peterson variety](/ko/math/lie_theory/richardson_peterson_variety){: data-lid="l1fpz" }에서 정의한 Richardson variety $X_w \cap X^u$는 두 Schubert variety의 transversal한 교차이므로 점 $xB/B$ ($u \le x \le w$)의 근방에서 local하게 $X_w$와 $X^u$의 곱과 (affine space를 곱하는 것을 무시하면) 같고, 따라서 그 stalk intersection cohomology는 두 KL polynomial의 곱 $P_{x, w}(q) P_{w_0 x, w_0 u}(q)$로 기술된다. 여기서 $w_0$는 $W$의 longest element이다.

---

**참고문헌**

**[KL79]** D. Kazhdan, G. Lusztig, *Representations of Coxeter groups and Hecke algebras*, Invent. Math. **53** (1979), 165–184.  
**[KL80]** D. Kazhdan, G. Lusztig, *Schubert varieties and Poincaré duality*, Geometry of the Laplace operator, Proc. Sympos. Pure Math. **36**, AMS, 1980, 185–203.  
**[Hum]** J. E. Humphreys, *Reflection groups and Coxeter groups*, Cambridge Studies in Advanced Mathematics **29**, Cambridge University Press, 1990.  
**[BB]** A. Björner, F. Brenti, *Combinatorics of Coxeter groups*, Graduate Texts in Mathematics **231**, Springer, 2005.  
**[EW]** B. Elias, G. Williamson, *The Hodge theory of Soergel bimodules*, Ann. of Math. (2) **180** (2014), 1089–1136.
