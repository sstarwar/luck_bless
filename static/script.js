// ===== 周易六十四卦数据 =====
const hexagramData = {
    "111111": { name: "乾卦", altName: "乾为天", poem: "元亨利贞，天行健，君子以自强不息。", xiang: "天行健，君子以自强不息。", shi: "飞龙在天，利见大人。", jieXi: "乾卦为天，象征至刚至阳，代表创造力与领导力。此时运势旺盛，宜积极进取，大有可为。切勿骄傲自满，当知进退。" },
    "000000": { name: "坤卦", altName: "坤为地", poem: "元亨，利牝马之贞。君子有攸往，先迷后得主。", xiang: "地势坤，君子以厚德载物。", shi: "地势坤，厚德载物。", jieXi: "坤卦为地，象征至柔至顺，代表包容与承载。此时宜顺应时势，以柔克刚，稳中求进。" },
    "100010": { name: "屯卦", altName: "水雷屯", poem: "元亨利贞，勿用有攸往，利建侯。", xiang: "云雷，屯；君子以经纶。", shi: "万事起头难，屯难之时，勿急进。", jieXi: "屯卦象征万物初生之艰难，但困难中蕴含生机。此时宜耐心筹划，积蓄力量，等待时机。" },
    "010001": { name: "蒙卦", altName: "山水蒙", poem: "亨。匪我求童蒙，童蒙求我。", xiang: "山下出泉，蒙；君子以果行育德。", shi: "启蒙开智，童蒙求我。", jieXi: "蒙卦象征启蒙与教育。此时宜虚心学习，接受指导，开启智慧，切勿盲目前行。" },
    "111010": { name: "需卦", altName: "水天需", poem: "有孚，光亨，贞吉。利涉大川。", xiang: "云上于天，需；君子以饮食宴乐。", shi: "耐心等待，时机未到勿急进。", jieXi: "需卦象征等待时机。此时宜沉着冷静，积蓄实力，等待良机，切勿急躁冒进。" },
    "010111": { name: "讼卦", altName: "天水讼", poem: "有孚，窒。惕中吉。终凶。利见大人，不利涉大川。", xiang: "天与水违行，讼；君子以作事谋始。", shi: "争讼纠纷，宜退让和为贵。", jieXi: "讼卦象征争执与诉讼。此时宜退让和解，避免正面冲突，以和为贵，退一步海阔天空。" },
    "010000": { name: "师卦", altName: "地水师", poem: "贞，丈人，吉无咎。", xiang: "地中有水，师；君子以容民畜众。", shi: "行军之道，纪律严明。", jieXi: "师卦象征军队与众人。此时宜严明纪律，团结众人，正道而行，可成大事。" },
    "000010": { name: "比卦", altName: "水地比", poem: "吉。原筮元永贞，无咎。不宁方来，后夫凶。", xiang: "地上有水，比；先王以建万国，亲诸侯。", shi: "亲近依附，和乐相处。", jieXi: "比卦象征亲近与合作。此时宜广结善缘，与人和谐相处，团结协作，必有收获。" },
    "111011": { name: "小畜卦", altName: "风天小畜", poem: "亨。密云不雨，自我西郊。", xiang: "风行天上，小畜；君子以懿文德。", shi: "小有积蓄，积蓄以待时。", jieXi: "小畜卦象征小有积蓄。此时宜量力而行，循序渐进，勿急于求成，稳扎稳打。" },
    "110111": { name: "履卦", altName: "天泽履", poem: "履虎尾，不咥人，亨。", xiang: "上天下泽，履；君子以辨上下，定民志。", shi: "谨慎前行，如履薄冰。", jieXi: "履卦象征行走与礼仪。此时宜谨慎行事，遵守规矩，小心谨慎，可保平安。" },
    "111000": { name: "泰卦", altName: "地天泰", poem: "小往大来，吉亨。", xiang: "天地交，泰；后以财（裁）成天地之道，辅相天地之宜，以左右民。", shi: "天地交泰，万事亨通。", jieXi: "泰卦象征通泰与和谐。天地之气相交，诸事顺遂，此时宜积极进取，大展宏图。" },
    "000111": { name: "否卦", altName: "天地否", poem: "否之匪人，不利君子贞，大往小来。", xiang: "天地不交，否；君子以俭德辟难。", shi: "天地不交，闭塞不通。", jieXi: "否卦象征闭塞与不通。此时宜韬光养晦，等待时机，积蓄力量，切勿强求。" },
    "101111": { name: "同人卦", altName: "天火同人", poem: "同人于野，亨。利涉大川，利君子贞。", xiang: "天与火，同人；君子以类族辨物。", shi: "志同道合，与人同心。", jieXi: "同人卦象征团结与合作。此时宜广结朋友，寻找志同道合者，共同进退，可成大事。" },
    "111101": { name: "大有卦", altName: "火天大有", poem: "元亨。", xiang: "火在天上，大有；君子以竭恶扬善，顺天休命。", shi: "大有丰收，盛极一时。", jieXi: "大有卦象征盛大丰收。此时运势极佳，宜把握良机，大展拳脚，但勿骄傲自满。" },
    "001000": { name: "谦卦", altName: "地山谦", poem: "亨，君子有终。", xiang: "地中有山，谦；君子以裒多益寡，称物平施。", shi: "谦虚谨慎，诸事顺遂。", jieXi: "谦卦象征谦虚与低调。此时宜保持谦逊，不骄不躁，低调行事，必有后福。" },
    "000100": { name: "豫卦", altName: "雷地豫", poem: "利建侯行师。", xiang: "雷出地奋，豫；先王以作乐崇德，殷荐之上帝，以配祖考。", shi: "快乐愉悦，顺时而动。", jieXi: "豫卦象征欢乐与预备。此时宜积极乐观，顺势而为，但勿沉溺享乐，以免误事。" },
    "100110": { name: "随卦", altName: "泽雷随", poem: "元亨利贞，无咎。", xiang: "泽中有雷，随；君子以向晦入宴息。", shi: "随顺自然，顺时而动。", jieXi: "随卦象征顺应与跟随。此时宜顺应时势，灵活变通，与人和睦，随遇而安。" },
    "011001": { name: "蛊卦", altName: "山风蛊", poem: "元亨，利涉大川。先甲三日，后甲三日。", xiang: "山下有风，蛊；君子以振民育德。", shi: "整顿改革，破旧立新。", jieXi: "蛊卦象征腐败与整治。此时宜及时整顿，破除积弊，推陈出新，方能转危为安。" },
    "110000": { name: "临卦", altName: "地泽临", poem: "元亨利贞。至于八月有凶。", xiang: "泽上有地，临；君子以教思无穷，容保民无疆。", shi: "居高临下，君临天下。", jieXi: "临卦象征来临与接近。此时宜把握机遇，积极进取，大展宏图，但宜谨慎行事。" },
    "000011": { name: "观卦", altName: "风地观", poem: "盥而不荐，有孚颙若。", xiang: "风行地上，观；先王以省方，观民设教。", shi: "观察审视，深思熟虑。", jieXi: "观卦象征观察与展示。此时宜冷静观察，深思熟虑，看清形势，再做决定。" },
    "100101": { name: "噬嗑卦", altName: "火雷噬嗑", poem: "亨。利用狱。", xiang: "雷电，噬嗑；先王以明罚敕法。", shi: "咬合咀嚼，刑罚公正。", jieXi: "噬嗑象征决断与刑罚。此时宜果断决策，公正执法，惩恶扬善，维护正义。" },
    "101001": { name: "贲卦", altName: "山火贲", poem: "亨。小利有攸往。", xiang: "山下有火，贲；君子以明庶政，无敢折狱。", shi: "文饰美化，光彩照人。", jieXi: "贲卦象征装饰与文采。此时宜注重仪表与形象，美化包装，以诚待人，可得贵人相助。" },
    "000001": { name: "剥卦", altName: "山地剥", poem: "不利有攸往。", xiang: "山附于地，剥；上以厚下，安宅。", shi: "剥落败落，顺势而为。", jieXi: "剥卦象征剥落与衰退。此时运势不利，宜韬光养晦，保存实力，等待转机，切勿强求。" },
    "100000": { name: "复卦", altName: "地雷复", poem: "亨。出入无疾，朋来无咎。", xiang: "雷在地中，复；先王以至日闭关。", shi: "万物复苏，一阳来复。", jieXi: "复卦象征回复与复兴。此时运势好转，宜把握良机，积极进取，重振旗鼓，可获成功。" },
    "100111": { name: "无妄卦", altName: "天雷无妄", poem: "元亨利贞。其匪正有眚，不利有攸往。", xiang: "天下雷行，物与无妄；先王以茂对时，育万物。", shi: "无妄之灾，顺其自然。", jieXi: "无妄卦象征真诚与无妄。此时宜保持真诚，不存妄念，顺其自然，可保平安。" },
    "111001": { name: "大畜卦", altName: "山天大畜", poem: "利贞。不家食，吉。利涉大川。", xiang: "天在山中，大畜；君子以多识前言往行，以畜其德。", shi: "大有所蓄，积蓄深厚。", jieXi: "大畜卦象征大积蓄。此时宜广积学识与财富，修身养性，积蓄实力，以待时机。" },
    "100001": { name: "颐卦", altName: "山雷颐", poem: "贞吉。观颐，自求口实。", xiang: "山下有雷，颐；君子以慎言语，节饮食。", shi: "颐养生息，谨言慎行。", jieXi: "颐卦象征颐养与保养。此时宜注意身体健康，谨慎言行，颐养身心，切勿贪欲。" },
    "011110": { name: "大过卦", altName: "泽风大过", poem: "栋桡，利有攸往，亨。", xiang: "泽灭木，大过；君子以独立不惧，遁世无闷。", shi: "大有过越，承担重任。", jieXi: "大过卦象征过度与突破。此时挑战巨大，宜勇于担当，独辟蹊径，突破常规，可成大器。" },
    "010010": { name: "坎卦", altName: "坎为水", poem: "习坎，有孚，维心亨，行有尚。", xiang: "水流而不盈，行险而不失其信。", shi: "重重险陷，如临深渊。", jieXi: "坎卦象征险陷与困难。此时困境重重，宜沉着冷静，坚定信念，终可化险为夷。" },
    "101101": { name: "离卦", altName: "离为火", poem: "利贞，亨。畜牝牛，吉。", xiang: "明两作，离；大人以继明照于四方。", shi: "光明附丽，如火照天。", jieXi: "离卦象征光明与依附。此时宜展现才华，光明磊落，依附正道，可得贵人相助。" },
    "001110": { name: "咸卦", altName: "泽山咸", poem: "亨，利贞，取女吉。", xiang: "山上有泽，咸；君子以虚受人。", shi: "感应相通，心心相印。", jieXi: "咸卦象征感应与和谐。此时宜以诚待人，与人和谐相处，心灵相通，可得美满。" },
    "011100": { name: "恒卦", altName: "雷风恒", poem: "亨，无咎，利贞，利有攸往。", xiang: "雷风，恒；君子以立不易方。", shi: "持之以恒，恒久不变。", jieXi: "恒卦象征恒久与坚持。此时宜持之以恒，坚持不懈，保持初心，必有收获。" },
    "001111": { name: "遁卦", altName: "天山遁", poem: "亨，小利贞。", xiang: "天下有山，遁；君子以远小人，不恶而严。", shi: "隐退避世，急流勇退。", jieXi: "遁卦象征退避与隐退。此时不利进取，宜退避三舍，韬光养晦，等待时机。" },
    "111100": { name: "大壮卦", altName: "雷天大壮", poem: "利贞。", xiang: "雷在天上，大壮；君子以非礼弗履。", shi: "大壮盛强，阳气正盛。", jieXi: "大壮卦象征强盛与壮大。此时运势旺盛，宜把握良机，积极进取，但勿骄傲自满。" },
    "000101": { name: "晋卦", altName: "火地晋", poem: "康侯用锡马蕃庶，昼日三接。", xiang: "明出地上，晋；君子以自昭明德。", shi: "光明前进，如日东升。", jieXi: "晋卦象征前进与晋升。此时运势上升，宜积极进取，展现才华，可得晋升。" },
    "101000": { name: "明夷卦", altName: "地火明夷", poem: "利艰贞。", xiang: "明入地中，明夷；君子以莅众，用晦而明。", shi: "光明受损，韬光养晦。", jieXi: "明夷象征光明受损。此时宜低调行事，韬光养晦，等待时机，保全自身。" },
    "101011": { name: "家人卦", altName: "风火家人", poem: "利女贞。", xiang: "风自火出，家人；君子以言有物，而行有恒。", shi: "家庭和睦，家道兴隆。", jieXi: "家人卦象征家庭与内部。此时宜注重家庭和谐，团结家人，内外兼顾，可保平安。" },
    "110101": { name: "睽卦", altName: "火泽睽", poem: "小事吉。", xiang: "上火下泽，睽；君子以同而异。", shi: "乖离对立，求同存异。", jieXi: "睽卦象征对立与乖离。此时宜求同存异，化解矛盾，寻求共识，可转危为安。" },
    "001010": { name: "蹇卦", altName: "水山蹇", poem: "利西南，不利东北；利见大人，贞吉。", xiang: "山上有水，蹇；君子以反身修德。", shi: "艰难险阻，知难而退。", jieXi: "蹇卦象征艰难与险阻。此时困难重重，宜退而反思，修德养性，寻找出路。" },
    "010100": { name: "解卦", altName: "雷水解", poem: "利西南，无所往，其来复吉。有攸往，夙吉。", xiang: "雷雨作，解；君子以赦过宥罪。", shi: "化解困难，解除束缚。", jieXi: "解卦象征解除与化解。此时困境渐解，宜把握良机，积极行动，可摆脱困境。" },
    "110001": { name: "损卦", altName: "山泽损", poem: "有孚，元吉，无咎，可贞，利有攸往。", xiang: "山下有泽，损；君子以惩忿窒欲。", shi: "损己助人，先损后益。", jieXi: "损卦象征损失与减损。此时宜暂时退让，以小失换大得，先损后益，必有收获。" },
    "100011": { name: "益卦", altName: "风雷益", poem: "利有攸往，利涉大川。", xiang: "风雷，益；君子以见善则迁，有过则改。", shi: "增益收获，如虎添翼。", jieXi: "益卦象征增益与受益。此时运势上升，宜积极进取，把握良机，可有大幅收获。" },
    "111110": { name: "夬卦", altName: "泽天夬", poem: "扬于王庭，孚号，有厉，告自邑，不利即戎，利有攸往。", xiang: "泽上于天，夬；君子以施禄及下，居德则忌。", shi: "决断决策，果断行事。", jieXi: "夬卦象征决断与突破。此时宜果断决策，突破困境，除恶务尽，可获胜利。" },
    "011111": { name: "姤卦", altName: "天风姤", poem: "女壮，勿用取女。", xiang: "天下有风，姤；后以施命诰四方。", shi: "不期而遇，意外相逢。", jieXi: "姤卦象征相遇与邂逅。此时宜谨慎交友，防范意外，遇事冷静，可保平安。" },
    "000110": { name: "萃卦", altName: "泽地萃", poem: "亨。王假有庙，利见大人，亨，利贞。", xiang: "泽上于地，萃；君子以除戎器，戒不虞。", shi: "聚集汇合，精英荟萃。", jieXi: "萃卦象征聚集与汇合。此时宜广结善缘，聚集力量，团结协作，可成大事。" },
    "011000": { name: "升卦", altName: "地风升", poem: "元亨，用见大人，勿恤，南征吉。", xiang: "地中生木，升；君子以顺德，积小以高大。", shi: "步步高升，向上发展。", jieXi: "升卦象征上升与晋升。此时运势上升，宜积极进取，把握机会，可得晋升。" },
    "010110": { name: "困卦", altName: "泽水困", poem: "亨，贞，大人吉，无咎，有言不信。", xiang: "泽无水，困；君子以致命遂志。", shi: "陷入困境，进退两难。", jieXi: "困卦象征困境与穷困。此时陷入困境，宜坚守信念，等待时机，终可突破。" },
    "011010": { name: "井卦", altName: "水风井", poem: "改邑不改井，无丧无得。", xiang: "木上有水，井；君子以劳民劝相。", shi: "井养不穷，源源不断。", jieXi: "井卦象征涵养与滋养。此时宜修身养性，涵养品德，可保长久发展。" },
    "101110": { name: "革卦", altName: "泽火革", poem: "己日乃孚，元亨利贞，悔亡。", xiang: "泽中有火，革；君子以治历明时。", shi: "变革创新，破旧立新。", jieXi: "革卦象征变革与改变。此时宜改革创新，破除陈规，大胆变革，可获新生。" },
    "011101": { name: "鼎卦", altName: "火风鼎", poem: "元吉，亨。", xiang: "木上有火，鼎；君子以正位凝命。", shi: "鼎立三方，稳重有加。", jieXi: "鼎卦象征稳重与建立。此时宜稳固根基，建立事业，正位凝命，可成大器。" },
    "100100": { name: "震卦", altName: "震为雷", poem: "亨。震来虩虩，笑言哑哑。", xiang: "洊雷，震；君子以恐惧修省。", shi: "雷声震动，震惊百里。", jieXi: "震卦象征震动与震撼。此时宜保持警惕，谨慎行事，可化险为夷。" },
    "001001": { name: "艮卦", altName: "艮为山", poem: "艮其背，不获其身，行其庭，不见其人，无咎。", xiang: "兼山，艮；君子以思不出其位。", shi: "静止不动，止于至善。", jieXi: "艮卦象征静止与停止。此时宜静待时机，不宜行动，深思熟虑，等待时机。" },
    "001011": { name: "渐卦", altName: "风山渐", poem: "女归吉，利贞。", xiang: "山上有木，渐；君子以居贤德，善俗。", shi: "循序渐进，逐步发展。", jieXi: "渐卦象征渐进与逐步。此时宜循序渐进，稳扎稳打，步步为营，可获成功。" },
    "011100": { name: "归妹卦", altName: "雷泽归妹", poem: "征凶，无攸利。", xiang: "泽上有雷，归妹；君子以永终知敝。", shi: "少女出嫁，各得其所。", jieXi: "归妹卦象征出嫁与归宿。此时宜顺其自然，不急不躁，可获美满。" },
    "101100": { name: "丰卦", altName: "雷火丰", poem: "亨，王假之，勿忧，宜日中。", xiang: "雷电皆至，丰；君子以折狱致刑。", shi: "丰盛丰收，大有收获。", jieXi: "丰卦象征丰盛与丰收。此时运势极佳，宜把握良机，大展宏图，可得丰收。" },
    "001101": { name: "旅卦", altName: "火山旅", poem: "小亨，旅贞吉。", xiang: "山上有火，旅；君子以明慎用刑，而不留狱。", shi: "旅行在外，漂泊不定。", jieXi: "旅卦象征旅行与漂泊。此时宜谨慎行事，保持低调，可保平安。" },
    "011011": { name: "巽卦", altName: "巽为风", poem: "小亨，利有攸往，利见大人。", xiang: "随风，巽；君子以申命行事。", shi: "随风而入，顺从顺应。", jieXi: "巽卦象征顺从与进入。此时宜顺应时势，灵活变通，可获成功。" },
    "110110": { name: "兑卦", altName: "兑为泽", poem: "亨，利贞。", xiang: "丽泽，兑；君子以朋友讲习。", shi: "喜悦欢乐，和悦相处。", jieXi: "兑卦象征喜悦与交流。此时宜与人和谐相处，积极沟通，可获喜悦。" },
    "010011": { name: "涣卦", altName: "风水涣", poem: "亨。王假有庙，利涉大川，利贞。", xiang: "风行水上，涣；先王以享于帝，立庙。", shi: "离散化解，消散困局。", jieXi: "涣卦象征离散与化解。此时困境将解，宜把握机会，积极行动，可摆脱困境。" },
    "110010": { name: "节卦", altName: "水泽节", poem: "亨。苦节不可贞。", xiang: "泽上有水，节；君子以制数度，议德行。", shi: "节制有度，适可而止。", jieXi: "节卦象征节制与适度。此时宜适度节制，不偏不倚，保持平衡，可保平安。" },
    "110011": { name: "中孚卦", altName: "风泽中孚", poem: "豚鱼吉，利涉大川，利贞。", xiang: "泽上有风，中孚；君子以议狱缓死。", shi: "诚信中正，以诚待人。", jieXi: "中孚象征诚信与中正。此时宜以诚待人，守信用，可获他人信任与支持。" },
    "001100": { name: "小过卦", altName: "雷山小过", poem: "亨，利贞。可小事，不可大事。", xiang: "山上有雷，小过；君子以行过乎恭，丧过乎哀，用过乎俭。", shi: "小有过越，小事可为。", jieXi: "小过象征小有过越。此时宜小事可为，大事勿为，量力而行，可保平安。" },
    "101010": { name: "既济卦", altName: "水火既济", poem: "亨，小利贞，初吉终乱。", xiang: "水在火上，既济；君子以思患而豫防之。", shi: "事已成功，终而复始。", jieXi: "既济象征成功与完成。此时事情已成功，宜居安思危，谨慎行事，可保长久。" },
    "010101": { name: "未济卦", altName: "火水未济", poem: "亨，小狐汔济，濡其尾，无攸利。", xiang: "火在水上，未济；君子以慎辨物居方。", shi: "事未成功，尚需努力。", jieXi: "未济象征未完成。此时事情未完成，宜继续努力，勿轻言放弃，终可成功。" }
};

// ===== 黄历数据 =====
const almanacData = {
    yi: [
        "祭祀", "祈福", "求嗣", "开光", "出行", "嫁娶", "订婚", "纳采",
        "修造", "动土", "入宅", "移徙", "开市", "交易", "纳财", "安床",
        "作灶", "解除", "沐浴", "扫舍", "修坟", "安葬", "立券", "交易",
        "纳畜", "牧养", "破土", "谢土", "入殓", "移柩", "行丧", "成服",
        "裁衣", "冠笄", "会亲友", "进人口", "经络", "纳财", "开仓", "出货",
        "问名", "归宁", "嫁娶", "纳婿", "平治", "涂附", "修造", "竖柱"
    ],
    ji: [
        "嫁娶", "开市", "安葬", "修造", "动土", "破土", "行丧", "伐木",
        "作灶", "治病", "纳畜", "牧养", "开仓", "出货", "安床", "移徙",
        "入宅", "出行", "交易", "纳采", "问名", "经络", "筑堤", "放水",
        "针灸", "酝酿", "破屋", "坏垣", "造仓", "修船", "造桥", "开井"
    ]
};

// ===== 幸运数据 =====
const luckyData = {
    colors: [
        { name: "金色", hex: "#ffd700" },
        { name: "红色", hex: "#c41e3a" },
        { name: "紫色", hex: "#9370db" },
        { name: "绿色", hex: "#228b22" },
        { name: "蓝色", hex: "#4169e1" },
        { name: "白色", hex: "#f5f5f5" },
        { name: "黄色", hex: "#ffd700" },
        { name: "粉色", hex: "#ff69b4" }
    ],
    directions: ["正东方", "东南方", "正南方", "西南方", "正西方", "西北方", "正北方", "东北方"],
    mascots: [
        "麒麟瑞兽", "貔貅招财", "金蟾聚宝", "龙凤呈祥", "如意吉祥", "福禄寿三星",
        "文曲星君", "文昌塔", "风水球", "金元宝", "玉如意", "平安扣",
        "五帝钱", "葫芦聚福", "铜镜辟邪", "八卦镜", "风铃转运", "紫晶洞"
    ],
    fortunes: {
        career: [
            "事业运势极佳，升职加薪有望，宜积极进取，把握机会。",
            "工作顺利，贵人相助，可大展宏图，但需谨慎行事。",
            "事业平稳，宜守不宜攻，稳扎稳打，待时而动。",
            "职场有小人作祟，需谨慎应对，低调行事为上。",
            "事业运势上升，有新的机遇出现，宜果断决策。",
            "工作繁忙，压力较大，需注意劳逸结合，保重身体。"
        ],
        love: [
            "桃花旺盛，单身者有望遇到心仪对象，有伴者感情甜蜜。",
            "感情稳定，宜沟通理解，增进感情，可考虑进一步发展。",
            "感情运势平淡，宜耐心经营，多关心对方，可增进感情。",
            "有桃花运，但需辨别真伪，避免烂桃花，宜谨慎对待。",
            "感情有小波折，需包容理解，多沟通，可化险为夷。",
            "单身者不宜强求，有伴者需注意沟通，避免误会。"
        ],
        health: [
            "身体健康，精力充沛，宜保持良好作息，适度运动。",
            "健康状况良好，但需注意饮食卫生，避免暴饮暴食。",
            "身体有小恙，需注意休息，及时就医，不宜过度劳累。",
            "健康运势平稳，宜保持良好心态，适度锻炼，增强体质。",
            "需注意心血管健康，避免过度劳累，保持良好作息。",
            "注意肠胃健康，饮食清淡，多休息，少熬夜。"
        ]
    }
};

// ===== 五行与卦象对应 =====
const wuxingMap = {
    "111": "金", "000": "土", "100": "水", "010": "土", "001": "木",
    "110": "金", "101": "火", "011": "木"
};

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
    initYearSelect();
    bindEvents();
});

// ===== 初始化年份选择 =====
function initYearSelect() {
    const select = document.getElementById('birthYear');
    const currentYear = new Date().getFullYear();

    for (let year = currentYear - 80; year <= currentYear - 16; year++) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year + '年';
        select.appendChild(option);
    }
}

// ===== 绑定事件 =====
function bindEvents() {
    document.getElementById('divinationBtn').addEventListener('click', startDivination);
    document.getElementById('resetBtn').addEventListener('click', resetDivination);
}

// ===== 开始占卜 =====
function startDivination() {
    const name = document.getElementById('userName').value.trim();

    if (!name) {
        alert('请输入您的姓名');
        return;
    }

    // 显示加载动画
    document.getElementById('inputSection').style.display = 'none';
    document.getElementById('loadingSection').style.display = 'block';

    // 模拟占卜过程
    setTimeout(() => {
        showResult(name);
    }, 2000);
}

// ===== 生成随机卦象 =====
function generateHexagram() {
    let lines = '';
    for (let i = 0; i < 6; i++) {
        lines += Math.random() > 0.5 ? '1' : '0';
    }
    return lines;
}

// ===== 显示结果 =====
function showResult(name) {
    const hexagram = generateHexagram();
    const data = hexagramData[hexagram] || hexagramData["111111"];

    // 隐藏加载动画
    document.getElementById('loadingSection').style.display = 'none';
    document.getElementById('resultSection').style.display = 'block';

    // 显示卦象
    document.getElementById('guaName').textContent = data.name;
    document.getElementById('guaNameAlt').textContent = data.altName;
    document.getElementById('guaPoem').textContent = data.poem;
    document.getElementById('xiangYue').textContent = data.xiang;
    document.getElementById('shiYun').textContent = data.shi;
    document.getElementById('jieXi').textContent = data.jieXi;

    // 显示卦爻
    const guaLines = document.getElementById('guaLines');
    guaLines.innerHTML = '';
    for (let i = 5; i >= 0; i--) {
        const line = document.createElement('div');
        line.className = hexagram[i] === '1' ? 'gua-line yang' : 'gua-line yin';
        guaLines.appendChild(line);
    }

    // 五行分析
    displayWuxing(hexagram);

    // 运势分析
    displayFortune();

    // 黄历宜忌
    displayAlmanac();

    // 幸运物品
    displayLucky();
}

// ===== 显示五行 =====
function displayWuxing(hexagram) {
    const upperGua = hexagram.slice(0, 3);
    const lowerGua = hexagram.slice(3);

    const values = {
        metal: 0, wood: 0, water: 0, fire: 0, earth: 0
    };

    // 根据卦象生成五行值
    values.metal = Math.floor(Math.random() * 40) + 30;
    values.wood = Math.floor(Math.random() * 40) + 30;
    values.water = Math.floor(Math.random() * 40) + 30;
    values.fire = Math.floor(Math.random() * 40) + 30;
    values.earth = Math.floor(Math.random() * 40) + 30;

    // 确保总和为100
    const total = values.metal + values.wood + values.water + values.fire + values.earth;
    const scale = 100 / total;

    document.getElementById('metalBar').style.width = (values.metal * scale) + '%';
    document.getElementById('woodBar').style.width = (values.wood * scale) + '%';
    document.getElementById('waterBar').style.width = (values.water * scale) + '%';
    document.getElementById('fireBar').style.width = (values.fire * scale) + '%';
    document.getElementById('earthBar').style.width = (values.earth * scale) + '%';
}

// ===== 显示运势 =====
function displayFortune() {
    const overall = Math.floor(Math.random() * 3) + 3; // 3-5星
    const career = Math.floor(Math.random() * 3) + 2; // 2-4星
    const love = Math.floor(Math.random() * 3) + 2; // 2-4星
    const health = Math.floor(Math.random() * 3) + 3; // 3-5星

    displayStars('overallStars', overall);
    displayStars('careerStars', career);
    displayStars('loveStars', love);
    displayStars('healthStars', health);

    document.getElementById('overallDesc').textContent = getFortuneDesc('overall', overall);
    document.getElementById('careerDesc').textContent = getRandomFortune('career');
    document.getElementById('loveDesc').textContent = getRandomFortune('love');
    document.getElementById('healthDesc').textContent = getRandomFortune('health');
}

// ===== 显示星级 =====
function displayStars(elementId, count) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('span');
        star.className = i < count ? 'star' : 'star empty';
        star.textContent = '★';
        container.appendChild(star);
    }
}

// ===== 获取运势描述 =====
function getFortuneDesc(type, level) {
    const descs = {
        5: "运势极佳，诸事顺遂，把握机会大展宏图。",
        4: "运势良好，多有贵人相助，积极进取必有收获。",
        3: "运势平稳，宜稳扎稳打，待时而动。",
        2: "运势欠佳，宜低调行事，韬光养晦等待时机。"
    };
    return descs[level] || descs[3];
}

// ===== 获取随机运势 =====
function getRandomFortune(type) {
    const fortunes = luckyData.fortunes[type];
    return fortunes[Math.floor(Math.random() * fortunes.length)];
}

// ===== 显示黄历 =====
function displayAlmanac() {
    const yiCount = Math.floor(Math.random() * 5) + 4;
    const jiCount = Math.floor(Math.random() * 4) + 2;

    const yiTags = document.getElementById('yiTags');
    const jiTags = document.getElementById('jiTags');

    yiTags.innerHTML = '';
    jiTags.innerHTML = '';

    const shuffledYi = shuffleArray([...almanacData.yi]);
    const shuffledJi = shuffleArray([...almanacData.ji]);

    for (let i = 0; i < yiCount; i++) {
        const tag = document.createElement('span');
        tag.className = 'almanac-tag';
        tag.textContent = shuffledYi[i];
        yiTags.appendChild(tag);
    }

    for (let i = 0; i < jiCount; i++) {
        const tag = document.createElement('span');
        tag.className = 'almanac-tag';
        tag.textContent = shuffledJi[i];
        jiTags.appendChild(tag);
    }
}

// ===== 显示幸运物品 =====
function displayLucky() {
    // 幸运颜色
    const luckyColors = document.getElementById('luckyColors');
    luckyColors.innerHTML = '';
    const colorCount = Math.floor(Math.random() * 3) + 3;
    const shuffledColors = shuffleArray([...luckyData.colors]);

    for (let i = 0; i < colorCount; i++) {
        const color = shuffledColors[i];
        const dot = document.createElement('div');
        dot.className = 'color-dot';
        dot.style.backgroundColor = color.hex;
        dot.title = color.name;
        luckyColors.appendChild(dot);
    }

    // 幸运数字
    const luckyNumbers = document.getElementById('luckyNumbers');
    luckyNumbers.innerHTML = '';
    const numCount = Math.floor(Math.random() * 3) + 2;
    const numbers = [];
    while (numbers.length < numCount) {
        const num = Math.floor(Math.random() * 9) + 1;
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    numbers.forEach(num => {
        const numEl = document.createElement('div');
        numEl.className = 'lucky-num';
        numEl.textContent = num;
        luckyNumbers.appendChild(numEl);
    });

    // 幸运方位
    document.getElementById('luckyDirection').textContent =
        luckyData.directions[Math.floor(Math.random() * luckyData.directions.length)];

    // 吉祥物
    document.getElementById('luckyMascot').textContent =
        luckyData.mascots[Math.floor(Math.random() * luckyData.mascots.length)];
}

// ===== 洗牌算法 =====
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ===== 重置 =====
function resetDivination() {
    document.getElementById('resultSection').style.display = 'none';
    document.getElementById('inputSection').style.display = 'block';
    document.getElementById('userName').value = '';
    document.getElementById('birthYear').value = '';
    document.querySelectorAll('input[name="gender"]').forEach(el => el.checked = false);
    document.querySelectorAll('input[name="wish"]').forEach(el => el.checked = false);
}
