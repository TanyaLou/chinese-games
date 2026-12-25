/* ============================================================
   links.js  —  全部练习链接（这是你平时唯一需要修改的文件）

   每行一条链接，用 | 分隔：

       教材 | 册 | 单元 | 课 | 链接名称 | 类型 | 网址

   · 「教材」栏写教材名称，写全名或只写关键字都行，例如「暨南」「YCT」「拼音」。
   · 「类型」可以留空不写，系统会根据网址自动判断（Wordwall / Quizlet / Blooket …）
   · 「册 / 单元 / 课」要和 data.js 里的名称一致；如果写了一个还不存在的课名，
     系统会自动新建这一课。
   · 以 // 开头的行是说明文字，会被忽略。

   本网站目前的教材：
       · 中文（小学·暨南大学版）（149 条链接）
       · YCT标准教程（178 条链接）
       · 幼儿汉语（26 条链接）
       · 汉语拼音（0 条链接）

   ★ 不会手写没关系：打开 add.html「添加链接向导」，点几下就能生成一行，
     复制粘贴到本文件最下面的「新链接添加区」即可。
   ============================================================ */

const LINK_DATA = `

// ---------------------------------------------------------
// 中文（小学·暨南大学版）（149 条）
// ---------------------------------------------------------
中文（小学·暨南大学版）|第一册|第一单元|第一课|@主题|识字（一）
中文（小学·暨南大学版）|第一册|第一单元|第一课|字词学习|Quizlet|https://quizlet.com/ie/1185045722/%E4%B8%801%E8%AF%86%E5%AD%97%E4%B8%80%E8%8B%B1%E8%AF%AD%E8%A7%A3%E9%87%8A-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第一册|第一单元|第一课|词语搭配|Wordwall|https://wordwall.net/resource/114557562
中文（小学·暨南大学版）|第一册|第一单元|第一课|数字理解|Wordwall|https://wordwall.net/resource/102681365
中文（小学·暨南大学版）|第一册|第一单元|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6a244516d214da892da68775
中文（小学·暨南大学版）|第一册|第一单元|第二课|@主题|识字（二）
中文（小学·暨南大学版）|第一册|第一单元|第二课|字词学习|Quizlet|https://quizlet.com/ie/1200902844/%E4%B8%802%E8%AF%86%E5%AD%97%E4%BA%8C-%E7%90%86%E8%A7%A3-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第一册|第一单元|第二课|身体部位|Wordwall|https://wordwall.net/resource/117736793
中文（小学·暨南大学版）|第一册|第一单元|第二课|字词理解|Wordwall|https://wordwall.net/resource/117737102
中文（小学·暨南大学版）|第一册|第一单元|第二课|打字练习|Blooket|https://play.blooket.com/play?hwId=6a8875130977edcb13a34746
中文（小学·暨南大学版）|第一册|第一单元|第三课|@主题|识字（三）
中文（小学·暨南大学版）|第一册|第一单元|第三课|字词学习|Quizlet|https://quizlet.com/ie/1205282156/%E4%B8%803%E8%AF%86%E5%AD%97%E4%B8%89-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第一册|第一单元|第三课|字词理解|Wordwall|https://wordwall.net/resource/118545190
中文（小学·暨南大学版）|第一册|第一单元|第三课|听力练习|Wordwall|https://wordwall.net/resource/118873404
中文（小学·暨南大学版）|第一册|第一单元|第三课|拼音练习|Wordwall|https://wordwall.net/resource/118873538
中文（小学·暨南大学版）|第一册|第一单元|第三课|方位练习|Wordwall|https://wordwall.net/resource/118920379
中文（小学·暨南大学版）|第一册|第一单元|第三课|打字练习|Blooket|https://play.blooket.com/play?hwId=6a9eb703014d482047f084c8
中文（小学·暨南大学版）|第一册|第二单元|第四课|@主题|识字（四）
中文（小学·暨南大学版）|第一册|第二单元|第四课|字词学习|Quizlet|https://quizlet.com/ie/1207633730/%E4%B8%804%E8%AF%86%E5%AD%97%E5%9B%9B-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第一册|第二单元|第四课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mwkvmnb4
中文（小学·暨南大学版）|第一册|第二单元|第四课|听力练习|Wordwall|https://wordwall.net/resource/119375676
中文（小学·暨南大学版）|第一册|第二单元|第四课|字词理解|Wordwall|https://wordwall.net/resource/119376294
中文（小学·暨南大学版）|第一册|第二单元|第四课|方位练习2|Wordwall|https://wordwall.net/resource/119378018
中文（小学·暨南大学版）|第一册|第二单元|第四课|打字练习|Blooket|https://play.blooket.com/play?hwId=6aad673a81d876ad83e91b0e
中文（小学·暨南大学版）|第一册|第二单元|第五课|@主题|识字（五）
中文（小学·暨南大学版）|第一册|第二单元|第五课|字词学习|Quizlet|https://quizlet.com/ie/1220065839/%E4%B8%805%E8%AF%86%E5%AD%97%E4%BA%94-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第一册|第二单元|第五课|字词理解|Wordwall|https://wordwall.net/resource/120972853
中文（小学·暨南大学版）|第一册|第二单元|第五课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mwkvrur9
中文（小学·暨南大学版）|第一册|第二单元|第五课|听力练习|Wordwall|https://wordwall.net/resource/120975612
中文（小学·暨南大学版）|第一册|第二单元|第五课|打字练习|Blooket|https://play.blooket.com/play?hwId=6ad2630acdd3f849c1fc446e
中文（小学·暨南大学版）|第一册|第二单元|第六课|@主题|识字（六）
中文（小学·暨南大学版）|第一册|第二单元|第六课|字词学习|Quizlet|https://quizlet.com/ie/1223123323/%E4%B8%806%E8%AF%86%E5%AD%97%E5%85%AD-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第一册|第二单元|第六课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mwkvtxtk
中文（小学·暨南大学版）|第一册|第二单元|第六课|综合练习1|Wordwall|https://wordwall.net/resource/121559505
中文（小学·暨南大学版）|第一册|第二单元|第六课|综合练习2|Wordwall|https://wordwall.net/resource/121559880
中文（小学·暨南大学版）|第一册|第二单元|第六课|听力练习|Wordwall|https://wordwall.net/resource/121560542
中文（小学·暨南大学版）|第一册|第二单元|第六课|打字练习|Blooket|https://play.blooket.com/play?hwId=6ad1f6cbdfb1eab536c2eb73
中文（小学·暨南大学版）|第一册|第三单元|第七课|@主题|小学生
中文（小学·暨南大学版）|第一册|第三单元|第七课|字词学习|Quizlet|https://quizlet.com/ie/1227190016/%E4%B8%807%E5%B0%8F%E5%AD%A6%E7%94%9F-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第一册|第三单元|第七课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mwkvvz9t
中文（小学·暨南大学版）|第一册|第三单元|第七课|字词理解|Wordwall|https://wordwall.net/resource/122340213
中文（小学·暨南大学版）|第一册|第三单元|第七课|字词识记|Wordwall|https://wordwall.net/resource/122339785
中文（小学·暨南大学版）|第一册|第三单元|第七课|听力练习|Wordwall|https://wordwall.net/resource/122341875
中文（小学·暨南大学版）|第一册|第三单元|第七课|打字练习|Blooket|https://play.blooket.com/play?hwId=6adf3b2a650eac5c6f016f3d
中文（小学·暨南大学版）|第一册|第三单元|第八课|@主题|我的家
中文（小学·暨南大学版）|第一册|第三单元|第八课|字词学习|Quizlet|https://quizlet.com/ie/1240701663/%E4%B8%808%E6%88%91%E7%9A%84%E5%AE%B6-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第一册|第三单元|第八课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mx20cq89
中文（小学·暨南大学版）|第一册|第三单元|第八课|字词理解|Wordwall|https://wordwall.net/resource/125049599?wwmethod=link&wwref=9p69boa3npo9oxb6vlun
中文（小学·暨南大学版）|第一册|第三单元|第八课|听力练习|Wordwall|https://wordwall.net/resource/125105885?wwmethod=link&wwref=re5wdr38n43c1lqugli1
中文（小学·暨南大学版）|第一册|第三单元|第八课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b0c4ff089e25bbe57406809
中文（小学·暨南大学版）|第二册|第一单元|第一课|@主题|在中文学校
中文（小学·暨南大学版）|第二册|第一单元|第一课|字词学习|Quizlet|https://quizlet.com/ie/1203330992/%E4%BA%8C1%E5%9C%A8%E4%B8%AD%E6%96%87%E5%AD%A6%E6%A0%A1-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第二册|第一单元|第一课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mvqy6us5ae2e
中文（小学·暨南大学版）|第二册|第一单元|第一课|字词理解|Wordwall|https://wordwall.net/resource/118167210
中文（小学·暨南大学版）|第二册|第一单元|第一课|听力练习|Wordwall|https://wordwall.net/resource/118167176
中文（小学·暨南大学版）|第二册|第一单元|第一课|句子练习|Wordwall|https://wordwall.net/resource/118411621
中文（小学·暨南大学版）|第二册|第一单元|第一课|综合练习1|Wordwall|https://wordwall.net/resource/118168636
中文（小学·暨南大学版）|第二册|第一单元|第一课|综合练习2|Wordwall|https://wordwall.net/resource/118168749
中文（小学·暨南大学版）|第二册|第一单元|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6a95b3cec8b2c9e1a073b084
中文（小学·暨南大学版）|第二册|第一单元|第二课|@主题|我们的教室
中文（小学·暨南大学版）|第二册|第一单元|第二课|字词学习|Quizlet|https://quizlet.com/ie/1205546978/%E4%BA%8C2%E6%88%91%E4%BB%AC%E7%9A%84%E6%95%99%E5%AE%A4-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第二册|第一单元|第二课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mvbgonu0c98b
中文（小学·暨南大学版）|第二册|第一单元|第二课|字词理解|Wordwall|https://wordwall.net/resource/118560149
中文（小学·暨南大学版）|第二册|第一单元|第二课|句子练习|Wordwall|https://wordwall.net/resource/118874725
中文（小学·暨南大学版）|第二册|第一单元|第二课|听力练习|Wordwall|https://wordwall.net/resource/118873900
中文（小学·暨南大学版）|第二册|第一单元|第二课|综合练习1|Wordwall|https://wordwall.net/resource/119043256
中文（小学·暨南大学版）|第二册|第一单元|第二课|综合练习2|Wordwall|https://wordwall.net/resource/119043622
中文（小学·暨南大学版）|第二册|第一单元|第二课|打字练习|Blooket|https://play.blooket.com/play?hwId=6a9ee710063bf4cb9792bd24
中文（小学·暨南大学版）|第二册|第一单元|第三课|@主题|开心的一天
中文（小学·暨南大学版）|第二册|第一单元|第三课|字词学习|Quizlet|https://quizlet.com/ie/1207636629/%E4%BA%8C3%E5%BC%80%E5%BF%83%E7%9A%84%E4%B8%80%E5%A4%A9-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第二册|第一单元|第三课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mvbgosu489fc
中文（小学·暨南大学版）|第二册|第一单元|第三课|字词理解|Wordwall|https://wordwall.net/resource/120620291
中文（小学·暨南大学版）|第二册|第一单元|第三课|听力练习|Wordwall|https://wordwall.net/resource/121562355
中文（小学·暨南大学版）|第二册|第一单元|第三课|句子练习|Wordwall|https://wordwall.net/resource/121562875
中文（小学·暨南大学版）|第二册|第一单元|第三课|打字练习|Blooket|https://play.blooket.com/play?hwId=6aa81e8fe6f51eb00881f746
中文（小学·暨南大学版）|第二册|第二单元|第四课|@主题|讲礼貌
中文（小学·暨南大学版）|第二册|第二单元|第四课|字词学习|Quizlet|https://quizlet.com/ie/1245508465/%E4%BA%8C4%E8%AE%B2%E7%A4%BC%E8%B2%8C-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第二册|第二单元|第四课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxdq4jhe
中文（小学·暨南大学版）|第二册|第二单元|第四课|字词认读|Wordwall|https://wordwall.net/resource/125764186?wwmethod=link&wwref=5yphbrbjajvnz7r2fral
中文（小学·暨南大学版）|第二册|第二单元|第四课|字词理解|Wordwall|https://wordwall.net/resource/125770271?wwmethod=link&wwref=wospglfuljobg5lxariv
中文（小学·暨南大学版）|第二册|第二单元|第四课|听力练习|Wordwall|https://wordwall.net/resource/125772170?wwmethod=link&wwref=syshrvdgbccrjenac5lc
中文（小学·暨南大学版）|第二册|第二单元|第四课|句子练习|Wordwall|https://wordwall.net/resource/125772648?wwmethod=link&wwref=4g5qsyiexpr35uof6ts0
中文（小学·暨南大学版）|第二册|第二单元|第四课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b258f018b23ed771ba7e402
中文（小学·暨南大学版）|第二册|第二单元|第五课|@主题|过生日
中文（小学·暨南大学版）|第二册|第二单元|第五课|字词学习|Quizlet|https://quizlet.com/ie/1246519185/%E4%BA%8C5%E8%BF%87%E7%94%9F%E6%97%A5-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第二册|第二单元|第五课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxiv3stu
中文（小学·暨南大学版）|第二册|第二单元|第五课|字词认读|Wordwall|https://wordwall.net/resource/125916990?wwmethod=link&wwref=06tiefbqg4raowsxfk4j
中文（小学·暨南大学版）|第二册|第二单元|第五课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b1c067f706da2b38e8377b1
中文（小学·暨南大学版）|第三册|第一单元|第一课|@主题|上餐馆
中文（小学·暨南大学版）|第三册|第一单元|第一课|字词学习|Quizlet|https://quizlet.com/ie/1211718304/%E4%B8%891%E4%B8%8A%E9%A4%90%E9%A6%86-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第三册|第一单元|第一课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?room=7BRKM
中文（小学·暨南大学版）|第三册|第一单元|第一课|字词理解|Wordwall|https://wordwall.net/resource/122363167
中文（小学·暨南大学版）|第三册|第一单元|第一课|听力练习|Wordwall|https://wordwall.net/resource/122344129
中文（小学·暨南大学版）|第三册|第一单元|第一课|句子练习|Wordwall|https://wordwall.net/resource/122344722
中文（小学·暨南大学版）|第三册|第一单元|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6adf4ab4cf309b037072c728
中文（小学·暨南大学版）|第三册|第一单元|第二课|@主题|我教大卫吃中餐
中文（小学·暨南大学版）|第三册|第一单元|第二课|字词学习|Quizlet|https://quizlet.com/ie/1227342785/%E4%B8%892%E6%88%91%E6%95%99%E5%A4%A7%E5%8D%AB%E5%90%83%E4%B8%AD%E9%A4%90-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第三册|第一单元|第二课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?room=REHSJ
中文（小学·暨南大学版）|第三册|第一单元|第二课|字词理解|Wordwall|https://wordwall.net/resource/122427893
中文（小学·暨南大学版）|第三册|第一单元|第二课|短语理解|Wordwall|https://wordwall.net/resource/122426496
中文（小学·暨南大学版）|第三册|第一单元|第二课|听力练习|Wordwall|https://wordwall.net/resource/122469607
中文（小学·暨南大学版）|第三册|第一单元|第二课|句子练习|Wordwall|https://wordwall.net/resource/122434024
中文（小学·暨南大学版）|第三册|第一单元|第二课|打字练习|Blooket|https://play.blooket.com/play?hwId=6adf84057ad6553ee3db63aa
中文（小学·暨南大学版）|第四册|第一单元|第一课|字词学习|Quizlet|https://quizlet.com/ie/1104475463/%E5%9B%9B1%E7%BB%99%E7%88%B7%E7%88%B7%E7%9A%84%E4%BF%A1-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第四册|第一单元|第一课|听力练习1|Wordwall|https://wordwall.net/resource/101512747
中文（小学·暨南大学版）|第四册|第一单元|第一课|听力练习2|Wordwall|https://wordwall.net/resource/101512256
中文（小学·暨南大学版）|第四册|第一单元|第一课|字词理解1|Wordwall|https://wordwall.net/resource/101512920
中文（小学·暨南大学版）|第四册|第一单元|第一课|字词理解2|Wordwall|https://wordwall.net/resource/101513292
中文（小学·暨南大学版）|第四册|第一单元|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=690e3eefdf37d79675611c1d
中文（小学·暨南大学版）|第四册|第一单元|第一课|句子练习|Wordwall|https://wordwall.net/resource/82280042
中文（小学·暨南大学版）|第四册|第一单元|第二课|字词学习|Quizlet|https://quizlet.com/ie/1105562236/%E5%9B%9B2%E9%A2%90%E5%92%8C%E5%9B%AD-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第四册|第一单元|第二课|听力练习|Wordwall|https://wordwall.net/resource/83438411
中文（小学·暨南大学版）|第四册|第一单元|第二课|字词理解|Wordwall|https://wordwall.net/resource/83454721
中文（小学·暨南大学版）|第四册|第一单元|第二课|打字练习|Blooket|https://play.blooket.com/play?hwId=6931f4cc0a7f5dfd859eb967
中文（小学·暨南大学版）|第四册|第一单元|第二课|句子练习|Wordwall|https://wordwall.net/resource/83925389
中文（小学·暨南大学版）|第四册|第一单元|第三课|@主题|凡尔赛宫
中文（小学·暨南大学版）|第四册|第一单元|第三课|字词学习|Quizlet|https://quizlet.com/ie/1131275598/%E5%9B%9B3%E5%87%A1%E5%B0%94%E8%B5%9B%E5%AE%AB-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第四册|第一单元|第三课|听力练习|Wordwall|https://wordwall.net/resource/84808032
中文（小学·暨南大学版）|第四册|第一单元|第三课|句子练习|Wordwall|https://wordwall.net/resource/85942329
中文（小学·暨南大学版）|第四册|第一单元|第三课|字词理解1|Wordwall|https://wordwall.net/resource/84810537
中文（小学·暨南大学版）|第四册|第一单元|第三课|字词理解2|Wordwall|https://wordwall.net/resource/106352011
中文（小学·暨南大学版）|第四册|第二单元|第四课|@主题|晒太阳
中文（小学·暨南大学版）|第四册|第二单元|第四课|字词理解|Wordwall|https://wordwall.net/resource/86307345
中文（小学·暨南大学版）|第四册|第二单元|第四课|听力练习|Wordwall|https://wordwall.net/resource/86823421
中文（小学·暨南大学版）|第四册|第二单元|第四课|句子练习|Wordwall|https://wordwall.net/resource/86355864
中文（小学·暨南大学版）|第四册|第三单元|第八课|字词学习|Quizlet|https://quizlet.com/ie/1090916550/%E5%9B%9B8%E5%8F%B8%E9%A9%AC%E5%85%89-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第四册|第三单元|第八课|听力练习1|Wordwall|https://wordwall.net/resource/99421698
中文（小学·暨南大学版）|第四册|第三单元|第八课|听力练习2|Wordwall|https://wordwall.net/resource/99422287
中文（小学·暨南大学版）|第四册|第三单元|第八课|字词理解|Wordwall|https://wordwall.net/resource/101572910
中文（小学·暨南大学版）|第四册|第三单元|第八课|打字练习|Blooket|https://play.blooket.com/play?hwId=690fa349342e0b81ef949d31
中文（小学·暨南大学版）|第四册|第三单元|第八课|句子练习|Wordwall|https://wordwall.net/resource/99421855
中文（小学·暨南大学版）|第四册|第三单元|第九课|字词学习|Quizlet|https://quizlet.com/ie/1108652414/%E5%9B%9B9%E6%95%B0%E6%98%9F%E6%98%9F%E7%9A%84%E5%AD%A9%E5%AD%90-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第四册|第三单元|第九课|听力练习1|Wordwall|https://wordwall.net/resource/102134359
中文（小学·暨南大学版）|第四册|第三单元|第九课|听力练习2|Wordwall|https://wordwall.net/resource/102134905
中文（小学·暨南大学版）|第四册|第三单元|第九课|听力练习3|Wordwall|https://wordwall.net/resource/102135148
中文（小学·暨南大学版）|第四册|第三单元|第九课|字词理解1|Wordwall|https://wordwall.net/resource/102135568
中文（小学·暨南大学版）|第四册|第三单元|第九课|字词理解2|Wordwall|https://wordwall.net/resource/102135694
中文（小学·暨南大学版）|第四册|第三单元|第九课|字词理解3|Wordwall|https://wordwall.net/resource/102135745
中文（小学·暨南大学版）|第四册|第三单元|第九课|打字练习|Blooket|https://play.blooket.com/play?hwId=692a16e309ef6218b2076c95
中文（小学·暨南大学版）|第四册|第三单元|第九课|句子练习|Wordwall|https://wordwall.net/resource/102136377
中文（小学·暨南大学版）|第四册|第四单元|第十课|@主题|问答
中文（小学·暨南大学版）|第四册|第四单元|第十课|字词学习|Quizlet|https://quizlet.com/ie/1117888906/%E5%9B%9B10%E9%97%AE%E7%AD%94-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第四册|第四单元|第十课|打字练习|Blooket|https://play.blooket.com/play?hwId=693363be6ee62efe77d0f88f
中文（小学·暨南大学版）|第四册|第四单元|第十一课|@主题|大自然的语言
中文（小学·暨南大学版）|第四册|第四单元|第十一课|字词学习|Quizlet|https://quizlet.com/ie/1131294305/%E5%9B%9B11%E5%A4%A7%E8%87%AA%E7%84%B6%E7%9A%84%E8%AF%AD%E8%A8%80-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第四册|第四单元|第十一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6973f1053ad4ed709c83275c
中文（小学·暨南大学版）|第四册|第四单元|第十二课|@主题|月亮上有什么
中文（小学·暨南大学版）|第四册|第四单元|第十二课|字词学习|Quizlet|https://quizlet.com/ie/1137382359/%E5%9B%9B12%E6%9C%88%E4%BA%AE%E4%B8%8A%E6%9C%89%E4%BB%80%E4%B9%88-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第四册|第四单元|第十二课|打字练习|Blooket|https://play.blooket.com/play?hwId=697d1fb2dcbafee0ad7302ea
中文（小学·暨南大学版）|第五册|第一单元|第一课|@主题|去超市
中文（小学·暨南大学版）|第五册|第一单元|第一课|字词学习|Quizlet|https://quizlet.com/ie/1201766014/%E4%BA%941%E5%8E%BB%E8%B6%85%E5%B8%82-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第五册|第一单元|第一课|字词理解|Wordwall|https://wordwall.net/resource/118809746
中文（小学·暨南大学版）|第五册|第一单元|第一课|听力练习|Wordwall|https://wordwall.net/resource/118810298
中文（小学·暨南大学版）|第五册|第一单元|第一课|句子顺序|Wordwall|https://wordwall.net/resource/118809141
中文（小学·暨南大学版）|第五册|第一单元|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6a99726bcd8be9a5246e1c68
中文（小学·暨南大学版）|第五册|第一单元|第二课|@主题|去露营
中文（小学·暨南大学版）|第五册|第一单元|第二课|字词学习|Quizlet|https://quizlet.com/ie/1218556163/%E4%BA%942%E5%8E%BB%E9%9C%B2%E8%90%A5-flash-cards/?i=3vrcho&x=1qqt
中文（小学·暨南大学版）|第五册|第一单元|第二课|字词理解|Wordwall|https://wordwall.net/resource/120809869
中文（小学·暨南大学版）|第五册|第一单元|第二课|听力练习|Wordwall|https://wordwall.net/resource/120810301
中文（小学·暨南大学版）|第五册|第一单元|第二课|句子顺序|Wordwall|https://wordwall.net/resource/120810482
中文（小学·暨南大学版）|第五册|第一单元|第二课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b071880345c42c746856640
中文（小学·暨南大学版）|第五册|第一单元|第三课|@主题|快乐的“中华文化大乐园”
中文（小学·暨南大学版）|第五册|第一单元|第三课|字词学习|Quizlet|https://quizlet.com/ie/1239988975/%E4%BA%943%E5%BF%AB%E4%B9%90%E7%9A%84%E4%B8%AD%E5%8D%8E%E6%96%87%E5%8C%96%E5%A4%A7%E4%B9%90%E5%9B%AD-flash-cards/?i=3vrcho&x=1jqt
中文（小学·暨南大学版）|第五册|第一单元|第三课|汉字拼拼1|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mx3euspe
中文（小学·暨南大学版）|第五册|第一单元|第三课|汉字拼拼2|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxgkury6
中文（小学·暨南大学版）|第五册|第一单元|第三课|汉字拼拼3|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxgkv3rw
中文（小学·暨南大学版）|第五册|第一单元|第三课|字词理解1|Wordwall|https://wordwall.net/resource/125116900?wwmethod=link&wwref=ojqbbfskcrsxne9ww7sf
中文（小学·暨南大学版）|第五册|第一单元|第三课|字词理解2|Wordwall|https://wordwall.net/resource/125123430?wwmethod=link&wwref=j6dmqq4c2t0wquajnini
中文（小学·暨南大学版）|第五册|第一单元|第三课|听力练习1|Wordwall|https://wordwall.net/resource/125775810?wwmethod=link&wwref=nszbnsjt3y2i1rc1zgw9
中文（小学·暨南大学版）|第五册|第一单元|第三课|听力练习2|Wordwall|https://wordwall.net/resource/125775774?wwmethod=link&wwref=tjm508assqtmotv97a43
中文（小学·暨南大学版）|第五册|第一单元|第三课|句子练习|Wordwall|https://wordwall.net/resource/125774286?wwmethod=link&wwref=f7nut5cubbvx24771lln
中文（小学·暨南大学版）|第五册|第一单元|第三课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b0da69b6e38313a8cbf4dec

// ---------------------------------------------------------
// YCT标准教程（178 条）
// ---------------------------------------------------------
YCT标准教程|第一册|全册12课|第一课|字词学习|Quizlet|https://quizlet.com/ie/1112022676/%E4%B8%801%E4%BD%A0%E5%A5%BD%E6%8B%BC%E9%9F%B3-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第一课|听力练习|Wordwall|https://wordwall.net/resource/86361339
YCT标准教程|第一册|全册12课|第一课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mvbgodtgb092
YCT标准教程|第一册|全册12课|第一课|字词理解1|Wordwall|https://wordwall.net/resource/86361545
YCT标准教程|第一册|全册12课|第一课|数字理解|Wordwall|https://wordwall.net/resource/102681365
YCT标准教程|第一册|全册12课|第一课|句子搭配|Wordwall|https://wordwall.net/resource/86361632
YCT标准教程|第一册|全册12课|第一课|字词理解2|Blooket|https://play.blooket.com/play?hwId=6921e8b503dd86384d43c403
YCT标准教程|第一册|全册12课|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6acbcc2ba9d525a300b990e6
YCT标准教程|第一册|全册12课|第二课|字词学习|Quizlet|https://quizlet.com/ie/1129311034/%E4%B8%802%E4%BD%A0%E5%8F%AB%E4%BB%80%E4%B9%88-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第二课|字词理解|Wordwall|https://wordwall.net/resource/87636444
YCT标准教程|第一册|全册12课|第二课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxw0lohu
YCT标准教程|第一册|全册12课|第二课|听力训练|Wordwall|https://wordwall.net/resource/87636407
YCT标准教程|第一册|全册12课|第二课|句子顺序|Wordwall|https://wordwall.net/resource/87636931
YCT标准教程|第一册|全册12课|第二课|打字练习|Blooket|https://play.blooket.com/play?hwId=6963bc7682e84ce8e9d4edf7
YCT标准教程|第一册|全册12课|第三课|@主题|他是谁？
YCT标准教程|第一册|全册12课|第三课|字词学习|Quizlet|https://quizlet.com/ie/1149107135/%E4%B8%803%E4%BB%96%E6%98%AF%E8%B0%81-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第三课|听力练习|Wordwall|https://wordwall.net/resource/87638392
YCT标准教程|第一册|全册12课|第三课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxw0moy0
YCT标准教程|第一册|全册12课|第三课|字词理解|Wordwall|https://wordwall.net/resource/108316816
YCT标准教程|第一册|全册12课|第三课|句子练习|Wordwall|https://wordwall.net/resource/108316973
YCT标准教程|第一册|全册12课|第三课|打字练习|Blooket|https://play.blooket.com/play?hwId=6acbc95e1d71b8b6b4fc887c
YCT标准教程|第一册|全册12课|第四课|@主题|我家有四口人
YCT标准教程|第一册|全册12课|第四课|字词学习|Quizlet|https://quizlet.com/ie/1167235341/%E4%B8%804%E6%88%91%E5%AE%B6%E6%9C%89%E5%9B%9B%E5%8F%A3%E4%BA%BA-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第四课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxw0oc2x
YCT标准教程|第一册|全册12课|第四课|Chinese Monopoly|Wordwall|https://wordwall.net/resource/86715156
YCT标准教程|第一册|全册12课|第四课|字词理解|Wordwall|https://wordwall.net/resource/86716060
YCT标准教程|第一册|全册12课|第四课|Card Game|Wordwall|https://wordwall.net/resource/86715270
YCT标准教程|第一册|全册12课|第四课|句子练习|Wordwall|https://wordwall.net/resource/111188351
YCT标准教程|第一册|全册12课|第四课|打字练习|Blooket|https://play.blooket.com/play?hwId=6acbcae7cabc428223a0c884
YCT标准教程|第一册|全册12课|第五课|@主题|我6岁
YCT标准教程|第一册|全册12课|第五课|字词学习|Quizlet|https://quizlet.com/ie/1166737446/%E4%B8%805%E6%88%916%E5%B2%81-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第五课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxw0psw9
YCT标准教程|第一册|全册12课|第五课|字词理解1|Wordwall|https://wordwall.net/resource/111186407
YCT标准教程|第一册|全册12课|第五课|字词理解2|Wordwall|https://wordwall.net/resource/111186069
YCT标准教程|第一册|全册12课|第五课|字词认读|其他|https://mandarintreehub.com/play/U6jermz
YCT标准教程|第一册|全册12课|第五课|听力练习|Wordwall|https://wordwall.net/resource/111187279
YCT标准教程|第一册|全册12课|第五课|句子练习|Wordwall|https://wordwall.net/resource/111188204
YCT标准教程|第一册|全册12课|第五课|打字练习|Blooket|https://play.blooket.com/play?hwId=6acbe616704a47998ae08bc1
YCT标准教程|第一册|全册12课|第六课|@主题|你的个子真高
YCT标准教程|第一册|全册12课|第六课|字词学习|Quizlet|https://quizlet.com/ie/1229519114/%E4%B8%806%E4%BD%A0%E7%9A%84%E4%B8%AA%E5%AD%90%E7%9C%9F%E9%AB%98-flash-cards/?i=3vrcho&x=1qqt
YCT标准教程|第一册|全册12课|第六课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mwkw2rdb
YCT标准教程|第一册|全册12课|第六课|字词理解1|Wordwall|https://wordwall.net/resource/123642617
YCT标准教程|第一册|全册12课|第六课|字词理解2|Wordwall|https://wordwall.net/resource/123643552
YCT标准教程|第一册|全册12课|第六课|听力练习|Wordwall|https://wordwall.net/resource/123652500
YCT标准教程|第一册|全册12课|第六课|句子练习|Wordwall|https://wordwall.net/resource/124143623
YCT标准教程|第一册|全册12课|第六课|打字练习|Blooket|https://play.blooket.com/play?hwId=6af438b3f9a348bbef1bc7ab
YCT标准教程|第一册|全册12课|第七课|字词学习|Quizlet|https://quizlet.com/ie/1115899341/%E4%B8%807%E8%BF%99%E6%98%AF%E8%B0%81%E7%9A%84%E7%8B%97-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第七课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxawgx57
YCT标准教程|第一册|全册12课|第七课|字词理解|Wordwall|https://wordwall.net/resource/105314671
YCT标准教程|第一册|全册12课|第七课|听力练习|Wordwall|https://wordwall.net/resource/105314371
YCT标准教程|第一册|全册12课|第七课|句子顺序|Wordwall|https://wordwall.net/resource/105314885
YCT标准教程|第一册|全册12课|第七课|打字练习|Blooket|https://play.blooket.com/play?hwId=6963c027247e814af68b386f
YCT标准教程|第一册|全册12课|第八课|字词学习|Quizlet|https://quizlet.com/ie/1134995585/%E4%B8%808%E6%88%91%E5%8E%BB%E5%95%86%E5%BA%97-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第八课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxawqnl0
YCT标准教程|第一册|全册12课|第八课|字词理解|Wordwall|https://wordwall.net/resource/106179624
YCT标准教程|第一册|全册12课|第八课|听力练习|Wordwall|https://wordwall.net/resource/106179977
YCT标准教程|第一册|全册12课|第八课|句子练习1|Wordwall|https://wordwall.net/resource/106180623
YCT标准教程|第一册|全册12课|第八课|句子练习2|Wordwall|https://wordwall.net/resource/106181018
YCT标准教程|第一册|全册12课|第八课|打字练习|Blooket|https://play.blooket.com/play?hwId=69760d8a4b061a8036bfeaef
YCT标准教程|第一册|全册12课|第九课|@主题|今天星期几
YCT标准教程|第一册|全册12课|第九课|字词学习|Quizlet|https://quizlet.com/ie/1249675244/%E4%B8%809%E4%BB%8A%E5%A4%A9%E6%98%9F%E6%9C%9F%E5%87%A0-flash-cards/?i=3vrcho&x=1qqt
YCT标准教程|第一册|全册12课|第九课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxw0r772
YCT标准教程|第一册|全册12课|第九课|字词认读|其他|https://mandarintreehub.com/play/xGrcuYB
YCT标准教程|第一册|全册12课|第九课|字词理解|Wordwall|https://wordwall.net/resource/126474426?wwmethod=link&wwref=gn7ar9mlnzravqrdywql
YCT标准教程|第一册|全册12课|第九课|听力练习|Wordwall|https://wordwall.net/resource/126474507?wwmethod=link&wwref=m7te4e8c10za1o33f9sq
YCT标准教程|第一册|全册12课|第九课|句子练习|Wordwall|https://wordwall.net/resource/126475186?wwmethod=link&wwref=3fh9zxeu7jvmnjsyf4x8
YCT标准教程|第一册|全册12课|第九课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b299c0d9fe6608b6df437f0
YCT标准教程|第一册|全册12课|第十课|@主题|现在几点
YCT标准教程|第一册|全册12课|第十课|字词学习|Quizlet|https://quizlet.com/ie/1249675991/%E4%B8%8010%E7%8E%B0%E5%9C%A8%E5%87%A0%E7%82%B9-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第十课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxax74ue
YCT标准教程|第一册|全册12课|第十课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b299ce53fad7c0ecaa51488
YCT标准教程|第一册|全册12课|第十一课|字词学习|Quizlet|https://quizlet.com/ie/1111949998/%E4%B8%8011%E4%BD%A0%E5%90%83%E4%BB%80%E4%B9%88-%E8%8B%B1%E6%96%87%E8%A7%A3%E9%87%8A-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第一册|全册12课|第十一课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxax28zt
YCT标准教程|第一册|全册12课|第十一课|听力练习|Wordwall|https://wordwall.net/resource/102683598
YCT标准教程|第一册|全册12课|第十一课|字词理解1|Wordwall|https://wordwall.net/resource/100024217
YCT标准教程|第一册|全册12课|第十一课|字词理解2|Wordwall|https://wordwall.net/resource/100024688
YCT标准教程|第一册|全册12课|第十一课|字词理解3|Blooket|https://play.blooket.com/play?hwId=6921ea7cce49ce7fcef85ed5
YCT标准教程|第一册|全册12课|第十一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6928c971450ccef6fbf804a5
YCT标准教程|第一册|全册12课|第十一课|句子搭配|Wordwall|https://wordwall.net/resource/102683136
YCT标准教程|第二册|全册12课|第一课|@主题|我可以坐这儿吗？
YCT标准教程|第二册|全册12课|第一课|字词学习|Quizlet|https://quizlet.com/ie/1167668864/%E4%BA%8C1%E6%88%91%E5%8F%AF%E4%BB%A5%E5%9D%90%E8%BF%99%E5%84%BF%E5%90%97-flash-cards/?i=3vrcho&x=1qqt
YCT标准教程|第二册|全册12课|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=69de1abd696072a043bed6d4
YCT标准教程|第二册|全册12课|第二课|@主题|你早上几点起床？
YCT标准教程|第二册|全册12课|第二课|字词认读|Wordwall|https://wordwall.net/resource/97813948
YCT标准教程|第二册|全册12课|第二课|听力练习|Wordwall|https://wordwall.net/resource/99266502
YCT标准教程|第二册|全册12课|第二课|词语练习|Quizlet|https://quizlet.com/ie/1089871572/%E4%BA%8C2%E4%BD%A0%E6%97%A9%E4%B8%8A%E5%87%A0%E7%82%B9%E8%B5%B7%E5%BA%8A-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第三课|@主题|你的铅笔呢？
YCT标准教程|第二册|全册12课|第三课|词语练习|Quizlet|https://quizlet.com/ie/1089833895/3%E4%BD%A0%E7%9A%84%E9%93%85%E7%AC%94%E5%91%A2-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第四课|字词学习|Quizlet|https://quizlet.com/ie/1093129149/%E4%BA%8C4%E4%B9%A6%E5%8C%85%E9%87%8C%E6%9C%89%E4%B8%A4%E6%9C%AC%E4%B9%A6-flash-cards/?i=3vrcho&x=1qqt
YCT标准教程|第二册|全册12课|第四课|字词认读1|Wordwall|https://wordwall.net/resource/99747692
YCT标准教程|第二册|全册12课|第四课|字词认读2|Wordwall|https://wordwall.net/resource/99747535
YCT标准教程|第二册|全册12课|第四课|听力练习|Wordwall|https://wordwall.net/resource/105285459
YCT标准教程|第二册|全册12课|第四课|打字练习|Blooket|https://play.blooket.com/play?hwId=6963dae3731f281a32eb03a1
YCT标准教程|第二册|全册12课|第五课|字词学习|Quizlet|https://quizlet.com/ie/1113758155/%E4%BA%8C5%E4%BD%A0%E4%BC%9A%E4%B8%8D%E4%BC%9A%E5%81%9A%E9%A5%AD-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第五课|综合练习1|Wordwall|https://wordwall.net/resource/103601339
YCT标准教程|第二册|全册12课|第五课|综合练习2|Wordwall|https://wordwall.net/resource/103601522
YCT标准教程|第二册|全册12课|第五课|综合练习3|Wordwall|https://wordwall.net/resource/103601651
YCT标准教程|第二册|全册12课|第五课|综合练习4|Wordwall|https://wordwall.net/resource/103601757
YCT标准教程|第二册|全册12课|第五课|听力练习|Wordwall|https://wordwall.net/resource/105285244
YCT标准教程|第二册|全册12课|第五课|完成句子|Wordwall|https://wordwall.net/resource/105284799
YCT标准教程|第二册|全册12课|第五课|打字练习|Blooket|https://play.blooket.com/play?hwId=6928c849be1e414b536efe43
YCT标准教程|第二册|全册12课|第六课|字词学习|Quizlet|https://quizlet.com/ie/1116635097/%E4%BA%8C6%E5%8C%85%E5%AD%90%E5%A4%9A%E5%B0%91%E9%92%B1%E4%B8%80%E4%B8%AA-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第六课|听力练习|Wordwall|https://wordwall.net/resource/103592091
YCT标准教程|第二册|全册12课|第六课|字词认读|Wordwall|https://wordwall.net/resource/103593282
YCT标准教程|第二册|全册12课|第六课|量词练习（easy）|Wordwall|https://wordwall.net/resource/105284246
YCT标准教程|第二册|全册12课|第六课|量词练习（hard）|Wordwall|https://wordwall.net/resource/105284192
YCT标准教程|第二册|全册12课|第六课|打字练习|Blooket|https://play.blooket.com/play?hwId=693b14650bb4125a6134ba6f
YCT标准教程|第二册|全册12课|第七课|字词学习|Quizlet|https://quizlet.com/ie/1117941606/%E4%BA%8C7%E4%BB%8A%E5%A4%A9%E6%AF%94%E6%98%A8%E5%A4%A9%E7%83%AD-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第七课|字词认读|Wordwall|https://wordwall.net/resource/105284052
YCT标准教程|第二册|全册12课|第七课|听力练习|Wordwall|https://wordwall.net/resource/105285136
YCT标准教程|第二册|全册12课|第七课|打字练习|Blooket|https://play.blooket.com/play?hwId=6969122aacac3acbc395a59b
YCT标准教程|第二册|全册12课|第七课|句子练习|Wordwall|https://wordwall.net/resource/106350954
YCT标准教程|第二册|全册12课|第八课|字词学习|Quizlet|https://quizlet.com/ie/1157638900/%E4%BA%8C8%E9%A9%AC%E4%B8%81%E6%AF%94%E6%88%91%E5%A4%A7%E4%B8%89%E5%B2%81-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第八课|听力练习|Wordwall|https://wordwall.net/resource/106550728
YCT标准教程|第二册|全册12课|第八课|字词理解|Wordwall|https://wordwall.net/resource/106551894
YCT标准教程|第二册|全册12课|第八课|句子练习|Wordwall|https://wordwall.net/resource/106552237
YCT标准教程|第二册|全册12课|第八课|打字练习|Blooket|https://play.blooket.com/play?hwId=69bae9f17df688036f2b7157
YCT标准教程|第二册|全册12课|第九课|字词学习|Quizlet|https://quizlet.com/ie/1149120507/%E4%BA%8C9%E4%BD%A0%E4%BB%8A%E5%A4%A9%E5%81%9A%E4%BB%80%E4%B9%88%E4%BA%86-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第九课|字词理解|Wordwall|https://wordwall.net/resource/108318224
YCT标准教程|第二册|全册12课|第九课|听力练习|Wordwall|https://wordwall.net/resource/108320791
YCT标准教程|第二册|全册12课|第九课|句子练习|Wordwall|https://wordwall.net/resource/108320292
YCT标准教程|第二册|全册12课|第九课|打字练习|Blooket|https://play.blooket.com/play?hwId=69a0920c29bfae7262ed0a2a
YCT标准教程|第二册|全册12课|第十课|字词学习|Quizlet|https://quizlet.com/ie/1160331144/%E4%BA%8C10%E4%BD%A0%E6%80%8E%E4%B9%88%E4%BA%86-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第十课|字词理解|Wordwall|https://wordwall.net/resource/110117722
YCT标准教程|第二册|全册12课|第十课|听力练习|Wordwall|https://wordwall.net/resource/110117471
YCT标准教程|第二册|全册12课|第十课|句子练习|Wordwall|https://wordwall.net/resource/110119247
YCT标准教程|第二册|全册12课|第十课|打字练习|Blooket|https://play.blooket.com/play?hwId=69c409dd82ada3b39c42f2b1
YCT标准教程|第二册|全册12课|第十一课|@主题|我来北京一年了
YCT标准教程|第二册|全册12课|第十一课|字词学习|Quizlet|https://quizlet.com/ie/1167280562/%E4%BA%8C11%E6%88%91%E6%9D%A5%E5%8C%97%E4%BA%AC%E4%B8%80%E5%B9%B4%E4%BA%86-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第二册|全册12课|第十一课|打字练习|Blooket|https://play.blooket.com/play?hwId=69dd14182f017402584899ee
YCT标准教程|第三册|全册12课|第一课|@主题|我三年级
YCT标准教程|第三册|全册12课|第一课|综合练习1|Wordwall|https://wordwall.net/resource/119556738
YCT标准教程|第三册|全册12课|第一课|句子练习|Wordwall|https://wordwall.net/resource/119559728
YCT标准教程|第三册|全册12课|第一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6ab14fed69142c7d6542622a
YCT标准教程|第三册|全册12课|第二课|@主题|你喜欢什么运动
YCT标准教程|第三册|全册12课|第二课|字词学习|Quizlet|https://quizlet.com/ie/1210382110/%E4%B8%892%E4%BD%A0%E5%96%9C%E6%AC%A2%E4%BB%80%E4%B9%88%E8%BF%90%E5%8A%A8-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第三册|全册12课|第二课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mwjij51n
YCT标准教程|第三册|全册12课|第二课|字词理解|Wordwall|https://wordwall.net/resource/124079859
YCT标准教程|第三册|全册12课|第二课|听力练习|Wordwall|https://wordwall.net/resource/124064323
YCT标准教程|第三册|全册12课|第二课|句子练习|Wordwall|https://wordwall.net/resource/119894842
YCT标准教程|第三册|全册12课|第二课|打字练习|Blooket|https://play.blooket.com/play?hwId=6ac76abb4ca49e8577dc7b3e
YCT标准教程|第三册|全册12课|第三课|@主题|我在画画儿呢
YCT标准教程|第三册|全册12课|第三课|字词学习|Quizlet|https://quizlet.com/ie/1210383540/%E4%B8%893%E6%88%91%E5%9C%A8%E7%94%BB%E7%94%BB%E5%84%BF%E5%91%A2-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第三册|全册12课|第三课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mvw9sojw
YCT标准教程|第三册|全册12课|第三课|字词认读|Wordwall|https://wordwall.net/resource/124080409?wwmethod=link&wwref=rcwqxxdxzjwra2p7xv5i
YCT标准教程|第三册|全册12课|第三课|字词理解|Wordwall|https://wordwall.net/resource/126014810?wwmethod=link&wwref=w6yuga3fpddk1917s06b
YCT标准教程|第三册|全册12课|第三课|听力练习|Wordwall|https://wordwall.net/resource/126015296?wwmethod=link&wwref=z2smpz4max37b4ze7el1
YCT标准教程|第三册|全册12课|第三课|句子练习|Wordwall|https://wordwall.net/resource/126015058?wwmethod=link&wwref=huzkw2kofchrlznqwnt7
YCT标准教程|第三册|全册12课|第三课|打字练习|Blooket|https://play.blooket.com/play?hwId=6afb2b4d5850c6f578fcfd26
YCT标准教程|第三册|全册12课|第四课|@主题|喂，您好
YCT标准教程|第三册|全册12课|第四课|字词学习|Quizlet|https://quizlet.com/ie/1210734519/%E4%B8%894%E5%96%82%E6%82%A8%E5%A5%BD-flash-cards/?i=3vrcho&x=1qqt
YCT标准教程|第三册|全册12课|第四课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxlq0wrb
YCT标准教程|第三册|全册12课|第四课|字词理解|Wordwall|https://wordwall.net/resource/126012501?wwmethod=link&wwref=px5ey66tg1857m7hdvj1
YCT标准教程|第三册|全册12课|第四课|听力练习|Wordwall|https://wordwall.net/resource/126013058?wwmethod=link&wwref=heeetv1re3jj5awhh44y
YCT标准教程|第三册|全册12课|第四课|句子练习|Wordwall|https://wordwall.net/resource/126013319?wwmethod=link&wwref=xif7jp3zxqpbwtyzjg9e
YCT标准教程|第三册|全册12课|第四课|打字练习|Blooket|https://play.blooket.com/play?hwId=6afb337ffc79af9bfc4c310c
YCT标准教程|第三册|全册12课|第五课|@主题|再吃几个
YCT标准教程|第三册|全册12课|第五课|字词学习|Quizlet|https://quizlet.com/ie/1210741175/%E4%B8%895%E5%86%8D%E5%90%83%E5%87%A0%E4%B8%AA-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第三册|全册12课|第五课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxm1dsbz
YCT标准教程|第三册|全册12课|第五课|字词理解|Wordwall|https://wordwall.net/resource/119893760
YCT标准教程|第三册|全册12课|第五课|听力练习|Wordwall|https://wordwall.net/resource/119894756
YCT标准教程|第三册|全册12课|第五课|句子练习|Wordwall|https://wordwall.net/resource/119895384
YCT标准教程|第三册|全册12课|第五课|打字练习|Blooket|https://play.blooket.com/play?hwId=6ab6507108787c6fd9dbe82d
YCT标准教程|第三册|全册12课|第六课|@主题|我能自己穿
YCT标准教程|第三册|全册12课|第六课|字词学习|Quizlet|https://quizlet.com/ie/1219200264/%E4%B8%896%E6%88%91%E8%83%BD%E8%87%AA%E5%B7%B1%E7%A9%BF-flash-cards/?i=3vrcho&x=1qqt
YCT标准教程|第三册|全册12课|第六课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxm1gvpk
YCT标准教程|第三册|全册12课|第六课|综合练习1|Wordwall|https://wordwall.net/resource/120871731
YCT标准教程|第三册|全册12课|第六课|综合练习2|Wordwall|https://wordwall.net/resource/120872654
YCT标准教程|第三册|全册12课|第六课|听力练习|Wordwall|https://wordwall.net/resource/120872982
YCT标准教程|第三册|全册12课|第六课|句子练习|Wordwall|https://wordwall.net/resource/120874969
YCT标准教程|第三册|全册12课|第六课|打字练习|Blooket|https://play.blooket.com/play?hwId=6ac682d50a6e7b12c23db464
YCT标准教程|第三册|全册12课|第七课|@主题|生日快乐
YCT标准教程|第三册|全册12课|第七课|字词学习|Quizlet|https://quizlet.com/ie/1228790181/%E4%B8%897%E7%94%9F%E6%97%A5%E5%BF%AB%E4%B9%90-flash-cards/?i=3vrcho&x=1qqt
YCT标准教程|第三册|全册12课|第七课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?room=QPDSY
YCT标准教程|第三册|全册12课|第七课|字词理解|Wordwall|https://wordwall.net/resource/122740195
YCT标准教程|第三册|全册12课|第七课|听力练习|Wordwall|https://wordwall.net/resource/122739924
YCT标准教程|第三册|全册12课|第七课|句子练习|Wordwall|https://wordwall.net/resource/122753982
YCT标准教程|第三册|全册12课|第七课|打字练习|Blooket|https://play.blooket.com/play?hwId=6ae611a32412fb3b434daa88
YCT标准教程|第三册|全册12课|第八课|@主题|下雪了
YCT标准教程|第三册|全册12课|第八课|字词学习|Quizlet|https://quizlet.com/ie/1239715500/%E4%B8%898%E4%B8%8B%E9%9B%AA%E4%BA%86-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第三册|全册12课|第八课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxm1q4zb
YCT标准教程|第三册|全册12课|第八课|字词理解|其他|https://mandarintreehub.com/play/enMGrrB
YCT标准教程|第三册|全册12课|第八课|听力练习|Wordwall|https://wordwall.net/resource/126418055?wwmethod=link&wwref=h2htn9min503845day92
YCT标准教程|第三册|全册12课|第八课|句子练习|Wordwall|https://wordwall.net/resource/126418721?wwmethod=link&wwref=75hbsnn4y2p1jqwpwd0z
YCT标准教程|第三册|全册12课|第八课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b201d14b3d321d791b69c3a
YCT标准教程|第三册|全册12课|第九课|@主题|笑一笑
YCT标准教程|第三册|全册12课|第九课|字词学习|Quizlet|https://quizlet.com/ie/1239721782/%E4%B8%899%E7%AC%91%E4%B8%80%E7%AC%91-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第三册|全册12课|第九课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxm1r960
YCT标准教程|第三册|全册12课|第九课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b28465a84fd25b4b93be90a
YCT标准教程|第三册|全册12课|第十课|@主题|谁跑得快
YCT标准教程|第三册|全册12课|第十课|字词学习|Quizlet|https://quizlet.com/ie/1240163159/%E4%B8%8910%E8%B0%81%E8%B7%91%E5%BE%97%E5%BF%AB-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第三册|全册12课|第十课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxgcqk5e
YCT标准教程|第三册|全册12课|第十课|听力练习|Wordwall|https://wordwall.net/resource/125782907?wwmethod=link&wwref=tebxqqefu7qokka0b2de
YCT标准教程|第三册|全册12课|第十课|得的练习|Wordwall|https://wordwall.net/resource/126303528?wwmethod=link&wwref=pm7oopwv2j9s5zkzvbnt
YCT标准教程|第三册|全册12课|第十课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b284770b85b4b3bbc6fa86b
YCT标准教程|第三册|全册12课|第十一课|@主题|妈妈把糖给了弟弟
YCT标准教程|第三册|全册12课|第十一课|字词学习|Quizlet|https://quizlet.com/ie/1240175967/%E4%B8%8911%E5%A6%88%E5%A6%88%E6%8A%8A%E7%B3%96%E7%BB%99%E5%BC%9F%E5%BC%9F%E4%BA%86-%E8%8B%B1%E8%AF%AD-flash-cards/?i=3vrcho&x=1jqt
YCT标准教程|第三册|全册12课|第十一课|汉字拼拼|其他|https://hanzi-radical-game.app.workbuddy.host/practice.html?set=cs_mxgcmzar
YCT标准教程|第三册|全册12课|第十一课|打字练习|Blooket|https://play.blooket.com/play?hwId=6b2849039fe6608b6de93555

// ---------------------------------------------------------
// 幼儿汉语（26 条）
// ---------------------------------------------------------
幼儿汉语|第二册|全册10课|一|字词认读|Wordwall|https://wordwall.net/resource/81477553
幼儿汉语|第二册|全册10课|一|听力练习|Wordwall|https://wordwall.net/resource/97731750
幼儿汉语|第二册|全册10课|二|听力训练|Wordwall|https://wordwall.net/resource/81952033
幼儿汉语|第二册|全册10课|二|字词理解|Wordwall|https://wordwall.net/resource/81951745
幼儿汉语|第二册|全册10课|三|字词认读|Wordwall|https://wordwall.net/resource/82095839
幼儿汉语|第二册|全册10课|三|听力练习|Wordwall|https://wordwall.net/resource/99173199
幼儿汉语|第二册|全册10课|三|字词理解|Wordwall|https://wordwall.net/resource/99173572
幼儿汉语|第二册|全册10课|四|句子练习|Wordwall|https://wordwall.net/resource/83337036
幼儿汉语|第二册|全册10课|四|字词练习|Wordwall|https://wordwall.net/resource/83336767
幼儿汉语|第二册|全册10课|五|字词认读|Wordwall|https://wordwall.net/resource/83743039
幼儿汉语|第二册|全册10课|五|听力练习|Wordwall|https://wordwall.net/resource/85484951
幼儿汉语|第二册|全册10课|六|字词学习|Quizlet|https://quizlet.com/ie/1116610272/%E4%BA%8C6%E4%BD%A0%E5%8E%BB%E5%93%AA%E9%87%8C-flash-cards/?i=3vrcho&x=1jqt
幼儿汉语|第二册|全册10课|六|听力练习|Wordwall|https://wordwall.net/resource/85485909
幼儿汉语|第二册|全册10课|六|字词理解|Wordwall|https://wordwall.net/resource/86438814
幼儿汉语|第二册|全册10课|六|打字练习|Blooket|https://play.blooket.com/play?hwId=69306bce5e511736b83f6065
幼儿汉语|第二册|全册10课|七|字词理解|Wordwall|https://wordwall.net/resource/86440206
幼儿汉语|第二册|全册10课|七|听力训练|Wordwall|https://wordwall.net/resource/86443069
幼儿汉语|第二册|全册10课|八|数字读音|Wordwall|https://wordwall.net/resource/86716150
幼儿汉语|第二册|全册10课|八|数字理解|Wordwall|https://wordwall.net/resource/86716096
幼儿汉语|第二册|全册10课|八|字词理解|Wordwall|https://wordwall.net/resource/86716532
幼儿汉语|第二册|全册10课|九|字词理解|Wordwall|https://wordwall.net/resource/87302648
幼儿汉语|第二册|全册10课|九|听力练习|Wordwall|https://wordwall.net/resource/87302795
幼儿汉语|第二册|全册10课|十|听力练习|Wordwall|https://wordwall.net/resource/87854600
幼儿汉语|第二册|全册10课|十|听力练习2|Wordwall|https://wordwall.net/resource/87854656
幼儿汉语|第二册|全册10课|十|字词理解|Wordwall|https://wordwall.net/resource/87855317
幼儿汉语|第二册|全册10课|十|句子总复习|Wordwall|https://wordwall.net/resource/88415263


/* ============================================================
   ★★★  新链接加在下面这一行下面就行  ★★★
   （直接在下面另起一行粘贴，例如：）

   YCT标准教程|第二册|全册12课|第八课|听力练习3|Wordwall|https://wordwall.net/resource/12345678

   ============================================================ */


`;
