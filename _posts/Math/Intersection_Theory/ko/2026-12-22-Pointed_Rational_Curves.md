---
title: "점을 찍은 유리곡선의 moduli"
description: "Stable pointed rational curve들의 moduli space를 codimension 2 blowup의 반복으로 구성한 Keel의 정리를 증명한다. 이로부터 Chow group의 rank에 대한 점화식과 boundary divisor들이 생성하는 Chow ring의 표현을 얻고, ψ class들의 intersection number가 multinomial coefficient임을 증명한다."
excerpt: "Keel의 blowup 구성, boundary divisor 사이의 관계식, ψ class의 intersection number"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/pointed_rational_curves
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 35

published: false
---

$\mathbb{P}^1$과 그 위의 서로 다른 $n$개의 점은 $n-3$차원의 smooth variety로 매개화된다. 이 공간의 compactification $\overline{M}_{0,n}$은 projective space나 Grassmannian과 달리 group action의 orbit으로 기술되지 않지만, 그 Chow ring은 완전히 알려져 있다. $\overline{M}_{0,n}$은 익숙한 variety에서 시작하여 blowup을 반복하면 얻어지고, [§Blowup의 Chow ring, ⁋정리 5](/ko/math/intersection_theory/chow_rings_of_blowups#thm5){: data-lid="0yx94" }가 각 단계에서 적용되기 때문이다. 

이러한 blowup 구성에는 여러 가지가 있다. Kapranov는 $\mathbb{P}^{n-3}$에서 시작하여 일반적인 $n-1$개의 점과 이들이 생성하는 linear subspace들을 차원이 작은 것부터 차례로 blowup하였고, Keel은 $\overline{M}_{0,n}\times\mathbb{P}^1$에서 시작하여 $\overline{M}_{0,n+1}$을 얻었다. 우리는 $n$에 대한 귀납법에 맞는 Keel의 구성을 택한다. Moduli space의 존재와 boundary의 기본 성질은 증명 없이 사용하고, 그 밖의 결과는 모두 임의의 표수에서 증명한다. 

## Stable curve와 boundary divisor

$n\geq3$이라 하자. *Stable $n$-pointed rational curve*는 arithmetic genus가 $0$인 connected nodal projective curve $C$와 그 smooth locus의 서로 다른 점 $p_1,\ldots,p_n$으로 이루어지고, $C$의 각 component가 node와 $p_i$를 합하여 $3$개 이상 포함하는 것이다. $C$의 component들은 $\mathbb{P}^1$이고 이들은 tree의 모양으로 만난다. 조건에 의하여 $(C,p_1,\ldots,p_n)$은 자명하지 않은 automorphism을 갖지 않는다. 이는 [\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간, ⁋정의 1](/ko/math/gromov-witten_theory/moduli_of_stable_maps#def1){: data-lid="4rq1l" }에서 target이 한 점이고 genus가 $0$인 경우이다. 

$[n]=\{1,\ldots,n\}$이라 하고, $S\subseteq[n]$의 complement를 $S^c$로 적자. $\lvert S\rvert,\lvert S^c\rvert\geq2$인 $S$, $T$에 대하여 $S\cap T$, $S\setminus T$, $T\setminus S$, $[n]\setminus(S\cup T)$가 모두 공집합이 아니면 $S$와 $T$가 *cross*한다고 하자. 이 조건은 $S$나 $T$를 그 complement로 바꾸어도 변하지 않는다. 다음은 Knudsen의 결과이다. 

::: 명제 1
$n\geq3$에 대하여 다음이 성립한다. 

1. Stable $n$-pointed rational curve들은 $n-3$차원 smooth projective variety $\overline{M}_{0,n}$을 fine moduli space로 갖는다. Smooth curve들이 이루는 open subset을 $M_{0,n}$이라 하면, $\overline{M}_{0,3}$은 한 점이고 $\overline{M}_{0,4}\cong\mathbb{P}^1$이며 $\overline{M}_{0,4}\setminus M_{0,4}$는 세 점이다. 
2. 마지막 점을 잊고 불안정해진 component를 수축하는 morphism $\pi:\overline{M}_{0,n+1}\rightarrow\overline{M}_{0,n}$은 universal curve이다. 즉 $\pi$는 flat이고 그 fiber는 대응되는 curve $C$이며, $p_i$들은 section $\sigma_i:\overline{M}_{0,n}\rightarrow\overline{M}_{0,n+1}$을 이룬다. 
3. $\lvert S\rvert,\lvert S^c\rvert\geq2$인 $S\subseteq[n]$에 대하여, $\{p_i\}_{i\in S}$와 $\{p_i\}_{i\in S^c}$를 분리하는 node를 갖는 curve들의 집합 $D_S=D_{S^c}$는 smooth irreducible divisor이고 

    $$D_S\cong\overline{M}_{0,S\cup\{\bullet\}}\times\overline{M}_{0,S^c\cup\{\bullet\}}$$

    이다. 여기서 $\bullet$은 node를 나타내는 점이다. $\overline{M}_{0,n}\setminus M_{0,n}$은 $D_S$들의 합집합이고, 서로 다른 $D_S$들은 simple normal crossing이며, $D_S\cap D_T=\emptyset$인 것은 $S$와 $T$가 cross하는 것과 동치이다. 
4. $\sigma_i$의 image는 $D_{\{i,n+1\}}$이고, $S\subseteq[n]$에 대하여 $S^+=S\cup\{n+1\}$이라 하면 $\pi^\ast D_S=D_S+D_{S^+}$이다. $D_S$와 $D_{S^+}$가 만나는 점의 근방에서 $D_S\subseteq\overline{M}_{0,n}$의 식 $t_S$의 pullback은 두 divisor의 식의 곱이다. 
:::

넷째 결과의 우변에서 $D_S$는 $p_{n+1}$이 node의 $S^c$ 쪽에 있는 curve들의 divisor이다. 같은 기호를 $\overline{M}_{0,n}$과 $\overline{M}_{0,n+1}$에서 함께 사용하지만, $S\subseteq[n]$으로 적으면 어느 쪽인지는 문맥에서 결정된다. 

[\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간](/ko/math/gromov-witten_theory/moduli_of_stable_maps){: data-lid="qh1lf" }의 $\overline{\mathcal{M}}_{0,n}(X,\beta)$는 일반적으로 stack이지만, target이 한 점인 경우에는 automorphism이 없으므로 위의 scheme $\overline{M}_{0,n}$이다. 

넷째 결과를 반복하여 적용하면 임의의 서로 다른 $i,j,k,l\in[n]$에 대하여 나머지 점을 잊는 morphism $\overline{M}_{0,n}\rightarrow\overline{M}_{0,\{i,j,k,l\}}\cong\mathbb{P}^1$에 의한 $D_{\{i,j\}}$의 pullback은 

$$D(ij\mid kl)=\sum_{i,j\in S,k,l\notin S}D_S\tag{1}$$

이다. $\mathbb{P}^1$의 세 점은 rationally equivalent이므로 $A^1(\overline{M}_{0,n})$에서 

$$[D(ij\mid kl)]=[D(ik\mid jl)]=[D(il\mid jk)]\tag{2}$$

이다. 뒤에서 이 관계식과 cross하는 divisor들의 곱이 $0$이라는 것이 $A^\ast(\overline{M}_{0,n})$의 모든 관계식임을 볼 것이다. 

## Blowup 구성

$n\geq3$을 고정하고 $M=\overline{M}_{0,n}$이라 하자. 세 점 $p_1,p_2,p_3$과 새로운 점 하나만을 기억하면 $\mathbb{P}^1$의 점을 얻으므로, $\overline{M}_{0,\{1,2,3,n+1\}}=\mathbb{P}^1$로 적고 $1$, $2$, $3$번째 점과 $n+1$번째 점이 함께 놓이는 boundary point를 각각 $c_1,c_2,c_3\in\mathbb{P}^1$이라 하자. 나머지를 잊는 morphism $\lambda:\overline{M}_{0,n+1}\rightarrow\mathbb{P}^1$에 대하여 

$$f=(\pi,\lambda):\overline{M}_{0,n+1}\rightarrow B=M\times\mathbb{P}^1$$

을 생각하자. Stable curve $C$에는, 이를 제거하였을 때 $p_1,p_2,p_3$이 서로 다른 connected component로 나누어지거나 이 component 위에 놓이게 되는 component가 유일하게 존재한다. 이를 $C$의 central component라 부르자. $\lambda$의 $C$로의 restriction은 central component를 $\mathbb{P}^1$로 isomorphic하게 옮기고, 나머지 부분의 각 connected component를 그것이 central component와 만나는 점의 image로 수축한다. $M_{0,n}$ 위에서 $C$는 irreducible이므로 $f$는 $M_{0,n}$ 위에서 isomorphism이다. 

$\lvert S\rvert\geq2$이고 $\lvert S\cap\{1,2,3\}\rvert\leq1$인 $S\subseteq[n]$을 *tail*이라 부르자. $\lvert S^c\rvert\geq2$는 자동으로 성립하고, $S$와 $S^c$ 가운데 정확히 하나가 tail이므로 $M$의 boundary divisor는 tail과 일대일로 대응된다. $j\in[n]$에 대하여 

$$\gamma_j=f\circ\sigma_j=(\id,\lambda_j):M\rightarrow B,\qquad\lambda_j=\lambda\circ\sigma_j$$

라 하고 그 image를 $\Gamma_j$라 하자. $j\geq4$이면 $\lambda_j$는 $1,2,3,j$번째 점만을 기억하는 morphism이고, $j\leq3$이면 상수 $c_j$이다. $\Gamma_j$는 $\lambda_j$의 graph이므로 $B$의 smooth divisor이다. 

::: 보조정리 2
$j\in[n]$에 대하여 다음이 성립한다. 아래의 합에서 $S$는 tail들을 움직인다. 

1. $f^\ast\Gamma_j=D_{\{j,n+1\}}+\sum_{S\ni j}D_{S^+}$이다. 
2. $i\neq j$이면 $\gamma_i^\ast\Gamma_j=\sum_{S\ni i,j}D_S$이다. 
:::
::: 증명
1. $C$의 점 $y$에 대하여 $\lambda(y)=\lambda_j(C)$인 것은 $y=p_j$이거나, $y$와 $p_j$를 함께 central component로부터 분리하는 node가 존재하는 것과 동치이다. 즉 $f^\ast\Gamma_j$의 support는 우변의 support와 같다. $M_{0,n}$ 위에서 $f$는 isomorphism이므로 $D_{\{j,n+1\}}$의 계수는 $1$이다. $S\ni j$를 tail이라 하고 $D_{S^+}$의 계수를 $m_S$라 하자. $D_S$의 일반적인 점 위의 fiber $C$는 두 component로 이루어지고, 그 가운데 $S$의 점들을 포함하는 것을 $F$라 하면 $F\subseteq D_{S^+}$이다. $f(F)$는 한 점이므로 $\deg(f^\ast\Gamma_j\vert_F)=0$이다. $p_j\in F$이므로 $\deg(D_{\{j,n+1\}}\vert_F)=1$이고, $S'\neq S$이면 $F\cap D_{S'^+}=\emptyset$이다. 또 [명제 1](#prop1){: data-lid="d8wbj" }의 넷째 결과에 의하여 $F$와 $D_S$는 node 한 점에서 transverse하게 만나고 $\deg((D_S+D_{S^+})\vert_F)=\deg(\pi^\ast D_S\vert_F)=0$이므로 $\deg(D_{S^+}\vert_F)=-1$이다. 따라서 $0=1-m_S$이다. 
2. $\gamma_i^\ast\Gamma_j=\sigma_i^\ast f^\ast\Gamma_j$이다. $\sigma_i$와 $\sigma_j$의 image는 만나지 않는다. $i\notin S$이면 $\{i,n+1\}$과 $S^+$는 cross하므로 $\sigma_i^\ast D_{S^+}=0$이다. $i\in S$이면 $\{i,n+1\}$과 $S$가 cross하므로 $\sigma_i^\ast D_S=0$이고, 따라서 $\sigma_i^\ast D_{S^+}=\sigma_i^\ast\pi^\ast D_S=D_S$이다. 
:::

$i,j\in S$이면 둘째 결과에 의하여 $D_S$ 위에서 $\gamma_i=\gamma_j$이다. 즉 $S$의 점들은 모두 central component의 같은 점으로 수축되고, $f(D_{S^+})=\gamma_j(D_S)$는 $B$의 codimension $2$ subvariety이다. $f$를 blowup들로 분해하려면 이 subvariety들을 blowup해야 하는데, 이들은 서로 만나므로 순서를 정해야 한다. 

::: 정리 3 (Keel)
$M=\overline{M}_{0,n}$의 모든 tail을 $\lvert S_1\rvert\geq\lvert S_2\rvert\geq\cdots\geq\lvert S_N\rvert$이도록 나열하자. $B_0=M\times\mathbb{P}^1$에서 시작하여, $k=1,\ldots,N$에 대하여 $B_{k-1}$의 어떤 codimension $2$ smooth subvariety $Z_k\cong D_{S_k}$를 따른 blowup을 $b_k:B_k\rightarrow B_{k-1}$이라 하면, $f$는 isomorphism 

$$f_N:\overline{M}_{0,n+1}\overset{\sim}{\rightarrow}B_N$$

으로 lift되고 $b_k$의 exceptional divisor $E_k$의 $\overline{M}_{0,n+1}$로의 pullback은 $D_{S_k^+}$이다. 여기서 $Z_k$는 $j\in S_k$에 대한 $\gamma_j$의 $B_{k-1}$로의 lift에 의한 $D_{S_k}$의 image이고, $j$의 선택에 의존하지 않는다. 
:::
::: 증명
$k$에 대한 귀납법으로 다음을 보인다. 

- (a) $B_k$는 smooth이고, $\gamma_j$는 $B_k\rightarrow M$의 section $\gamma_j^{(k)}$로 lift된다. 그 image $\Gamma_j^{(k)}$는 $M$과 isomorphic한 divisor이고, $i\neq j$이면 $(\gamma_i^{(k)})^\ast\Gamma_j^{(k)}=\sum_{l>k,S_l\ni i,j}D_{S_l}$이다. 
- (b) $f$는 $f_k:\overline{M}_{0,n+1}\rightarrow B_k$로 lift되고 $f_k^\ast\Gamma_j^{(k)}=D_{\{j,n+1\}}+\sum_{l>k,S_l\ni j}D_{S_l^+}$이다. 

$k=0$인 경우는 [보조정리 2](#lem2){: data-lid="kqe0j" }이다. $k-1$에서 (a)와 (b)가 성립한다고 하고 $S=S_k$라 하자. 

$i,j\in S$이면 (a)에 의하여 $D_S$ 위에서 $\gamma_i^{(k-1)}$의 값은 $\Gamma_j^{(k-1)}$에 속하고, $\gamma_j^{(k-1)}$은 section이므로 두 section의 값은 같다. 따라서 $Z_k=\gamma_i^{(k-1)}(D_S)$는 $i\in S$의 선택에 의존하지 않는다. $Z_k$는 smooth divisor $\Gamma_i^{(k-1)}\cong M$의 smooth divisor이므로 smooth이고 codimension이 $2$이며, 그 ideal은 $\Gamma_i^{(k-1)}$의 식 $w_i$와 $D_S\subseteq M$의 식 $t_S$로 생성된다. 

다음으로 $j\notin S$이면 $Z_k\cap\Gamma_j^{(k-1)}=\emptyset$임을 보이자. 그렇지 않으면 $i\in S$와 어떤 $x\in D_S$에 대하여 $\gamma_i^{(k-1)}(x)\in\Gamma_j^{(k-1)}$이고, (a)에 의하여 $i,j\in S_l$이고 $x\in D_{S_l}$인 $l\geq k$가 존재한다. $j\notin S$이므로 $l\neq k$이고, $\lvert S_l\rvert\leq\lvert S\rvert$이므로 $S\not\subseteq S_l$이다. 두 tail의 합집합은 $\{1,2,3\}$의 원소를 많아야 두 개 포함하므로 $[n]$이 아니다. 즉 $S$와 $S_l$은 cross하고, 이는 $x\in D_S\cap D_{S_l}$에 모순이다. 

이제 (a)를 보이자. $j\in S$이면 $Z_k$는 $\Gamma_j^{(k-1)}$의 effective Cartier divisor이므로, $\Gamma_j^{(k-1)}$의 strict transform $\Gamma_j^{(k)}$는 $M$과 isomorphic하고 $b_k^\ast\Gamma_j^{(k-1)}=\Gamma_j^{(k)}+E_k$이며 $(\gamma_j^{(k)})^\ast E_k=D_S$이다. $j\notin S$이면 $\Gamma_j^{(k-1)}$은 $Z_k$와 만나지 않으므로 $\Gamma_j^{(k)}=b_k^\ast\Gamma_j^{(k-1)}$이고 $(\gamma_j^{(k)})^\ast E_k=0$이다. 따라서 $(\gamma_i^{(k)})^\ast\Gamma_j^{(k)}$는 $i,j\in S$일 때 $(\gamma_i^{(k-1)})^\ast\Gamma_j^{(k-1)}-D_S$이고 그 밖의 경우에는 $(\gamma_i^{(k-1)})^\ast\Gamma_j^{(k-1)}$이다. 

(b)를 보이자. $i\in S$에 대하여 $f_{k-1}$에 의한 $Z_k$의 ideal의 pullback은 두 effective divisor 

$$f_{k-1}^\ast\Gamma_i^{(k-1)}=D_{S^+}+\Bigl(D_{\{i,n+1\}}+\sum_{l>k,S_l\ni i}D_{S_l^+}\Bigr),\qquad\pi^\ast D_S=D_{S^+}+D_S$$

의 ideal의 합이다. $S\subseteq[n]$은 $\{i,n+1\}$과 cross하고, 위에서와 같이 $l>k$이고 $i\in S_l$인 $S_l^+$와도 cross한다. 따라서 $D_{S^+}$를 뺀 나머지 두 divisor는 서로 만나지 않고, 위의 ideal은 $\mathcal{O}(-D_{S^+})$이다. 이는 invertible이므로 $f_{k-1}$은 $f_k$로 lift되고 $f_k^\ast E_k=D_{S^+}$이며, 둘째 주장은 $\Gamma_j^{(k)}$에 대한 위의 식에서 얻어진다. 

마지막으로 $f_N$이 isomorphism임을 보이자. $f_N$은 smooth projective variety 사이의 birational morphism이다. 먼저 $\overline{M}_{0,n+1}$의 prime divisor $G$ 가운데 $\dim f_N(G)<\dim G$인 것이 없음을 보이자. $f$는 $M_{0,n}$ 위에서 isomorphism이므로 $G$는 tail $S$에 대한 $D_S$ 또는 $D_{S^+}$이다. $f(D_S)=D_S\times\mathbb{P}^1$이므로 $D_S$는 해당하지 않는다. $S=S_k$에 대하여 $f_k$는 전사이고 $f_k^{-1}(E_k)=D_{S^+}$이므로 $f_k(D_{S^+})=E_k$는 divisor이고, 따라서 $\dim f_N(D_{S^+})=\dim D_{S^+}$이다. 이제 $H$를 $\overline{M}_{0,n+1}$의 ample effective divisor라 하자. $f_{N\ast}H$는 smooth variety $B_N$의 divisor이므로 Cartier이고, $f_N^\ast f_{N\ast}H-H$의 각 component는 $f_N$에 의하여 차원이 작아지므로 $f_N^\ast f_{N\ast}H=H$이다. 그럼 $f_N$이 한 점으로 옮기는 curve $R$이 있다면 $H\cdot R=0$이 되어 $H$가 ample인 것에 모순이다. 따라서 $f_N$은 finite birational morphism이고, $B_N$이 normal이므로 isomorphism이다. 
:::

크기가 큰 tail을 먼저 blowup하는 것이 중요하다. $S'\subsetneq S$이면 $B$에서 $\gamma_j(D_S)$와 $\gamma_j(D_{S'})$은 만나고, 큰 $S$에 대한 것을 먼저 blowup해야 $S\setminus S'$에 속하는 점의 section이 $S'$에 대한 blowup의 center와 만나지 않는다. 

::: 예시 4
$n=4$이면 $M=\overline{M}_{0,4}=\mathbb{P}^1$이고 tail은 $\{1,4\},\{2,4\},\{3,4\}$이다. $\lambda_4$는 identity이므로 $\Gamma_4$는 $\mathbb{P}^1\times\mathbb{P}^1$의 diagonal이고, $\Gamma_1,\Gamma_2,\Gamma_3$은 $\mathbb{P}^1\times\{c_i\}$이다. 따라서 [정리 3](#thm3){: data-lid="n6ghi" }에 의하여 $\overline{M}_{0,5}$는 $\mathbb{P}^1\times\mathbb{P}^1$의 diagonal 위의 세 점 $(c_i,c_i)$의 blowup이다. 

{% diagram Math/Intersection_Theory/Pointed_Rational_Curves-1.svg width="16.64em" alt="다섯 점의 moduli의 blowup 구성: 세 점에서 만나는 일곱 곡선" %}

위의 그림에서 세로선은 $D_{\{i,4\}}\subseteq\overline{M}_{0,4}$ 위의 fiber이고, 그 strict transform은 $D_{i4}=D_{\{i,4\}}\subseteq\overline{M}_{0,5}$이다. 가로선과 대각선의 strict transform은 $D_{i5}$들이며, 세 점 위의 exceptional curve는 $D_{\{i,4,5\}}$, 즉 $D_{23},D_{13},D_{12}$이다. 이 열 개의 curve의 self-intersection은 모두 $-1$이다. 가로선과 세로선은 blowup하는 점을 하나씩 지나므로 $0-1=-1$이고, 대각선은 세 점을 모두 지나므로 $2-3=-1$이다. 
:::

[정리 3](#thm3){: data-lid="pbzb7" }으로부터 Chow group의 additive structure를 얻는다. 

::: 따름정리 5
$n\geq3$에 대하여 $A^\ast(\overline{M}_{0,n})$은 유한 rank의 free abelian group이고, 임의의 smooth quasi-projective variety $Y$에 대하여 exterior product 

$$A^\ast(\overline{M}_{0,n})\otimes A^\ast(Y)\rightarrow A^\ast(\overline{M}_{0,n}\times Y)$$

는 isomorphism이다. 또 $P_n(q)=\sum_l\rank A^l(\overline{M}_{0,n})q^l$이라 하면 $P_3=1$이고 

$$P_{n+1}=(1+q)P_n+\frac{q}{2}\sum_{l=2}^{n-2}\binom{n}{l}P_{l+1}P_{n-l+1}$$

이다. 
:::
::: 증명
$n$에 대한 귀납법을 사용한다. $n=3$이면 자명하다. $n$ 이하에서 성립한다고 하자. $\mathbb{P}^1$에 대한 둘째 주장은 알려져 있으므로 ([§Smooth variety의 Chow ring, ⁋명제 9](/ko/math/intersection_theory/chow_rings#prop9){: data-lid="150v2" }) $B_0=\overline{M}_{0,n}\times\mathbb{P}^1$에 대하여 두 주장이 성립하고, 귀납적 가정에 의하여 $Z_k\cong\overline{M}_{0,\lvert S_k\rvert+1}\times\overline{M}_{0,n-\lvert S_k\rvert+1}$에 대해서도 그러하다. $B_k\times Y$는 $Z_k\times Y$를 따른 $B_{k-1}\times Y$의 blowup이고, [§Blowup의 Chow group, ⁋따름정리 5](/ko/math/intersection_theory/blowups#cor5){: data-lid="lvyfe" }의 isomorphism 

$$A^l(B_{k-1})\oplus A^{l-1}(Z_k)\cong A^l(B_k)$$

은 Gysin pullback과 flat pullback, proper pushforward로 정의되므로 $Y$의 class와의 exterior product와 교환한다. 따라서 두 주장은 $B_{k-1}$에서 $B_k$로 이어지고, 이를 반복하면 $\overline{M}_{0,n+1}=B_N$에 대하여 성립한다. 점화식은 위의 분해에서 rank를 센 것이다. $S$와 $S^c$ 가운데 하나만이 tail이므로 tail에 대한 합은 모든 $S$에 대한 합의 절반이다. 
:::

이로부터 차례로 

$$\begin{aligned}P_4&=1+q,\\P_5&=1+5q+q^2,\\P_6&=1+16q+16q^2+q^3,\\P_7&=1+42q+127q^2+42q^3+q^4\end{aligned}$$

을 얻는다. $\mathbb{K}=\mathbb{C}$이면 blowup의 homology도 같은 꼴의 분해를 가지므로, 같은 귀납법에 의하여 $\cl:A_\ast(\overline{M}_{0,n})\rightarrow H_{2\ast}(\overline{M}_{0,n},\mathbb{Z})$는 isomorphism이고 홀수 degree의 homology는 $0$이다. 특히 $P_n(1)$은 $\overline{M}_{0,n}$의 Euler characteristic이고, $n=4,5,6,7$일 때 $2,7,34,213$이다. 

## Chow ring

$\lvert S\rvert,\lvert S^c\rvert\geq2$인 $S\subseteq[n]$마다 변수를 하나씩 두고, 이 변수도 $D_S$로 적자. $R_n$을 이들로 생성되는 polynomial ring $\mathbb{Z}[D_S]$를 다음의 관계식들이 생성하는 ideal로 나눈 graded ring이라 하자. 

1. $D_S=D_{S^c}$
2. 서로 다른 $i,j,k,l\in[n]$과 식 (1)의 $D(ij\mid kl)$에 대하여 $D(ij\mid kl)=D(ik\mid jl)=D(il\mid jk)$
3. $S$와 $T$가 cross하면 $D_SD_T=0$

식 (2)와 [명제 1](#prop1){: data-lid="4cfco" }에 의하여 $D_S\mapsto[D_S]$는 ring homomorphism $\rho_n:R_n\rightarrow A^\ast(\overline{M}_{0,n})$을 정의한다. 우리의 목표는 이것이 isomorphism임을 보이는 것이다. 이를 위해서는 $\overline{M}_{0,n}$에서 $D_S$로의 restriction을 먼저 알아야 한다. 

::: 보조정리 6
$n\geq4$이고 $3\leq m<n$인 모든 $m$에 대하여 $\rho_m$이 isomorphism이라 하자. 그럼 $\lvert S\rvert,\lvert S^c\rvert\geq2$인 $S\subseteq[n]$에 대하여, $\rho_n$과 restriction의 합성 $R_n\rightarrow A^\ast(\overline{M}_{0,n})\rightarrow A^\ast(D_S)$는 전사이고 그 kernel은 $S$와 cross하는 $V$들에 대한 $D_V$로 생성되는 ideal $J_S$이다. 
:::
::: 증명
[명제 1](#prop1){: data-lid="p5n3f" }과 [따름정리 5](#cor5){: data-lid="ai1cn" }, 가정에 의하여 $A^\ast(D_S)\cong R_{S\cup\{\bullet\}}\otimes R_{S^c\cup\{\bullet\}}$이다. 여기서 $R_{S\cup\{\bullet\}}$은 $[n]$ 대신 $S\cup\{\bullet\}$을 사용한 것이다. $V$가 $S$와 cross하면 $D_V\cap D_S=\emptyset$이므로 $D_V$는 $0$으로 옮겨진다. $V$가 $S$와 cross하지 않고 $V\neq S,S^c$이면, $V$나 $V^c$ 가운데 하나는 $S$ 또는 $S^c$의 proper subset이다. $V\subsetneq S$일 때 $D_V$의 restriction은 $D_V\otimes1$이고, $V\subsetneq S^c$일 때는 $1\otimes D_V$이다. 

역방향의 homomorphism 

$$\theta:R_{S\cup\{\bullet\}}\otimes R_{S^c\cup\{\bullet\}}\rightarrow R_n/J_S$$

를 정의하자. $R_{S\cup\{\bullet\}}$의 각 변수는 $\bullet$을 포함하지 않는 $V\subsetneq S$에 대한 $D_V$로 유일하게 적을 수 있고, $\theta$는 이를 $D_V$로 옮긴다. 둘째 factor도 같다. $\bullet$을 포함하지 않는 $V,V'\subsetneq S$가 $S\cup\{\bullet\}$에서 cross하는 것은 $[n]$에서 cross하는 것과 동치이므로 셋째 관계식은 보존된다. 둘째 관계식을 보자. $i,j,k,l\in S$라 하자. $i,j\in V$, $k,l\notin V$이고 $S$와 cross하지 않는 $V\subseteq[n]$은 $V\subsetneq S$이거나 $V^c\subsetneq S$이고, 이들은 $S\cup\{\bullet\}$의 subset 가운데 $i,j$를 포함하고 $k,l$을 포함하지 않는 것들과 대응된다. 따라서 $\theta(D(ij\mid kl))$은 $R_n$의 $D(ij\mid kl)$의 image이다. $l=\bullet$이면 $S^c$의 원소 $m$을 택하자. $i,j\in V$, $k,m\notin V$이고 $S$와 cross하지 않는 $V$는 모두 $V\subsetneq S$이므로 $\theta(D(ij\mid k\bullet))$은 $D(ij\mid km)$의 image이다. 두 경우 모두 $R_n$의 둘째 관계식에 의하여 $\theta$가 잘 정의된다. 

$\theta$와 $R_n/J_S\rightarrow A^\ast(D_S)$의 합성은 위의 isomorphism이므로, $\theta$가 전사이면 증명이 끝난다. $\theta$의 image는 $V\neq S,S^c$인 모든 $D_V$를 포함한다. $i,j\in S$, $k,l\in S^c$를 택하면 $D(ij\mid kl)$에는 $D_S$가 계수 $1$로 나타난다. 한편 $i,k\in V$이고 $j,l\notin V$인 $V$는 모두 $S$와 cross하므로 $D(ik\mid jl)\in J_S$이다. 따라서 $R_n/J_S$에서 

$$D_S=-\sum_{\substack{V\neq S\\i,j\in V,k,l\notin V}}D_V\tag{3}$$

이고 $D_S$도 $\theta$의 image에 속한다. 
:::

::: 정리 7 (Keel)
임의의 $n\geq3$에 대하여 $\rho_n:R_n\rightarrow A^\ast(\overline{M}_{0,n})$은 isomorphism이다. 
:::
::: 증명
$n=3$이면 양변은 $\mathbb{Z}$이다. $n$ 이하에서 성립한다고 하고 $n+1$에 대하여 보이자. [정리 3](#thm3){: data-lid="f18u2" }의 기호를 사용하고, $k=0,1,\ldots,N$에 대하여 ring homomorphism $\Psi_k:A^\ast(B_k)\rightarrow R_{n+1}$을 

$$\Psi_k(D_S)=D_S+D_{S^+},\qquad\Psi_k(h)=D(1,n+1\mid2,3),\qquad\Psi_k([E_l])=D_{S_l^+}\tag{4}$$

이도록 구성하자. 여기서 $A^\ast(M)=R_n$으로 보고, $h$는 $\mathbb{P}^1$의 한 점의 class의 pullback이며 $l\leq k$이다. $\overline{M}_{0,n+1}$에서 이들의 image는 각각 $\pi^\ast D_S$, $\lambda^\ast c_1$, $f_l^\ast E_l$이므로 $\rho_{n+1}\circ\Psi_k=f_k^!$이 된다. 

먼저 $\Psi_0$을 정의하자. $A^\ast(B_0)=R_n[h]/(h^2)$이다. $R_n$의 둘째 관계식은 $R_{n+1}$의 둘째 관계식으로 옮겨지고, $S$와 $T$가 $[n]$에서 cross하면 $S,S^+$와 $T,T^+$는 $[n+1]$에서 서로 cross하므로 셋째 관계식도 보존된다. $H=D(1,n+1\mid2,3)$이라 하면 $H=D(2,n+1\mid1,3)$이기도 하고, 이 두 식에 나타나는 divisor들은 서로 cross하므로 $H^2=0$이다. 

이제 $j\in[n]$에 대하여 

$$G_j^{(k)}=D_{\{j,n+1\}}+\sum_{l>k,S_l\ni j}D_{S_l^+}\in R_{n+1}$$

이라 하면 $\Psi_0([\Gamma_j])=G_j^{(0)}$이다. 실제로 $j\leq3$이면 $[\Gamma_j]=h$이고, $\{1,2,3\}=\{j,b,c\}$라 할 때 $G_j^{(0)}=D(j,n+1\mid b,c)=H$이다. $j\geq4$이면 $\mathbb{P}^1\times\mathbb{P}^1$의 diagonal의 class로부터 $[\Gamma_j]=h+\lambda_j^\ast c_1=h+D(1j\mid23)$이다. 다섯 원소 $1,2,3,j,n+1$ 가운데 $u,v$를 포함하고 나머지 셋을 포함하지 않는 $V\subseteq[n+1]$에 대한 $D_V$들의 합을 $e_{uv}$라 하고 $m=n+1$이라 하자. 이 가운데 $u,v,u',v'$이 서로 다르면 $D(uv\mid u'v')=e_{uv}+e_{u'v'}$이므로 

$$\Psi_0([\Gamma_j])=(e_{1m}+e_{23})+(e_{1j}+e_{23}),\qquad G_j^{(0)}=e_{jm}+e_{23}+e_{13}+e_{12}$$

이다. 둘째 관계식에 의하여 $e_{1m}+e_{23}=e_{13}+e_{2m}$이고 $e_{1j}+e_{2m}=e_{12}+e_{jm}$이므로 두 식은 같다. 

다음으로 $\Psi_{k-1}$이 주어졌고 $\Psi_{k-1}([\Gamma_j^{(k-1)}])=G_j^{(k-1)}$이라 하자. $S=S_k$라 하고 $i\in S$를 고정하자. 합성 $A^\ast(M)\rightarrow A^\ast(B_{k-1})\rightarrow A^\ast(Z_k)\cong A^\ast(D_S)$는 restriction이므로 [보조정리 6](#lem6){: data-lid="tpy5m" }에 의하여 전사이고, 그 kernel은 $S$와 cross하는 $V$에 대한 $D_V$로 생성된다. $Z_k$는 $\Gamma_i^{(k-1)}$과 $D_S$의 pullback의 complete intersection이므로 $[Z_k]=[\Gamma_i^{(k-1)}]\cdot D_S$이고 $c_1(N)$은 $[\Gamma_i^{(k-1)}]+D_S$의 restriction이다. 따라서 [§Blowup의 Chow ring, ⁋정리 5](/ko/math/intersection_theory/chow_rings_of_blowups#thm5){: data-lid="sq0qm" }에 의하여 $A^\ast(B_k)$는 $A^\ast(B_{k-1})$ 위에서 $\epsilon=[E_k]$로 생성되고, 그 관계식은 

$$\epsilon\cdot K=0,\qquad([\Gamma_i^{(k-1)}]-\epsilon)(D_S-\epsilon)=0$$

이다. 여기서 $K$는 $A^\ast(B_{k-1})\rightarrow A^\ast(Z_k)$의 kernel이다. $\epsilon\mapsto D_{S^+}$로 $\Psi_{k-1}$을 확장하려면 $R_{n+1}$에서 이 관계식들을 확인하면 된다. 

둘째 관계식의 image는 $(G_i^{(k-1)}-D_{S^+})D_S=G_i^{(k)}D_S$이다. [정리 3](#thm3){: data-lid="yrw5y" }의 증명에서 보았듯 $G_i^{(k)}$에 나타나는 $\{i,n+1\}$과 $S_l^+$는 모두 $S$와 cross하므로 이는 $0$이다. 

첫째 관계식을 보자. $A^\ast(B_{k-1})$은 $A^\ast(M)$ 위에서 $h$와 $l<k$인 $[E_l]$들로 생성된다. $A^\ast(M)\rightarrow A^\ast(Z_k)$가 전사이므로, $K$는 $S$와 cross하는 $D_V$들과, $h$와 $[E_l]$에서 $Z_k$로의 restriction이 같은 $A^\ast(M)$의 원소를 뺀 것들로 생성된다. $Z_k$는 $\gamma_i^{(k-1)}$의 image에 포함되므로 $h$의 restriction은 $\lambda_i^\ast c_1$의 것과 같고, $[E_l]$의 restriction은 $i\in S_l$이면 $D_{S_l}$의 것, $i\notin S_l$이면 $0$이다. 각각의 generator의 $\Psi_{k-1}$에 의한 image에 $D_{S^+}$를 곱하자. 

- $V$가 $S$와 cross하면 $V$와 $V^+$는 $S^+$와 cross하므로 $(D_V+D_{V^+})D_{S^+}=0$이다. 
- $h$에 대하여, $S$는 tail이므로 $\{1,2,3\}=\{a,b,c\}$이고 $a,b\notin S$이도록 할 수 있다. $i\leq3$이면 $c=i$이고 $\lambda_i^\ast c_1=0$이며, $H=D(a,n+1\mid b,i)$에 나타나는 divisor는 모두 $S^+$와 cross한다. $i\geq4$이면 $H=D(a,n+1\mid b,c)$이고 $\lambda_i^\ast c_1=D(ai\mid bc)$이다. 식 (4)에 의하여 이들의 차 $H-\Psi_{k-1}(\lambda_i^\ast c_1)$에서 $a,i,n+1$을 모두 포함하는 $V$의 항은 서로 상쇄되고, 남는 $V$는 $a,n+1\in V$, $i,b\notin V$를 만족하거나 $a,i\in V$, $n+1,b\notin V$를 만족한다. 두 경우 모두 $V$는 $S^+$와 cross한다. 
- $l<k$이면 $\lvert S_l\rvert\geq\lvert S\rvert$이고 $S_l\neq S$이므로 $S_l\not\subseteq S$이고, $S_l\cup S\neq[n]$이다. $i\in S_l$이면 $[E_l]-D_{S_l}$의 image는 $-D_{S_l}$이고, $S_l$과 $S^+$는 $i\in S_l\cap S^+$이고 $n+1\in S^+\setminus S_l$이므로 cross한다. $i\notin S_l$이면 $[E_l]$의 image는 $D_{S_l^+}$이고, $n+1\in S_l^+\cap S^+$이고 $i\in S^+\setminus S_l^+$이므로 $S_l^+$와 $S^+$는 cross한다. 

따라서 $\Psi_k$가 정의된다. $[\Gamma_j^{(k)}]$는 $j\in S$이면 $[\Gamma_j^{(k-1)}]-\epsilon$이고 그렇지 않으면 $[\Gamma_j^{(k-1)}]$이므로 $\Psi_k([\Gamma_j^{(k)}])=G_j^{(k)}$이다. 

마지막으로 $\Psi_N$이 전사임을 보이자. 그 image는 모든 tail $S$에 대한 $D_{S^+}$와 $D_S$, 그리고 $G_j^{(N)}=D_{\{j,n+1\}}$을 포함한다. $[n+1]$의 임의의 subset은 필요하면 complement로 바꾸어 이 가운데 하나로 적을 수 있다. 한편 $f_N$은 isomorphism이므로 $\rho_{n+1}\circ\Psi_N=f_N^!$도 isomorphism이다. 따라서 $\Psi_N$은 단사이고, 전사이므로 isomorphism이며, $\rho_{n+1}$ 또한 isomorphism이다. 
:::

특히 $A^\ast(\overline{M}_{0,n})$은 divisor class들로 생성되고, $A^1(\overline{M}_{0,n})$의 모든 관계식은 $\overline{M}_{0,4}=\mathbb{P}^1$의 세 점이 rationally equivalent라는 것에서 온다. $A^1(\overline{M}_{0,5})$는 열 개의 $D_{ij}$로 생성되지만 [따름정리 5](#cor5){: data-lid="cqrxc" }에 의하여 그 rank는 $5$이다. 

## $\psi$ class

$\pi:\overline{M}_{0,n+1}\rightarrow\overline{M}_{0,n}$의 relative dualizing sheaf를 $\omega_\pi$라 하자. $\pi$는 $\sigma_i$의 image의 근방에서 smooth이므로 $\sigma_i^\ast\omega_\pi$는 $(C,p_1,\ldots,p_n)$에서의 fiber가 cotangent line $T_{p_i}^\ast C$인 line bundle이다. 이제 

$$\psi_i=c_1(\sigma_i^\ast\omega_\pi)\in A^1(\overline{M}_{0,n})$$

이라 하자. $\sigma_i$의 normal bundle은 $\omega_\pi$의 dual의 pullback이므로 

$$\sigma_i^![D_{\{i,n+1\}}]=-\psi_i\tag{5}$$

이다. $\overline{M}_{0,3}$에서는 $\psi_i=0$이다. 다음 명제의 처음 두 결과는 [\[그로모프-위튼 이론\] §Descendant 불변량, ⁋보조정리 9](/ko/math/gromov-witten_theory/descendant_invariants#lem9){: data-lid="q09gp" }와 [\[그로모프-위튼 이론\] §Descendant 불변량, ⁋보조정리 2](/ko/math/gromov-witten_theory/descendant_invariants#lem2){: data-lid="v7468" }에서 stable map에 대하여 얻은 것이고, 여기서는 blowup 구성으로부터 바로 얻어진다. 

::: 명제 8
다음이 성립한다. 

1. 서로 다른 $i,b,c\in[n]$에 대하여 $A^1(\overline{M}_{0,n})$에서 $\psi_i=\sum_{S\ni i,b,c\notin S}[D_S]$이다. 
2. $i\leq n$에 대하여 $A^1(\overline{M}_{0,n+1})$에서 $\psi_i=\pi^!\psi_i+[D_{\{i,n+1\}}]$이고, $\psi_i\cdot[D_{\{i,n+1\}}]=0$이다. 
3. $D_S\cong\overline{M}_{0,S\cup\{\bullet\}}\times\overline{M}_{0,S^c\cup\{\bullet\}}$의 normal bundle의 first Chern class는 $-\psi_\bullet\otimes1-1\otimes\psi_\bullet$이다. 
:::
::: 증명
1. 점들의 번호를 바꾸어 $\{i,b,c\}=\{1,2,3\}$이라 하자. $\Gamma_i=M\times\{c_i\}$이므로 $\gamma_i^![\Gamma_i]=0$이다. 한편 [보조정리 2](#lem2){: data-lid="nnoqb" }의 첫째 결과를 $\sigma_i$로 당기고, 그 둘째 결과의 증명에서와 같이 $\sigma_i^\ast D_{S^+}=D_S$를 사용하면 식 (5)에 의하여 

    $$0=\gamma_i^![\Gamma_i]=-\psi_i+\sum_{S\ni i}[D_S]$$

    이다. $i$를 포함하는 tail $S$는 $b,c$를 포함하지 않는 것들이다. 
2. 첫째 결과를 $\overline{M}_{0,n+1}$에 적용하자. $i\in V$이고 $b,c\notin V$인 $V\subseteq[n+1]$은 $\{i,n+1\}$이거나, 첫째 결과의 합에 나타나는 $S\subseteq[n]$에 대한 $S$ 또는 $S^+$이다. $\pi^\ast D_S=D_S+D_{S^+}$이므로 첫째 식을 얻는다. $D_{\{i,n+1\}}$은 $\sigma_i$의 image이므로 둘째 식은 $\sigma_i^!\psi_i=\psi_i-\psi_i=0$에서 얻어진다. 
3. $i,j\in S$와 $k,l\in S^c$를 택하자. $D_V$의 $D_S$로의 restriction은 $V$가 $S$와 cross하면 $0$이므로 식 (3)에 의하여 

    $$[D_S]\vert_{D_S}=-\sum_{i,j\in V\subsetneq S}D_V\otimes1-\sum_{k,l\in V\subsetneq S^c}1\otimes D_V$$

    이다. $S\cup\{\bullet\}$에서 $D_V=D_{V^c}$이고 $V^c$는 $\bullet$을 포함하고 $i,j$를 포함하지 않으므로, 첫째 결과에 의하여 우변의 첫째 합은 $\psi_\bullet$이다. 둘째 합도 같다. 
:::

이제 $\psi$ class들의 intersection number를 계산할 수 있다. 

::: 정리 9
$a_1,\ldots,a_n\geq0$이고 $a_1+\cdots+a_n=n-3$이면 

$$\deg\bigl(\psi_1^{a_1}\cdots\psi_n^{a_n}\bigr)=\binom{n-3}{a_1,\ldots,a_n}=\frac{(n-3)!}{a_1!\cdots a_n!}$$

이다. 
:::
::: 증명
$n$에 대한 귀납법을 사용한다. $n=3$이면 양변은 $1$이다. $n$에서 성립한다고 하고, $a_1+\cdots+a_{n+1}=n-2$라 하자. $n-2<n+1$이므로 어떤 $a_i$는 $0$이고, 점들의 번호를 바꾸어 $a_{n+1}=0$이라 해도 된다. 

$D_i=[D_{\{i,n+1\}}]$이라 하자. [명제 8](#prop8){: data-lid="yjmes" }의 둘째 결과에 의하여 $a\geq2$이면 $\psi_i^a=\psi_i^{a-1}(\pi^!\psi_i+D_i)=\psi_i^{a-1}\cdot\pi^!\psi_i$이므로, 귀납적으로 $a\geq1$에 대하여 

$$\psi_i^a=\pi^!\psi_i^a+D_i\cdot\pi^!\psi_i^{a-1}$$

이다. $i\neq j$이면 $D_iD_j=0$이므로 

$$\prod_{i=1}^n\psi_i^{a_i}=\pi^!\Bigl(\prod_{i=1}^n\psi_i^{a_i}\Bigr)+\sum_{a_i\geq1}D_i\cdot\pi^!\Bigl(\psi_i^{a_i-1}\prod_{j\neq i}\psi_j^{a_j}\Bigr)$$

이다. 우변의 첫째 항은 $A^{n-2}(\overline{M}_{0,n})=0$의 원소의 pullback이다. $D_i=\sigma_{i\ast}[\overline{M}_{0,n}]$이고 $\pi\circ\sigma_i=\id$이므로 projection formula에 의하여 나머지 항들의 degree는 $\overline{M}_{0,n}$에서의 degree이고 

$$\deg\Bigl(\prod_{i=1}^n\psi_i^{a_i}\Bigr)=\sum_{a_i\geq1}\deg\Bigl(\psi_i^{a_i-1}\prod_{j\neq i}\psi_j^{a_j}\Bigr)=\sum_{a_i\geq1}\frac{(n-3)!a_i}{a_1!\cdots a_n!}=\frac{(n-2)!}{a_1!\cdots a_n!}$$

이다. 
:::

위의 증명에 나타난 점화식은 [\[그로모프-위튼 이론\] §Descendant 불변량, ⁋명제 6](/ko/math/gromov-witten_theory/descendant_invariants#prop6){: data-lid="qpewn" }에서 target이 한 점인 경우이다. 특히 $\deg\psi_i^{n-3}=1$이다. 이는 Kapranov의 구성과 맞는다. $\psi_i$가 정의하는 morphism $\overline{M}_{0,n}\rightarrow\mathbb{P}^{n-3}$은 birational이고 $\psi_i$는 이에 의한 hyperplane class의 pullback이기 때문이다. 

::: 예시 10
$\overline{M}_{0,5}$에서 $b=2,c=3$을 택하면 $\psi_1=D_{14}+D_{15}+D_{23}$이다. [예시 4](#ex4){: data-lid="dnq6x" }에 의하여 이 세 curve의 self-intersection은 $-1$이고, $D_{ij}$와 $D_{kl}$은 $\{i,j\}\cap\{k,l\}=\emptyset$일 때 한 점에서 만나며 $\lvert\{i,j\}\cap\{k,l\}\rvert=1$일 때 만나지 않는다. 따라서 

$$\deg\psi_1^2=-3+2(0+1+1)=1$$

이다. $\psi_2=D_{24}+D_{25}+D_{13}$과의 곱에서 $0$이 아닌 것은 $D_{14}D_{25}$와 $D_{15}D_{24}$뿐이므로 $\deg\psi_1\psi_2=2$이다. 이는 [정리 9](#thm9){: data-lid="cydq6" }의 $\binom{2}{2}=1$, $\binom{2}{1,1}=2$와 같다. 

더 일반적으로 [명제 8](#prop8){: data-lid="d4ij9" }의 셋째 결과와 [정리 9](#thm9){: data-lid="63wvo" }로부터 boundary divisor의 self-intersection을 계산할 수 있다. $s=\lvert S\rvert$라 하면 $D_S$의 두 factor의 차원은 $s-2$와 $n-s-2$이고 각각에서 $\deg\psi_\bullet^{s-2}=\deg\psi_\bullet^{n-s-2}=1$이므로 

$$\deg D_S^{n-3}=\deg\bigl(-\psi_\bullet\otimes1-1\otimes\psi_\bullet\bigr)^{n-4}=(-1)^{n-4}\binom{n-4}{s-2}$$

이다. $\overline{M}_{0,6}$에서 이 값은 $s=2$이면 $1$, $s=3$이면 $2$이다. 
:::

---

**참고문헌**

**[Kee]** S. Keel, *Intersection theory of moduli space of stable $n$-pointed curves of genus zero*, Trans. Amer. Math. Soc. 330 (1992), 545–574.  
**[Knu]** F. F. Knudsen, *The projectivity of the moduli space of stable curves II: The stacks $M_{g,n}$*, Math. Scand. 52 (1983), 161–199.  
**[Kap]** M. M. Kapranov, *Veronese curves and Grothendieck–Knudsen moduli space $\overline{M}_{0,n}$*, J. Algebraic Geom. 2 (1993), 239–262.
