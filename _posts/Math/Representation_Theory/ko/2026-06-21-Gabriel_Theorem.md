---
title: "Gabriel 정리"
description: "Tits 이차형식과 reflection functor로 Gabriel 정리를 증명한다. Connected quiver의 ADE 분류와 positive root 대응을 보인다."
excerpt: "ADE 분류, Tits 이차형식과 positive root의 전단사"

categories: [Math / Representation Theory]
permalink: /ko/math/representation_theory/gabriel_theorem
sidebar: 
    nav: "representation_theory-ko"

date: 2026-06-21
weight: 104

published: false
---

유한차원 representation을 이해하는 문제는 indecomposable들을 분류하는 문제로 환원되며 ([§Krull–Schmidt 정리, ⁋정리 6](/ko/math/representation_theory/krull_schmidt#thm6){: data-lid="733ke" }), 따라서 가장 먼저 물어야 할 것은 주어진 quiver가 과연 유한개의 indecomposable만을 가지는가이다. *Gabriel 정리*는 이 물음에 완벽하게 답한다. Connected quiver $Q$가 isomorphism을 무시하여 유한개의 indecomposable representation만을 가지는 것은, $Q$의 arrow 방향을 잊은 underlying graph가 정확히 type $A_n$, $D_n$, $E_6$, $E_7$, $E_8$의 Dynkin diagram인 것과 동치이다. 더 나아가 이 경우 각 indecomposable은 그 dimension vector에 의하여 완전히 결정되며, 이 dimension vector들은 정확히 연관 root system의 positive root들이다. 곧 representation 이론의 분류 문제가 finite root system의 분류, 곧 ADE 분류와 정확히 포개진다. 이 글에서는 이 대응을 통제하는 Tits 이차형식을 도입하고, reflection functor를 도구로 삼아 정리를 증명한 뒤 선형 $A_3$ quiver에서 그 내용을 구체적으로 확인한다.

이 글에서 $k$는 field를 가리키고, $Q=(Q_0,Q_1,s,t)$는 oriented cycle을 가지지 않으며 ([§Quiver와 경로대수, ⁋명제 5](/ko/math/representation_theory/path_algebras#prop5){: data-lid="gdg6r" }) underlying graph가 connected인 finite quiver이다. Representation이라 하면 유한차원 representation을 뜻하고 ([§Quiver와 경로대수, ⁋정의 9](/ko/math/representation_theory/path_algebras#def9){: data-lid="kqime" }), $Q_0=\{1,\ldots,n\}$으로 둔다. Reflection functor $S_k^\pm$, Coxeter functor $C^\pm$, preprojective module, 그리고 Euler form과 Tits form의 정의는 [§반사 함자](/ko/math/representation_theory/reflection_functors){: data-lid="8cvb6" }를 따르며, root system과 그 위의 reflection, positive root, 이차형식의 일반론은 [\[리 이론\] §근계](/ko/math/lie_theory/root_systems){: data-lid="6xrtu" }를 따른다.

## Tits form과 ADE

Gabriel 정리의 두 조건을 잇는 다리는 $Q$의 dimension vector lattice $\mathbb{Z}^n$ 위에 놓인 이차형식이다. 이 이차형식은 Euler form을 대칭화하여 얻어진다.

::: 정의 1
Oriented cycle이 없는 quiver $Q$의 *Euler form* $\langle d,e\rangle$과 그 대칭화 $(d,e)=\langle d,e\rangle+\langle e,d\rangle$, 그리고 *Tits form*

$$q(d)=\langle d,d\rangle=\sum_{i\in Q_0}d_i^2-\sum_{\alpha\in Q_1}d_{s(\alpha)}d_{t(\alpha)}$$

은 [§반사 함자, ⁋정의 6](/ko/math/representation_theory/reflection_functors#def6){: data-lid="4sugl" }에서 정의한 것이다. $Q$의 underlying graph에 의하여 정해지는 이 이차형식 $q:\mathbb{Z}^n\rightarrow\mathbb{Z}$를 $Q$의 Tits form이라 부른다.
:::

Tits form은 arrow의 방향에 의존하지 않는다. $q(d)=\sum_i d_i^2-\sum_\alpha d_{s(\alpha)}d_{t(\alpha)}$에서 둘째 합의 각 항 $d_{s(\alpha)}d_{t(\alpha)}$는 곱이므로 $\alpha$의 방향을 뒤집어도 값이 같고, 따라서 $q$는 $Q$의 underlying graph와 그 위의 multiple edge 수에만 의존한다. 대칭화 $(-,-)$에 대하여 standard basis vector $e_k$가 $(e_k,e_k)=2\langle e_k,e_k\rangle=2$를 만족하므로 ($Q$에 loop가 없어 $\langle e_k,e_k\rangle=1$), 각 vertex $k$는 root lattice의 simple root처럼 행동하고 reflection $s_k(d)=d-(d,e_k)e_k$가 정의된다 ([§반사 함자, ⁋정의 6](/ko/math/representation_theory/reflection_functors#def6){: data-lid="i1itp" }). 이 형식이 언제 positive definite인지가 핵심이며, 그 답이 곧 ADE 분류이다.

::: 명제 2
Connected quiver $Q$에 대하여 다음이 동치이다.

1. Tits form $q$가 positive definite이다. 곧 모든 $0\neq d\in\mathbb{Z}^n$에 대하여 $q(d)>0$이다.
2. $Q$의 underlying graph가 type $A_n$, $D_n$, $E_6$, $E_7$, $E_8$의 Dynkin diagram 가운데 하나이다.

이 경우 $\{d\in\mathbb{Z}^n\mid q(d)=1\}$은 inner product $(-,-)$를 가지는 $\mathbb{R}^n$의 root system이고, 좌표가 음이 아닌 root들을 positive root로 택하면 그 simple root는 $e_1,\ldots,e_n$이며 Dynkin diagram은 $Q$의 underlying graph이다.
:::
::: 증명
대칭화 $(-,-)$의 Gram 행렬을 계산한다. $(e_i,e_i)=2$이고, $i\neq j$에 대하여 $(e_i,e_j)=\langle e_i,e_j\rangle+\langle e_j,e_i\rangle$인데, $\langle e_i,e_j\rangle=-\#\{\alpha:i\rightarrow j\}$이고 $\langle e_j,e_i\rangle=-\#\{\alpha:j\rightarrow i\}$이므로

$$(e_i,e_j)=-\bigl(\#\{\alpha:i\rightarrow j\}+\#\{\alpha:j\rightarrow i\}\bigr)=-m_{ij}$$

이다. 여기서 $m_{ij}$는 underlying graph에서 vertex $i$와 $j$를 잇는 edge의 개수이다. 따라서 $(-,-)$의 Gram 행렬은 대각성분이 $2$이고 나머지 성분이 $-m_{ij}$인 symmetric matrix이다.

두 조건의 동치는 chain 위의 등식에서 출발한다. 실수 $x_1,\ldots,x_p$에 대하여

$$\sum_{i=1}^{p-1}\frac{i+1}{2i}\left(x_i-\frac{i}{i+1}x_{i+1}\right)^2=\sum_{i=1}^{p-1}x_i^2-\sum_{i=1}^{p-1}x_ix_{i+1}+\frac{p-1}{2p}x_p^2$$

이 성립한다. $1<i<p$일 때 좌변에서 $x_i^2$의 계수는 $\frac{i+1}{2i}+\frac{i}{2(i-1)}\cdot\frac{(i-1)^2}{i^2}=1$이고, 나머지 계수들은 바로 비교할 수 있다. 이제 vertex의 개수가 $p_1,p_2,p_3\geq 1$인 세 chain이 한쪽 끝 vertex 하나를 공유하여 이루어진 그래프를 생각하자. 공유하는 vertex의 좌표를 $x$, $j$번째 chain의 좌표를 바깥쪽 끝에서부터 $x_{j,1},\ldots,x_{j,p_j}=x$로 적으면, 위의 등식을 세 chain에 적용하여

$$q(d)=\sum_{j=1}^3\sum_{i=1}^{p_j-1}\frac{i+1}{2i}\left(x_{j,i}-\frac{i}{i+1}x_{j,i+1}\right)^2+\frac{x^2}{2}\left(\frac{1}{p_1}+\frac{1}{p_2}+\frac{1}{p_3}-1\right)\tag{1}$$

을 얻는다. 따라서 이 그래프 위에서 $q$가 positive definite인 것은 $1/p_1+1/p_2+1/p_3>1$인 것과 동치이다. 이 값이 $1$ 이하이면 $x=p_1p_2p_3$, $x_{j,i}=ix/p_j$가 $q\leq 0$인 nonzero 정수 벡터를 주기 때문이다. $p_1\leq p_2\leq p_3$이라 하면 부등식을 만족하는 것은 $p_1=1$인 경우, $(2,2,p_3)$, $(2,3,3)$, $(2,3,4)$, $(2,3,5)$뿐이고, 그래프는 차례로 $A_n$, $D_n$ ($n\geq 4$), $E_6$, $E_7$, $E_8$의 Dynkin diagram이다 ([\[리 이론\] §Borel subgroup, ⁋정리 6](/ko/math/lie_theory/borel_subgroup#thm6){: data-lid="mxwy7" }). 이로써 조건 2가 조건 1을 함의함을 안다.

거꾸로 $q$가 positive definite라 하자. Underlying graph가 위와 같은 꼴임을 보이면 된다. 이를 위해 $q(d)\leq 0$인 $d\neq 0$이 나타나는 그래프들을 살핀다. 다음은 *extended Dynkin diagram* $\widetilde{A}_n,\widetilde{D}_n,\widetilde{E}_6,\widetilde{E}_7,\widetilde{E}_8$과, 그 위에서 $q(\delta)=0$이고 모든 좌표가 양인 벡터 $\delta$이다.

{% diagram Math/Representation_Theory/Gabriel_Theorem-1.svg width="21.40em" alt="extended Dynkin diagram 위의 null vector δ" %}

만일 underlying graph에 cycle이 있으면 (두 vertex를 잇는 edge가 둘 이상인 경우를 포함한다) 한 cycle 위의 vertex에서 $1$이고 나머지에서 $0$인 벡터를 $d$라 하자. 이 vertex들 사이의 edge는 적어도 vertex의 개수만큼 있으므로 $q(d)\leq 0$이 되어 모순이다. 따라서 underlying graph는 tree이고, 특히 path로 이어진 vertex들 사이에 그 path의 edge가 아닌 edge는 없다. Degree가 $4$ 이상인 vertex가 있거나 degree가 $3$ 이상인 vertex가 둘 있다고 하자. 전자의 경우 그 vertex에서 $2$, 네 이웃에서 $1$, 나머지에서 $0$인 벡터를 $d$라 하면 $q(d)=4+4-8=0$이다. 후자의 경우 두 vertex를 잇는 path의 vertex들에서 $2$, path 위에 있지 않은 두 vertex의 이웃을 둘씩 택하여 $1$, 나머지에서 $0$인 벡터를 $d$라 하면, path의 vertex가 $m$개일 때 $q(d)=4m+4-\bigl(4(m-1)+8\bigr)=0$이다. 어느 경우에도 모순이므로 underlying graph는 chain이거나, degree가 $3$인 vertex 하나에서 세 chain이 만나는 그래프이다. 이는 (1)에서 생각한 꼴이므로 조건 2가 성립한다. 그림의 $\widetilde{E}_6,\widetilde{E}_7,\widetilde{E}_8$은 $(p_1,p_2,p_3)$이 $(3,3,3),(2,4,4),(2,3,6)$인 경우로, $1/p_1+1/p_2+1/p_3=1$이 되는 그래프들이다.

마지막으로 $q$가 positive definite인 경우 $\Phi=\{d\in\mathbb{Z}^n\mid q(d)=1\}$이 [\[리 이론\] §근계, ⁋정의 9](/ko/math/lie_theory/root_systems#def9){: data-lid="oyihv" }의 조건을 만족함을 보인다. $q(d)=(d,d)/2$이므로 $d\in\Phi$는 $(d,d)=2$와 같다. $(-,-)$가 positive definite이므로 $\Phi$는 유한집합이고, $e_1,\ldots,e_n\in\Phi$이므로 $\mathbb{R}^n$을 span한다. $d\in\Phi$이고 실수 $t$에 대하여 $td\in\Phi$이면 $t^2=1$이다. 또 $d,d'\in\Phi$이면 $2(d',d)/(d,d)=(d',d)$는 정수이고, $d$에 대한 reflection은 $(-,-)$를 보존하므로 $d'-(d',d)d\in\Phi$이다. 따라서 $\Phi$는 root system이다. 이제 $d\in\Phi$라 하고, $d=d^+-d^-$를 $d$의 양의 좌표와 음의 좌표가 이루는 부분으로 나눈 것이라 하자. $d^+$와 $d^-$는 음이 아닌 좌표를 가지고 $0$이 아닌 좌표가 서로 겹치지 않으므로, $(e_i,e_j)\leq 0$ ($i\neq j$)으로부터 $(d^+,d^-)\leq 0$이다. 따라서 $1=q(d)=q(d^+)+q(d^-)-(d^+,d^-)\geq q(d^+)+q(d^-)$이고, $q$는 $0$이 아닌 정수 벡터에서 양의 정수이므로 $d^+$와 $d^-$ 중 하나는 $0$이다. 곧 $d$의 좌표는 모두 음이 아니거나 모두 양이 아니다. 따라서 좌표가 음이 아닌 root들을 positive root로 택할 수 있고, 각 $e_i$는 두 positive root의 합이 아니므로 simple root이다. 이제 $d$의 좌표가 음이 아니라 하자. $2=(d,d)=\sum_id_i(d,e_i)$이므로 $d_i>0$이고 $(d,e_i)>0$인 $i$가 있다. $d\neq e_i$이면 Cauchy–Schwarz 부등식에 의하여 $(d,e_i)<2$, 곧 $(d,e_i)=1$이므로 $s_i(d)=d-e_i$이고, 이는 다시 음이 아닌 좌표를 가지며 $q(s_i(d))=q(d)=1$이다. 따라서 $d=(d-e_i)+e_i$는 두 positive root의 합이므로 simple root가 아니고, simple root는 $e_1,\ldots,e_n$뿐이다. 또한 좌표의 합이 매번 $1$씩 줄어들므로 이를 반복하면 유한 번 만에 어떤 $e_j$에 이르고, 곧 모든 root는 simple root에 simple reflection들을 적용하여 얻어진다. Underlying graph는 tree이므로 $i\neq j$이면 $m_{ij}\in\{0,1\}$이고, $e_i$와 $e_j$를 Dynkin diagram에서 잇는 edge는 $(e_i,e_j)^2=m_{ij}$개이다. 따라서 $\Phi$의 Dynkin diagram은 $Q$의 underlying graph이다.
:::

명제 2는 Gabriel 정리에서 ADE라는 조건이 등장하는 근원을 설명한다. Quiver의 representation 이론이 직접 보는 것은 그 dimension vector lattice 위의 이차형식 $q$ 하나이며, 이 $q$가 positive definite인가 아닌가가 모든 것을 가른다. $q$가 positive definite이면 명제의 마지막 주장에 의하여 $q(d)=1$인 dimension vector가 유한개뿐이고, 이들이 root와 일대일로 대응한다. 다음 절에서 indecomposable의 dimension vector가 항상 $q(d)=1$을 만족함을 보이면, indecomposable이 유한개일 수밖에 없다는 결론으로 이어진다. 거꾸로 indecomposable이 유한개뿐이면 $q$가 positive definite여야 한다는 것은 [정리 5](#thm5){: data-lid="lgy85" }의 증명에서 보인다.

## Indecomposable의 차원벡터

이제 indecomposable representation의 dimension vector가 Tits form에 대하여 어떤 값을 가지는지를 살핀다. 핵심은 reflection functor가 dimension vector 위에서 reflection으로 작용하고, reflection이 $q$를 보존한다는 사실이며 ([§반사 함자, ⁋명제 12](/ko/math/representation_theory/reflection_functors#prop12){: data-lid="66mcy" }), 이를 Coxeter functor와 결합하면 indecomposable의 dimension vector를 root까지 환원할 수 있다. 먼저 $q$가 positive definite일 때 어떤 indecomposable도 Coxeter functor를 거듭하면 결국 사라진다는, 곧 모든 indecomposable이 preprojective라는 사실을 정리한다.

::: 명제 3
$Q$의 Tits form $q$가 positive definite이라 하자. 그럼 $Q$의 임의의 indecomposable representation $V$에 대하여 어떤 $m\geq 0$이 존재하여 $(C^+)^m V=0$이다. 곧 모든 indecomposable은 preprojective이다 ([§반사 함자, ⁋정의 11](/ko/math/representation_theory/reflection_functors#def11){: data-lid="5hgrt" }).
:::
::: 증명
귀류법으로 어떤 indecomposable $V$에 대하여 모든 $m\geq 0$에서 $(C^+)^m V\neq 0$이라 하자. 그럼 [§반사 함자, ⁋명제 10](/ko/math/representation_theory/reflection_functors#prop10){: data-lid="1dhpf" }에 의하여 각 $m$에서 $(C^+)^m V$는 다시 indecomposable이고, 그 dimension vector는

$$d_m=\underline{\dim}\bigl((C^+)^m V\bigr)=c^m(\underline{\dim} V)$$

로 주어진다. 여기서 $c=s_{k_n}\cdots s_{k_1}$은 admissible sink sequence가 정하는 Coxeter element이다. 각 $d_m$은 nonzero representation의 dimension vector이므로 음이 아닌 정수 좌표를 가지며, 특히 $d_m\neq 0$이다.

이제 $q$가 positive definite임을 사용한다. Coxeter element $c$는 reflection들의 합성이므로 $q$를 보존한다 ([§반사 함자, ⁋명제 12](/ko/math/representation_theory/reflection_functors#prop12){: data-lid="b2t2z" }). Positive definite lattice에서 주어진 $q$ 값을 가지는 벡터는 유한개이므로 $c$의 거듭제곱들이 $e_1,\ldots,e_n$을 보내는 방법은 유한가지이고, 따라서 $c$는 유한위수를 가진다. 곧 $c^h=\id$인 $h\geq 1$이 존재한다. 한편 $c$는 nonzero 벡터를 고정하지 않는다. $c(v)=v$이면 $s_{k_1}(v)=s_{k_2}\cdots s_{k_n}(v)$인데, 좌변과 $v$의 차는 $e_{k_1}$의 배수이고 우변과 $v$의 차는 $e_{k_2},\ldots,e_{k_n}$의 일차결합이므로 둘 다 $0$이다. 그럼 $s_{k_1}(v)=v$이고 $s_{k_2}\cdots s_{k_n}(v)=v$이므로, 이를 반복하면 모든 $i$에 대하여 $s_i(v)=v$, 곧 $(v,e_i)=0$이고 $v=0$이다.

이제 $v=d_0+d_1+\cdots+d_{h-1}$이라 하자. $c(d_m)=d_{m+1}$이고 $d_h=c^h(d_0)=d_0$이므로 $c(v)=v$이다. 그런데 각 $d_m$은 $0$이 아니고 좌표가 음이 아니므로 $v\neq 0$이고, 이는 $c$가 nonzero 벡터를 고정하지 않는다는 것에 모순이다. 따라서 어떤 $m$에서 $(C^+)^m V=0$이어야 하고, $V$는 preprojective이다.
:::

명제 3은 ADE quiver의 representation 이론을 유한한 그림으로 가두는 결정적 단계이다. $q$가 positive definite이면 모든 indecomposable이 preprojective이므로, 모든 indecomposable은 어떤 indecomposable projective $P$로부터 $C^-$를 유한 번 적용하여 얻어진다 ([§반사 함자, ⁋정의 11](/ko/math/representation_theory/reflection_functors#def11){: data-lid="ionlz" } 이후의 논의). Indecomposable projective는 vertex의 개수 $n$만큼 있고, 각각의 $C^-$-orbit은 dimension vector 위에서 Coxeter element의 orbit으로 나타나므로, 이 모든 orbit을 합한 것이 indecomposable 전체이다. 다음 명제가 그 dimension vector들이 정확히 root임을 말한다.

::: 명제 4
$Q$의 Tits form $q$가 positive definite이라 하자. 그럼 임의의 indecomposable representation $V$에 대하여 $q(\underline{\dim} V)=1$이다. 곧 $\underline{\dim} V$는 명제 2의 root system의 positive root이다.
:::
::: 증명
Admissible sink sequence $(k_1,\ldots,k_n)$을 잡고, 이를 되풀이하여 $k_{i+n}=k_i$로 무한히 연장하자. $V^{(0)}=V$, $V^{(i)}=S_{k_i}^+V^{(i-1)}$이라 하면 명제 3에 의하여 $V^{(r)}=0$인 $r\geq 1$이 존재하므로, 그러한 $r$ 가운데 가장 작은 것을 택하자. Sink reflection $S_k^+$는 $S_k$가 아닌 indecomposable을 indecomposable로 보내므로 ([§반사 함자, ⁋명제 8](/ko/math/representation_theory/reflection_functors#prop8){: data-lid="5ldfj" }), $i<r$이면 $V^{(i-1)}\not\cong S_{k_i}$이고 $V^{(i)}$는 indecomposable이며, $V^{(r-1)}\cong S_{k_r}$이다. 따라서 [§반사 함자, ⁋명제 7](/ko/math/representation_theory/reflection_functors#prop7){: data-lid="yuz9u" }에 의하여 $e_{k_r}=s_{k_{r-1}}\cdots s_{k_1}(\underline{\dim} V)$, 곧

$$\underline{\dim} V=s_{k_1}\cdots s_{k_{r-1}}(e_{k_r})$$

이다. Simple reflection은 $q$를 보존하므로 ([§반사 함자, ⁋명제 12](/ko/math/representation_theory/reflection_functors#prop12){: data-lid="zxvjf" }) $q(\underline{\dim} V)=q(e_{k_r})=1$이다. $V$가 nonzero representation이므로 $\underline{\dim} V$는 음이 아닌 좌표를 가지며 $0$이 아니므로, 명제 2에 의하여 $\underline{\dim} V$는 root이고, 좌표가 음이 아니므로 positive root이다.
:::

명제 4는 대응 $V\mapsto\underline{\dim} V$가 indecomposable의 isomorphism class에서 positive root로 가는 잘 정의된 morphism임을 준다. 남은 것은 이 morphism이 전단사임을 보이는 것이다. 단사성, 곧 같은 dimension vector를 가지는 indecomposable이 isomorphism을 무시하여 유일하다는 사실과, 전사성, 곧 모든 positive root가 어떤 indecomposable의 dimension vector로 실현된다는 사실을 reflection functor로 추적하면 Gabriel 정리가 완성된다.

## Gabriel 정리

이제 앞 절들의 결과를 묶어 정리를 진술한다. 한 방향은 $q$가 positive definite이면 indecomposable이 유한개의 positive root에 일대일 대응한다는 것이고, 다른 방향은 indecomposable이 유한개뿐이면 $q$가 positive definite라는 것이다.

::: 정리 5
(Gabriel) $Q$를 oriented cycle이 없는 connected quiver라 하자. $Q$가 *representation-finite<sub>유한표현형</sub>*, 곧 isomorphism을 무시하여 유한개의 indecomposable representation만을 가지는 것은 $Q$의 underlying graph가 type $A_n$, $D_n$, $E_6$, $E_7$, $E_8$의 Dynkin diagram인 것과 동치이다. 이 경우 대응

$$V\mapsto\underline{\dim} V$$

는 indecomposable representation의 isomorphism class들과 Tits form $q$의 positive root들 사이의 전단사를 이루며, 특히 indecomposable의 개수는 positive root의 개수와 같다.
:::
::: 증명
먼저 $Q$의 underlying graph가 ADE Dynkin diagram인 경우, 곧 $q$가 positive definite인 경우를 본다 ([명제 2](#prop2){: data-lid="l1ujg" }). 명제 4에 의하여 $V\mapsto\underline{\dim} V$는 indecomposable의 isomorphism class에서 positive root로 가는 morphism이다. 이 morphism이 전단사임을 reflection functor로 보인다.

*단사성.* Dimension vector가 같은 두 indecomposable $V,V'$이 isomorphic함을 보인다. Admissible sink sequence를 따라 Coxeter functor $C^+$를 거듭 적용하면, 명제 3에 의하여 유한 번 만에 둘 다 $0$이 된다. 매 단계에서 $C^+$의 한 조각인 sink reflection $S_k^+$는 dimension vector 위에서 $s_k$로 작용하고 ([§반사 함자, ⁋명제 7](/ko/math/representation_theory/reflection_functors#prop7){: data-lid="ixhjr" }) indecomposability를 보존하므로 ([§반사 함자, ⁋명제 8](/ko/math/representation_theory/reflection_functors#prop8){: data-lid="nb05l" }), 두 representation은 같은 단계에서 같은 vertex의 simple $S_k$에 도달하여 소멸한다. 곧 어떤 합성 $T=S_{k_r}^+\cdots S_{k_1}^+$에 대하여 $TV\cong S_k\cong TV'$이 되는 단계가 처음으로 나타나며, 이 simple에 도달하기까지의 모든 $S_{k_i}^+$는 $S_{k_i}$ 이외의 indecomposable 위에서 quasi-inverse $S_{k_i}^-$를 가진다 ([§반사 함자, ⁋명제 8](/ko/math/representation_theory/reflection_functors#prop8){: data-lid="m930v" }). 따라서 이 quasi-inverse들을 역순으로 적용하여 $S_k$로부터 $V$와 $V'$를 모두 유일하게 복원하면 $V\cong V'$이다.

*전사성.* 임의의 positive root $d$에 대하여 $\underline{\dim} V=d$인 indecomposable $V$가 존재함을 보인다. Admissible sink sequence를 되풀이한 열 $k_1,\ldots,k_n,k_1,\ldots$을 따라 $d^{(0)}=d$, $d^{(i)}=s_{k_i}(d^{(i-1)})$이라 하자. 만일 모든 $d^{(i)}$의 좌표가 음이 아니라면 모든 $m\geq 0$에서 $c^m(d)$의 좌표가 음이 아니므로, 명제 3의 증명에서와 같이 $\sum_{m=0}^{h-1}c^m(d)$가 $c$로 고정되는 nonzero 벡터가 되어 모순이다. 따라서 $d^{(r)}$이 음의 좌표를 가지는 가장 작은 $r\geq 1$이 존재하고, $d^{(r-1)}$은 positive root이다. 명제 2의 증명에서 보았듯 root $d^{(r)}$의 좌표는 모두 양이 아닌데, $s_{k_r}$은 $k_r$-좌표만 바꾸므로 $d^{(r-1)}$의 나머지 좌표는 모두 $0$이다. 곧 $d^{(r-1)}$은 $e_{k_r}$의 양의 정수배이고, $q(d^{(r-1)})=1$이므로 $d^{(r-1)}=e_{k_r}$이다.

이제 각 단계에서 $k_i$는 $\sigma_{k_{i-1}}\cdots\sigma_{k_1}Q$의 sink이므로 $\sigma_{k_i}\cdots\sigma_{k_1}Q$에서는 source이고, 따라서

$$V=S_{k_1}^-\cdots S_{k_{r-1}}^-S_{k_r}$$

이 정의된다. 여기서 $S_{k_r}$은 $\sigma_{k_{r-1}}\cdots\sigma_{k_1}Q$의 simple representation으로 dimension vector가 $e_{k_r}=d^{(r-1)}$이다. $1\leq i<r$에 대하여 dimension vector가 $d^{(i)}$인 indecomposable이 주어지면, $d^{(i)}=e_{k_i}$일 경우 $d^{(i-1)}=s_{k_i}(e_{k_i})=-e_{k_i}$가 되어 $d^{(i-1)}$의 좌표가 음이 아니라는 것에 모순이므로 이는 $S_{k_i}$가 아니다. 따라서 여기에 $S_{k_i}^-$를 적용하면 dimension vector가 $s_{k_i}(d^{(i)})=d^{(i-1)}$인 indecomposable을 얻고 ([§반사 함자, ⁋명제 7](/ko/math/representation_theory/reflection_functors#prop7){: data-lid="oios4" }, [⁋명제 8](/ko/math/representation_theory/reflection_functors#prop8){: data-lid="z9z2c" }), 이를 반복하면 $V$는 dimension vector가 $d^{(0)}=d$인 indecomposable이다. 이로써 $V\mapsto\underline{\dim} V$는 전사이다.

전단사가 확립되었으므로 indecomposable의 개수는 positive root의 개수와 같고, root system이 유한하므로 ([\[리 이론\] §근계, ⁋정의 9](/ko/math/lie_theory/root_systems#def9){: data-lid="gcvtg" }) 유한이다. 따라서 ADE인 경우 $Q$는 representation-finite이다.

역으로 $Q$가 representation-finite라 하고 $q$가 positive definite임을 보이자. 그럼 [명제 2](#prop2){: data-lid="b2f1c" }에 의하여 $Q$의 underlying graph는 ADE Dynkin diagram이다. [§반사 함자, §§Coxeter functor와 preprojective module](/ko/math/representation_theory/reflection_functors#coxeter-functor와-preprojective-module){: data-lid="8hix1" }에서와 같이 $P_i=kQe_i$, $I_i=\D(e_ikQ)$라 하면, 그곳에서 보인 것에 의하여 indecomposable $V$에 대하여 $C^+V=0$인 것은 $V$가 어떤 $P_i$와 isomorphic한 것과, $C^-V=0$인 것은 $V$가 어떤 $I_i$와 isomorphic한 것과 동치이고, $c(\underline{\dim}P_i)=-\underline{\dim}I_i$이다.

*Orbit의 끝.* $0$이 아닌 $(C^-)^mP_i$들은 서로 다른 $(m,i)$에 대하여 isomorphic하지 않다. $m\leq m'$이고 $(C^-)^mP_i\cong(C^-)^{m'}P_j\neq 0$이라 하자. 여기에 $(C^+)^m$을 적용하면 $P_i\cong(C^-)^{m'-m}P_j$이다. $m'>m$이면 $C^+$를 한 번 더 적용하여 $0\cong(C^-)^{m'-m-1}P_j$를 얻으므로 모순이다. 따라서 $m=m'$이고 $P_i\cong P_j$인데, 이는 $i$에서 $j$로 가는 path와 $j$에서 $i$로 가는 path가 모두 있음을 뜻하므로 $i=j$이다. $Q$가 representation-finite이므로 각 $i$에 대하여 $(C^-)^{m_i}P_i\neq 0$이고 $(C^-)^{m_i+1}P_i=0$인 $m_i\geq 0$이 존재한다. 그럼 $(C^-)^{m_i}P_i$는 $I_1,\ldots,I_n$ 중 하나와 isomorphic하고, 이들은 서로 isomorphic하지 않으므로 $I_1,\ldots,I_n$이 정확히 한 번씩 나타난다.

*Orbit들의 합.* 이제

$$u=\sum_{i=1}^n\sum_{m=0}^{m_i}\underline{\dim}\bigl((C^-)^mP_i\bigr)$$

이라 하자. $m\geq 1$이면 [§반사 함자, ⁋명제 10](/ko/math/representation_theory/reflection_functors#prop10){: data-lid="l6ctu" }에 의하여 $c$는 $(C^-)^mP_i$의 dimension vector를 $(C^-)^{m-1}P_i$의 dimension vector로 옮긴다. 따라서 $c(u)$는 $u$에서 각 orbit의 끝인 $I_1,\ldots,I_n$의 dimension vector를 빼고 $c(\underline{\dim}P_i)=-\underline{\dim}I_i$들을 더한 것이고, 곧

$$c(u)=u-2\sum_{i=1}^n\underline{\dim}I_i$$

이다. 한편 임의의 $d,x\in\mathbb{Z}^n$에 대하여

$$\langle\underline{\dim}P_i,x\rangle=x_i,\qquad \langle x,\underline{\dim}I_i\rangle=x_i,\qquad \langle d,x\rangle=-\langle x,c(d)\rangle$$

가 성립한다. $i$에서 $j$로 가는 path의 개수를 $p_{ij}$라 하면, 길이가 $1$ 이상인 path는 마지막 arrow $\alpha$와 $i$에서 $s(\alpha)$로 가는 path에 의하여 정해지므로 $p_{ij}=\delta_{ij}+\sum_{t(\alpha)=j}p_{i,s(\alpha)}$이다. 따라서

$$\langle\underline{\dim}P_i,x\rangle=\sum_jp_{ij}x_j-\sum_{\alpha\in Q_1}p_{i,s(\alpha)}x_{t(\alpha)}=x_i$$

이고, 첫 arrow를 떼어내면 둘째 식도 같은 방식으로 얻는다. 첫째 식에 의하여 $\sum_ia_i\underline{\dim}P_i=0$이면 모든 $x$에 대하여 $\sum_ia_ix_i=0$이므로 $\underline{\dim}P_1,\ldots,\underline{\dim}P_n$은 일차독립이고, 셋째 식은 $d=\underline{\dim}P_i$일 때 양변이 모두 $x_i$이므로 모든 $d$에 대하여 성립한다. 이로부터

$$(x,u)=\langle x,u\rangle+\langle u,x\rangle=\langle x,u\rangle-\langle x,c(u)\rangle=2\sum_{i=1}^n\langle x,\underline{\dim}I_i\rangle=2\sum_{i=1}^nx_i\tag{2}$$

이다.

*Positive definite.* $a_{ij}$를 $(-,-)$의 Gram 행렬의 성분이라 하자. (2)에 $x=e_i$를 대입하면 모든 $i$에 대하여 $\sum_ja_{ij}u_j=2$이고, $u$의 $i$-좌표 $u_i$는 $P_i$의 $i$-좌표 이상이므로 양수이다. $\sum_ja_{ij}u_j=2$에 $x_i^2/u_i$를 곱하여 $i$에 대하여 더한 식과 $(x,x)=\sum_{i,j}a_{ij}x_ix_j$를 비교하면, 임의의 $x\in\mathbb{R}^n$에 대하여

$$(x,x)=\sum_{i=1}^n\frac{2}{u_i}x_i^2-\sum_{i<j}a_{ij}u_iu_j\left(\frac{x_i}{u_i}-\frac{x_j}{u_j}\right)^2$$

임을 안다. $i\neq j$이면 $a_{ij}\leq 0$이므로 $x\neq 0$일 때 $(x,x)>0$이고, $q$는 positive definite이다.
:::

따라서 underlying graph가 ADE가 아닌 connected quiver는 무한히 많은 indecomposable을 가진다. 가장 단순한 예는 underlying graph가 $\widetilde{A}_1$인 Kronecker quiver $1\rightrightarrows 2$이다 ([§Quiver와 경로대수, ⁋예시 8](/ko/math/representation_theory/path_algebras#ex8){: data-lid="vg94c" }). 각 $n\geq 1$에 대하여 $V_1=V_2=k^n$, $V_\alpha=\id$이고 $V_\beta$가 nilpotent Jordan block $J_n(0)$인 representation은 indecomposable이다. 그 endomorphism은 $J_n(0)$과 commute하는 $n\times n$ 행렬 하나로 주어지고, 이러한 행렬은 $J_n(0)$의 거듭제곱들의 일차결합뿐이므로 endomorphism ring은 $k[\x]/(\x^n)$과 isomorphic하며, 이 ring은 local이어서 $0$과 $1$ 이외의 idempotent를 가지지 않기 때문이다. 이들은 차원이 서로 다르므로 무한히 많은 indecomposable을 준다. $k$가 무한체이면 dimension vector $(1,1)$을 가지는 indecomposable만으로도 $\mathbb{P}^1(k)$의 점들로 매개되는 무한히 많은 indecomposable을 얻는다.

정리 5는 quiver의 representation 이론과 finite root system의 분류가 정확히 포개진다는 것을 말한다. 한 vertex에서의 reflection functor가 dimension vector 위에서 simple reflection으로 작용한다는 사실이 ([§반사 함자, ⁋명제 7](/ko/math/representation_theory/reflection_functors#prop7){: data-lid="dv4j9" }), indecomposable의 분류를 root system의 조합론으로 옮겨 주는 다리이다. 각 indecomposable에 하나의 positive root가 대응하고, 그 root는 Weyl group의 action으로 simple root까지 환원되며, 그 환원의 매 단계가 곧 하나의 reflection functor이다. $q$가 positive definite인 경우, 곧 ADE인 경우에만 indecomposable이 유한개이다.

{% diagram Math/Representation_Theory/Gabriel_Theorem-2.svg width="28.33em" alt="두 vertex와 m개의 arrow를 갖는 quiver의 Tits form" %}

다음 절에서 가장 작은 비자명한 예인 $A_3$에서 이 대응을 구체적으로 본다.

## $A_3$의 경우

선형 $A_3$ quiver는 Gabriel 정리의 모든 요소를 손으로 확인할 수 있는 가장 깔끔한 예이다. 이 quiver의 indecomposable은 여섯 개이고, 연관 root system $A_3$의 positive root도 여섯 개이며, 둘이 dimension vector를 통하여 정확히 대응한다.

::: 예시 6
선형 $A_3$ quiver $Q:1\xrightarrow{\ \alpha\ }2\xrightarrow{\ \beta\ }3$ ([§Quiver와 경로대수, ⁋예시 6](/ko/math/representation_theory/path_algebras#ex6){: data-lid="wbll1" }) 를 생각하자. 이 quiver의 Tits form은

$$q(d)=d_1^2+d_2^2+d_3^2-d_1 d_2-d_2 d_3$$

이고, 대칭화 $(-,-)$의 Gram 행렬은

$$\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$$

으로 type $A_3$의 Cartan matrix이다 ([\[리 이론\] §근계, ⁋정의 16](/ko/math/lie_theory/root_systems#def16){: data-lid="il1yk" }). 이 행렬은 positive definite이므로 ([명제 2](#prop2){: data-lid="vabom" }) [정리 5](#thm5){: data-lid="o7ho7" }에 의하여 $Q$는 representation-finite이며, $q(d)=1$인 음이 아닌 정수 벡터를 모두 구하면

$$(1,0,0),\ (0,1,0),\ (0,0,1),\ (1,1,0),\ (0,1,1),\ (1,1,1)$$

의 여섯 개이다. 가령 $q(1,1,1)=1+1+1-1-1=1$이고 $q(1,1,0)=1+1+0-1-0=1$이다. 이들은 $A_3$ root system의 positive root $e_i-e_j$ ($1\leq i<j\leq 4$) 와 정확히 대응한다 ([\[리 이론\] §근계, ⁋예시 13](/ko/math/lie_theory/root_systems#ex13){: data-lid="w5d9b" }). 한편 [§Auslander–Reiten 이론, ⁋예시 9](/ko/math/representation_theory/auslander_reiten#ex9){: data-lid="4x4if" }에서 이 quiver의 indecomposable이 정확히 여섯 개

$$M_{[1,1]}=(1,0,0),\quad M_{[2,2]}=(0,1,0),\quad M_{[3,3]}=(0,0,1),$$

$$M_{[1,2]}=(1,1,0),\quad M_{[2,3]}=(0,1,1),\quad M_{[1,3]}=(1,1,1)$$

임을 보았다. 곧 각 $1\leq i\leq j\leq 3$에 대하여 vertex $i,\ldots,j$에 $k$를 얹고 그 사이 arrow에 $\id_k$를 둔 interval representation $M_{[i,j]}$이 유일한 indecomposable이며, 그 dimension vector는 위에서 구한 여섯 개의 positive root와 일대일로 대응한다. 이로써 정리 5의 전단사 $V\mapsto\underline{\dim} V$가 $A_3$에서 구체적으로 확인된다.
:::

예시 6에서 dimension vector가 같은 indecomposable이 유일하다는 정리 5의 단사성은 interval representation $M_{[i,j]}$이 각 positive root마다 정확히 하나씩 있다는 사실로 나타나고, 전사성은 여섯 positive root가 모두 어떤 $M_{[i,j]}$로 실현된다는 사실로 나타난다. 또한 [§Auslander–Reiten 이론, ⁋예시 9](/ko/math/representation_theory/auslander_reiten#ex9){: data-lid="6mt5w" }에서 구한 AR translate $\tau$를 Coxeter element와 비교할 수 있다. $(3,2,1)$이 $Q$의 admissible sink sequence이므로 $c=s_1s_2s_3$이고, 직접 계산하면

$$c(1,0,0)=(0,1,0),\qquad c(1,1,0)=(0,1,1),\qquad c(0,1,0)=(0,0,1)$$

이다. 이는 $\tau M_{[1,1]}=M_{[2,2]}$, $\tau M_{[1,2]}=M_{[2,3]}$, $\tau M_{[2,2]}=M_{[3,3]}$의 dimension vector와 일치한다. $C^+$도 indecomposable의 dimension vector에 $c$로 작용하므로, 정리 5의 단사성에 의하여 이 세 indecomposable에 대하여 $\tau V\cong C^+V$이다.

---

**참고문헌**

**[Gab]** P. Gabriel, *Unzerlegbare Darstellungen I*, Manuscripta Mathematica **6** (1972), 71–103.  
**[BGP]** I. N. Bernstein, I. M. Gelfand, and V. A. Ponomarev, *Coxeter functors and Gabriel's theorem*, Russian Mathematical Surveys **28** (1973), 17–32.  
**[ASS]** I. Assem, D. Simson, and A. Skowroński, *Elements of the representation theory of associative algebras, Volume 1: Techniques of representation theory*, Cambridge University Press, 2006.  
**[Br]** M. Brion, *Representations of quivers*, in *Geometric methods in representation theory I*, Société Mathématique de France, 2012.  
**[DW]** H. Derksen and J. Weyman, *An introduction to quiver representations*, American Mathematical Society, 2017.
