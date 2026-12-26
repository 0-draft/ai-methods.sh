---
name: サポート
aka:
  - サポートエンジニアリング
  - オンボーディング
summary: 行き詰まった人の原因を調べて答え、ドキュメント、製品、プロセスのいずれかで原因を取り除く仕事。確立した手法は KCS。エージェントが担う部分の共通の手順は見つかっていない。
driving:
  decision:
    note: Intercom の Fin は顧客に直接答え、設定した場合に人間へ引き継ぐ。Microsoft のエージェントは解決済みの案件から記事の下書きを作り、人間の確認に回す
artifacts:
  note: KCS では、回答しながら書く記事
verification:
  note: KCS では、記事を再利用する人が内容も確認する
origin:
  proposers: []
  org: 特定の提唱元なし。KCS は Consortium for Service Innovation が管理している
maturity:
  note: KCS についての値。エージェントの利用は新しい
novelty:
  newElements:
    - エージェントが最初に答え、人間へ引き継ぐ
    - 案件の終了時に、エージェントが記事の下書きを作る
  rebundledFrom:
    - KCS
    - ドキュメントを優先するサポート
relations:
  - note: Agentic SRE はアラートから、サポートは質問から始まる
roots:
  - how: 質問から製品の修正までの流れを扱う
tryIt:
  minimal:
    - ドキュメントと過去の質問への読み取り専用の権限をエージェントに与える
    - リンク付きの回答案を書かせ、送信は自分で行う
    - 月に 1 回、最も使われた記事の原因を取り除く
adoption: []
events: []
---

## 概要

質問を受け、原因を調べて答え、得られた教訓をドキュメント、製品、プロセスのいずれかに戻す。

## 新しい点と既存の実践の再構成

この流れは、エージェント以前からある [KCS](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide) が扱っている。答える人は既存の記事を探し、改善するか、新しく書く。[Evolve Loop](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop) では、その記事をもとに製品、サービス、プロセス、方針を直す。

診断の方法は各チームに任されている ("[Leverage any existing problem solving processes in your organization!](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop/Practice_6_Process_Integration/Technique_6.1)")。[GitLab のハンドブック](https://handbook.gitlab.com/handbook/support/workflows/how-to-respond-to-tickets/)に、その公開例がある。

[開発者リレーションズ](https://dev-rel.org/about/mission)と[プラットフォームチーム](https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/)はサポートを仕事に含めている。Team Topologies には、ほかのチームに教える [enabling team](https://teamtopologies.com/key-concepts) がある。読んだページには、この流れの手順は書かれていない。

次の点を定めた、特定の製品によらない手順は見つからなかった。

- エージェントが承認なしで送ってよい回答
- 回答で解決したかを確認する人と、教訓の戻し先を決める人

試作段階のものも見つからなかった。調べたのは公開されているウェブページだけである。

## 向いている場面・向いていない場面

KCS は、同じ質問が繰り返される場合に効果がある。新しく入った人に技能を教えるものではない。

## 試し方

この流れの一部を担う製品に、[Fin](https://www.intercom.com/help/en/articles/12396892-manage-fin-ai-agent-s-escalation-guidance-and-rules) と Microsoft の [Customer Knowledge Management Agent](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/admin-km-agent-review) がある。
