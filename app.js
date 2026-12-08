// ============================================================
// 上下五千年 - 儒释道·中外思想家·文学家百科  app.js
// ============================================================

(function () {
    "use strict";

    // ===================== 完整数据 =====================
    // works 字段: name, url (主链接), urls (多个在线阅读源数组 [{label,url}])
    // annotation: 可选, 著作注释说明
    const PHILOSOPHERS = [

        // ================================================================
        //                  儒家经典著作（独立条目）
        // ================================================================
        { name:"《论语》", school:"儒家经典", era:"春秋战国", bio:"儒家经典之首，记录孔子及其弟子言行的语录体著作。共20篇，由孔子弟子及再传弟子编撰。是研究孔子思想最可靠的文献，被列入\"四书\"之首。", thought:"以\"仁\"为核心，涵盖政治、教育、伦理、修身等方面。\"学而时习之\"、\"己所不欲勿施于人\"等名句流传千古。", annotation:"作者：孔子弟子及再传弟子编撰。全书约1.6万字，分学而、为政、八佾等20篇。朱熹将其列入\"四书\"，历代注疏极多，最重要的有何晏《论语集解》、朱熹《论语集注》、刘宝楠《论语正义》。", works:[{name:"《论语》全文",url:"https://ctext.org/analects/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/analects/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%AB%96%E8%AA%9E"},{label:"国学网",url:"https://www.guoxue.com/?book=lunyu"}]}] },
        { name:"《孟子》", school:"儒家经典", era:"战国", bio:"\"四书\"之一，记录孟子及其弟子言行的著作，共7篇14卷。阐述了孟子的政治思想、哲学思想和教育思想。", thought:"核心为\"性善论\"与\"仁政\"学说。\"民为贵，社稷次之，君为轻\"开创民本思想先河。", annotation:"作者：孟子及其弟子万章、公孙丑等编撰。东汉赵岐注《孟子章句》，朱熹《孟子集注》为最通行注本。全书约35000字。", works:[{name:"《孟子》全文",url:"https://ctext.org/mengzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/mengzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90"},{label:"国学网",url:"https://www.guoxue.com/?book=mengzi"}]}] },
        { name:"《大学》", school:"儒家经典", era:"战国-西汉", bio:"\"四书\"之一，原为《礼记》第42篇，南宋朱熹将其独立出来。全文仅1753字，却是儒家\"内圣外王\"思想的纲领。", thought:"提出\"三纲领\"（明明德、亲民、止于至善）和\"八条目\"（格物、致知、诚意、正心、修身、齐家、治国、平天下）。", annotation:"传为曾子所作。朱熹作《大学章句》将其分为经一章、传十章。王阳明则反对朱熹改本，主张用古本《大学》。", works:[{name:"《大学》全文",url:"https://ctext.org/da-xue/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/da-xue/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%A7%E5%AD%B8"},{label:"国学网",url:"https://www.guoxue.com/?book=daxue"}]}] },
        { name:"《中庸》", school:"儒家经典", era:"战国", bio:"\"四书\"之一，原为《礼记》第31篇。传为孔子之孙子思所作。阐述儒家\"中庸\"哲学的核心经典。", thought:"\"中也者，天下之大本也；和也者，天下之达道也。\"提出\"诚\"为天之道的本体论。", annotation:"传为子思所作。朱熹作《中庸章句》。全文约3500字。\"天命之谓性，率性之谓道，修道之谓教\"为开篇名句。", works:[{name:"《中庸》全文",url:"https://ctext.org/zhong-yong/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhong-yong/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%B8%AD%E5%BA%B8"},{label:"国学网",url:"https://www.guoxue.com/?book=zhongyong"}]}] },
        { name:"《周易》", school:"儒家经典", era:"西周-战国", bio:"\"群经之首\"、\"大道之源\"。包括《经》（卦辞、爻辞）和《传》（十翼）两部分。是中国最古老的哲学经典。", thought:"以阴阳变化阐释宇宙万物运行规律。\"一阴一阳之谓道\"。天人合一、变易恒常的哲学。", annotation:"《经》传为伏羲画卦、周文王演卦、周公作爻辞；《传》（十翼）传为孔子所作。历代注疏极多：王弼《周易注》、孔颖达《周易正义》、朱熹《周易本义》。", works:[{name:"《周易》全文",url:"https://ctext.org/book-of-changes/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/book-of-changes/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%91%A8%E6%98%93"},{label:"国学网",url:"https://www.guoxue.com/?book=zhouyi"}]}] },
        { name:"《尚书》", school:"儒家经典", era:"先秦", bio:"\"五经\"之一，中国最早的历史文献汇编。记录上古尧舜至秦穆公时期的政治文献。又名《书经》。", thought:"\"民惟邦本，本固邦宁\"的民本思想。记录古代治国理政的经验和教训。", annotation:"传为孔子编订。今文《尚书》28篇，古文《尚书》25篇（真伪有争议）。孔颖达《尚书正义》、蔡沈《书集传》为重要注本。", works:[{name:"《尚书》全文",url:"https://ctext.org/shang-shu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shang-shu/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%B0%9A%E6%9B%B8"},{label:"国学网",url:"https://www.guoxue.com/?book=shangshu"}]}] },
        { name:"《诗经》", school:"儒家经典", era:"西周-春秋", bio:"中国最早的诗歌总集，\"五经\"之一。收录西周初至春秋中叶约500年间的诗歌305篇，分风、雅、颂三部分。", thought:"\"诗三百，一言以蔽之，曰思无邪。\"赋、比、兴的艺术手法，奠定中国现实主义文学传统。", annotation:"传为孔子删定。毛亨、毛苌传《毛诗》为今存最早注本。郑玄《毛诗笺》、孔颖达《毛诗正义》、朱熹《诗集传》为重要注疏。", works:[{name:"《诗经》全文",url:"https://ctext.org/book-of-poetry/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/book-of-poetry/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%A9%A9%E7%B6%93"},{label:"国学网",url:"https://www.guoxue.com/?book=shijing"}]}] },
        { name:"《礼记》", school:"儒家经典", era:"战国-西汉", bio:"\"五经\"之一，儒家重要经典。由西汉戴圣编撰，共49篇。系统记录先秦儒家的礼制思想和社会伦理规范。", thought:"\"礼者，天地之序也。\"详述冠婚丧祭等礼仪制度背后的哲学原理与道德意义。", annotation:"西汉戴圣编，又称《小戴礼记》。郑玄注、孔颖达《礼记正义》为重要注疏。其中《大学》《中庸》被朱熹抽出列入四书。", works:[{name:"《礼记》全文",url:"https://ctext.org/liji/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/liji/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%A6%AE%E8%A8%98"},{label:"国学网",url:"https://www.guoxue.com/?book=liji"}]}] },
        { name:"《春秋左传》", school:"儒家经典", era:"春秋战国", bio:"\"春秋三传\"之一，是中国第一部详细记事的编年体史书。记录鲁隐公元年至鲁哀公二十七年间的历史。", thought:"\"君子以信为本\"，强调名分大义、华夷之辨。以历史事实诠释《春秋》微言大义。", annotation:"传为左丘明所作。杜预注《春秋经传集解》为通行注本。孔颖达《春秋左传正义》。全书约18万字，是先秦散文的典范。", works:[{name:"《春秋左传》全文",url:"https://ctext.org/chun-qiu-zuo-zhuan/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/chun-qiu-zuo-zhuan/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%B7%A6%E6%B0%8F%E5%82%B3"},{label:"国学网",url:"https://www.guoxue.com/?book=zuozhuan"}]}] },
        { name:"《孝经》", school:"儒家经典", era:"先秦", bio:"儒家阐述孝道的专著，共18章。以孔子与曾子的问答形式，阐述孝道是一切德行的根本。", thought:"\"夫孝，德之本也，教之所由生也。\"将孝道分为天子之孝、诸侯之孝、士之孝等层次。", annotation:"传为曾子或其弟子所作。唐玄宗注《孝经》，邢昺《孝经正义》。今文本18章、古文本22章。", works:[{name:"《孝经》全文",url:"https://ctext.org/xiao-jing/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/xiao-jing/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%AD%9D%E7%B6%93"},{label:"国学网",url:"https://www.guoxue.com/?book=xiaojing"}]}] },
        { name:"《尔雅》", school:"儒家经典", era:"战国-西汉", bio:"中国最早的训诂学著作，也是最早的词典。被列入\"十三经\"。共19篇，收录2091个词条，分类释义。", thought:"以类相从的分类方法，是中国古代百科全书式的词典。对了解古代名物制度至关重要。", annotation:"作者不详，相传为周公所作，经后人增补。郭璞注《尔雅》最为通行，邢昺《尔雅疏》。", works:[{name:"《尔雅》全文",url:"https://ctext.org/er-ya/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/er-ya/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%88%BE%E9%9B%85"}]}] },
        { name:"《周礼》", school:"儒家经典", era:"战国-西汉", bio:"又名《周官》，\"三礼\"之一。记述西周官制和战国时期各国制度，分天官、地官、春官、夏官、秋官、冬官六篇。", thought:"以六官体系构建理想国家治理模式，涵盖行政、教育、礼仪、军事、司法、工艺等全面制度设计。", annotation:"传为周公所作，实为战国时期儒生整理编纂。郑玄注、贾公彦疏为通行注本。", works:[{name:"《周礼》全文",url:"https://ctext.org/rites-of-zhou/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/rites-of-zhou/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%91%A8%E7%A6%AE"}]}] },
        { name:"《仪礼》", school:"儒家经典", era:"先秦", bio:"\"三礼\"之一，又称《士礼》。详细记载先秦贵族的冠、婚、丧、祭、射、朝、聘等礼仪，共17篇。", thought:"是先秦礼仪制度的具体操作手册，对理解古代社会等级制度和礼仪文化至关重要。", annotation:"传为周公制定，孔子编订。郑玄注、贾公彦《仪礼疏》为通行注本。", works:[{name:"《仪礼》全文",url:"https://ctext.org/yi-li/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/yi-li/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%84%80%E7%A6%AE"}]}] },
        { name:"《春秋公羊传》", school:"儒家经典", era:"战国-西汉", bio:"\"春秋三传\"之一，以问答体阐释《春秋》微言大义，侧重政治理论和历史哲学解读。", thought:"\"大一统\"思想的理论来源。\"三世说\"（据乱世、升平世、太平世）、\"张三世\"、\"通三统\"的历史演进观。", annotation:"传为战国公羊高口授，西汉公羊寿与胡毋生编写。何休《春秋公羊解诂》为通行注本。", works:[{name:"《春秋公羊传》全文",url:"https://ctext.org/gongyang-zhuan/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/gongyang-zhuan/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%85%AC%E7%BE%8A%E5%82%B3"}]}] },
        { name:"《春秋穀梁传》", school:"儒家经典", era:"战国-西汉", bio:"\"春秋三传\"之一，以简洁语言阐释《春秋》义理，注重礼义道德层面的解读。", thought:"强调名分礼义，注重是非褒贬。对人伦道德、君臣之义阐发较多。", annotation:"传为战国穀梁赤所作。范宁注、杨士勋疏为通行注本。", works:[{name:"《春秋穀梁传》全文",url:"https://ctext.org/guliang-zhuan/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/guliang-zhuan/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E7%A9%80%E6%A2%81%E5%82%B3"}]}] },

        // ================================================================
        //                  佛教经典著作
        // ================================================================
        { name:"《金刚经》", school:"佛教经典", era:"约公元前5世纪（成书）", bio:"全称《金刚般若波罗蜜经》，大乘佛教般若系最重要经典之一。以佛陀与须菩提的对话，阐述\"空\"的智慧。禅宗六祖慧能因闻此经而开悟。", thought:"\"凡所有相，皆是虚妄。若见诸相非相，即见如来。\"\"应无所住而生其心\"——破除一切执著。", annotation:"印度原典为梵文，鸠摩罗什译本最为通行（后秦，约402年）。另有菩提流支、真谛、玄奘、义净等五个汉译本。全经约5000字。", works:[{name:"《金刚经》全文",url:"https://cbetaonline.dila.edu.tw/T0235_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0235_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%87%91%E5%89%9B%E8%88%AC%E8%8B%A5%E6%B3%A2%E7%BE%85%E8%9C%9C%E7%B6%93"},{label:"佛学辞典",url:"https://www.buddhism-dict.net/"}]}] },
        { name:"《心经》", school:"佛教经典", era:"约公元前5世纪", bio:"全称《般若波罗蜜多心经》，佛教最短的经典之一，仅260字（玄奘译本），却被视为般若经典的精髓。是佛教徒日常持诵最多的经典。", thought:"\"色不异空，空不异色，色即是空，空即是色。\"\"揭谛揭谛，波罗揭谛。\"高度浓缩般若空观。", annotation:"最通行为玄奘译本（649年），仅260字。另有鸠摩罗什译本等。历代注疏极多，唐窥基《心经幽赞》、明智旭《心经略疏》等。", works:[{name:"《心经》全文",url:"https://cbetaonline.dila.edu.tw/T0251_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0251_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%88%AC%E8%8B%A5%E6%B3%A2%E7%BE%85%E8%9C%9C%E5%A4%9A%E5%BF%83%E7%B6%93"},{label:"佛光大辞典",url:"https://www.fgs.org.tw/"}]}] },
        { name:"《法华经》", school:"佛教经典", era:"约公元1世纪", bio:"全称《妙法莲华经》，大乘佛教最重要经典之一，共28品。天台宗以此经为根本经典。\"诸经之王\"。", thought:"\"唯有一乘法，无二亦无三。\"会三归一——声闻、缘觉、菩萨三乘最终统一为佛乘。\"开权显实，发迹显本。\"", annotation:"鸠摩罗什译本（406年）最为通行，共7卷28品。另有竺法护译《正法华经》、阇那崛多等译《添品妙法莲华经》。天台智者大师《法华玄义》《法华文句》为重要注疏。", works:[{name:"《法华经》全文",url:"https://cbetaonline.dila.edu.tw/T0262_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0262_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A6%99%E6%B3%95%E8%93%AE%E8%8F%AF%E7%B6%93"},{label:"佛学辞典",url:"https://www.buddhism-dict.net/"}]}] },
        { name:"《华严经》", school:"佛教经典", era:"约公元2-4世纪", bio:"全称《大方广佛华严经》，大乘佛教华严宗根本经典。\"经中之王\"，描述佛陀证悟后的境界。", thought:"\"一即一切，一切即一\"的圆融无碍思想。\"法界缘起\"——万法互相融摄，重重无尽。", annotation:"主要有三个汉译本：东晋佛驮跋陀罗译60卷本、唐实叉难陀译80卷本（最通行）、唐般若译40卷本。华严宗\"五祖\"法藏《华严经探玄记》为重要注疏。", works:[{name:"《华严经》全文",url:"https://cbetaonline.dila.edu.tw/T0279_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0279_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%A7%E6%96%B9%E5%BB%A3%E4%BD%9B%E8%8F%AF%E5%9A%B4%E7%B6%93"},{label:"佛光大辞典",url:"https://www.fgs.org.tw/"}]}] },
        { name:"《楞严经》", school:"佛教经典", era:"约公元7世纪译出", bio:"全称《大佛顶如来密因修证了义诸菩萨万行首楞严经》，共10卷。详述修行证果的方法与次第。禅宗极为重视。", thought:"\"一切众生从无始来，生死相续，皆由不知常住真心。\"详述五十阴魔，为修行者辨别正邪的指南。", annotation:"唐般剌蜜帝译（705年），房融笔受。历代注疏极多，明交光《楞严经正脉疏》、近代圆瑛法师《楞严经讲义》。有学者对其来源存疑。", works:[{name:"《楞严经》全文",url:"https://cbetaonline.dila.edu.tw/T0945_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0945_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%A5%9E%E5%9A%B4%E7%B6%93"},{label:"佛学辞典",url:"https://www.buddhism-dict.net/"}]}] },
        { name:"《阿弥陀经》", school:"佛教经典", era:"约公元前5世纪", bio:"净土宗三经之一。佛陀不请自说，向舍利弗描述西方极乐世界的庄严和阿弥陀佛的功德。全经约1800字。", thought:"\"执持名号，若一日……若七日，一心不乱。\"以念佛法门求生极乐净土。\"信、愿、行\"三资粮。", annotation:"鸠摩罗什译本最通行。另有玄奘译《称赞净土佛摄受经》。莲池大师《阿弥陀经疏钞》、蕅益大师《弥陀要解》为最重要注疏。", works:[{name:"《阿弥陀经》全文",url:"https://cbetaonline.dila.edu.tw/T0366_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0366_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%BD%9B%E8%AA%AA%E9%98%BF%E5%BD%8C%E9%99%80%E7%B6%93"},{label:"净土宗",url:"https://www.purelandbuddhism.org/"}]}] },
        { name:"《维摩诘经》", school:"佛教经典", era:"约公元1世纪", bio:"全称《维摩诘所说经》，以在家居士维摩诘为主角。展示大乘佛教\"不二法门\"和在家修行的境界。", thought:"\"不可思议解脱法门\"。\"以一默然\"示不二法门——超越一切言说对立。居士亦可证大乘果位。", annotation:"鸠摩罗什译本（406年）最通行，共3卷14品。另有支谦、玄奘译本。僧肇《维摩经注》为重要注疏。", works:[{name:"《维摩诘经》全文",url:"https://cbetaonline.dila.edu.tw/T0475_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0475_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%B6%AD%E6%91%A9%E8%A9%B0%E6%89%80%E8%AA%AA%E7%B6%93"},{label:"佛学辞典",url:"https://www.buddhism-dict.net/"}]}] },
        { name:"《六祖坛经》", school:"佛教经典", era:"唐代（约8世纪）", bio:"中国禅宗六祖慧能大师的法语。唯一被称为\"经\"的中国佛教著作。记录慧能的生平事迹和禅法教导。", thought:"\"菩提本无树，明镜亦非台。本来无一物，何处惹尘埃。\"顿悟法门，见性成佛。", annotation:"作者：慧能大师口述，弟子法海集录。现存多种版本：敦煌本、惠昕本、契嵩本、宗宝本（最通行）。", works:[{name:"《六祖坛经》全文",url:"https://cbetaonline.dila.edu.tw/T2008_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T2008_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%85%AD%E7%A5%96%E5%A3%87%E7%B6%93"},{label:"佛光大辞典",url:"https://www.fgs.org.tw/"}]}] },
        { name:"《地藏经》", school:"佛教经典", era:"约公元7世纪译出", bio:"全称《地藏菩萨本愿经》，讲述地藏菩萨\"地狱不空，誓不成佛\"的大悲愿力。被称为\"佛门孝经\"。", thought:"\"众生度尽，方证菩提；地狱未空，誓不成佛。\"以孝亲为根本，发大悲愿救度一切众生。", annotation:"唐实叉难陀译，共3卷13品。与《盂兰盆经》同为佛教报恩孝亲的重要经典。", works:[{name:"《地藏经》全文",url:"https://cbetaonline.dila.edu.tw/T0412_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0412_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%9C%B0%E8%97%8F%E8%8F%A9%E8%96%A9%E6%9C%AC%E9%A1%98%E7%B6%93"},{label:"佛学辞典",url:"https://www.buddhism-dict.net/"}]}] },
        { name:"《圆觉经》", school:"佛教经典", era:"唐代译出", bio:"全称《大方广圆觉修多罗了义经》。佛陀为十二位大菩萨宣说圆觉妙理和修行方法。华严宗和禅宗重视此经。", thought:"\"一切众生本来成佛\"——众生本具圆满觉性，只因无明遮障而不自知。三种修行方法：奢摩他、三摩钵提、禅那。", annotation:"唐佛陀多罗译，共1卷12章。宗密《圆觉经大疏》《圆觉经大疏钞》为最重要注疏。", works:[{name:"《圆觉经》全文",url:"https://cbetaonline.dila.edu.tw/T0842_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0842_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%9C%93%E8%A6%BA%E7%B6%93"},{label:"佛学辞典",url:"https://www.buddhism-dict.net/"}]}] },
        { name:"《楞伽经》", school:"佛教经典", era:"约公元4世纪", bio:"全称《楞伽阿跋多罗宝经》，大乘佛教唯识学和禅宗的重要经典。达摩祖师传法时以此经印心。", thought:"\"三界唯心，万法唯识\"。阐述如来藏思想和五法、三自性、八识、二无我等核心教义。", annotation:"有三个汉译本：刘宋求那跋陀罗译4卷本（最受禅宗推崇）、北魏菩提流支译10卷本、唐实叉难陀译7卷本。", works:[{name:"《楞伽经》全文",url:"https://cbetaonline.dila.edu.tw/T0670_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0670_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%A5%9E%E4%BC%BD%E7%B6%93"},{label:"佛学辞典",url:"https://www.buddhism-dict.net/"}]}] },
        { name:"《大般涅槃经》", school:"佛教经典", era:"约公元2-4世纪", bio:"大乘佛教涅槃系重要经典，共40卷。阐述佛性常住、一切众生悉有佛性的重要思想。", thought:"\"一切众生悉有佛性\"。佛性常住不变，涅槃具有常、乐、我、净四德。一阐提人亦可成佛。", annotation:"北凉昙无谶译40卷本为通行本。涅槃宗以此经为根本经典。对中国佛教佛性论影响深远。", works:[{name:"《大般涅槃经》全文",url:"https://cbetaonline.dila.edu.tw/T0374_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0374_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%A7%E8%88%AC%E6%B6%85%E6%A7%83%E7%B6%93"}]}] },
        { name:"《药师经》", school:"佛教经典", era:"约公元4世纪", bio:"全称《药师琉璃光如来本愿功德经》，讲述东方净琉璃世界药师佛的十二大愿和度化众生的功德。", thought:"药师佛十二大愿以消灾延寿、拔除众苦为核心。\"现世安乐\"的入世精神与净土信仰结合。", annotation:"玄奘译本最为通行。另有帛尸梨蜜多罗、达摩笈多、义净等译本。", works:[{name:"《药师经》全文",url:"https://cbetaonline.dila.edu.tw/T0450_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0450_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%97%A5%E5%B8%AB%E7%90%89%E7%92%83%E5%85%89%E5%A6%82%E4%BE%86%E6%9C%AC%E9%A1%98%E5%8A%9F%E5%BE%B7%E7%B6%93"}]}] },
        { name:"《无量寿经》", school:"佛教经典", era:"约公元前1世纪", bio:"净土宗三经之一，详述阿弥陀佛在因地（法藏比丘）所发四十八大愿及西方极乐世界的庄严。", thought:"四十八愿中第十八愿\"十念必生\"为净土宗核心：至心信乐，愿生彼国，乃至十念，必得往生。", annotation:"共有12种汉译本（\"五存七缺\"），以曹魏康僧铠译本最为通行。", works:[{name:"《无量寿经》全文",url:"https://cbetaonline.dila.edu.tw/T0360_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0360_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%84%A1%E9%87%8F%E5%A3%BD%E7%B6%93"}]}] },
        { name:"《观无量寿经》", school:"佛教经典", era:"约公元前1世纪", bio:"净土宗三经之一，又称《观经》。通过十六种观想方法，引导修行者观想西方极乐世界和阿弥陀佛。", thought:"十六观法，从日想观至杂想观层层递进。善导大师据此提出\"凡夫入报\"说。", annotation:"刘宋畺良耶舍译。善导大师《观经四帖疏》为最重要注疏，确立净土宗\"他力本愿\"思想。", works:[{name:"《观无量寿经》全文",url:"https://cbetaonline.dila.edu.tw/T0365_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0365_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%A7%80%E7%84%A1%E9%87%8F%E5%A3%BD%E4%BD%9B%E7%B6%93"}]}] },
        { name:"《四十二章经》", school:"佛教经典", era:"东汉（约67年）", bio:"相传为中国第一部汉译佛经，由迦叶摩腾、竺法兰译。以简短经文阐述佛教基本教义，共42章。", thought:"简明扼要地阐述出家修行的要义：断欲去爱、施与持戒、清净修道。", annotation:"汉明帝永平十年（67年）白马寺译出。是佛教传入中国的标志性经典。", works:[{name:"《四十二章经》全文",url:"https://cbetaonline.dila.edu.tw/T0784_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0784_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%9B%9B%E5%8D%81%E4%BA%8C%E7%AB%A0%E7%B6%93"}]}] },
        { name:"《佛遗教经》", school:"佛教经典", era:"后秦（约5世纪）", bio:"又称《佛垂般涅槃略说教诫经》，记录佛陀临入涅槃前最后的教诲。以戒为师的遗训。", thought:"\"汝等比丘，于我灭后，当尊重珍敬波罗提木叉（戒律），如暗遇明，贫人得宝。\"以戒律为修行根本。", annotation:"鸠摩罗什译。全经约2500字。是佛教徒日常课诵的重要经典。", works:[{name:"《佛遗教经》全文",url:"https://cbetaonline.dila.edu.tw/T0389_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T0389_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%BD%9B%E9%81%BA%E6%95%99%E7%B6%93"}]}] },
        { name:"《中论》", school:"佛教经典", era:"约公元2世纪", bio:"龙树菩萨所造，大乘佛教中观学派的根本论典。以\"八不中道\"破斥一切戏论，阐明缘起性空。", thought:"\"众因缘生法，我说即是空，亦为是假名，亦是中道义。\"以空、假、中三谛统摄一切佛法。", annotation:"龙树造，青目释，鸠摩罗什译。共4卷27品。三论宗以此为根本论典之一。", works:[{name:"《中论》全文",url:"https://cbetaonline.dila.edu.tw/T1564_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1564_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%B8%AD%E8%AB%96"}]}] },
        { name:"《大智度论》", school:"佛教经典", era:"约公元2世纪", bio:"龙树菩萨所造，注释《大品般若经》的百科全书式论典，共100卷。被称为\"佛教百科全书\"。", thought:"系统阐述般若空观、菩萨道修行的六度万行，以及大乘佛教的核心教义体系。", annotation:"鸠摩罗什译，共100卷。是现存篇幅最大的印度佛教论书。", works:[{name:"《大智度论》全文",url:"https://cbetaonline.dila.edu.tw/T1509_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1509_001"}]}] },
        { name:"《瑜伽师地论》", school:"佛教经典", era:"约公元4世纪", bio:"弥勒菩萨说，无著菩萨记。大乘佛教唯识学派最重要的论典，共100卷。系统阐述瑜伽行者修行的十七地。", thought:"以\"五位百法\"分析一切法。阐述从凡夫到成佛的修行阶位和方法。三自性（遍计所执性、依他起性、圆成实性）的唯识理论。", annotation:"唐玄奘译，共100卷。是法相唯识宗的根本论典。窥基《瑜伽师地论略纂》为重要注疏。", works:[{name:"《瑜伽师地论》全文",url:"https://cbetaonline.dila.edu.tw/T1579_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1579_001"}]}] },

        // ================================================================
        //                  道教经典著作
        // ================================================================
        { name:"《道德经》", school:"道教经典", era:"春秋（约前6世纪）", bio:"道家和道教最根本的经典，共81章，约5000字。分上篇《道经》37章、下篇《德经》44章。被誉为\"万经之王\"。", thought:"\"道可道，非常道。\"\"道生一，一生二，二生三，三生万物。\"\"上善若水\"、\"无为而治\"。", annotation:"作者：老子（李耳）。河上公注本、王弼注本为最通行古注。1973年长沙马王堆帛书本和1993年郭店楚简本的出土，为研究提供了新材料。", works:[{name:"《道德经》全文",url:"https://ctext.org/dao-de-jing/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/dao-de-jing/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%81%93%E5%BE%B7%E7%B6%93"},{label:"国学网",url:"https://www.guoxue.com/?book=laozi"}]}] },
        { name:"《庄子》（南华经）", school:"道教经典", era:"战国（约前4世纪）", bio:"道家重要经典，被道教尊为《南华真经》。分内篇7、外篇15、杂篇11，共33篇。以寓言、比喻阐述哲理。", thought:"\"逍遥游\"追求精神绝对自由。\"齐物论\"消解一切对立。\"庖丁解牛\"顺应自然规律。", annotation:"内篇为庄子自作，外篇杂篇或有弟子及后学掺入。郭象注、成玄英疏为通行注本。全书约6.5万字。", works:[{name:"《庄子》全文",url:"https://ctext.org/zhuangzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhuangzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%8E%8A%E5%AD%90"},{label:"国学网",url:"https://www.guoxue.com/?book=zhuangzi"}]}] },
        { name:"《列子》（冲虚真经）", school:"道教经典", era:"战国-魏晋", bio:"道教四大真经之一，又名《冲虚真经》。分8篇，以寓言故事阐述道家哲理。\"愚公移山\"\"杞人忧天\"等寓言出自此书。", thought:"\"天地自生，万物自化\"的自然观。\"至人无己\"的修养论。\"贵虚\"思想。", annotation:"传为列御寇所作，今本多认为是魏晋人伪托整理。张湛注为通行注本。唐封\"冲虚真人\"，书封《冲虚真经》。", works:[{name:"《列子》全文",url:"https://ctext.org/liezi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/liezi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%88%97%E5%AD%90"},{label:"国学网",url:"https://www.guoxue.com/?book=liezi"}]}] },
        { name:"《文子》（通玄真经）", school:"道教经典", era:"战国-西汉", bio:"道教四大真经之一，又名《通玄真经》。传为老子弟子文子所作，阐述道家治国养身之术。", thought:"继承老子\"道\"与\"德\"思想，融合黄老道家的治国理念。\"以道治天下\"的政治主张。", annotation:"传为老子弟子辛计然（文子）所作。1973年河北定州八角廊出土竹简本，证明先秦确有此书。唐封《通玄真经》。", works:[{name:"《文子》全文",url:"https://ctext.org/wenzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wenzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%96%87%E5%AD%90"}]}] },
        { name:"《周易参同契》", school:"道教经典", era:"东汉", bio:"被称为\"万古丹经王\"，是中国古代炼丹术最早的理论著作。以《周易》理论解释炼丹过程。", thought:"以易学象数诠释内丹外丹修炼。\"乾坤为鼎器，坎离为药物\"——将阴阳变化应用于修炼。", annotation:"作者：东汉魏伯阳。是世界上现存最早的炼丹理论著作。后世注疏极多，俞琰《周易参同契发挥》等。", works:[{name:"《周易参同契》",url:"https://ctext.org/wiki.pl?if=gb&res=927920",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wiki.pl?if=gb&res=927920"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%91%A8%E6%98%93%E5%8F%83%E5%90%8C%E5%A5%91"}]}] },
        { name:"《抱朴子》", school:"道教经典", era:"东晋（约317年）", bio:"葛洪所著，分内篇20卷论神仙方药、外篇50卷论时政得失。是道教理论的重要著作。", thought:"内篇论仙道：金丹为成仙之要。外篇论世务：儒道兼修。\"我命在我不在天\"。", annotation:"作者：东晋葛洪，号抱朴子。内篇道家，外篇儒家。是了解魏晋道教信仰和炼丹术的重要文献。", works:[{name:"《抱朴子》全文",url:"https://ctext.org/baopuzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/baopuzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%8A%B1%E6%9C%B4%E5%AD%90"}]}] },
        { name:"《太平经》", school:"道教经典", era:"东汉", bio:"早期道教重要经典，为太平道的根本经典。倡导太平社会理想，涉及养生、治国、伦理等。", thought:"\"天地中和之气\"为万物本原。主张承负说（因果报应）、守一之道。追求太平盛世。", annotation:"相传为于吉得自神人，实为东汉道士集体创作。原170卷，今存57卷。是研究早期道教的珍贵文献。", works:[{name:"《太平经》",url:"https://ctext.org/taipingjing/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/taipingjing/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%AA%E5%B9%B3%E7%B6%93"}]}] },
        { name:"《清静经》", school:"道教经典", era:"唐代", bio:"全称《太上老君说常清静经》，道教重要日诵经典。仅391字，阐述清静无为的修行要旨。", thought:"\"大道无形，生育天地；大道无情，运行日月；大道无名，长养万物。\"\"人能常清静，天地悉皆归。\"", annotation:"题为太上老君说，葛玄传述。是道教早晚功课必诵经典。杜光庭等有注疏。", works:[{name:"《清静经》全文",url:"https://zh.wikisource.org/wiki/%E6%B8%85%E9%9D%9C%E7%B6%93",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%B8%85%E9%9D%9C%E7%B6%93"}]}] },
        { name:"《黄庭经》", school:"道教经典", era:"魏晋", bio:"道教上清派重要经典，分《黄庭内景经》和《黄庭外景经》。以七言韵文描述人体内景和存思修炼方法。", thought:"通过存思体内诸神（泥丸、绛宫等）达到养生长寿。\"仙人道士非有神，积精累气以为真。\"", annotation:"《外景经》较早，《内景经》稍晚。上清派创始人魏华存传出。王羲之曾手书《黄庭经》。是道教内丹学的重要源头。", works:[{name:"《黄庭经》",url:"https://zh.wikisource.org/wiki/%E9%BB%83%E5%BA%AD%E7%B6%93",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%BB%83%E5%BA%AD%E7%B6%93"}]}] },
        { name:"《悟真篇》", school:"道教经典", era:"北宋（1075年）", bio:"道教内丹学最重要的经典之一，与《周易参同契》并称\"丹经之祖\"。以诗词形式阐述内丹修炼。", thought:"以性命双修为核心，融合儒释道三教思想。\"不识玄关一窍，纵然修炼亦徒然。\"", annotation:"作者：北宋张伯端（紫阳真人）。全书以诗词歌赋形式写成，分上中下三卷。是南宗（紫阳派）的根本经典。", works:[{name:"《悟真篇》",url:"https://zh.wikisource.org/wiki/%E6%82%9F%E7%9C%9F%E7%AF%87",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%82%9F%E7%9C%9F%E7%AF%87"}]}] },
        { name:"《阴符经》", school:"道教经典", era:"先秦-唐代", bio:"全称《黄帝阴符经》，道教重要经典。仅约400字，以极简文字论述天道与人事之关系。与《道德经》并称道教两大经典。", thought:"\"天性人也，人心机也。立天之道，以定人也。\"\"观天之道，执天之行，尽矣。\"天人合发，万化定基。", annotation:"传为黄帝所作，实为后人伪托。朱熹、张伯端等均有注解。全文不足500字，言简意深。", works:[{name:"《阴符经》全文",url:"https://zh.wikisource.org/wiki/%E9%99%B0%E7%AC%A6%E7%B6%93",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%99%B0%E7%AC%A6%E7%B6%93"},{label:"中国哲学书电子化",url:"https://ctext.org/yinfu-jing/zh"}]}] },
        { name:"《太上感应篇》", school:"道教经典", era:"北宋", bio:"道教劝善书之首，全文约1200字。以因果报应思想劝人去恶从善，对中国民间信仰影响极大。", thought:"\"祸福无门，惟人自召。善恶之报，如影随形。\"\"是道则进，非道则退。\"行善积德则可延年益寿。", annotation:"成书于北宋，作者不详。明清时期广为流传，注疏众多。与《文昌帝君阴骘文》并为道教最重要的劝善书。", works:[{name:"《太上感应篇》全文",url:"https://zh.wikisource.org/wiki/%E5%A4%AA%E4%B8%8A%E6%84%9F%E6%87%89%E7%AF%87",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%AA%E4%B8%8A%E6%84%9F%E6%87%89%E7%AF%87"}]}] },
        { name:"《关尹子》（文始真经）", school:"道教经典", era:"先秦-宋代", bio:"道教四大真经之一，又名《文始真经》。传为函谷关令尹喜所作，实为宋人伪托。分9篇论道。", thought:"\"宇宙在乎手，万化生乎身。\"以\"道\"统摄一切，融合道、儒、释三家思想。", annotation:"传为关尹子（尹喜）所作。尹喜为函谷关令，传说老子出关时授其《道德经》。唐封《文始真经》。", works:[{name:"《关尹子》全文",url:"https://ctext.org/guanyin-zi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/guanyin-zi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%97%9C%E5%B0%B9%E5%AD%90"}]}] },
        { name:"《度人经》", school:"道教经典", era:"东晋-南朝", bio:"全称《灵宝无量度人上品妙经》，灵宝派根本经典。道教斋醮科仪必诵之经。被称为\"万法之宗\"。", thought:"\"仙道贵生，无量度人。\"以慈悲度化众生为宗旨。齐同慈爱，异骨成亲。", annotation:"东晋末葛巢甫编造，假托元始天尊说法。共61卷（今本），原本仅1卷。对道教科仪影响至深。", works:[{name:"《度人经》",url:"https://zh.wikisource.org/wiki/%E9%9D%88%E5%AF%B6%E7%84%A1%E9%87%8F%E5%BA%A6%E4%BA%BA%E4%B8%8A%E5%93%81%E5%A6%99%E7%B6%93",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%9D%88%E5%AF%B6%E7%84%A1%E9%87%8F%E5%BA%A6%E4%BA%BA%E4%B8%8A%E5%93%81%E5%A6%99%E7%B6%93"}]}] },

        // ================================================================
        //                  佛家人物
        // ================================================================
        { name:"释迦牟尼", school:"佛家", era:"古印度（约前563-前483）", bio:"原名乔达摩·悉达多，佛教创始人，被尊为\"佛陀\"（觉悟者）。29岁出家，35岁菩提树下证悟，此后弘法45年。", thought:"四谛（苦集灭道）、八正道、十二因缘、缘起性空、中道。众生平等，慈悲为怀。", works:[{name:"《大藏经》",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%A7%E8%97%8F%E7%B6%93"}]}] },
        { name:"慧能", school:"佛家", era:"唐代（638-713）", bio:"俗姓卢，广东新兴人。禅宗六祖，中国佛教史上最重要的人物之一。不识字的樵夫，闻《金刚经》而开悟。", thought:"\"菩提本无树，明镜亦非台\"。主张顿悟法门、见性成佛。\"不立文字，教外别传\"。", annotation:"慧能使禅宗真正中国化、平民化。其弟子分化为南岳、青原两系，后发展为五家七宗。", works:[{name:"《六祖坛经》",url:"https://cbetaonline.dila.edu.tw/T2008_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T2008_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%85%AD%E7%A5%96%E5%A3%87%E7%B6%93"}]}] },
        { name:"玄奘", school:"佛家", era:"唐代（602-664）", bio:"俗姓陈，洛阳偃师人。唐代高僧、翻译家、旅行家。历时17年西行取经，翻译佛经75部1335卷。", thought:"创立法相唯识宗。翻译风格\"信达\"，开创\"新译\"时代。所译经典占全部汉译佛经的四分之一。", works:[{name:"《大唐西域记》",url:"https://cbetaonline.dila.edu.tw/T2087_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T2087_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%A7%E5%94%90%E8%A5%BF%E5%9F%9F%E8%A8%98"}]},{name:"《成唯识论》",url:"https://cbetaonline.dila.edu.tw/T1585_001"},{name:"《瑜伽师地论》(译)",url:"https://cbetaonline.dila.edu.tw/T1579_001"}] },
        { name:"鸠摩罗什", school:"佛家", era:"后秦（344-413）", bio:"龟兹国人，中国佛教四大翻译家之首。所译经典以文辞优美、义理通达著称，影响最为深远。", thought:"翻译了《金刚经》《法华经》《维摩诘经》《阿弥陀经》《中论》等大量大乘经典，奠定中国佛教的经典基础。", works:[{name:"译经：《金刚经》等",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"}]}] },
        { name:"达摩", school:"佛家", era:"南北朝（约5-6世纪）", bio:"全名菩提达摩，南天竺人。中国禅宗初祖。传说面壁九年，以《楞伽经》印心传法。", thought:"\"直指人心，见性成佛，不立文字，教外别传\"——禅宗四句偈。二入四行的修行法门。", annotation:"据传梁武帝问达摩\"朕建寺度僧有何功德\"，达摩答\"并无功德\"。后至少林寺面壁。", works:[{name:"《少室六门》",url:"https://cbetaonline.dila.edu.tw/T2009_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T2009_001"}]},{name:"《二入四行论》",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"}]}] },
        { name:"龙树菩萨", school:"佛家", era:"古印度（约150-250）", bio:"南天竺人，大乘佛教中观学派创始人。被尊为\"八宗共祖\"，大乘佛教最重要的论师。", thought:"以\"空\"为核心，八不中道（不生不灭、不常不断、不一不异、不来不去）破斥一切执著。缘起即性空。", works:[{name:"《中论》",url:"https://cbetaonline.dila.edu.tw/T1564_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1564_001"}]},{name:"《大智度论》",url:"https://cbetaonline.dila.edu.tw/T1509_001"},{name:"《十二门论》",url:"https://cbetaonline.dila.edu.tw/T1568_001"}] },
        { name:"世亲菩萨", school:"佛家", era:"古印度（约4世纪）", bio:"又名天亲，北天竺人。大乘佛教唯识学派重要论师，无著菩萨之弟。先学小乘，后转入大乘。", thought:"造《唯识三十颂》《唯识二十论》等，系统建构唯识学理论体系。\"万法唯识\"——一切外境皆为内心所变现。", works:[{name:"《唯识三十颂》",url:"https://cbetaonline.dila.edu.tw/T1586_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1586_001"}]},{name:"《俱舍论》",url:"https://cbetaonline.dila.edu.tw/T1558_001"}] },
        { name:"智者大师", school:"佛家", era:"南朝-隋（538-597）", bio:"俗姓陈，天台宗实际创始人（尊为四祖）。隋炀帝尊其为\"智者\"。以《法华经》为宗旨建立天台教观体系。", thought:"\"一念三千\"——一念心中具足三千世界。\"止观双运\"的修行方法。\"五时八教\"判教体系。", works:[{name:"《摩诃止观》",url:"https://cbetaonline.dila.edu.tw/T1911_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1911_001"}]},{name:"《法华玄义》",url:"https://cbetaonline.dila.edu.tw/T1716_001"}] },
        { name:"法藏", school:"佛家", era:"唐代（643-712）", bio:"华严宗三祖（实际创始人），被称为\"贤首国师\"。系统建立了华严宗的教理体系。", thought:"\"法界缘起\"\"六相圆融\"\"十玄门\"——阐述一即一切、事事无碍的华严境界。\"五教十宗\"判教。", works:[{name:"《华严经探玄记》",url:"https://cbetaonline.dila.edu.tw/T1733_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1733_001"}]},{name:"《华严金师子章》",url:"https://cbetaonline.dila.edu.tw/T1880_001"}] },
        { name:"道安", school:"佛家", era:"东晋（312-385）", bio:"东晋高僧，中国佛教史上承前启后的关键人物。制定僧尼规范，统一汉地僧人以\"释\"为姓。", thought:"\"本无\"思想——万法本无自性。建立经录，制定戒规，推动佛经翻译的规范化。", works:[{name:"《综理众经目录》",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"}]}] },
        { name:"法显", school:"佛家", era:"东晋（约337-422）", bio:"中国第一位到印度取经的僧人。399年从长安出发，历时14年，经西域至印度、斯里兰卡，从海路归国。", thought:"西行求法精神激励后世。带回大量律藏，推动中国佛教戒律的建立。", works:[{name:"《佛国记》",url:"https://cbetaonline.dila.edu.tw/T2085_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T2085_001"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%BD%9B%E5%9C%8B%E8%A8%98"}]}] },
        { name:"义净", school:"佛家", era:"唐代（635-713）", bio:"唐代高僧、翻译家、旅行家。671年从海路赴印度求法，历时25年归国，翻译佛经56部230卷。", thought:"以律学见长，翻译了大量律藏典籍。记录南海诸国佛教状况，是研究中古时期东南亚历史的重要文献。", works:[{name:"《南海寄归内法传》",url:"https://cbetaonline.dila.edu.tw/T2125_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T2125_001"}]},{name:"《大唐西域求法高僧传》",url:"https://cbetaonline.dila.edu.tw/T2066_001"}] },
        { name:"善导大师", school:"佛家", era:"唐代（613-681）", bio:"净土宗二祖（实际创立者），被日本净土宗尊为\"高祖\"。在长安弘扬净土法门，影响极为深远。", thought:"\"凡夫入报\"说——凡夫也能往生弥陀报土。专修念佛，不杂其他。\"南无阿弥陀佛\"六字名号具足一切功德。", works:[{name:"《观经四帖疏》",url:"https://cbetaonline.dila.edu.tw/T1753_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1753_001"}]}] },
        { name:"莲池大师", school:"佛家", era:"明代（1535-1615）", bio:"明末四大高僧之一，净土宗八祖。俗姓沈，号莲池。主张禅净双修，以念佛为归。", thought:"\"三藏十二部，让与他人悟；八万四千行，饶与他人行。\"提倡\"老实念佛\"，禅净不二。", works:[{name:"《阿弥陀经疏钞》",url:"https://cbetaonline.dila.edu.tw/X0424_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/X0424_001"}]},{name:"《竹窗随笔》",url:"https://cbetaonline.dila.edu.tw/J0610_001"}] },
        { name:"蕅益大师", school:"佛家", era:"明代（1599-1655）", bio:"明末四大高僧之一，净土宗九祖。俗姓钟，号蕅益。天台宗出身，最终归心净土。", thought:"\"得生与否，全由信愿之有无；品位高下，全由持名之深浅。\"以信愿行三资粮统摄净土法门。", works:[{name:"《弥陀要解》",url:"https://cbetaonline.dila.edu.tw/T1762_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T1762_001"}]},{name:"《灵峰宗论》",url:"https://cbetaonline.dila.edu.tw/J1261_001"}] },
        { name:"虚云老和尚", school:"佛家", era:"清-民国（1840-1959）", bio:"近代禅宗泰斗，一身兼承禅宗五家法脉（临济、曹洞、沩仰、法眼、云门）。以120岁高龄示寂，被誉为近代最伟大的禅师。", thought:"力倡禅宗正修行路。\"修行须放下一切方能入道\"。重建了鸡足山、南华寺、云门寺等多座名刹。", works:[{name:"《虚云和尚法汇》",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"}]},{name:"《虚云和尚年谱》",url:"https://cbetaonline.dila.edu.tw/"}] },
        { name:"印光大师", school:"佛家", era:"清-民国（1862-1940）", bio:"净土宗十三祖。俗姓赵，陕西合阳人。一生专弘净土法门，以书信答疑为主要弘法方式。被尊为\"三百年来一人\"。", thought:"\"敦伦尽分，闲邪存诚，诸恶莫作，众善奉行，真为生死，发菩提心，以深信愿，持佛名号。\"净土法门乃一切法门之归宿。", works:[{name:"《印光法师文钞》",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"}]}] },
        { name:"弘一法师", school:"佛家", era:"民国（1880-1942）", bio:"俗名李叔同，近代艺术教育先驱。39岁出家后专研南山律宗，被尊为律宗第十一代祖师。", thought:"前半生以艺术救国（音乐、书法、绘画、话剧），后半生以持戒修行度人。\"华枝春满，天心月圆\"为临终偈。", works:[{name:"《南山律在家备览》",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"}]},{name:"《晚晴集》",url:"https://cbetaonline.dila.edu.tw/"}] },
        { name:"太虚大师", school:"佛家", era:"民国（1890-1947）", bio:"近代佛教改革先驱，\"人间佛教\"理念的主要倡导者。致力于佛教的现代化、人间化。创办多所佛学院。", thought:"\"人间佛教\"——佛教不离世间觉。\"人成即佛成\"，以改善人生为基础。推动佛教教育和国际交流。", works:[{name:"《太虚大师全书》",url:"https://cbetaonline.dila.edu.tw/",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/"}]}] },
        { name:"宗密", school:"佛家", era:"唐代（780-841）", bio:"华严宗五祖，亦为禅宗荷泽神会一系传人。主张\"禅教一致\"，融合华严教理与禅宗实修。", thought:"\"知之一字，众妙之门\"。以\"灵知真心\"统摄禅教。提出禅教一致、三教一致的融合思想。", works:[{name:"《禅源诸诠集都序》",url:"https://cbetaonline.dila.edu.tw/T2015_001",urls:[{label:"CBETA",url:"https://cbetaonline.dila.edu.tw/T2015_001"}]},{name:"《圆觉经大疏》",url:"https://cbetaonline.dila.edu.tw/X0243_001"}] },

        // ================================================================
        //                  儒家人物
        // ================================================================
        { name:"孔子", school:"儒家", era:"春秋（前551-前479）", bio:"名丘，字仲尼，鲁国陬邑人。中国古代伟大的思想家、教育家，儒家学派创始人。被后世尊为\"至圣先师\"。弟子三千，贤者七十二。", thought:"核心思想为\"仁\"与\"礼\"。主张\"仁者爱人\"、\"克己复礼\"、\"为政以德\"。提倡中庸之道，\"有教无类\"开创平民教育。", works:[{name:"《论语》",url:"https://ctext.org/analects/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/analects/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%AB%96%E8%AA%9E"}]},{name:"《春秋》",url:"https://ctext.org/chun-qiu/zh"},{name:"《孝经》",url:"https://ctext.org/xiao-jing/zh"}] },
        { name:"孟子", school:"儒家", era:"战国（前372-前289）", bio:"名轲，字子舆，邹国人。儒家\"亚圣\"。继承并发展孔子思想，游说诸侯行仁政，是战国中期儒家最重要的代表人物。", thought:"主张\"性善论\"、\"仁政\"、\"民贵君轻\"。\"恻隐之心，人皆有之\"——四端说。\"养浩然之气\"。", works:[{name:"《孟子》",url:"https://ctext.org/mengzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/mengzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%AD%9F%E5%AD%90"}]}] },
        { name:"荀子", school:"儒家", era:"战国（前313-前238）", bio:"名况，字卿，赵国人。战国末期儒家代表，三任稷下学宫祭酒。韩非、李斯皆出其门下。", thought:"主张\"性恶论\"，强调后天教化和礼法规范。\"隆礼重法\"——礼法并用。\"制天命而用之\"的唯物主义思想。", works:[{name:"《荀子》",url:"https://ctext.org/xunzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/xunzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%8D%80%E5%AD%90"}]}] },
        { name:"曾子", school:"儒家", era:"春秋（前505-前435）", bio:"名参，字子舆，鲁国人。孔子弟子，以孝行著称。传为《大学》《孝经》的作者。", thought:"\"吾日三省吾身\"——为人谋而不忠乎？与朋友交而不信乎？传不习乎？以修身为本的内省功夫。", works:[{name:"《大学》",url:"https://ctext.org/da-xue/zh"},{name:"《孝经》",url:"https://ctext.org/xiao-jing/zh"},{name:"《曾子》",url:"https://ctext.org/zengzi/zh"}] },
        { name:"子思", school:"儒家", era:"战国（前483-前402）", bio:"名伋，孔子之孙。儒家\"思孟学派\"创始人之一。传为《中庸》的作者。上承曾子，下启孟子。", thought:"\"天命之谓性，率性之谓道，修道之谓教\"——以\"诚\"为核心的心性之学。连接孔子仁学与孟子心学的桥梁。", works:[{name:"《中庸》",url:"https://ctext.org/zhong-yong/zh"},{name:"《子思子》(佚)",url:"https://ctext.org/"}] },
        { name:"颜回", school:"儒家", era:"春秋（前521-前481）", bio:"字子渊，鲁国人。孔子最为欣赏的弟子，\"七十二贤\"之首。安贫乐道的典范。", thought:"\"一箪食，一瓢饮，在陋巷，人不堪其忧，回也不改其乐。\"好学不倦，以德行著称。不迁怒，不贰过。", works:[{name:"《论语·颜渊篇》",url:"https://ctext.org/analects/yan-yuan/zh"}] },
        { name:"子贡", school:"儒家", era:"春秋（前520-前446）", bio:"名端木赐，字子贡，卫国人。孔子弟子中以言语、商业见长。善于辞令，经商致富，是儒商鼻祖。", thought:"\"己所不欲，勿施于人\"的实践者。善于外交辞令，\"存鲁、乱齐、破吴、强晋而霸越\"。", works:[{name:"《论语》相关篇章",url:"https://ctext.org/analects/zh"}] },
        { name:"子夏", school:"儒家", era:"春秋战国（前507-前420）", bio:"名卜商，字子夏，魏国人。孔子晚年弟子，以文学见长。孔子去世后在魏国西河讲学，培养了大批人才。", thought:"\"博学而笃志，切问而近思，仁在其中矣。\"重视礼的外在规范和典籍传承。传《诗》《春秋》等经典。", works:[{name:"《子夏易传》",url:"https://ctext.org/"},{name:"《论语》相关篇章",url:"https://ctext.org/analects/zh"}] },
        { name:"董仲舒", school:"儒家", era:"西汉（前179-前104）", bio:"广川人。西汉大儒，提出\"罢黜百家，独尊儒术\"的建议被汉武帝采纳，使儒学成为中国两千年的正统思想。", thought:"\"天人感应\"说：天意与人事相互影响。\"三纲五常\"的伦理体系。\"大一统\"政治理论。", works:[{name:"《春秋繁露》",url:"https://ctext.org/chun-qiu-fan-lu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/chun-qiu-fan-lu/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E7%B9%81%E9%9C%B2"}]},{name:"《天人三策》",url:"https://zh.wikisource.org/wiki/%E5%A4%A9%E4%BA%BA%E4%B8%89%E7%AD%96"}] },
        { name:"周敦颐", school:"儒家", era:"北宋（1017-1073）", bio:"字茂叔，号濂溪。宋明理学的开创者，\"北宋五子\"之一。程颢、程颐二人的老师。", thought:"以《太极图说》建构宇宙生成论：\"无极而太极，太极动而生阳\"。\"诚\"为道德本体。\"出淤泥而不染\"。", works:[{name:"《太极图说》",url:"https://ctext.org/zhou-yi/xi-ci-shang/zh"},{name:"《通书》",url:"https://ctext.org/tongshi/zh"},{name:"《爱莲说》",url:"https://zh.wikisource.org/wiki/%E6%84%9B%E8%93%AE%E8%AA%AA"}] },
        { name:"张载", school:"儒家", era:"北宋（1020-1077）", bio:"字子厚，凤翔郿县（今陕西眉县）横渠镇人，世称\"横渠先生\"。\"北宋五子\"之一，关学创始人。", thought:"\"为天地立心，为生民立命，为往圣继绝学，为万世开太平\"——横渠四句。\"气本论\"：太虚即气，万物由气聚散而成。\"民胞物与\"。", works:[{name:"《正蒙》",url:"https://ctext.org/zhengmeng/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhengmeng/zh"}]},{name:"《西铭》",url:"https://ctext.org/zhengmeng/qian-cheng-pian/zh"}] },
        { name:"程颢", school:"儒家", era:"北宋（1032-1085）", bio:"字伯淳，号明道，洛阳人。\"北宋五子\"之一，\"二程\"兄长。与弟程颐并称\"二程\"，洛学创始人。", thought:"\"天理\"概念的提出者。\"仁者以天地万物为一体\"。主张\"识仁\"而非穷理。\"万物一体之仁\"的心学倾向。", works:[{name:"《二程遗书》",url:"https://ctext.org/er-cheng-yi-shu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/er-cheng-yi-shu/zh"}]},{name:"《识仁篇》",url:"https://ctext.org/er-cheng-yi-shu/zh"}] },
        { name:"程颐", school:"儒家", era:"北宋（1033-1107）", bio:"字正叔，号伊川，洛阳人。\"北宋五子\"之一，\"二程\"之弟。理学奠基人，朱熹学说的直接源头。", thought:"\"性即理\"——人的本性就是天理。\"涵养须用敬，进学在致知\"。主张格物穷理以达到对天理的认识。", works:[{name:"《二程遗书》",url:"https://ctext.org/er-cheng-yi-shu/zh"},{name:"《周易程氏传》",url:"https://ctext.org/cheng-shi-yi-zhuan/zh"}] },
        { name:"朱熹", school:"儒家", era:"南宋（1130-1200）", bio:"字元晦，号晦庵。宋代理学集大成者，被尊为\"朱子\"。建立了庞大的理学体系，影响中国思想界近八百年。", thought:"\"理气二元论\"：理是万物的本原和规律，气是构成万物的材料。\"格物致知\"——通过研究事物来认识天理。\"存天理，灭人欲\"。", works:[{name:"《四书章句集注》",url:"https://ctext.org/si-shu-zhang-ju-ji-zhu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/si-shu-zhang-ju-ji-zhu/zh"}]},{name:"《朱子语类》",url:"https://ctext.org/zhuzi-yulei/zh"},{name:"《近思录》",url:"https://ctext.org/jin-si-lu/zh"}] },
        { name:"陆九渊", school:"儒家", era:"南宋（1139-1193）", bio:"字子静，号象山，抚州金溪人。南宋心学创始人。与朱熹\"鹅湖之会\"辩论理学、心学异同，是中国哲学史上著名公案。", thought:"\"心即理\"——\"宇宙便是吾心，吾心便是宇宙\"。\"学苟知本，六经皆我注脚\"。主张发明本心的简易功夫。", works:[{name:"《象山先生全集》",url:"https://ctext.org/wiki.pl?if=gb&res=783146",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wiki.pl?if=gb&res=783146"}]}] },
        { name:"王阳明", school:"儒家", era:"明代（1472-1529）", bio:"名守仁，字伯安，号阳明。心学集大成者。文武双全，平定宸濠之乱等。提出阳明心学四句教。", thought:"\"心即理\"——心外无物，心外无理。\"知行合一\"——真知必能行。\"致良知\"——恢复人人本有的良知。四句教：\"无善无恶心之体，有善有恶意之动，知善知恶是良知，为善去恶是格物。\"", works:[{name:"《传习录》",url:"https://ctext.org/chuan-xi-lu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/chuan-xi-lu/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%82%B3%E7%BF%92%E9%8C%84"}]},{name:"《大学问》",url:"https://ctext.org/wiki.pl?if=gb&res=783228"}] },
        { name:"王夫之", school:"儒家", era:"明末清初（1619-1692）", bio:"字而农，号船山，湖南衡阳人，世称\"船山先生\"。与顾炎武、黄宗羲并称\"明末清初三大思想家\"。", thought:"\"气者，理之依也\"——气为本，理为气之条理。\"理势合一\"的历史哲学。反对禁欲，主张\"天理即在人欲之中\"。", works:[{name:"《船山遗书》",url:"https://ctext.org/wiki.pl?if=gb&res=782926",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wiki.pl?if=gb&res=782926"}]},{name:"《读通鉴论》",url:"https://zh.wikisource.org/wiki/%E8%AE%80%E9%80%9A%E9%91%91%E8%AB%96"}] },
        { name:"黄宗羲", school:"儒家", era:"明末清初（1610-1695）", bio:"字太冲，号梨洲，浙江余姚人。\"明末清初三大思想家\"之一，浙东学派创始人。", thought:"\"天下为主，君为客\"——早期启蒙民主思想。批判君主专制，主张\"工商皆本\"。\"学校\"应为公议政治的机构。", works:[{name:"《明夷待访录》",url:"https://ctext.org/wiki.pl?if=gb&res=783004",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wiki.pl?if=gb&res=783004"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%98%8E%E5%A4%B7%E5%BE%85%E8%A8%AA%E9%8C%84"}]},{name:"《明儒学案》",url:"https://ctext.org/wiki.pl?if=gb&res=782976"}] },
        { name:"顾炎武", school:"儒家", era:"明末清初（1613-1682）", bio:"字宁人，号亭林，江苏昆山人。\"明末清初三大思想家\"之一。倡导经世致用之学，反对空谈心性。", thought:"\"天下兴亡，匹夫有责\"（后人概括）。提倡实学，反对空疏。\"博学于文，行己有耻\"。强调经世致用。", works:[{name:"《日知录》",url:"https://ctext.org/ri-zhi-lu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/ri-zhi-lu/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%97%A5%E7%9F%A5%E9%8C%84"}]},{name:"《天下郡国利病书》",url:"https://zh.wikisource.org/wiki/%E5%A4%A9%E4%B8%8B%E9%83%A1%E5%9C%8B%E5%88%A9%E7%97%85%E6%9B%B8"}] },

        // ================================================================
        //                  道家人物
        // ================================================================
        { name:"老子", school:"道家", era:"春秋（约前571-前471）", bio:"姓李名耳，字聃，楚国苦县人。道家学派创始人，被尊为道教始祖\"太上老君\"。曾任周朝守藏室之史。", thought:"核心为\"道\"与\"德\"。\"道法自然\"、\"无为而治\"、\"上善若水\"。\"道生一，一生二，二生三，三生万物\"。\"祸兮福所倚，福兮祸所伏\"的辩证法。", works:[{name:"《道德经》",url:"https://ctext.org/dao-de-jing/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/dao-de-jing/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%81%93%E5%BE%B7%E7%B6%93"}]}] },
        { name:"庄子", school:"道家", era:"战国（约前369-前286）", bio:"名周，字子休，宋国蒙人。道家代表，与老子并称\"老庄\"。一生追求精神自由，拒绝楚威王的宰相之聘。", thought:"追求\"逍遥游\"的绝对精神自由。\"齐物论\"——万物平等，无所分别。\"庖丁解牛\"——顺应自然规律。\"知鱼之乐\"。", works:[{name:"《庄子》",url:"https://ctext.org/zhuangzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhuangzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%8E%8A%E5%AD%90"}]}] },
        { name:"列子", school:"道家", era:"战国（约前450-前375）", bio:"名御寇，又名列圄寇，郑国人。道家代表人物之一，被道教尊为\"冲虚真人\"。主张\"贵虚\"。", thought:"\"御风而行\"的自然洒脱。\"天体运动\"说显示朴素唯物主义。寓言\"愚公移山\"\"杞人忧天\"流传千古。", works:[{name:"《列子》",url:"https://ctext.org/liezi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/liezi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%88%97%E5%AD%90"}]}] },
        { name:"杨朱", school:"道家", era:"战国（约前440-前360）", bio:"字子居，魏国人。先秦道家的重要一支，\"杨朱学派\"创始人。孟子称其学说与墨子学说\"盈天下\"。", thought:"\"贵己\"、\"为我\"——\"拔一毛而利天下不为也\"。重生贵己，全性保真。反对牺牲个体利益服务集体。", works:[{name:"《列子·杨朱篇》",url:"https://ctext.org/liezi/yang-zhu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/liezi/yang-zhu/zh"}]}] },

        // ================================================================
        //                  道教人物
        // ================================================================
        { name:"张道陵", school:"道教", era:"东汉（34-156）", bio:"字辅汉，沛国丰县人。道教创始人，创立\"五斗米道\"（天师道），被尊为\"张天师\"。", thought:"以老子为教主，《道德经》为根本经典。建立二十四治（教区）的宗教组织。设科戒、章表等宗教仪轨。", works:[{name:"《老子想尔注》",url:"https://zh.wikisource.org/wiki/%E8%80%81%E5%AD%90%E6%83%B3%E7%88%BE%E6%B3%A8",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%80%81%E5%AD%90%E6%83%B3%E7%88%BE%E6%B3%A8"}]}] },
        { name:"葛洪", school:"道教", era:"东晋（284-364）", bio:"字稚川，号抱朴子，丹阳句容人。道教著名炼丹家和医药学家。著《抱朴子》内外篇。", thought:"\"我命在我不在天\"——人可以通过修炼长生不死。金丹为成仙之要。儒道兼修、内修外治。", works:[{name:"《抱朴子》",url:"https://ctext.org/baopuzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/baopuzi/zh"}]},{name:"《肘后备急方》",url:"https://zh.wikisource.org/wiki/%E8%82%98%E5%BE%8C%E5%82%99%E6%80%A5%E6%96%B9"}] },
        { name:"陶弘景", school:"道教", era:"南朝（456-536）", bio:"字通明，号华阳隐居，丹阳秣陵人。上清派宗师，被称为\"山中宰相\"。通晓医药、天文、历法。", thought:"整理上清派经典，建立道教神仙谱系。编《真灵位业图》排列神仙品级。主张\"三教合流\"。", works:[{name:"《真灵位业图》",url:"https://zh.wikipedia.org/wiki/%E7%9C%9F%E9%9D%88%E4%BD%8D%E6%A5%AD%E5%9C%96"},{name:"《本草经集注》",url:"https://zh.wikisource.org/wiki/%E6%9C%AC%E8%8D%89%E7%B6%93%E9%9B%86%E6%B3%A8"}] },
        { name:"寇谦之", school:"道教", era:"南北朝·北魏（365-448）", bio:"字辅真，上谷昌平人。北天师道改革者，被北魏太武帝封为\"天师\"。推动道教的规范化和国教化。", thought:"改革天师道：废除\"五斗米\"入道税，制定新科诫律令。以礼度为首，清整道教。使道教成为北魏国教。", works:[{name:"《云中音诵新科之诫》(佚)",url:"https://zh.wikipedia.org/wiki/%E5%AF%87%E8%AC%99%E4%B9%8B"}] },
        { name:"王重阳", school:"道教", era:"金代（1112-1170）", bio:"原名中孚，号重阳子，陕西咸阳人。全真道创始人。48岁出家修道，创立全真教，收\"全真七子\"为徒。", thought:"主张\"三教合一\"——儒释道三教一体。\"全真\"即全其真性。以内丹修炼为主，不事黄白烧炼之术。", works:[{name:"《重阳全真集》",url:"https://zh.wikisource.org/wiki/%E9%87%8D%E9%99%BD%E5%85%A8%E7%9C%9F%E9%9B%86",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%87%8D%E9%99%BD%E5%85%A8%E7%9C%9F%E9%9B%86"}]},{name:"《重阳立教十五论》",url:"https://zh.wikisource.org/wiki/%E9%87%8D%E9%99%BD%E7%AB%8B%E6%95%99%E5%8D%81%E4%BA%94%E8%AB%96"}] },
        { name:"丘处机", school:"道教", era:"金-元（1148-1227）", bio:"字通密，号长春子，山东栖霞人。全真七子之一，龙门派祖师。74岁高龄西行万里觐见成吉思汗，\"一言止杀\"。", thought:"劝成吉思汗少杀止暴，敬天爱民。以清心寡欲、内丹修炼为修行核心。使全真教成为元代最大的道教派别。", works:[{name:"《长春真人西游记》",url:"https://zh.wikisource.org/wiki/%E9%95%B7%E6%98%A5%E7%9C%9F%E4%BA%BA%E8%A5%BF%E9%81%8A%E8%A8%98",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%95%B7%E6%98%A5%E7%9C%9F%E4%BA%BA%E8%A5%BF%E9%81%8A%E8%A8%98"}]},{name:"《大丹直指》",url:"https://zh.wikisource.org/wiki/"}] },
        { name:"张三丰", school:"道教", era:"元末明初（约1247-?）", bio:"名全一，号三丰，辽东懿州人。传说是太极拳的创始人。被明朝多位皇帝封号，被尊为\"武当派\"祖师。", thought:"\"大道以修心炼性为首，以性命双修为本\"。融合道教内丹与武术。\"福自我求，命自我造\"。", works:[{name:"《张三丰全集》",url:"https://zh.wikisource.org/wiki/%E5%BC%B5%E4%B8%89%E4%B8%B0%E5%85%A8%E9%9B%86",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%BC%B5%E4%B8%89%E4%B8%B0%E5%85%A8%E9%9B%86"}]}] },
        { name:"陈抟", school:"道教", era:"五代-北宋（871-989）", bio:"字图南，号扶摇子，亳州真源人。被尊为\"陈抟老祖\"。宋太宗赐号\"希夷先生\"。以易学和内丹修炼著称。", thought:"创绘\"太极图\"和\"先天图\"，对宋代理学影响极大。\"以睡功修炼\"——独特的蛰龙功。\"无极而太极\"思想。", works:[{name:"《无极图》",url:"https://zh.wikipedia.org/wiki/%E9%99%B3%E6%91%B6"},{name:"《指玄篇》",url:"https://zh.wikisource.org/wiki/"}] },
        { name:"吕洞宾", school:"道教", era:"唐代（约796-?）", bio:"名岩，字洞宾，号纯阳子。八仙之一，全真道尊为\"北五祖\"之一。传为进士出身，后遇钟离权而得道。", thought:"内丹修炼以\"清净\"为法。\"酒色财气\"四训警醒世人。济世度人的仙道精神。", works:[{name:"《吕祖全书》",url:"https://zh.wikisource.org/wiki/%E5%91%82%E7%A5%96%E5%85%A8%E6%9B%B8",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%91%82%E7%A5%96%E5%85%A8%E6%9B%B8"}]}] },
        { name:"魏伯阳", school:"道教", era:"东汉（约100-170）", bio:"字伯阳，会稽上虞人。著《周易参同契》，被尊为\"万古丹经王\"。是世界炼丹史上的先驱人物。", thought:"以《周易》的阴阳变化理论解释炼丹过程，将炼丹术上升到哲学高度。\"乾坤为鼎器，坎离为药物\"。", works:[{name:"《周易参同契》",url:"https://ctext.org/wiki.pl?if=gb&res=927920",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wiki.pl?if=gb&res=927920"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%91%A8%E6%98%93%E5%8F%83%E5%90%8C%E5%A5%91"}]}] },
        { name:"张伯端", school:"道教", era:"北宋（984-1082）", bio:"字平叔，号紫阳真人，台州天台人。道教南宗（紫阳派）祖师。82岁始著《悟真篇》。", thought:"性命双修，以先命后性为修炼次序。融合禅宗见性思想与道教内丹学。\"学仙须是学天仙，惟有金丹最的端。\"", works:[{name:"《悟真篇》",url:"https://zh.wikisource.org/wiki/%E6%82%9F%E7%9C%9F%E7%AF%87",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%82%9F%E7%9C%9F%E7%AF%87"}]}] },

        // ================================================================
        //                  法家人物
        // ================================================================
        { name:"韩非子", school:"法家", era:"战国（前280-前233）", bio:"名非，韩国公子。法家集大成者。口吃不善言辞，却是战国最杰出的政论家。师从荀子，同学李斯。死于秦国狱中。", thought:"集法（法律）、术（权术）、势（权势）于一体。以法治国，赏罚分明。\"法不阿贵\"。\"世异则事异，事异则备变\"。", works:[{name:"《韩非子》",url:"https://ctext.org/hanfeizi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/hanfeizi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%9F%93%E9%9D%9E%E5%AD%90"}]}] },
        { name:"商鞅", school:"法家", era:"战国（约前390-前338）", bio:"姓公孙，名鞅，卫国人，又称卫鞅。秦国变法的主持者，使秦国由弱变强。因变法触动贵族利益被车裂。", thought:"\"治世不一道，便国不法古。\"以法令统一国家治理。废井田、重农桑、奖军功、实行连坐。", works:[{name:"《商君书》",url:"https://ctext.org/shang-jun-shu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shang-jun-shu/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%95%86%E5%90%9B%E6%9B%B8"}]}] },
        { name:"管仲", school:"法家", era:"春秋（前723-前645）", bio:"名夷吾，字仲，颍上人。春秋第一位霸主齐桓公的宰相。\"法家先驱\"。辅佐齐桓公\"九合诸侯，一匡天下\"。", thought:"\"仓廪实则知礼节，衣食足则知荣辱\"。以法治国，重视经济。\"四维\"（礼义廉耻）。\"牧民\"之术。", works:[{name:"《管子》",url:"https://ctext.org/guanzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/guanzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%AE%A1%E5%AD%90_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)"}]}] },
        { name:"李斯", school:"法家", era:"战国-秦（前284-前208）", bio:"楚国上蔡人，师从荀子。秦始皇的丞相，协助统一六国。推行郡县制、统一文字度量衡。后被赵高陷害腰斩。", thought:"\"物禁太盛\"的辩证思想。建议焚书以统一思想。推行小篆为全国标准文字。以法术治国。", works:[{name:"《谏逐客书》",url:"https://zh.wikisource.org/wiki/%E8%AB%AB%E9%80%90%E5%AE%A2%E6%9B%B8",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%AB%AB%E9%80%90%E5%AE%A2%E6%9B%B8"}]}] },
        { name:"申不害", school:"法家", era:"战国（前385-前337）", bio:"京（今河南荥阳）人。韩国宰相，法家\"术\"派代表。相韩十五年，使韩国\"国治兵强\"。", thought:"\"术\"——君主驾驭臣下的权术和手段。\"循名而责实\"——根据名分考核官吏的实际政绩。", works:[{name:"《申子》(佚)",url:"https://ctext.org/shenzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shenzi/zh"}]}] },
        { name:"慎到", school:"法家", era:"战国（约前395-前315）", bio:"赵国人。法家\"势\"派代表。曾在齐国稷下学宫讲学。主张\"贵势\"——强调君主权势的重要性。", thought:"\"势\"——权势和地位是统治的基础。\"尚法不尚贤\"——制度重于个人品德。\"弃知去己\"。", works:[{name:"《慎子》",url:"https://ctext.org/shenzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shenzi/zh"}]}] },
        { name:"李悝", school:"法家", era:"战国（前455-前395）", bio:"魏国人，魏文侯相。中国历史上第一位变法改革者。编纂中国第一部比较系统的成文法典《法经》。", thought:"\"尽地力之教\"——发展农业生产。《法经》开后世法典之先河，分盗、贼、囚、捕、杂、具六篇。", works:[{name:"《法经》(佚)",url:"https://zh.wikipedia.org/wiki/%E6%B3%95%E7%B6%93"}] },
        { name:"吴起", school:"法家", era:"战国（前440-前381）", bio:"卫国人。杰出的军事家、政治家。历仕鲁、魏、楚三国。在楚国主持变法改革，因触动贵族利益被杀。", thought:"\"内修文德，外治武备\"。军事上主张\"以治为胜\"——以制度和训练取胜。变法强调废除世卿世禄。", works:[{name:"《吴子兵法》",url:"https://ctext.org/wu-zi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wu-zi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%90%B3%E5%AD%90"}]}] },

        // ================================================================
        //                  墨家人物
        // ================================================================
        { name:"墨子", school:"墨家", era:"战国（前468-前376）", bio:"名翟，宋国人（一说鲁国）。墨家创始人，中国古代逻辑学先驱。主张\"兼爱\"\"非攻\"，代表下层民众利益。", thought:"\"兼爱\"——不分亲疏等差地爱所有人。\"非攻\"——反对侵略战争。\"尚贤\"\"节用\"\"节葬\"\"非乐\"。防御战术专家。", works:[{name:"《墨子》",url:"https://ctext.org/mozi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/mozi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A2%A8%E5%AD%90"}]}] },
        { name:"禽滑厘", school:"墨家", era:"战国（约前5世纪）", bio:"又名禽滑釐，墨子最重要的弟子，墨家第二代巨子。精通军事防御之术，是墨家防御战术的主要传承者。", thought:"继承并实践墨子\"非攻\"思想。精通守城术，传承墨家防御技术体系。\"止楚攻宋\"事件中协助墨子。", works:[{name:"《墨子·备城门》等守城篇",url:"https://ctext.org/mozi/bei-cheng-men/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/mozi/bei-cheng-men/zh"}]}] },

        // ================================================================
        //                  兵家人物
        // ================================================================
        { name:"孙武", school:"兵家", era:"春秋（前545-前470）", bio:"字长卿，齐国人。\"兵圣\"。吴王阖闾客卿，助吴破楚。著《孙子兵法》，是世界上最早的军事理论著作。", thought:"\"不战而屈人之兵，善之善者也。\"\"知己知彼，百战不殆。\"\"兵者，诡道也。\"\"兵贵胜，不贵久。\"", works:[{name:"《孙子兵法》",url:"https://ctext.org/art-of-war/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/art-of-war/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%AD%AB%E5%AD%90%E5%85%B5%E6%B3%95"}]}] },
        { name:"孙膑", school:"兵家", era:"战国（前382-前316）", bio:"齐国人，孙武后裔。与庞涓同师鬼谷子。被庞涓嫉妒施以膑刑（挖去膝盖骨）。后辅佐齐威王，于桂陵之战、马陵之战大破魏军。", thought:"\"战胜而强立，故天下服矣。\"\"必攻不守\"——以攻为守。\"围魏救赵\"的战术首创者。\"减灶计\"的运用。", works:[{name:"《孙膑兵法》",url:"https://ctext.org/sun-bin-bing-fa/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/sun-bin-bing-fa/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%AD%AB%E8%86%91%E5%85%B5%E6%B3%95"}]}] },
        { name:"姜子牙", school:"兵家", era:"商末周初（约前1128-前1015）", bio:"姓姜名尚，字子牙，号太公望。辅佐周文王、周武王灭商建周。齐国始祖。被后世尊为\"兵家鼻祖\"。", thought:"\"天下非一人之天下，乃天下人之天下也。\"文韬武略兼备。\"六韬\"涵盖治国用兵的完整体系。", works:[{name:"《六韬》",url:"https://ctext.org/liu-tao/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/liu-tao/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%85%AD%E9%9F%9C"}]}] },
        { name:"司马穰苴", school:"兵家", era:"春秋（约前6世纪）", bio:"田氏，名穰苴，齐国人。春秋时期著名军事家。以严明军纪著称，\"斩庄贾\"的故事彰显法不阿贵的军法精神。", thought:"\"文能附众，武能威敌\"。\"国虽大，好战必亡；天下虽安，忘战必危\"。\"尊礼义，明赏罚\"。", works:[{name:"《司马法》",url:"https://ctext.org/si-ma-fa/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/si-ma-fa/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%8F%B8%E9%A6%AC%E6%B3%95"}]}] },
        { name:"尉缭", school:"兵家", era:"战国（约前4世纪）", bio:"魏国大梁人。战国时期著名军事家。曾为秦始皇献策，被任命为国尉。精通兵法谋略。", thought:"\"兵者，以武为植，以文为种。\"重视军纪和将帅修养。\"天官时日，不若人事\"——否定迷信，重视人为因素。", works:[{name:"《尉缭子》",url:"https://ctext.org/wei-liao-zi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wei-liao-zi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%B0%89%E7%B9%9A%E5%AD%90"}]}] },

        // ================================================================
        //                  名家人物
        // ================================================================
        { name:"公孙龙", school:"名家", era:"战国（前320-前250）", bio:"字子秉，赵国人。名家最重要的代表人物之一。以\"白马非马\"\"坚白论\"等论辩闻名于世。", thought:"\"白马非马\"——白马是白色的马这一个别概念，与马这一般概念不同。\"离坚白\"——坚和白可以分离独立存在。开创中国古代逻辑学。", works:[{name:"《公孙龙子》",url:"https://ctext.org/gongsun-long-zi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/gongsun-long-zi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%85%AC%E5%AD%AB%E9%BE%8D%E5%AD%90"}]}] },
        { name:"惠施", school:"名家", era:"战国（前370-前310）", bio:"宋国人，魏国宰相。名家\"合同异\"派代表。庄子的好友和论辩对手。\"惠子相梁\"\"濠梁之辩\"载于《庄子》。", thought:"\"历物十事\"（十个命题）探讨空间、时间和事物关系。\"至大无外，谓之大一；至小无内，谓之小一。\"\"天与地卑，山与泽平。\"", works:[{name:"《庄子·天下篇》载惠施十事",url:"https://ctext.org/zhuangzi/tian-xia/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhuangzi/tian-xia/zh"}]}] },
        { name:"邓析", school:"名家", era:"春秋（前545-前501）", bio:"郑国人。中国古代第一位讼师（律师），名家先驱。私造\"竹刑\"，以法律手段为人辩讼。被郑国执政子产处死。", thought:"\"以非为是，以是为非\"——善于论辩，操两可之说。编\"竹刑\"（写在竹简上的法律），开私家制定法律之先河。", works:[{name:"《邓析子》",url:"https://ctext.org/dengxizi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/dengxizi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%84%A7%E6%9E%90%E5%AD%90"}]}] },

        // ================================================================
        //                  纵横家人物
        // ================================================================
        { name:"鬼谷子", school:"纵横家", era:"战国（约前5-前4世纪）", bio:"姓名不详，隐居云梦山鬼谷，故称鬼谷子。纵横家鼻祖。传说苏秦、张仪、孙膑、庞涓皆出其门下。", thought:"以\"捭阖\"之术纵横天下。研究游说之术和权谋策略。\"审定有无，以其实虚，随其嗜欲以见其志意。\"", works:[{name:"《鬼谷子》",url:"https://ctext.org/gui-gu-zi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/gui-gu-zi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%AC%BC%E8%B0%B7%E5%AD%90"}]}] },
        { name:"苏秦", school:"纵横家", era:"战国（前340-前284）", bio:"字季子，东周洛阳人。\"合纵\"策略的倡导者。佩六国相印，联合六国对抗秦国。\"悬梁刺股\"典故主人公之一。", thought:"\"合纵\"之策——联合东方六国共同对抗强秦。审时度势，因势利导。以三寸之舌影响战国格局。", works:[{name:"《战国策》相关篇章",url:"https://ctext.org/zhan-guo-ce/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhan-guo-ce/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%88%B0%E5%9C%8B%E7%AD%96"}]}] },
        { name:"张仪", school:"纵横家", era:"战国（前373-前310）", bio:"魏国安邑人。\"连横\"策略的倡导者。秦惠文王宰相，以一己之力破坏六国合纵，是战国最著名的纵横家之一。", thought:"\"连横\"之策——拉拢六国分别与秦结盟。善于利用各国矛盾，各个击破。\"舌在否？\"的坚韧精神。", works:[{name:"《战国策》相关篇章",url:"https://ctext.org/zhan-guo-ce/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhan-guo-ce/zh"}]}] },

        // ================================================================
        //                  阴阳家人物
        // ================================================================
        { name:"邹衍", school:"阴阳家", era:"战国（约前305-前240）", bio:"齐国临淄人。阴阳家代表人物。曾在稷下学宫讲学，各诸侯国争相礼遇。被尊为\"阴阳家始祖\"。", thought:"\"五德终始\"说——以金木水火土五行相生相克解释朝代更替。\"大九洲\"说——中国只是世界八十一州之一。", works:[{name:"《邹子》(佚)",url:"https://zh.wikipedia.org/wiki/%E9%82%B9%E8%A1%8D"},{name:"《邹子终始》(佚)",url:"https://zh.wikipedia.org/wiki/%E9%82%B9%E8%A1%8D"}] },

        // ================================================================
        //                  杂家人物
        // ================================================================
        { name:"吕不韦", school:"杂家", era:"战国-秦（前292-前235）", bio:"卫国濮阳人，大商人出身。秦庄襄王宰相。组织门客三千编纂《吕氏春秋》，\"一字千金\"典故由此而来。", thought:"兼采儒、道、墨、法、兵、农等各家学说。\"无为而治\"的治国理念。\"物极必反\"的辩证思想。", works:[{name:"《吕氏春秋》",url:"https://ctext.org/lv-shi-chun-qiu/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/lv-shi-chun-qiu/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%91%82%E6%B0%8F%E6%98%A5%E7%A7%8B"}]}] },
        { name:"刘安", school:"杂家", era:"西汉（前179-前122）", bio:"刘邦之孙，淮南王。组织门客编纂《淮南子》。好求道术，民间传说\"一人得道，鸡犬升天\"典故与其有关。", thought:"以道家思想为主，兼采儒、法、阴阳等家。\"塞翁失马，焉知非福\"的辩证思想出自此书。\"夫道者，覆天载地\"。", works:[{name:"《淮南子》",url:"https://ctext.org/huainanzi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/huainanzi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%B7%AE%E5%8D%97%E5%AD%90"}]}] },
        { name:"刘向", school:"杂家", era:"西汉（前77-前6）", bio:"字子政，沛县人。西汉著名经学家、目录学家、文学家。主持整理国家藏书，编纂《别录》，是中国目录学的开创者。", thought:"整理先秦至汉初典籍，编纂《战国策》《说苑》《新序》《列女传》等。为中国古典文献学奠基。", works:[{name:"《战国策》",url:"https://ctext.org/zhan-guo-ce/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhan-guo-ce/zh"}]},{name:"《说苑》",url:"https://ctext.org/shuo-yuan/zh"},{name:"《新序》",url:"https://ctext.org/xin-xu/zh"},{name:"《列女传》",url:"https://ctext.org/lie-nv-zhuan/zh"}] },

        // ================================================================
        //                  农家人物
        // ================================================================
        { name:"许行", school:"农家", era:"战国（约前4世纪）", bio:"楚国人。农家代表人物，主张君民并耕。从神农氏的传说出发，主张回归农耕社会。", thought:"\"贤者与民并耕而食，饔飧而治\"——君主应和百姓一起种地劳动。反对社会分工和等级制度。", works:[{name:"《孟子·滕文公上》载许行事迹",url:"https://ctext.org/mengzi/teng-wen-gong-i/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/mengzi/teng-wen-gong-i/zh"}]}] },

        // ================================================================
        //                  小说家
        // ================================================================
        { name:"虞初", school:"小说家", era:"西汉（约前2世纪）", bio:"河南洛阳人。西汉方士，小说家代表人物。\"小说\"在先秦诸子中指街谈巷议之说。", thought:"采集民间故事传说，记录百姓街谈巷议。保存了大量民间文化资料。后世将民间故事类著作称为\"虞初体\"。", works:[{name:"《虞初周说》(佚)",url:"https://zh.wikipedia.org/wiki/%E8%99%9E%E5%88%9D"}] },

        // ================================================================
        //                  医家人物
        // ================================================================
        { name:"扁鹊", school:"医家", era:"战国（约前407-前310）", bio:"姓秦名缓，字越人，渤海郡鄚人。被誉为\"医祖\"。精通望、闻、问、切四诊法。\"扁鹊见蔡桓公\"故事流传千古。", thought:"\"信巫不信医\"者不治。建立望闻问切的诊断方法体系。\"六不治\"理论。", works:[{name:"《难经》(传)",url:"https://ctext.org/wiki.pl?if=gb&res=927920",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wiki.pl?if=gb&res=927920"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%9B%A3%E7%B6%93"}]}] },
        { name:"华佗", school:"医家", era:"东汉末（约145-208）", bio:"字元化，沛国谯县人。被尊为\"外科鼻祖\"。发明麻沸散（世界最早的全身麻醉药）和五禽戏（健身操）。", thought:"\"治未病\"的预防医学思想。创制麻沸散进行外科手术。\"五禽戏\"模仿虎鹿熊猿鸟锻炼身体。", works:[{name:"《中藏经》(传)",url:"https://zh.wikisource.org/wiki/%E4%B8%AD%E8%97%8F%E7%B6%93",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%B8%AD%E8%97%8F%E7%B6%93"}]}] },
        { name:"张仲景", school:"医家", era:"东汉（约150-219）", bio:"名机，字仲景，南阳涅阳人。被尊为\"医圣\"。著《伤寒杂病论》，奠定中医临床医学基础。", thought:"\"辨证论治\"——根据疾病的症状表现进行辨别诊断和治疗。创立\"六经辨证\"体系，确立方剂学规范。", works:[{name:"《伤寒杂病论》",url:"https://zh.wikisource.org/wiki/%E5%82%B7%E5%AF%92%E9%9B%9C%E7%97%85%E8%AB%96",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%82%B7%E5%AF%92%E9%9B%9C%E7%97%85%E8%AB%96"}]},{name:"《金匮要略》",url:"https://zh.wikisource.org/wiki/%E9%87%91%E5%8C%B1%E8%A6%81%E7%95%A5"}] },
        { name:"孙思邈", school:"医家", era:"唐代（581-682）", bio:"京兆华原人。被尊为\"药王\"。相传享年101岁。一生致力于医学研究和临床实践，救治无数病人。", thought:"\"人命至重，有贵千金\"——一条人命价值千金。\"大医精诚\"——论述医德的千古名文。", works:[{name:"《千金要方》",url:"https://zh.wikisource.org/wiki/%E5%8D%83%E9%87%91%E8%A6%81%E6%96%B9",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%8D%83%E9%87%91%E8%A6%81%E6%96%B9"}]},{name:"《千金翼方》",url:"https://zh.wikisource.org/wiki/%E5%8D%83%E9%87%91%E7%BF%BC%E6%96%B9"}] },
        { name:"李时珍", school:"医家", era:"明代（1518-1593）", bio:"字东璧，号濒湖，蕲州人。著《本草纲目》，历时27年，收药物1892种，附方11096则。被达尔文称为\"中国古代百科全书\"。", thought:"\"医之为道，非精不能明其理，非博不能致其得。\"以实证精神纠正前人药学错误。科学分类法。", works:[{name:"《本草纲目》",url:"https://zh.wikisource.org/wiki/%E6%9C%AC%E8%8D%89%E7%B6%B1%E7%9B%AE",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%9C%AC%E8%8D%89%E7%B6%B1%E7%9B%AE"}]},{name:"《濒湖脉学》",url:"https://zh.wikisource.org/wiki/%E7%80%95%E6%B9%96%E8%84%88%E5%AD%B8"}] },
        { name:"黄帝（传说）", school:"医家", era:"上古传说", bio:"传说中的华夏始祖。《黄帝内经》假托黄帝与岐伯的问答，是中国现存最早的医学经典。", thought:"《黄帝内经》建立了完整的中医理论体系：阴阳五行、脏腑经络、病因病机、诊法治则。\"上医治未病\"。", works:[{name:"《黄帝内经·素问》",url:"https://ctext.org/huangdi-neijing/su-wen/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/huangdi-neijing/su-wen/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%BB%83%E5%B8%9D%E5%85%A7%E7%B6%93"}]},{name:"《黄帝内经·灵枢》",url:"https://ctext.org/huangdi-neijing/ling-shu/zh"}] },

        // ================================================================
        //                  中国古典文学
        // ================================================================
        { name:"屈原", school:"中国古典文学", era:"战国·楚国（前340-前278）", bio:"名平，字原。中国浪漫主义文学的开创者，\"楚辞\"的创立者。忠君爱国却遭谗被逐，端午节即为纪念屈原。", thought:"\"路漫漫其修远兮，吾将上下而求索。\"\"长太息以掩涕兮，哀民生之多艰。\"以香草美人比喻高洁品格。", works:[{name:"《离骚》",url:"https://zh.wikisource.org/wiki/%E9%9B%A2%E9%A8%B7",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%9B%A2%E9%A8%B7"},{label:"中国哲学书电子化",url:"https://ctext.org/chu-ci/li-sao/zh"}]},{name:"《楚辞》",url:"https://ctext.org/chu-ci/zh"},{name:"《天问》",url:"https://ctext.org/chu-ci/tian-wen/zh"}] },
        { name:"司马迁", school:"中国古典文学", era:"西汉（前145-前87）", bio:"字子长，夏阳人。中国古代伟大的史学家、文学家。忍受宫刑之辱，发奋著书。\"史家之绝唱，无韵之离骚\"。", thought:"\"究天人之际，通古今之变，成一家之言。\"以\"不虚美、不隐恶\"的实录精神著史。开创纪传体通史。", works:[{name:"《史记》",url:"https://ctext.org/shiji/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shiji/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98"}]}] },
        { name:"陶渊明", school:"中国古典文学", era:"东晋（365-427）", bio:"名潜，字元亮，号五柳先生，浔阳柴桑人。\"田园诗派\"鼻祖。\"不为五斗米折腰\"辞官归隐。", thought:"\"采菊东篱下，悠然见南山。\"追求自然纯朴的田园生活。\"桃花源\"成为理想社会的代名词。", works:[{name:"《陶渊明集》",url:"https://zh.wikisource.org/wiki/%E9%99%B6%E6%B7%B5%E6%98%8E%E9%9B%86",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%99%B6%E6%B7%B5%E6%98%8E%E9%9B%86"}]},{name:"《桃花源记》",url:"https://zh.wikisource.org/wiki/%E6%A1%83%E8%8A%B1%E6%BA%90%E8%A8%98"}] },
        { name:"李白", school:"中国古典文学", era:"唐代（701-762）", bio:"字太白，号青莲居士。\"诗仙\"。中国最伟大的浪漫主义诗人之一。豪放不羁，诗风雄奇飘逸。", thought:"\"天生我材必有用，千金散尽还复来。\"\"长风破浪会有时，直挂云帆济沧海。\"自由奔放的精神。", works:[{name:"《李太白集》",url:"https://zh.wikisource.org/wiki/%E6%9D%8E%E5%A4%AA%E7%99%BD%E9%9B%86",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%9D%8E%E5%A4%AA%E7%99%BD%E9%9B%86"}]}] },
        { name:"杜甫", school:"中国古典文学", era:"唐代（712-770）", bio:"字子美，号少陵野老。\"诗圣\"。中国最伟大的现实主义诗人。一生颠沛流离，忧国忧民。", thought:"\"安得广厦千万间，大庇天下寒士俱欢颜。\"\"朱门酒肉臭，路有冻死骨。\"深沉的社会责任感。", works:[{name:"《杜工部集》",url:"https://zh.wikisource.org/wiki/%E6%9D%9C%E5%B7%A5%E9%83%A8%E9%9B%86",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%9D%9C%E5%B7%A5%E9%83%A8%E9%9B%86"}]}] },
        { name:"苏轼", school:"中国古典文学", era:"北宋（1037-1101）", bio:"字子瞻，号东坡居士，眉州眉山人。\"唐宋八大家\"之一。诗、词、文、书、画皆达巅峰，是中国文化史上罕见的全才。", thought:"\"大江东去，浪淘尽，千古风流人物。\"豁达乐观的人生态度。\"竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。\"", works:[{name:"《东坡全集》",url:"https://zh.wikisource.org/wiki/%E6%9D%B1%E5%9D%A1%E5%85%A8%E9%9B%86",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%9D%B1%E5%9D%A1%E5%85%A8%E9%9B%86"}]}] },

        // ================================================================
        //                  中国近现代文学
        // ================================================================
        { name:"鲁迅", school:"中国近现代文学", era:"近代（1881-1936）", bio:"原名周树人，字豫才，浙江绍兴人。中国现代文学奠基人，\"民族魂\"。弃医从文，以笔为武器唤醒国民。", thought:"\"横眉冷对千夫指，俯首甘为孺子牛。\"深刻批判国民性。\"救救孩子\"的呐喊。\"立人\"思想。", works:[{name:"《呐喊》",url:"https://zh.wikisource.org/wiki/%E5%91%90%E5%96%8A",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%91%90%E5%96%8A"}]},{name:"《狂人日记》",url:"https://zh.wikisource.org/wiki/%E7%8B%82%E4%BA%BA%E6%97%A5%E8%A8%98"},{name:"《阿Q正传》",url:"https://zh.wikisource.org/wiki/%E9%98%BFQ%E6%AD%A3%E5%82%B3"}] },

        // ================================================================
        //                  西方哲学与文学
        // ================================================================
        { name:"莎士比亚", school:"西方文学", era:"英国（1564-1616）", bio:"英国戏剧家、诗人。人类文学史上最伟大的作家之一。一生创作了37部戏剧、154首十四行诗。", thought:"\"生存还是毁灭，这是一个问题。\"\"全世界是一个舞台。\"深刻揭示人性的复杂与矛盾。", works:[{name:"《哈姆雷特》",url:"https://www.gutenberg.org/ebooks/1524"},{name:"《罗密欧与朱丽叶》",url:"https://www.gutenberg.org/ebooks/1112"},{name:"《麦克白》",url:"https://www.gutenberg.org/ebooks/1533"}] },
        { name:"柏拉图", school:"西方哲学", era:"古希腊（前427-前347）", bio:"苏格拉底弟子，亚里士多德老师。古希腊最伟大的哲学家之一。创建\"学园\"（Academy），西方学院的起源。", thought:"创立\"理念论\"——感官世界是理念世界的影子。\"洞穴之喻\"说明人类认识的局限。哲学王治国的理想。", works:[{name:"《理想国》",url:"https://www.gutenberg.org/ebooks/1497"},{name:"《会饮篇》",url:"https://www.gutenberg.org/ebooks/1600"}] },
        { name:"亚里士多德", school:"西方哲学", era:"古希腊（前384-前322）", bio:"柏拉图弟子，亚历山大大帝老师。西方学术的百科全书式人物，\"逻辑学之父\"。几乎涉猎所有学科领域。", thought:"建立形式逻辑（三段论）。\"四因说\"解释事物存在。\"中庸之道\"作为伦理标准。\"人是政治的动物\"。", works:[{name:"《形而上学》",url:"https://www.gutenberg.org/ebooks/6763"},{name:"《尼各马可伦理学》",url:"https://www.gutenberg.org/ebooks/8438"},{name:"《政治学》",url:"https://www.gutenberg.org/ebooks/6762"}] },
        { name:"康德", school:"西方哲学", era:"德国（1724-1804）", bio:"德国古典哲学创始人。\"哥白尼式革命\"扭转了哲学的方向。一生未曾离开故乡柯尼斯堡。", thought:"三大批判：《纯粹理性批判》《实践理性批判》《判断力批判》。\"人为自然立法\"。\"绝对命令\"——道德律。\"头上的星空和心中的道德律\"。", works:[{name:"《纯粹理性批判》",url:"https://www.gutenberg.org/ebooks/4280"},{name:"《实践理性批判》",url:"https://www.gutenberg.org/ebooks/5683"}] },
        { name:"苏格拉底", school:"西方哲学", era:"古希腊（前469-前399）", bio:"古希腊伟大的哲学家，西方哲学的奠基者之一。\"自知无知\"是他的名言。最终被雅典公民投票判处死刑。", thought:"\"认识你自己\"。\"未经审视的人生不值得过\"。产婆术（对话法）——通过提问引导他人发现真理。\"知识即美德\"。", works:[{name:"柏拉图《申辩篇》载苏格拉底",url:"https://www.gutenberg.org/ebooks/1656"},{name:"色诺芬《回忆苏格拉底》",url:"https://www.gutenberg.org/ebooks/1177"}] },

        // ================================================================
        //                  上古传说
        // ================================================================
        { name:"伏羲", school:"上古传说", era:"远古", bio:"又称宓羲、庖牺，华夏太古三皇之一。传说他根据天地万物的变化发明了八卦，创造了文字符号，教民结网捕鱼、驯养牲畜。", thought:"\"一画开天\"——画八卦以通神明之德、以类万物之情。制嫁娶之礼，创书契文字，始作琴瑟。", works:[{name:"《周易》八卦（传为伏羲所画）",url:"https://ctext.org/book-of-changes/zh"}] },
        { name:"女娲", school:"上古传说", era:"远古", bio:"中国上古神话中的创世女神。传说她炼五色石补天、抟黄土造人、制定婚姻之制。与伏羲为兄妹或夫妻。", thought:"\"炼石补天\"象征抗争自然灾害。\"抟土造人\"是中国创世神话的核心。\"制笙簧\"首创音乐。", works:[{name:"《山海经》载女娲事迹",url:"https://ctext.org/shan-hai-jing/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shan-hai-jing/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93"}]}] },
        { name:"神农氏", school:"上古传说", era:"远古", bio:"又称炎帝，华夏三皇之一。传说他亲尝百草发明医药，教民耕种五谷，制作耒耜，开创农耕文明。", thought:"\"尝百草\"——以身试毒发展医药学。发明农耕工具，开创华夏农业文明。\"日中为市\"建立集市贸易。", works:[{name:"《神农本草经》（托名）",url:"https://zh.wikisource.org/wiki/%E7%A5%9E%E8%BE%B2%E6%9C%AC%E8%8D%89%E7%B6%93",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%A5%9E%E8%BE%B2%E6%9C%AC%E8%8D%89%E7%B6%93"}]}] },
        { name:"尧", school:"上古传说", era:"远古（约前2356-前2255）", bio:"帝喾之子，名放勋。五帝之一。以仁德著称，实行禅让制将帝位传给舜。是中国上古\"圣王\"的典范。", thought:"\"允恭克让，光被四表\"。设立官制，制定历法。建立禅让制度——选贤与能。\"无为而治\"的治国理想。", works:[{name:"《尚书·尧典》",url:"https://ctext.org/shang-shu/yao-dian/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shang-shu/yao-dian/zh"}]}] },
        { name:"舜", school:"上古传说", era:"远古（约前2294-前2184）", bio:"姚姓，名重华。五帝之一。以大孝闻名，历尽磨难而德行不衰。尧禅让帝位于舜，舜后又禅让于禹。", thought:"\"父顽、母嚚、弟傲，能和以孝。\"大孝至诚感天动地。\"明德慎罚\"。完善官制，巡行四方。", works:[{name:"《尚书·舜典》",url:"https://ctext.org/shang-shu/shun-dian/zh"}] },
        { name:"大禹", school:"上古传说", era:"远古（约前2200-前2100）", bio:"姒姓，名文命。夏朝开国之君。奉舜之命治理洪水，三过家门而不入，历时十三年终平水患。", thought:"\"三过家门而不入\"的公而忘私精神。改堵为疏的治水方法。划天下为九州。由禅让制转向世袭制。", works:[{name:"《尚书·禹贡》",url:"https://ctext.org/shang-shu/yu-gong/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shang-shu/yu-gong/zh"}]},{name:"《山海经》相关记载",url:"https://ctext.org/shan-hai-jing/zh"}] },
        { name:"仓颉", school:"上古传说", era:"远古", bio:"传说中汉字的创造者，黄帝的史官。传说他\"四目灵光\"，观察鸟兽足迹和自然万物之形而造字。", thought:"\"仓颉造字，天雨粟，鬼夜哭\"——文字的发明改变了人类文明的进程。从结绳记事到文字记录的飞跃。", works:[{name:"《说文解字·序》载仓颉事迹",url:"https://ctext.org/shuo-wen-jie-zi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shuo-wen-jie-zi/zh"}]}] },

        // ================================================================
        //                  帝王将相
        // ================================================================
        { name:"秦始皇", school:"帝王将相", era:"秦代（前259-前210）", bio:"嬴姓赵氏，名政。中国历史上第一位皇帝。统一六国，建立中央集权制国家。\"千古一帝\"。", thought:"废分封行郡县。统一文字、度量衡、货币、车轨。修长城御外敌。\"焚书坑儒\"统一思想。\"皇帝\"称号的开创者。", works:[{name:"《史记·秦始皇本纪》",url:"https://ctext.org/shiji/qin-shi-huang-ben-ji/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shiji/qin-shi-huang-ben-ji/zh"}]}] },
        { name:"汉武帝", school:"帝王将相", era:"西汉（前156-前87）", bio:"刘彻，西汉第七位皇帝。在位54年，文治武功皆达西汉巅峰。\"罢黜百家，独尊儒术\"。", thought:"接受董仲舒建议独尊儒术。派张骞出使西域开辟丝绸之路。北击匈奴扬国威。设太学兴教育。", works:[{name:"《史记·武帝本纪》",url:"https://ctext.org/shiji/xiao-wu-ben-ji/zh"},{name:"《汉书·武帝纪》",url:"https://ctext.org/han-shu/wu-di-ji/zh"}] },
        { name:"唐太宗", school:"帝王将相", era:"唐代（598-649）", bio:"李世民，唐朝第二位皇帝。发动玄武门之变夺位。开创\"贞观之治\"，被北方民族尊为\"天可汗\"。", thought:"\"以铜为镜，可以正衣冠；以古为镜，可以知兴替；以人为镜，可以明得失。\"虚心纳谏，任用贤臣。", works:[{name:"《贞观政要》",url:"https://ctext.org/zhen-guan-zheng-yao/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/zhen-guan-zheng-yao/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%B2%9E%E8%A7%80%E6%94%BF%E8%A6%81"}]},{name:"《帝范》",url:"https://zh.wikisource.org/wiki/%E5%B8%9D%E7%AF%84"}] },
        { name:"武则天", school:"帝王将相", era:"唐代（624-705）", bio:"中国历史上唯一的正统女皇帝。年号\"周\"，称\"则天大圣皇帝\"。当政期间国力强盛，史称\"贞观遗风\"。", thought:"推行科举制度，打破门阀世族垄断。善用人才，不拘出身。\"无字碑\"留给后人评说。", works:[{name:"《旧唐书·则天皇后纪》",url:"https://ctext.org/wiki.pl?if=gb&chapter=272714"}] },
        { name:"诸葛亮", school:"帝王将相", era:"三国·蜀汉（181-234）", bio:"字孔明，号卧龙，琅琊阳都人。三国时期蜀汉丞相。\"鞠躬尽瘁，死而后已\"的千古名相。", thought:"\"非淡泊无以明志，非宁静无以致远。\"隆中对三分天下战略。\"出师表\"忠君报国。依法治蜀。", works:[{name:"《出师表》",url:"https://zh.wikisource.org/wiki/%E5%87%BA%E5%B8%AB%E8%A1%A8",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%87%BA%E5%B8%AB%E8%A1%A8"}]},{name:"《诫子书》",url:"https://zh.wikisource.org/wiki/%E8%AA%A1%E5%AD%90%E6%9B%B8"}] },
        { name:"曹操", school:"帝王将相", era:"东汉末-三国（155-220）", bio:"字孟德，沛国谯县人。东汉末年杰出的政治家、军事家、文学家。统一北方，奠基曹魏。建安文学领袖。", thought:"\"对酒当歌，人生几何\"的壮怀激烈。\"老骥伏枥，志在千里\"的进取精神。唯才是举的用人之道。", works:[{name:"曹操诗集",url:"https://zh.wikisource.org/wiki/Author:%E6%9B%B9%E6%93%8D",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E6%9B%B9%E6%93%8D"}]}] },
        { name:"岳飞", school:"帝王将相", era:"南宋（1103-1142）", bio:"字鹏举，相州汤阴人。南宋抗金名将，中国历史上最著名的民族英雄之一。背刺\"尽忠报国\"。被秦桧陷害冤杀。", thought:"\"莫等闲、白了少年头，空悲切。\"《满江红》抒发壮志未酬。\"文臣不爱钱，武臣不惜死，天下太平矣。\"", works:[{name:"《满江红》",url:"https://zh.wikisource.org/wiki/%E6%BB%BF%E6%B1%9F%E7%B4%85_(%E5%B2%B3%E9%A3%9B)",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%BB%BF%E6%B1%9F%E7%B4%85_(%E5%B2%B3%E9%A3%9B)"}]}] },
        { name:"康熙帝", school:"帝王将相", era:"清代（1654-1722）", bio:"爱新觉罗·玄烨，清朝第四位皇帝。在位61年，是中国历史上在位最长的皇帝。开创\"康乾盛世\"。", thought:"平三藩、收台湾、抗沙俄、征噶尔丹，奠定清朝疆域。崇尚儒学，尊孔重教。编纂《康熙字典》。", works:[{name:"《康熙字典》",url:"https://zh.wikisource.org/wiki/%E5%BA%B7%E7%86%99%E5%AD%97%E5%85%B8",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%BA%B7%E7%86%99%E5%AD%97%E5%85%B8"}]},{name:"《庭训格言》",url:"https://zh.wikisource.org/wiki/%E5%BA%AD%E8%A8%93%E6%A0%BC%E8%A8%80"}] },

        // ================================================================
        //                  蒙学经典
        // ================================================================
        { name:"《三字经》", school:"蒙学经典", era:"南宋-明清", bio:"中国传统蒙学三大读物之一。以三字一句的韵文形式编写，涵盖历史、哲学、天文、地理、道德等内容。全文约1100字。", thought:"\"人之初，性本善。性相近，习相远。\"\"苟不教，性乃迁。教之道，贵以专。\"系统阐述儒家教育理念。", annotation:"传为南宋王应麟所作。历代多有增补。被联合国教科文组织列入\"世界儿童道德教育丛书\"。", works:[{name:"《三字经》全文",url:"https://ctext.org/three-character-classic/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/three-character-classic/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%B8%89%E5%AD%97%E7%B6%93"}]}] },
        { name:"《百家姓》", school:"蒙学经典", era:"北宋", bio:"中国传统蒙学三大读物之一。将常见姓氏编为四字韵语，便于诵读记忆。收录姓氏504个（单姓444个，复姓60个）。", thought:"\"赵钱孙李，周吴郑王。\"以当时国姓赵排首位。是了解中国姓氏文化和宗族制度的重要读本。", annotation:"成书于北宋初年（约960年代），作者佚名。钱塘（杭州）一带儒生所作。赵为国姓排第一，钱为吴越国姓排第二。", works:[{name:"《百家姓》全文",url:"https://ctext.org/bai-jia-xing/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/bai-jia-xing/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%99%BE%E5%AE%B6%E5%A7%93"}]}] },
        { name:"《千字文》", school:"蒙学经典", era:"南朝梁（约535年）", bio:"中国传统蒙学三大读物之一。由1000个不重复的汉字组成四言韵文，涵盖天文地理、历史人物、修身处世等内容。", thought:"\"天地玄黄，宇宙洪荒。日月盈昃，辰宿列张。\"以四字韵文概述自然万物和人文社会。千字无一重复，堪称文学奇迹。", annotation:"南朝梁周兴嗣奉梁武帝之命编撰。传说他一夜白头而成此文。是中国最早的识字课本之一。", works:[{name:"《千字文》全文",url:"https://ctext.org/qian-zi-wen/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/qian-zi-wen/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%8D%83%E5%AD%97%E6%96%87"}]}] },
        { name:"《弟子规》", school:"蒙学经典", era:"清代（约1662年）", bio:"原名《训蒙文》，清代儒学教育的重要蒙学读本。以《论语·学而》\"弟子入则孝，出则悌\"为总纲，分七部分阐述行为规范。", thought:"\"弟子规，圣人训。首孝悌，次谨信。泛爱众，而亲仁。有余力，则学文。\"以儒家伦理为核心的行为守则。", annotation:"清代李毓秀原著《训蒙文》，后经贾存仁修订改名《弟子规》。共360句1080字。", works:[{name:"《弟子规》全文",url:"https://ctext.org/di-zi-gui/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/di-zi-gui/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%BC%9F%E5%AD%90%E8%A6%8F"}]}] },
        { name:"《增广贤文》", school:"蒙学经典", era:"明清", bio:"又名《昔时贤文》《古今贤文》。以对偶句形式汇集古代格言谚语。对人情世态的深刻洞察，是民间智慧的结晶。", thought:"\"良药苦口利于病，忠言逆耳利于行。\"\"近水知鱼性，近山识鸟音。\"\"画龙画虎难画骨，知人知面不知心。\"", works:[{name:"《增广贤文》全文",url:"https://zh.wikisource.org/wiki/%E5%A2%9E%E5%BB%A3%E8%B3%A2%E6%96%87",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A2%9E%E5%BB%A3%E8%B3%A2%E6%96%87"}]}] },
        { name:"《声律启蒙》", school:"蒙学经典", era:"清代", bio:"清代车万育所作。以对仗联句的形式教授声韵格律，是学习古典诗词对联的入门读物。", thought:"\"云对雨，雪对风，晚照对晴空。\"通过平仄对仗训练培养诗词韵律感。是中国传统音韵学的启蒙教材。", works:[{name:"《声律启蒙》全文",url:"https://zh.wikisource.org/wiki/%E8%81%B2%E5%BE%8B%E5%95%9F%E8%92%99",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%81%B2%E5%BE%8B%E5%95%9F%E8%92%99"}]}] },
        { name:"《幼学琼林》", school:"蒙学经典", era:"明清", bio:"又名《幼学须知》《成语考》。百科全书式蒙学读本，以对偶句形式编写，涵盖天文、地理、人事、典故等。", thought:"\"混沌初开，乾坤始奠\"开篇。每句引用典故，是学习成语典故的重要来源。\"读了幼学走天下\"。", works:[{name:"《幼学琼林》全文",url:"https://ctext.org/youxue-qionglin/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/youxue-qionglin/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%B9%BC%E5%AD%B8%E7%93%8A%E6%9E%97"}]}] },

        // ================================================================
        //                  唐诗宋词总集
        // ================================================================
        { name:"《唐诗三百首》", school:"唐诗宋词", era:"清代（1763年编）", bio:"清代孙洙（蘅塘退士）编选。从《全唐诗》中选取77位诗人的311首诗，是中国流传最广的唐诗选本。\"熟读唐诗三百首，不会吟诗也会吟。\"", thought:"选诗兼顾各体（五古、七古、五律、七律、五绝、七绝等），从初唐到晚唐名家名篇俱备。李白、杜甫、王维等巨匠作品荟萃。", annotation:"编者蘅塘退士（孙洙），以\"因专就博，家塾课本\"为编选宗旨。是中国人接触唐诗的第一选本。", works:[{name:"《唐诗三百首》全文",url:"https://ctext.org/tangshi-sanbaishou/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/tangshi-sanbaishou/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%94%90%E8%A9%A9%E4%B8%89%E7%99%BE%E9%A6%96"}]}] },
        { name:"《全唐诗》", school:"唐诗宋词", era:"清代（1705年编）", bio:"清康熙年间编纂的唐代诗歌总集。收录唐代及五代诗人2529人的诗作49403首。是唐诗最完备的汇编。", thought:"\"诗至唐而集大成\"——从初唐四杰到晚唐小李杜，唐诗代表了中国古典诗歌的最高成就。", annotation:"清曹寅等奉敕编纂。以明胡震亨《唐音统签》和清季振宜《唐诗》为底本汇编。共900卷。", works:[{name:"《全唐诗》在线",url:"https://ctext.org/quantangshi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/quantangshi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%85%A8%E5%94%90%E8%A9%A9"}]}] },
        { name:"《宋词三百首》", school:"唐诗宋词", era:"清末民初（1924年编）", bio:"朱孝臧（彊村）编选的宋词选本。选录宋代词人88家的词作300首。是与《唐诗三百首》相呼应的宋词入门选本。", thought:"兼收豪放派与婉约派之精华。苏轼、辛弃疾之豪迈，柳永、李清照之婉约，尽入其中。", works:[{name:"《宋词三百首》在线",url:"https://zh.wikisource.org/wiki/%E5%AE%8B%E8%A9%9E%E4%B8%89%E7%99%BE%E9%A6%96",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%AE%8B%E8%A9%9E%E4%B8%89%E7%99%BE%E9%A6%96"}]}] },
        { name:"《全宋词》", school:"唐诗宋词", era:"近代（1940年编）", bio:"唐圭璋编纂的宋代词作总集。收录宋代词人1330余家的词作约20000首。是宋词最完备的汇编。", thought:"宋词上承唐五代词，发展为与唐诗并峙的文学高峰。从晏殊、柳永到苏轼、辛弃疾，风格多元。", works:[{name:"《全宋词》相关",url:"https://zh.wikisource.org/wiki/%E5%85%A8%E5%AE%8B%E8%A9%9E",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%85%A8%E5%AE%8B%E8%A9%9E"}]}] },
        { name:"《古文观止》", school:"唐诗宋词", era:"清代（1695年编）", bio:"清代吴楚材、吴调侯编选的古文选本。选录先秦至明代优秀散文222篇。\"观止\"即看到这里就够了——意谓精华尽在此中。", thought:"从《左传》到明代归有光，每篇皆为千古名文。是学习古文写作的最佳范本。", annotation:"\"观止\"二字出自《左传》\"季札观乐\"。全书12卷，按时代排列。", works:[{name:"《古文观止》全文",url:"https://ctext.org/guwen-guanzhi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/guwen-guanzhi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%8F%A4%E6%96%87%E8%A7%80%E6%AD%A2"}]}] },
        { name:"《昭明文选》", school:"唐诗宋词", era:"南朝梁（约530年）", bio:"南朝梁太子萧统编纂的中国现存最早的诗文总集。选录先秦至梁代130余位作者的700余篇作品。", thought:"\"事出于沉思，义归乎翰藻\"——选文标准重文采。对后世文学选本影响极大。\"文选学\"成为专门学问。", works:[{name:"《文选》全文",url:"https://ctext.org/wen-xuan/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/wen-xuan/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%98%AD%E6%98%8E%E6%96%87%E9%81%B8"}]}] },
        { name:"《乐府诗集》", school:"唐诗宋词", era:"北宋（约1080年编）", bio:"宋代郭茂倩编纂的乐府诗总集。收录先秦至唐五代乐府诗5000余首，分12大类。是研究古代乐府最完备的文献。", thought:"保存了大量民间歌谣和文人乐府诗。\"敕勒歌\"\"木兰诗\"\"孔雀东南飞\"等名篇均收录其中。", works:[{name:"《乐府诗集》全文",url:"https://zh.wikisource.org/wiki/%E6%A8%82%E5%BA%9C%E8%A9%A9%E9%9B%86",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%A8%82%E5%BA%9C%E8%A9%A9%E9%9B%86"}]}] },

        // ================================================================
        //                  更多中国古典文学
        // ================================================================
        { name:"王维", school:"中国古典文学", era:"唐代（701-761）", bio:"字摩诘，号摩诘居士。\"诗佛\"。诗画俱佳，苏轼赞其\"诗中有画，画中有诗\"。晚年好佛，隐居辋川。", thought:"\"空山新雨后，天气晚来秋。\"\"大漠孤烟直，长河落日圆。\"将禅意融入山水诗，开创\"诗中有画\"的境界。", works:[{name:"《王右丞集》",url:"https://zh.wikisource.org/wiki/Author:%E7%8E%8B%E7%B6%AD",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E7%8E%8B%E7%B6%AD"}]}] },
        { name:"白居易", school:"中国古典文学", era:"唐代（772-846）", bio:"字乐天，号香山居士。唐代伟大的现实主义诗人。倡导\"新乐府运动\"，主张\"文章合为时而著，歌诗合为事而作\"。", thought:"诗歌语言平易近人，\"老妪能解\"。《长恨歌》《琵琶行》是叙事诗的巅峰。关注民生疾苦。", works:[{name:"《白氏长庆集》",url:"https://zh.wikisource.org/wiki/Author:%E7%99%BD%E5%B1%85%E6%98%93",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E7%99%BD%E5%B1%85%E6%98%93"}]},{name:"《长恨歌》",url:"https://zh.wikisource.org/wiki/%E9%95%B7%E6%81%A8%E6%AD%8C"}] },
        { name:"李清照", school:"中国古典文学", era:"两宋（1084-约1155）", bio:"号易安居士，济南人。\"千古第一才女\"。婉约派词人代表。前期词风清丽，后期词风沉郁悲凉。", thought:"\"生当作人杰，死亦为鬼雄。\"\"寻寻觅觅，冷冷清清，凄凄惨惨戚戚。\"以女性视角写出深沉的家国之思。", works:[{name:"《漱玉词》",url:"https://zh.wikisource.org/wiki/Author:%E6%9D%8E%E6%B8%85%E7%85%A7",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E6%9D%8E%E6%B8%85%E7%85%A7"}]}] },
        { name:"辛弃疾", school:"中国古典文学", era:"南宋（1140-1207）", bio:"字幼安，号稼轩。\"词中之龙\"。豪放派词人代表。少年时曾率众起义抗金，后投归南宋却壮志难酬。", thought:"\"醉里挑灯看剑，梦回吹角连营。\"\"众里寻他千百度，蓦然回首，那人却在灯火阑珊处。\"以词抒发爱国豪情。", works:[{name:"《稼轩长短句》",url:"https://zh.wikisource.org/wiki/Author:%E8%BE%9B%E6%A3%84%E7%96%BE",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E8%BE%9B%E6%A3%84%E7%96%BE"}]}] },
        { name:"陆游", school:"中国古典文学", era:"南宋（1125-1210）", bio:"字务观，号放翁。南宋最伟大的爱国诗人，一生作诗近万首，现存9300余首。", thought:"\"王师北定中原日，家祭无忘告乃翁。\"\"位卑未敢忘忧国。\"临终仍心系国家统一大业。", works:[{name:"《剑南诗稿》",url:"https://zh.wikisource.org/wiki/Author:%E9%99%B8%E6%B8%B8",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E9%99%B8%E6%B8%B8"}]}] },
        { name:"韩愈", school:"中国古典文学", era:"唐代（768-824）", bio:"字退之，号昌黎。\"唐宋八大家\"之首。古文运动领袖，提倡\"文以载道\"。谥号\"文\"，世称\"韩文公\"。", thought:"\"文以载道\"——文章应承载道德义理。\"业精于勤荒于嬉，行成于思毁于随。\"复兴古文运动，反对骈文。", works:[{name:"《韩昌黎集》",url:"https://zh.wikisource.org/wiki/Author:%E9%9F%93%E6%84%88",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E9%9F%93%E6%84%88"}]},{name:"《师说》",url:"https://zh.wikisource.org/wiki/%E5%B8%AB%E8%AA%AA"}] },
        { name:"曹雪芹", school:"中国古典文学", era:"清代（约1715-约1763）", bio:"名霑，号雪芹。中国最伟大的小说家。出身显赫而后家道衰落，以十年心血写就《红楼梦》。", thought:"\"满纸荒唐言，一把辛酸泪。\"以贾府兴衰映射封建社会的末路。人物刻画达到中国古典小说的最高水平。", works:[{name:"《红楼梦》",url:"https://ctext.org/hongloumeng/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/hongloumeng/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E7%B4%85%E6%A8%93%E5%A4%A2"}]}] },
        { name:"罗贯中", school:"中国古典文学", era:"元末明初（约1330-约1400）", bio:"名本，字贯中。中国章回体小说鼻祖。著《三国演义》，中国古典四大名著之一。", thought:"\"天下大势，分久必合，合久必分。\"以三国史实为基础，塑造了刘备、曹操、诸葛亮等经典人物形象。", works:[{name:"《三国演义》",url:"https://ctext.org/sanguo-yanyi/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/sanguo-yanyi/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E6%BC%94%E7%BE%A9"}]}] },
        { name:"施耐庵", school:"中国古典文学", era:"元末明初（约1296-约1370）", bio:"名耳，字子安，号耐庵。中国古典四大名著之一《水浒传》的作者。", thought:"以北宋末年宋江起义为蓝本，塑造108位梁山好汉形象。\"逼上梁山\"成为反抗压迫的代名词。", works:[{name:"《水浒传》",url:"https://ctext.org/shuierta-zhuan/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/shuierta-zhuan/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%B0%B4%E6%BB%B8%E5%82%B3"}]}] },
        { name:"吴承恩", school:"中国古典文学", era:"明代（约1500-约1582）", bio:"字汝忠，号射阳山人，淮安人。中国古典四大名著之一《西游记》的作者。", thought:"以唐僧取经为线索，塑造孙悟空的反叛精神。\"踏平坎坷成大道\"——在困难中求取真经的精神。", works:[{name:"《西游记》",url:"https://ctext.org/xiyouji/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/xiyouji/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E8%A5%BF%E9%81%8A%E8%A8%98"}]}] },

        // ================================================================
        //                  中国近现代文学（扩充）
        // ================================================================
        { name:"巴金", school:"中国近现代文学", era:"近现代（1904-2005）", bio:"原名李尧棠，字芾甘。\"二十世纪中国文学的良心\"。\"激流三部曲\"和\"爱情三部曲\"是其代表作。", thought:"以文学抨击封建家庭制度。\"让每个人都得到春天\"的人道主义精神。晚年《随想录》反思文革。", works:[{name:"《家》",url:"https://zh.wikisource.org/wiki/%E5%AE%B6_(%E5%B7%B4%E9%87%91)",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%AE%B6_(%E5%B7%B4%E9%87%91)"}]},{name:"《随想录》",url:"https://zh.wikipedia.org/wiki/%E9%9A%8F%E6%83%B3%E5%BD%95"}] },
        { name:"老舍", school:"中国近现代文学", era:"近现代（1899-1966）", bio:"原名舒庆春，字舍予。\"人民艺术家\"。以京味小说和话剧著称。《骆驼祥子》《茶馆》是其代表作。", thought:"以平民视角描写北京市井生活。对小人物命运的深切同情。语言风趣幽默，\"京味\"浓郁。", works:[{name:"《骆驼祥子》",url:"https://zh.wikipedia.org/wiki/%E9%AA%86%E9%A7%9D%E7%A5%A5%E5%AD%90"},{name:"《茶馆》",url:"https://zh.wikipedia.org/wiki/%E8%8C%B6%E9%A6%86_(%E8%AF%9D%E5%89%A7)"}] },
        { name:"钱钟书", school:"中国近现代文学", era:"近现代（1910-1998）", bio:"字默存，号槐聚。学贯中西的大学者。其小说《围城》、学术巨著《管锥编》均为传世之作。", thought:"\"围在城里的人想逃出来，城外的人想冲进去。\"以机智幽默的笔法讽刺人性弱点。学术融贯中西。", works:[{name:"《围城》",url:"https://zh.wikipedia.org/wiki/%E5%9B%B4%E5%9F%8E"},{name:"《管锥编》",url:"https://zh.wikipedia.org/wiki/%E7%AE%A1%E9%94%A5%E7%BC%96"}] },
        { name:"沈从文", school:"中国近现代文学", era:"近现代（1902-1988）", bio:"湖南凤凰人。以描写湘西风土人情著称。代表作《边城》被誉为\"现代文学最纯净的一个小说文本\"。", thought:"\"我行过许多地方的桥，看过许多次数的云，喝过许多种类的酒，却只爱过一个正当最好年龄的人。\"田园牧歌式的人性之美。", works:[{name:"《边城》",url:"https://zh.wikipedia.org/wiki/%E8%BE%B9%E5%9F%8E_(%E5%B0%8F%E8%AF%B4)"},{name:"《湘行散记》",url:"https://zh.wikipedia.org/wiki/%E6%B9%98%E8%A1%8C%E6%95%A3%E8%AE%B0"}] },

        // ================================================================
        //                  中国近现代思想
        // ================================================================
        { name:"梁启超", school:"中国近现代思想", era:"近代（1873-1929）", bio:"字卓如，号任公，广东新会人。戊戌变法领袖之一。\"笔端常带感情\"的政论家。中国近代启蒙思想先驱。", thought:"\"少年智则国智，少年富则国富，少年强则国强。\"倡导维新变法、君主立宪。创办《时务报》《新民丛报》。", works:[{name:"《少年中国说》",url:"https://zh.wikisource.org/wiki/%E5%B0%91%E5%B9%B4%E4%B8%AD%E5%9C%8B%E8%AA%AA",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%B0%91%E5%B9%B4%E4%B8%AD%E5%9C%8B%E8%AA%AA"}]},{name:"《饮冰室合集》",url:"https://zh.wikisource.org/wiki/Author:%E6%A2%81%E5%95%9F%E8%B6%85"}] },
        { name:"胡适", school:"中国近现代思想", era:"近现代（1891-1962）", bio:"字适之，安徽绩溪人。新文化运动领袖之一。倡导白话文，提出\"文学改良\"主张。中国现代学术的开创者之一。", thought:"\"大胆假设，小心求证。\"\"多研究些问题，少谈些主义。\"倡导实验主义。推动白话文运动。", works:[{name:"《文学改良刍议》",url:"https://zh.wikisource.org/wiki/%E6%96%87%E5%AD%B8%E6%94%B9%E8%89%AF%E8%8B%BB%E8%AD%B0",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E6%96%87%E5%AD%B8%E6%94%B9%E8%89%AF%E8%8B%BB%E8%AD%B0"}]},{name:"《尝试集》",url:"https://zh.wikisource.org/wiki/%E5%98%97%E8%A9%A6%E9%9B%86"}] },
        { name:"蔡元培", school:"中国近现代思想", era:"近代（1868-1940）", bio:"字鹤卿，号孑民，浙江绍兴人。教育家、革命家。任北京大学校长期间推行\"思想自由，兼容并包\"，使北大成为新文化运动中心。", thought:"\"思想自由，兼容并包\"的大学精神。\"以美育代宗教\"。推动中国现代大学制度的建立。", works:[{name:"《蔡元培全集》",url:"https://zh.wikisource.org/wiki/Author:%E8%94%A1%E5%85%83%E5%9F%B9",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/Author:%E8%94%A1%E5%85%83%E5%9F%B9"}]}] },
        { name:"严复", school:"中国近现代思想", era:"近代（1854-1921）", bio:"字又陵，福建侯官人。中国近代著名翻译家、启蒙思想家。提出\"信达雅\"翻译理论。翻译《天演论》影响极大。", thought:"\"物竞天择，适者生存\"——将进化论引入中国。翻译标准\"信达雅\"成为后世翻译的金科玉律。", works:[{name:"《天演论》",url:"https://zh.wikisource.org/wiki/%E5%A4%A9%E6%BC%94%E8%AB%96",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%A9%E6%BC%94%E8%AB%96"}]}] },

        // ================================================================
        //                  科学技术
        // ================================================================
        { name:"张衡", school:"科学技术", era:"东汉（78-139）", bio:"字平子，南阳人。中国古代伟大的科学家、文学家。发明候风地动仪（世界首台地震仪）和浑天仪。", thought:"首次科学解释月食原因。提出\"浑天说\"——地球是圆的。候风地动仪可测千里外地震方位。", works:[{name:"《灵宪》",url:"https://zh.wikisource.org/wiki/%E9%9D%88%E6%86%B2",urls:[{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E9%9D%88%E6%86%B2"}]},{name:"《二京赋》",url:"https://zh.wikisource.org/wiki/%E4%BA%8C%E4%BA%AC%E8%B3%A6"}] },
        { name:"沈括", school:"科学技术", era:"北宋（1031-1095）", bio:"字存中，钱塘人。中国古代最伟大的科学家之一。所著《梦溪笔谈》被誉为\"中国科学史上的里程碑\"。", thought:"发现磁偏角（比欧洲早400年）。首创\"十二气历\"（类似阳历）。记录活字印刷术。涉猎天文、地理、物理、化学、医学等。", works:[{name:"《梦溪笔谈》",url:"https://ctext.org/mengxi-bitan/zh",urls:[{label:"中国哲学书电子化",url:"https://ctext.org/mengxi-bitan/zh"},{label:"维基文库",url:"https://zh.wikisource.org/wiki/%E5%A4%A2%E6%BA%AA%E7%AD%86%E8%AB%87"}]}] },
        { name:"钱学森", school:"科学技术", era:"近现代（1911-2009）", bio:"浙江杭州人。\"中国航天之父\"\"中国导弹之父\"。冲破美国阻挠回国，主持研发导弹、火箭、卫星。", thought:"开创\"工程控制论\"和\"系统工程\"理论。主持\"两弹一星\"工程。提出\"系统科学\"思想体系。", works:[{name:"《工程控制论》",url:"https://zh.wikipedia.org/wiki/%E9%92%B1%E5%AD%A6%E6%A3%AE"}] },
        { name:"袁隆平", school:"科学技术", era:"近现代（1930-2021）", bio:"江西德安人。\"杂交水稻之父\"。研发的杂交水稻使全球水稻产量增长数十亿公斤，被誉为\"养活了世界的人\"。", thought:"\"发展杂交水稻，造福世界人民。\"以科学解决粮食危机。\"禾下乘凉梦\"和\"杂交水稻覆盖全球梦\"。", works:[{name:"杂交水稻论文集",url:"https://zh.wikipedia.org/wiki/%E8%A2%81%E9%9A%86%E5%B9%B3"}] },
        { name:"屠呦呦", school:"科学技术", era:"近现代（1930-）", bio:"浙江宁波人。中国首位诺贝尔生理学或医学奖获得者（2015年）。发现青蒿素治疗疟疾，拯救了数百万人的生命。", thought:"从中国传统医学古籍《肘后备急方》中获得灵感。\"青蒿一握，以水二升渍，绞取汁\"——古方新用。", works:[{name:"青蒿素研究论文",url:"https://zh.wikipedia.org/wiki/%E5%B1%A0%E5%91%A6%E5%91%A6"}] },
        { name:"牛顿", school:"科学技术", era:"英国（1643-1727）", bio:"英国物理学家、数学家。\"人类历史上最伟大的科学家之一\"。发现万有引力定律和三大运动定律，发明微积分。", thought:"\"如果我看得更远，那是因为我站在巨人的肩膀上。\"经典力学的奠基人。光的色散理论。", works:[{name:"《自然哲学的数学原理》",url:"https://www.gutenberg.org/ebooks/28233"},{name:"《光学》",url:"https://www.gutenberg.org/ebooks/33504"}] },
        { name:"爱因斯坦", school:"科学技术", era:"德国/美国（1879-1955）", bio:"20世纪最伟大的物理学家。提出狭义相对论和广义相对论，发现光电效应。1921年获诺贝尔物理学奖。", thought:"E=mc^2——质能方程。相对论彻底改变了人类对时间、空间和引力的认识。\"想象力比知识更重要。\"", works:[{name:"《狭义与广义相对论浅说》",url:"https://www.gutenberg.org/ebooks/5001"},{name:"相对论论文原文",url:"https://zh.wikipedia.org/wiki/%E7%8B%AD%E4%B9%89%E7%9B%B8%E5%AF%B9%E8%AE%BA"}] },
        { name:"达尔文", school:"科学技术", era:"英国（1809-1882）", bio:"英国博物学家。乘\"贝格尔号\"环球考察后，提出以自然选择为核心的进化论，从根本上改变了人类对生命起源的认识。", thought:"\"物竞天择，适者生存。\"自然选择推动物种演化。人类与猿类有共同祖先。", works:[{name:"《物种起源》",url:"https://www.gutenberg.org/ebooks/1228"},{name:"《人类的由来》",url:"https://www.gutenberg.org/ebooks/2300"}] },
        { name:"居里夫人", school:"科学技术", era:"波兰/法国（1867-1934）", bio:"原名玛丽·斯克沃多夫斯卡。首位获得诺贝尔奖的女性，唯一获得两个不同领域诺贝尔奖的人（物理学和化学）。发现放射性元素镭和钋。", thought:"\"在科学上没有平坦的大道，只有不畏劳苦沿着陡峭山路攀登的人才能达到光辉的顶点。\"", works:[{name:"居里夫人传记",url:"https://www.gutenberg.org/ebooks/39477"}] },
        { name:"图灵", school:"科学技术", era:"英国（1912-1954）", bio:"艾伦·图灵。\"计算机科学之父\"\"人工智能之父\"。提出图灵机模型，破解纳粹密码机Enigma，提出\"图灵测试\"。", thought:"图灵机——定义了\"计算\"的数学概念。\"机器能思考吗？\"——人工智能的起源问题。", works:[{name:"《论可计算数》",url:"https://zh.wikipedia.org/wiki/%E5%9B%BE%E7%81%B5%E6%9C%BA"},{name:"《计算机器与智能》",url:"https://zh.wikipedia.org/wiki/%E5%9B%BE%E7%81%B5%E6%B5%8B%E8%AF%95"}] },
        { name:"霍金", school:"科学技术", era:"英国（1942-2018）", bio:"斯蒂芬·霍金。理论物理学家，黑洞和宇宙论研究的先驱。21岁患渐冻症，在轮椅上工作50余年。", thought:"\"霍金辐射\"——黑洞不完全黑暗。\"宇宙不需要上帝就能自发创生。\"将复杂的科学理论向大众普及。", works:[{name:"《时间简史》",url:"https://zh.wikipedia.org/wiki/%E6%97%B6%E9%97%B4%E7%AE%80%E5%8F%B2"},{name:"《果壳中的宇宙》",url:"https://zh.wikipedia.org/wiki/%E6%9E%9C%E5%A3%B3%E4%B8%AD%E7%9A%84%E5%AE%87%E5%AE%99"}] },

        // ================================================================
        //                  更多西方哲学
        // ================================================================
        { name:"黑格尔", school:"西方哲学", era:"德国（1770-1831）", bio:"德国古典哲学的集大成者。建立了西方哲学史上最庞大的哲学体系。深刻影响了马克思等后世思想家。", thought:"\"辩证法\"——正反合的运动规律。\"存在即合理\"。\"绝对精神\"通过自然和历史展开自身。", works:[{name:"《精神现象学》",url:"https://www.gutenberg.org/ebooks/search/?query=hegel"},{name:"《逻辑学》",url:"https://zh.wikipedia.org/wiki/%E9%80%BB%E8%BE%91%E5%AD%A6_(%E9%BB%91%E6%A0%BC%E5%B0%94)"}] },
        { name:"尼采", school:"西方哲学", era:"德国（1844-1900）", bio:"德国哲学家、诗人。对西方传统道德和宗教发起猛烈批判。\"上帝已死\"的宣告者。", thought:"\"超人\"哲学——人应超越自身。\"权力意志\"是万物的根本驱动力。\"永恒轮回\"。批判基督教道德。", works:[{name:"《查拉图斯特拉如是说》",url:"https://www.gutenberg.org/ebooks/1998"},{name:"《善恶的彼岸》",url:"https://www.gutenberg.org/ebooks/4363"}] },
        { name:"马克思", school:"西方哲学", era:"德国（1818-1883）", bio:"德国哲学家、经济学家、社会学家。与恩格斯共同创立马克思主义，深刻改变了世界历史进程。", thought:"唯物史观——经济基础决定上层建筑。剩余价值理论。阶级斗争推动历史发展。\"全世界无产者，联合起来。\"", works:[{name:"《资本论》",url:"https://www.gutenberg.org/ebooks/30776"},{name:"《共产党宣言》",url:"https://www.gutenberg.org/ebooks/61"}] },
        { name:"笛卡尔", school:"西方哲学", era:"法国（1596-1650）", bio:"法国哲学家、数学家。\"近代西方哲学之父\"。创立解析几何。", thought:"\"我思故我在\"——一切可以怀疑，唯独\"我在怀疑\"本身不可怀疑。心物二元论。方法论的怀疑。", works:[{name:"《第一哲学沉思集》",url:"https://www.gutenberg.org/ebooks/59"},{name:"《方法论》",url:"https://www.gutenberg.org/ebooks/59"}] },
        { name:"卢梭", school:"西方哲学", era:"法国（1712-1778）", bio:"法国启蒙思想家。\"社会契约论\"的倡导者。深刻影响了法国大革命和现代民主政治。", thought:"\"人生而自由，却无往不在枷锁之中。\"\"社会契约\"——国家权力来自人民授权。\"天赋人权\"。", works:[{name:"《社会契约论》",url:"https://www.gutenberg.org/ebooks/46333"},{name:"《论人类不平等的起源》",url:"https://www.gutenberg.org/ebooks/11136"},{name:"《爱弥儿》",url:"https://www.gutenberg.org/ebooks/5427"}] },

        // ================================================================
        //                  更多西方文学
        // ================================================================
        { name:"荷马", school:"西方文学", era:"古希腊（约前8世纪）", bio:"古希腊最伟大的吟游诗人。传说为盲人。两大史诗《伊利亚特》《奥德赛》奠定了西方文学的基石。", thought:"《伊利亚特》描述特洛伊战争中阿喀琉斯之怒。《奥德赛》讲述奥德修斯的十年回乡之旅。英雄主义与命运的主题。", works:[{name:"《伊利亚特》",url:"https://www.gutenberg.org/ebooks/6130"},{name:"《奥德赛》",url:"https://www.gutenberg.org/ebooks/1727"}] },
        { name:"但丁", school:"西方文学", era:"意大利（1265-1321）", bio:"意大利诗人，\"中世纪最后一位诗人，文艺复兴第一位诗人\"。《神曲》是世界文学的巅峰之作。", thought:"《神曲》分地狱、炼狱、天堂三部分。\"走自己的路，让别人去说吧。\"以诗歌形式构建宏大的宇宙图景。", works:[{name:"《神曲》",url:"https://www.gutenberg.org/ebooks/8800"}] },
        { name:"歌德", school:"西方文学", era:"德国（1749-1832）", bio:"德国最伟大的作家。在文学、科学、哲学等领域都有杰出贡献。《浮士德》是世界文学的瑰宝。", thought:"浮士德精神——永不满足、不断追求。\"理论是灰色的，而生命之树常青。\"", works:[{name:"《浮士德》",url:"https://www.gutenberg.org/ebooks/14591"},{name:"《少年维特的烦恼》",url:"https://www.gutenberg.org/ebooks/2527"}] },
        { name:"雨果", school:"西方文学", era:"法国（1802-1885）", bio:"法国浪漫主义文学最伟大的作家。\"法兰西的良心\"。以文学为武器反抗社会不公。", thought:"\"世界上最宽阔的是海洋，比海洋更宽阔的是天空，比天空更宽阔的是人的胸怀。\"人道主义精神。", works:[{name:"《悲惨世界》",url:"https://www.gutenberg.org/ebooks/135"},{name:"《巴黎圣母院》",url:"https://www.gutenberg.org/ebooks/2610"}] },
        { name:"托尔斯泰", school:"西方文学", era:"俄国（1828-1910）", bio:"列夫·托尔斯泰。俄国最伟大的作家，被列宁称为\"俄国革命的镜子\"。\"文学的巨人\"。", thought:"\"幸福的家庭都是相似的，不幸的家庭各有各的不幸。\"关注人的道德完善和社会正义。晚年走向\"托尔斯泰主义\"。", works:[{name:"《战争与和平》",url:"https://www.gutenberg.org/ebooks/2600"},{name:"《安娜·卡列尼娜》",url:"https://www.gutenberg.org/ebooks/1399"},{name:"《复活》",url:"https://www.gutenberg.org/ebooks/1938"}] },
        { name:"狄更斯", school:"西方文学", era:"英国（1812-1870）", bio:"查尔斯·狄更斯。维多利亚时代英国最伟大的小说家。以深刻的社会批判和生动的人物塑造著称。", thought:"\"这是最好的时代，这是最坏的时代。\"以文学揭露社会底层的苦难。\"圣诞颂歌\"精神。", works:[{name:"《双城记》",url:"https://www.gutenberg.org/ebooks/98"},{name:"《雾都孤儿》",url:"https://www.gutenberg.org/ebooks/730"},{name:"《远大前程》",url:"https://www.gutenberg.org/ebooks/1400"}] },
        { name:"海明威", school:"西方文学", era:"美国（1899-1961）", bio:"欧内斯特·海明威。美国\"迷惘的一代\"代表作家。1954年获诺贝尔文学奖。\"冰山理论\"的创立者。", thought:"\"一个人可以被毁灭，但不能被打败。\"\"冰山理论\"——用最简洁的语言表达最深刻的含义。硬汉精神。", works:[{name:"《老人与海》",url:"https://zh.wikipedia.org/wiki/%E8%80%81%E4%BA%BA%E4%B8%8E%E6%B5%B7"},{name:"《永别了，武器》",url:"https://zh.wikipedia.org/wiki/%E6%B0%B8%E5%88%A5%E4%BA%86%EF%BC%8C%E6%AD%A6%E5%99%A8"}] },

        // ================================================================
        //                  西方近现代
        // ================================================================
        { name:"弗洛伊德", school:"西方近现代", era:"奥地利（1856-1939）", bio:"精神分析学派创始人。提出潜意识理论，深刻改变了人类对自身心理活动的认识。", thought:"\"本我、自我、超我\"三层心理结构。潜意识决定行为。\"梦是愿望的达成\"。俄狄浦斯情结。", works:[{name:"《梦的解析》",url:"https://www.gutenberg.org/ebooks/search/?query=freud"},{name:"《精神分析引论》",url:"https://zh.wikipedia.org/wiki/%E7%B2%BE%E7%A5%9E%E5%88%86%E6%9E%90%E5%BC%95%E8%AE%BA"}] },
        { name:"罗素", school:"西方近现代", era:"英国（1872-1970）", bio:"伯特兰·罗素。哲学家、数学家、逻辑学家、社会活动家。1950年获诺贝尔文学奖。分析哲学创始人之一。", thought:"\"参差多态乃是幸福的本源。\"\"三种激情支配我的生活：对爱的渴望、对知识的追求、对人类苦难的怜悯。\"", works:[{name:"《西方哲学史》",url:"https://zh.wikipedia.org/wiki/%E8%A5%BF%E6%96%B9%E5%93%B2%E5%AD%A6%E5%8F%B2"},{name:"《数学原理》",url:"https://www.gutenberg.org/ebooks/search/?query=principia+mathematica"}] },
        { name:"萨特", school:"西方近现代", era:"法国（1905-1980）", bio:"让-保罗·萨特。存在主义哲学大师。1964年获诺贝尔文学奖但拒绝接受。", thought:"\"存在先于本质\"——人首先存在，然后通过选择定义自己。\"他人即地狱。\"\"人被判定为自由的。\"", works:[{name:"《存在与虚无》",url:"https://zh.wikipedia.org/wiki/%E5%AD%98%E5%9C%A8%E4%B8%8E%E8%99%9A%E6%97%A0"},{name:"《恶心》",url:"https://zh.wikipedia.org/wiki/%E6%81%B6%E5%BF%83_(%E5%B0%8F%E8%AF%B4)"}] },
        { name:"海德格尔", school:"西方近现代", era:"德国（1889-1976）", bio:"马丁·海德格尔。20世纪最有影响力的哲学家之一。存在主义和现象学的核心人物。", thought:"\"存在的意义\"是哲学的根本问题。\"此在\"（Dasein）向死而生。\"语言是存在的家。\"\"人诗意地栖居。\"", works:[{name:"《存在与时间》",url:"https://zh.wikipedia.org/wiki/%E5%AD%98%E5%9C%A8%E4%B8%8E%E6%97%B6%E9%97%B4"}] },

        // ================================================================
        //                  东方哲学
        // ================================================================
        { name:"甘地", school:"东方哲学", era:"印度（1869-1948）", bio:"莫罕达斯·卡拉姆昌德·甘地。印度民族独立运动领袖，被尊称为\"圣雄\"。以非暴力不合作运动领导印度独立。", thought:"\"非暴力\"（Ahimsa）——以真理和爱的力量抵抗不义。\"你必须成为你希望看到的改变。\"以精神力量战胜物质暴力。", works:[{name:"《我对真理的体验》(自传)",url:"https://www.gutenberg.org/ebooks/search/?query=gandhi"}] },
        { name:"泰戈尔", school:"东方哲学", era:"印度（1861-1941）", bio:"拉宾德拉纳特·泰戈尔。印度诗人、哲学家、画家、音乐家。1913年获诺贝尔文学奖（亚洲第一人）。", thought:"\"世界以痛吻我，要我报之以歌。\"\"生如夏花之绚烂，死如秋叶之静美。\"融合东方智慧与普世人文精神。", works:[{name:"《吉檀迦利》",url:"https://www.gutenberg.org/ebooks/7164"},{name:"《飞鸟集》",url:"https://www.gutenberg.org/ebooks/search/?query=tagore+stray+birds"},{name:"《新月集》",url:"https://www.gutenberg.org/ebooks/search/?query=tagore+crescent+moon"}] }
    ];

    // ===================== 状态管理 =====================
    const RSD_SCHOOLS = ["儒家","佛家","道家","道教","儒家经典","佛教经典","道教经典"];
    const CHINESE_SCHOOLS = ["儒家","道家","法家","墨家","兵家","名家","纵横家","阴阳家","杂家","农家","小说家","医家","道教"];
    const HISTORY_SCHOOLS = ["上古传说","帝王将相"];
    const LITERATURE_SCHOOLS = ["中国古典文学"];
    const CLASSICS_SCHOOLS = ["蒙学经典","唐诗宋词"];
    const MODERN_CN_SCHOOLS = ["中国近现代文学","中国近现代思想"];
    const SCIENCE_SCHOOLS = ["科学技术"];
    const FOREIGN_SCHOOLS = ["西方哲学","西方文学","西方近现代","东方哲学"];
    const SECTION_SCHOOLS = {
        rsd: RSD_SCHOOLS,
        chinese: CHINESE_SCHOOLS,
        history: HISTORY_SCHOOLS,
        literature: LITERATURE_SCHOOLS,
        classics: CLASSICS_SCHOOLS,
        modern: MODERN_CN_SCHOOLS,
        science: SCIENCE_SCHOOLS,
        foreign: FOREIGN_SCHOOLS,
        works: ["儒家经典","佛教经典","道教经典","蒙学经典","唐诗宋词"]
    };

    function buildSearchText(person) {
        return [
            person.name,
            person.school,
            person.era,
            person.bio,
            person.thought,
            person.annotation || "",
            ...person.works.map(work => work.name)
        ].join(" ").toLowerCase();
    }

    const PERSON_INDEX = new Map(PHILOSOPHERS.map((person, index) => [person, index]));
    const SEARCH_INDEX = new Map(PHILOSOPHERS.map(person => [person, buildSearchText(person)]));

    const STATE = {
        currentFilter: "all",
        currentSection: "home",
        searchKeyword: "",
        currentPage: 1,
        pageSize: 24,
        filteredData: [],
        isShuffled: false,
        _currentModalIndex: -1,
        lastFocusedElement: null
    };

    // ===================== DOM引用 =====================
    const $ = id => document.getElementById(id);
    const grid = $("cardsGrid");
    const searchInput = $("searchInput");
    const searchBtn = $("searchBtn");
    const modalOverlay = $("modalOverlay");
    const detailModal = $("detailModal");
    const backToTop = $("backToTop");
    const menuToggle = $("menuToggle");
    const navLinks = $("primaryNav");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const resultInfo = $("searchResultsInfo");
    const pagePrev = $("pagePrev");
    const pageNext = $("pageNext");
    const pageInfo = $("pageInfo");
    const pageSizeSelect = $("pageSizeSelect");
    const optimizeSuggestions = $("optimizeSuggestions");
    const applyOptimize = $("applyOptimize");
    const optimizeLog = $("optimizeLog");

    // ===================== 工具函数 =====================
    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character]));
    }

    function escapeRegExp(value) {
        return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function highlightText(text, keyword) {
        const value = String(text ?? "");
        const keywordText = String(keyword ?? "").trim();
        if (!keywordText) return escapeHtml(value);
        const pattern = new RegExp(`(${escapeRegExp(keywordText)})`, "gi");
        return value.split(pattern).map((part, index) => (
            index % 2 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)
        )).join("");
    }

    function getInitial(name) {
        return String(name).replace(/^[《【\s]+/, "").charAt(0) || "?";
    }

    // ===================== 搜索与筛选 =====================
    let searchDebounceTimer = null;

    function clearSearchDebounce() {
        if (searchDebounceTimer !== null) {
            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = null;
        }
    }

    function filterData() {
        let data = PHILOSOPHERS;
        const keyword = STATE.searchKeyword.trim().toLowerCase();
        const sectionSchools = SECTION_SCHOOLS[STATE.currentSection];

        if (sectionSchools) {
            data = data.filter(person => sectionSchools.includes(person.school));
        }
        if (STATE.currentFilter && STATE.currentFilter !== "all") {
            data = data.filter(person => person.school === STATE.currentFilter);
        }
        if (keyword) {
            data = data.filter(person => SEARCH_INDEX.get(person).includes(keyword));
        }

        STATE.filteredData = data;
        return data;
    }

    function doSearch() {
        clearSearchDebounce();
        STATE.searchKeyword = searchInput.value;
        STATE.currentPage = 1;
        STATE.isShuffled = false;
        filterData();
        renderCards();
        updateResultInfo();
    }

    function scheduleSearch() {
        clearSearchDebounce();
        searchDebounceTimer = setTimeout(doSearch, 300);
    }

    function flushSearch() {
        if (searchDebounceTimer !== null) doSearch();
    }

    function updateResultInfo() {
        const total = STATE.filteredData.length;
        const keyword = STATE.searchKeyword.trim();
        if (STATE.isShuffled) {
            resultInfo.textContent = `随机展示 ${total} 条数据`;
        } else if (keyword || STATE.currentFilter !== "all" || STATE.currentSection !== "home") {
            resultInfo.textContent = `找到 ${total} 条结果`;
        } else {
            resultInfo.textContent = "";
        }
    }

    // ===================== 分页 =====================
    function getTotalPages(){return Math.max(1,Math.ceil(STATE.filteredData.length/STATE.pageSize));}
    function getPageData(){
        const s=(STATE.currentPage-1)*STATE.pageSize;
        return STATE.filteredData.slice(s,s+STATE.pageSize);
    }
    function updatePagination() {
        const totalPages = getTotalPages();
        STATE.currentPage = Math.min(Math.max(1, STATE.currentPage), totalPages);
        pageInfo.textContent = `第 ${STATE.currentPage} / ${totalPages} 页（共 ${STATE.filteredData.length} 条）`;
        pagePrev.disabled = STATE.currentPage <= 1;
        pageNext.disabled = STATE.currentPage >= totalPages;
    }

    // ===================== 渲染卡片 =====================
    function renderCards() {
        const pageData = getPageData();
        const keyword = STATE.searchKeyword.trim();

        if (pageData.length === 0) {
            grid.innerHTML = '<div class="no-results"><h3>未找到匹配的结果</h3><p>请尝试其他关键词或筛选条件</p></div>';
            updatePagination();
            return;
        }

        grid.innerHTML = pageData.map(person => {
            const index = PERSON_INDEX.get(person);
            const bio = person.bio.length > 100 ? `${person.bio.slice(0, 100)}…` : person.bio;
            const works = person.works.slice(0, 3).map(work => (
                `<span class="card-work-tag">${highlightText(work.name, keyword)}</span>`
            )).join("");
            const extraWorks = person.works.length > 3
                ? `<span class="card-work-tag">+${person.works.length - 3}</span>`
                : "";

            return `<article class="card" tabindex="0" role="button" data-index="${index}" aria-label="查看${escapeHtml(person.name)}详情">
                <div class="card-top"><div class="card-avatar" aria-hidden="true">${escapeHtml(getInitial(person.name))}</div><div>
                    <div class="card-name">${highlightText(person.name, keyword)}</div>
                    <div class="card-meta">${highlightText(person.era, keyword)} <span class="card-school">${highlightText(person.school, keyword)}</span></div>
                </div></div>
                <div class="card-bio">${highlightText(bio, keyword)}</div>
                <div class="card-works">${works}${extraWorks}</div>
            </article>`;
        }).join("");
        updatePagination();
    }

    // ===================== 详情弹窗 =====================
    window.showDetail = function(index) {
        const person = PHILOSOPHERS[index];
        if (!person) return;

        STATE._currentModalIndex = index;
        STATE.lastFocusedElement = document.activeElement;
        const keyword = STATE.searchKeyword.trim();

        $("modalAvatar").textContent = getInitial(person.name);
        $("modalName").innerHTML = highlightText(person.name, keyword);
        $("modalSchool").innerHTML = highlightText(person.school, keyword);
        $("modalEra").innerHTML = highlightText(person.era, keyword);
        $("modalBio").innerHTML = highlightText(person.bio, keyword);
        $("modalThought").innerHTML = highlightText(person.thought, keyword);

        const annotationSection = $("modalAnnotationSection");
        if (person.annotation) {
            annotationSection.style.display = "";
            $("modalAnnotation").innerHTML = highlightText(person.annotation, keyword);
        } else {
            annotationSection.style.display = "none";
            $("modalAnnotation").textContent = "";
        }

        $("modalWorks").innerHTML = person.works.map(work => {
            const links = Array.isArray(work.urls) && work.urls.length
                ? work.urls
                : [{ label: "在线阅读", url: work.url }];
            const linksHtml = `<div class="work-links">${links.map(link => (
                `<a class="work-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" title="在新窗口打开：${escapeHtml(link.label)}">${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>`
            )).join("")}</div>`;
            return `<li><span class="work-name">${highlightText(work.name, keyword)}</span>${linksHtml}</li>`;
        }).join("");

        detailModal.scrollTop = 0;
        modalOverlay.classList.add("show");
        modalOverlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        requestAnimationFrame(() => $("modalClose").focus());
    };

    function closeModal() {
        if (!modalOverlay.classList.contains("show")) return;
        modalOverlay.classList.remove("show");
        modalOverlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (STATE.lastFocusedElement instanceof HTMLElement) {
            STATE.lastFocusedElement.focus();
        }
    }

    // ===================== 下载功能 =====================
    function getWorkLinks(work) {
        return Array.isArray(work.urls) && work.urls.length
            ? work.urls
            : [{ label: "在线阅读", url: work.url }];
    }

    function personToText(person) {
        let text = `${person.name}\n${"=".repeat(30)}\n分类: ${person.school}\n时代: ${person.era}\n\n【人物简介】\n${person.bio}\n\n【核心思想/主要成就】\n${person.thought}\n`;
        if (person.annotation) text += `\n【著作注释与说明】\n${person.annotation}\n`;
        text += "\n【代表著作】\n";
        person.works.forEach(work => {
            text += `  - ${work.name}\n`;
            getWorkLinks(work).forEach(link => {
                text += `    ${link.label}: ${link.url}\n`;
            });
        });
        return text;
    }

    function personToMd(person) {
        let markdown = `# ${person.name}\n\n**分类:** ${person.school} | **时代:** ${person.era}\n\n## 人物简介\n\n${person.bio}\n\n## 核心思想/主要成就\n\n${person.thought}\n`;
        if (person.annotation) markdown += `\n## 著作注释与说明\n\n${person.annotation}\n`;
        markdown += "\n## 代表著作\n\n";
        person.works.forEach(work => {
            markdown += `- **${work.name}**\n`;
            getWorkLinks(work).forEach(link => {
                markdown += `  - [${link.label}](${link.url})\n`;
            });
        });
        return markdown;
    }

    function personToHtmlFragment(person) {
        let html = `<section><h1>${escapeHtml(person.name)}</h1><p><b>分类:</b> ${escapeHtml(person.school)} | <b>时代:</b> ${escapeHtml(person.era)}</p>`;
        html += `<h2>人物简介</h2><p>${escapeHtml(person.bio)}</p>`;
        html += `<h2>核心思想/主要成就</h2><p>${escapeHtml(person.thought)}</p>`;
        if (person.annotation) html += `<h2>著作注释与说明</h2><p>${escapeHtml(person.annotation)}</p>`;
        html += "<h2>代表著作</h2><ul>";
        person.works.forEach(work => {
            html += `<li><b>${escapeHtml(work.name)}</b><br>`;
            html += getWorkLinks(work).map(link => (
                `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
            )).join(" &nbsp; ");
            html += "</li>";
        });
        return `${html}</ul></section>`;
    }

    function createHtmlDocument(title, body) {
        return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(title)}</title><style>body{font-family:'Microsoft YaHei',sans-serif;max-width:800px;margin:40px auto;padding:0 20px;line-height:1.8;color:#333;}h1{color:#8b4513;}h2{color:#556b2f;border-bottom:1px solid #ddd;padding-bottom:6px;}a{color:#1a5276;}section+section{margin-top:48px;border-top:1px solid #ddd;padding-top:32px;}</style></head><body>${body}</body></html>`;
    }

    function personToHtmlDoc(person) {
        return createHtmlDocument(person.name, personToHtmlFragment(person));
    }

    function downloadFile(content, filename, type) {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = filename;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function batchExport(format) {
        const data = STATE.filteredData;
        if (format === "json") {
            downloadFile(JSON.stringify(data, null, 2), "上下五千年数据.json", "application/json;charset=utf-8");
        } else if (format === "md") {
            downloadFile(data.map(personToMd).join("\n---\n\n"), "上下五千年.md", "text/markdown;charset=utf-8");
        } else if (format === "txt") {
            downloadFile(data.map(personToText).join(`\n${"-".repeat(50)}\n\n`), "上下五千年.txt", "text/plain;charset=utf-8");
        } else if (format === "word") {
            const body = data.map(personToHtmlFragment).join("<hr>");
            downloadFile(createHtmlDocument("上下五千年", body), "上下五千年.html", "text/html;charset=utf-8");
        }
    }

    function singleExport(format) {
        const person = PHILOSOPHERS[STATE._currentModalIndex];
        if (!person) return;
        const filename = person.name.replace(/[《》]/g, "").replace(/[\\/:*?"<>|]/g, "_");
        if (format === "word") downloadFile(personToHtmlDoc(person), `${filename}.html`, "text/html;charset=utf-8");
        else if (format === "md") downloadFile(personToMd(person), `${filename}.md`, "text/markdown;charset=utf-8");
        else if (format === "txt") downloadFile(personToText(person), `${filename}.txt`, "text/plain;charset=utf-8");
    }

    // ===================== 优化建议面板 =====================
    function getStoredTheme() {
        try {
            return localStorage.getItem("theme");
        } catch {
            return null;
        }
    }

    function storeTheme(theme) {
        try {
            localStorage.setItem("theme", theme);
        } catch {
            // 隐私模式或 file:// 环境下可能无法写入，不影响当前页面主题。
        }
    }

    function setTheme(isLight, persist = true) {
        document.body.classList.toggle("light", isLight);
        const button = $("themeToggle");
        if (button) {
            button.textContent = isLight ? "切换暗色" : "切换亮色";
            button.setAttribute("aria-label", isLight ? "切换到暗色主题" : "切换到亮色主题");
        }
        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) themeColor.setAttribute("content", isLight ? "#f5f3ee" : "#0f0f14");
        if (persist) storeTheme(isLight ? "light" : "dark");
    }

    function enableThemeToggle() {
        if ($("themeToggle")) return;
        const button = document.createElement("button");
        button.id = "themeToggle";
        button.type = "button";
        document.body.appendChild(button);
        setTheme(getStoredTheme() === "light", false);
        button.addEventListener("click", () => {
            setTheme(!document.body.classList.contains("light"));
        });
    }

    function handleOptimizationKeydown(event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            searchInput.focus();
            return;
        }
        if (modalOverlay.classList.contains("show") || event.altKey || event.ctrlKey || event.metaKey) return;
        const target = event.target;
        if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            changePage(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            changePage(1);
        }
    }

    const OPTIMIZATIONS = [
        {
            id: "debounce", type: "perf", title: "搜索输入防抖优化",
            desc: "为搜索增加300ms防抖延迟，减少不必要的重新渲染。",
            applied: false,
            apply() {
                searchInput.removeEventListener("input", doSearch);
                searchInput.addEventListener("input", scheduleSearch);
            }
        },
        {
            id: "keyboard", type: "ux", title: "键盘快捷键支持",
            desc: "Ctrl+K 聚焦搜索栏，方向键翻页；输入内容时不会误触翻页。",
            applied: false,
            apply() { document.addEventListener("keydown", handleOptimizationKeydown); }
        },
        {
            id: "darklight", type: "ux", title: "亮色/暗色主题切换",
            desc: "增加主题切换按钮，并在本地记住用户偏好。",
            applied: false,
            apply: enableThemeToggle
        },
        {
            id: "preload", type: "perf", title: "预计算搜索索引",
            desc: "页面加载时已预构建搜索文本索引，无需手动应用。",
            applied: true,
            apply() {}
        },
        {
            id: "urlcheck", type: "func", title: "链接来源标签",
            desc: "在详情弹窗中标识古籍、佛典、维基和古腾堡等链接来源。",
            applied: false,
            apply() { document.body.classList.add("show-link-sources"); }
        }
    ];

    function renderOptimize() {
        optimizeSuggestions.innerHTML = OPTIMIZATIONS.map(option => {
            const badgeClass = option.type === "perf" ? "badge-perf" : option.type === "ux" ? "badge-ux" : "badge-func";
            const badgeText = option.type === "perf" ? "性能" : option.type === "ux" ? "体验" : "功能";
            return `<div class="suggestion-card"><div class="suggestion-title">${option.title}<span class="badge ${badgeClass}">${badgeText}</span></div><div class="suggestion-desc">${option.desc}</div><button class="suggestion-btn ${option.applied ? "applied" : ""}" type="button" data-optimize-id="${option.id}" ${option.applied ? "disabled" : ""}>${option.applied ? "已应用" : "应用此优化"}</button></div>`;
        }).join("");
    }

    function applySingleOptimization(id) {
        const option = OPTIMIZATIONS.find(item => item.id === id);
        if (!option || option.applied) return;
        option.apply();
        option.applied = true;
        renderOptimize();
        addLog(`已应用优化：${option.title}`);
    }

    function addLog(message) {
        const entry = document.createElement("p");
        entry.className = "success";
        entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
        optimizeLog.prepend(entry);
    }

    window.applySingleOpt = applySingleOptimization;
    optimizeSuggestions.addEventListener("click", event => {
        const button = event.target.closest("[data-optimize-id]");
        if (button) applySingleOptimization(button.dataset.optimizeId);
    });
    applyOptimize.addEventListener("click", () => {
        OPTIMIZATIONS.forEach(option => {
            if (!option.applied) {
                option.apply();
                option.applied = true;
                addLog(`已应用：${option.title}`);
            }
        });
        renderOptimize();
    });

    // ===================== 导航切换 =====================
    const navAnchors = Array.from(navLinks.querySelectorAll("a"));
    const optimizePanel = $("optimizePanel");

    function setMenuOpen(open) {
        navLinks.classList.toggle("show", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    }

    function setActiveSection(section) {
        navAnchors.forEach(link => {
            link.classList.toggle("active", link.dataset.section === section);
        });
    }

    function showOptimizePanel(show) {
        optimizePanel.style.display = show ? "block" : "none";
        $("heroSection").style.display = show ? "none" : "";
        $("cardsSection").style.display = show ? "none" : "";
        $("paginationWrap").style.display = show ? "none" : "";
        $("downloadBar").style.display = show ? "none" : "";
    }

    navAnchors.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            const section = link.dataset.section;
            clearSearchDebounce();
            setActiveSection(section);
            setMenuOpen(false);
            showOptimizePanel(section === "optimize");

            if (section === "optimize") {
                renderOptimize();
                return;
            }

            STATE.searchKeyword = "";
            searchInput.value = "";
            STATE.currentSection = section;
            STATE.currentFilter = "all";
            STATE.currentPage = 1;
            STATE.isShuffled = false;
            filterBtns.forEach(button => button.classList.remove("active"));
            document.querySelector('.filter-btn[data-filter="all"]').classList.add("active");
            filterData();
            renderCards();
            updateResultInfo();
        });
    });

    // ===================== 事件绑定 =====================
    function changePage(delta) {
        const nextPage = STATE.currentPage + delta;
        if (nextPage < 1 || nextPage > getTotalPages()) return;
        STATE.currentPage = nextPage;
        renderCards();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    searchInput.addEventListener("input", doSearch);
    searchBtn.addEventListener("click", doSearch);
    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            flushSearch();
        }
    });
    filterBtns.forEach(button => {
        button.addEventListener("click", () => {
            filterBtns.forEach(item => item.classList.remove("active"));
            button.classList.add("active");
            STATE.currentFilter = button.dataset.filter;
            STATE.currentPage = 1;
            doSearch();
        });
    });
    pagePrev.addEventListener("click", () => changePage(-1));
    pageNext.addEventListener("click", () => changePage(1));
    pageSizeSelect.addEventListener("change", () => {
        const pageSize = Number.parseInt(pageSizeSelect.value, 10);
        if (Number.isFinite(pageSize) && pageSize > 0) STATE.pageSize = pageSize;
        STATE.currentPage = 1;
        renderCards();
    });

    grid.addEventListener("click", event => {
        const card = event.target.closest(".card");
        if (card && grid.contains(card)) showDetail(Number(card.dataset.index));
    });
    grid.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        const card = event.target.closest(".card");
        if (!card || !grid.contains(card)) return;
        event.preventDefault();
        showDetail(Number(card.dataset.index));
    });

    $("modalClose").addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", event => {
        if (event.target === modalOverlay) closeModal();
    });
    modalOverlay.addEventListener("keydown", event => {
        if (event.key !== "Tab") return;
        const focusable = Array.from(detailModal.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]'))
            .filter(element => element.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
            setMenuOpen(false);
        }
    });
    menuToggle.addEventListener("click", () => {
        setMenuOpen(!navLinks.classList.contains("show"));
    });
    document.addEventListener("click", event => {
        if (navLinks.classList.contains("show") && !$("header").contains(event.target)) {
            setMenuOpen(false);
        }
    });
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("show", window.scrollY > 400);
    }, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    $("dlWord").addEventListener("click", () => batchExport("word"));
    $("dlMd").addEventListener("click", () => batchExport("md"));
    $("dlTxt").addEventListener("click", () => batchExport("txt"));
    $("dlJson").addEventListener("click", () => batchExport("json"));
    $("modalDlWord").addEventListener("click", () => singleExport("word"));
    $("modalDlMd").addEventListener("click", () => singleExport("md"));
    $("modalDlTxt").addEventListener("click", () => singleExport("txt"));

    // ===================== 统计 =====================
    let statsAnimationFrame = null;

    function updateStats() {
        if (statsAnimationFrame !== null) cancelAnimationFrame(statsAnimationFrame);
        const stats = [
            { element: $("statTotal"), target: PHILOSOPHERS.length },
            { element: $("statWorks"), target: PHILOSOPHERS.reduce((total, person) => total + person.works.length, 0) },
            { element: $("statSchools"), target: new Set(PHILOSOPHERS.map(person => person.school)).size }
        ];
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) {
            stats.forEach(stat => { stat.element.textContent = stat.target; });
            return;
        }

        const start = performance.now();
        const duration = 600;
        function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            stats.forEach(stat => {
                stat.element.textContent = Math.round(stat.target * eased);
            });
            statsAnimationFrame = progress < 1 ? requestAnimationFrame(frame) : null;
        }
        statsAnimationFrame = requestAnimationFrame(frame);
    }

    // ===================== 刷新与实时更新 =====================
    const refreshBtn = $("refreshBtn");
    const shuffleBtn = $("shuffleBtn");
    const updateTimeEl = $("updateTime");
    const autoRefreshToggle = $("autoRefreshToggle");
    let autoRefreshTimer = null;

    function updateTimestamp() {
        const now = new Date();
        const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
        updateTimeEl.textContent = `最近更新：${timestamp}`;
    }

    function doRefresh() {
        clearSearchDebounce();
        refreshBtn.classList.add("spinning");
        setTimeout(() => refreshBtn.classList.remove("spinning"), 800);
        STATE.currentPage = 1;
        STATE.isShuffled = false;
        filterData();
        renderCards();
        updateResultInfo();
        updateStats();
        updateTimestamp();
    }

    function shuffleItems(items) {
        const result = [...items];
        for (let index = result.length - 1; index > 0; index -= 1) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
        }
        return result;
    }

    function doShuffle() {
        clearSearchDebounce();
        STATE.searchKeyword = "";
        searchInput.value = "";
        STATE.currentFilter = "all";
        STATE.currentSection = "home";
        STATE.currentPage = 1;
        STATE.isShuffled = true;
        setActiveSection("home");
        setMenuOpen(false);
        showOptimizePanel(false);
        filterBtns.forEach(button => button.classList.remove("active"));
        document.querySelector('.filter-btn[data-filter="all"]').classList.add("active");
        STATE.filteredData = shuffleItems(PHILOSOPHERS);
        renderCards();
        updateResultInfo();
        updateTimestamp();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function toggleAutoRefresh() {
        if (autoRefreshTimer !== null) {
            clearInterval(autoRefreshTimer);
            autoRefreshTimer = null;
        }
        if (autoRefreshToggle.checked) {
            autoRefreshTimer = setInterval(doRefresh, 60000);
            updateTimestamp();
        }
    }

    refreshBtn.addEventListener("click", doRefresh);
    shuffleBtn.addEventListener("click", doShuffle);
    autoRefreshToggle.addEventListener("change", toggleAutoRefresh);

    // ===================== 初始化 =====================
    updateTimestamp();
    filterData();
    renderCards();
    updateResultInfo();
    updateStats();
})();
