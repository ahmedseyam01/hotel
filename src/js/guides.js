// Desert guides, short answers and the room comparison. Every text is [English, Arabic, Chinese].
(() => {
 'use strict';
 const answers = {
  where:{q:['Where is B&W Sahara Sky Hotel?','فين فندق B&W Sahara Sky؟','B&W Sahara Sky酒店在哪里？'],
   a:['The hotel stands on the Bahariya–Farafra road in Egypt’s Western Desert, about 20 km from the centre of Bawiti and less than five hours by car from Cairo.','الفندق على طريق الواحات البحرية – الفرافرة في الصحراء الغربية، على بعد حوالي 20 كم من وسط الباويطي وأقل من 5 ساعات بالعربية من القاهرة.','酒店位于埃及西部沙漠的拜哈里耶—法拉夫拉公路旁，距巴维提镇中心约20公里，从开罗驾车不到5小时。'],
   more:['Open the map pin before you set off, and ask the team about the road and transfers for your dates.','افتح الموقع على الخريطة قبل ما تتحرك، واسأل الفريق عن الطريق والمواصلات في تواريخك.','出发前请打开地图定位，并向团队咨询当日路况与接送安排。']},
  rooms:{q:['Which room category suits me?','أنهي نوع غرفة يناسبني؟','哪种房型适合我？'],
   a:['Start with who is travelling. Standard rooms come as single, double or triple; Superior and Deluxe rooms come as single or double, with more space in Deluxe. Tell the hotel your dates and guest count.','ابدأ بعدد الضيوف. الغرف القياسية فردية أو مزدوجة أو ثلاثية، والمميزة والفاخرة فردية أو مزدوجة، والفاخرة أوسع. قول للفندق تواريخك وعددكم.','先看同行人数。标准房有单人、双床与三人房；高级与豪华房有单人与双床房，豪华房更宽敞。请告知酒店日期与人数。'],
   more:['Beds, maximum occupancy and what the rate includes are confirmed by the hotel, not by the photos.','نوع الأسرّة والحد الأقصى للضيوف وما يشمله السعر بيأكدهم الفندق، مش الصور.','床型、入住上限与房价包含项目以酒店确认为准，图片仅供参考。']},
  confirm:{q:['How do I confirm a reservation?','إزاي أأكد الحجز؟','如何确认预订？'],
   a:['Get five things from the hotel in writing: the room, the dates, the number of guests, the final price with what it includes, and the cancellation terms.','خد من الفندق خمس حاجات مكتوبة: الغرفة، والتواريخ، وعدد الضيوف، والسعر النهائي وما يشمله، وشروط الإلغاء.','请向酒店书面确认五项内容：房型、日期、人数、最终价格及包含项目、取消条款。'],
   more:['Choosing dates on this website is only a preview and does not hold a room.','اختيار التواريخ على الموقع ده معاينة بس، ومش بيحجز غرفة.','在本网站选择日期仅为预览，并不会保留客房。']},
  paid:{q:['Does a booking confirmation mean I have paid?','تأكيد الحجز معناه إني دفعت؟','收到预订确认就代表已付款吗？'],
   a:['No. A room can be confirmed and still unpaid. Keep the confirmation and the payment receipt separately, and ask whether the hotel needs a deposit.','لا. ممكن الغرفة تتأكد من غير ما تكون مدفوعة. احتفظ بالتأكيد وإيصال الدفع كل واحد لوحده، واسأل لو الفندق محتاج عربون.','不是。客房可能已确认但尚未付款。请分别保存确认单与付款凭证，并询问是否需要订金。']},
  dome:{q:['Can I book the interactive 3D dome?','ينفع أحجز القبة اللي في الـ3D؟','可以预订3D互动穹顶吗？'],
   a:['The 3D view is an illustration, not a floor plan or an offer. Ask the hotel which domes are open, on which dates, and what they include.','عرض الـ3D توضيحي، مش مخطط معتمد ولا عرض حجز. اسأل الفندق عن القباب المتاحة والمواعيد وما تشمله.','3D视图仅为示意，并非平面图或预订项目。请向酒店咨询可入住的穹顶、日期及包含内容。']},
  safari:{q:['How do I arrange a safari or a stargazing night?','إزاي أرتب سفاري أو ليلة نجوم؟','如何安排沙漠探险或观星之夜？'],
   a:['Send the hotel your dates and what you would love to see. Then agree on the route, the hours, the car, the meals and the total price before you go.','ابعت للفندق تواريخك واللي نفسك تشوفه. وبعدها اتفق على المسار والساعات والعربية والوجبات والسعر الكامل قبل ما تطلع.','把日期和想看的风景告诉酒店，再在出发前确认路线、时长、车辆、餐食与总价。'],
   more:['Clouds, moonlight and season decide how many stars you see, so no view can be promised.','السحاب وضوء القمر والموسم هم اللي بيحددوا هتشوف كام نجمة، فمفيش منظر مضمون.','云量、月光与季节决定能看到多少星星，因此无法保证观星效果。']},
  contact:{q:['How can I reach the hotel before I travel?','إزاي أتواصل مع الفندق قبل السفر؟','出行前如何联系酒店？'],
   a:['Call or WhatsApp <bdi dir="ltr" class="nowrap">+20 109 825 5777</bdi>, or write to bwsaharaskycamp@gmail.com. Add your dates, the number of guests and your question so the team can answer in one go.','اتصل أو ابعت واتساب على <bdi dir="ltr" class="nowrap">+20 109 825 5777</bdi>، أو راسل bwsaharaskycamp@gmail.com. اكتب تواريخك وعدد الضيوف وسؤالك عشان الفريق يرد مرة واحدة.','请致电或通过WhatsApp联系 <bdi dir="ltr" class="nowrap">+20 109 825 5777</bdi>，或发邮件至 bwsaharaskycamp@gmail.com。请附上日期、人数与问题，便于一次答复。']},
  terms:{q:['Where do I find the final cancellation terms?','ألاقي شروط الإلغاء النهائية فين؟','在哪里查看最终取消条款？'],
   a:['They come with your room and rate, so ask the hotel for them before you confirm. The policy pages here are still drafts waiting for the hotel’s approval.','بتيجي مع الغرفة والسعر اللي اخترتهم، فاطلبها من الفندق قبل التأكيد. صفحات السياسات هنا لسه مسودة مستنية اعتماد الفندق.','条款随所选房型与房价而定，请在确认前向酒店索取。本站政策页面仍为草稿，等待酒店审核。']}
 };
 // The lead answer, then the questions, shown on each page.
 const pages = {
  home:['where',['where','rooms','confirm']], rooms:['rooms',['rooms','dome','confirm']], room:['rooms',['rooms','dome','confirm']],
  experiences:['safari',['safari','where','confirm']], services:['contact',['contact','terms','safari']], about:['where',['where','contact','terms']],
  gallery:['rooms',['rooms','dome','contact']], contact:['contact',['contact','confirm','paid']], faq:['confirm',['paid','terms','contact']]
 };
 const compare = {
  title:['Compare your options','قارن بين اختياراتك','比较您的选择'],
  head:[['Option','الاختيار','选项'],['A good fit for','مناسب لـ','适合'],['Check before booking','اتأكد قبل الحجز','预订前确认'],['Do not assume','متفترضش','请勿默认']],
  rows:[
   [['Standard rooms','الغرف القياسية','标准房'],['Solo guests, pairs or three friends sharing','ضيف لوحده أو اتنين أو تلات أصحاب سوا','单人、两人或三位好友同住'],['Bed type, occupancy and final price','نوع السرير وعدد الضيوف والسعر النهائي','床型、人数与最终价格'],['That a price is fixed without a quote','إن السعر ثابت من غير عرض سعر','未经报价即为固定价格']],
   [['Superior rooms','الغرف المميزة','高级房'],['One or two guests who want a mountain view','ضيف أو اتنين عايزين إطلالة على الجبل','希望欣赏山景的一至两位客人'],['Room features and what is included','مميزات الغرفة وما يشمله السعر','客房设施与包含项目'],['That meals or upgrades are included','إن الوجبات أو الترقية ضمن السعر','已含餐食或升级']],
   [['Deluxe rooms','الغرف الفاخرة','豪华房'],['One or two guests who want the most space','ضيف أو اتنين عايزين أكبر مساحة','追求更大空间的一至两位客人'],['Exact layout, availability and rate','التوزيع الفعلي والتوافر والسعر','具体布局、空房与房价'],['That Deluxe means a suite','إن الفاخرة معناها جناح','豪华房等同于套房']],
   [['Glass domes','القباب الزجاجية','玻璃穹顶'],['Exploring the design in 3D','استكشاف التصميم بالـ3D','以3D方式了解设计'],['Opening dates and final specifications','مواعيد التشغيل والمواصفات النهائية','开放日期与最终规格'],['That the 3D model is a bookable room','إن نموذج الـ3D غرفة متاحة للحجز','3D模型即可预订客房']]
  ]
 };
 const guides = [
 {path:'/hotel-facts/',image:'exterior.jpg',footer:true,
  title:['Hotel Facts: Location, Rooms & Check-in','معلومات الفندق: المكان والغرف ومواعيد الوصول','酒店信息：位置、客房与入住时间'],
  q:['What should I know about the hotel?','إيه أهم المعلومات عن الفندق؟','酒店有哪些基本信息？'],
  a:['More than 50 rooms and a set of camping tents on the Bahariya–Farafra road, with an outdoor pool, a garden and a restaurant. Check-in opens at 14:00 and check-out is at 12:00.','أكتر من 50 غرفة ومجموعة خيام على طريق الواحات البحرية – الفرافرة، مع مسبح خارجي وحديقة ومطعم. الوصول من الساعة 2 الضهر والمغادرة الساعة 12 الضهر.','酒店位于拜哈里耶—法拉夫拉公路旁，拥有50多间客房及露营帐篷，设有室外泳池、花园与餐厅。14:00起入住，12:00前退房。'],
  more:['Address: Al Wahat Al Bahriya – Al Farafra Road, 12935, Egypt. Phone and WhatsApp: <bdi dir="ltr" class="nowrap">+20 109 825 5777</bdi>.','العنوان: طريق الواحات البحرية – الفرافرة، 12935، مصر. تليفون وواتساب: <bdi dir="ltr" class="nowrap">+20 109 825 5777</bdi>.','地址：埃及 Al Wahat Al Bahriya – Al Farafra Road，12935。电话与WhatsApp：<bdi dir="ltr" class="nowrap">+20 109 825 5777</bdi>。'],
  s:[
   [['Location','المكان','位置'],['Bawiti, the main town of Bahariya Oasis, is about 20 km away. Cairo is less than five hours by car. The Black Desert and the road to Farafra continue from the same highway.','الباويطي، أكبر مدينة في الواحات البحرية، على بعد حوالي 20 كم. القاهرة أقل من 5 ساعات بالعربية. والصحراء السودا وطريق الفرافرة على نفس الطريق.','距拜哈里耶绿洲主镇巴维提约20公里，距开罗车程不到5小时。沿同一公路前行即可到达黑沙漠与法拉夫拉方向。']],
   [['Rooms and tents','الغرف والخيام','客房与帐篷'],['Rooms come in Standard, Superior, Deluxe and Premium categories with king or twin beds, plus a Standard triple. An extra bed can be requested. Tents are single or double.','الغرف قياسية ومميزة وفاخرة وبريميوم، بسرير كينج أو سريرين، وفيه غرفة ثلاثية قياسية. ممكن تطلب سرير إضافي. والخيام فردية أو مزدوجة.','客房分为标准、高级、豪华与尊享四类，提供特大床或双床，另有标准三人房，可申请加床。帐篷有单人与双人两种。']],
   [['Facilities','الخدمات والمرافق','设施'],['Expect a pool, a sun terrace, a lounge, an outdoor fireplace, a picnic area and telescopes. Rooms have air conditioning, Wi-Fi and a private bathroom, and the front desk is open day and night.','هتلاقي مسبح وتراس شمس وصالة ومدفأة خارجية ومكان للبيكنيك وتلسكوبات. الغرف فيها تكييف وواي فاي وحمام خاص، والاستقبال شغال 24 ساعة.','设有泳池、日光露台、休息室、户外壁炉、野餐区与天文望远镜。客房配备空调、无线网络与独立浴室，前台24小时服务。']],
   [['Food','الأكل','餐饮'],['Breakfast is served with vegetarian and halal choices, and the restaurant cooks local, Mediterranean, Chinese and international dishes. Meals depend on your rate, so check what yours covers.','الإفطار فيه اختيارات نباتية وحلال، والمطعم بيقدم أكل محلي ومتوسطي وصيني وعالمي. الوجبات بتختلف حسب السعر، فاتأكد من اللي يشمله حجزك.','早餐提供素食与清真选择，餐厅供应本地、地中海、中式与国际菜肴。是否含餐取决于房价，请提前确认。']],
   [['Trips and transfers','الرحلات والمواصلات','行程与接送'],['The hotel lists car transfers from Cairo, two-day and three-day packages with a safari, and 4x4 trips to the White and Black Deserts. Ask for the price on your dates.','الفندق عنده توصيل من القاهرة، وباقات يومين و3 أيام مع سفاري، ورحلات 4×4 للصحراء البيضا والسودا. اسأل عن السعر في تواريخك.','酒店提供开罗接送、含沙漠探险的两日与三日套餐，以及前往白沙漠和黑沙漠的四驱车行程。请按日期询价。']],
   [['Parking, pets and prices','الركنة والحيوانات والأسعار','停车、宠物与价格'],['There is private parking on site; pets are not allowed. Room prices follow the season and the rate you pick, and tents cost less than rooms.','فيه ركنة خاصة جوه الفندق، والحيوانات الأليفة غير مسموح بيها. سعر الغرف بيتغير حسب الموسم والسعر المختار، والخيام أرخص من الغرف.','酒店设有内部停车场，不允许携带宠物。房价随季节与房价方案变化，帐篷价格低于客房。']]
  ],
  f:[
   [['Is Sahara Sky Camp the same place?','هل Sahara Sky Camp هو نفس المكان؟','Sahara Sky Camp是同一家酒店吗？'],['Yes. Some travel sites use “Camp” in the name, but it is this hotel.','أيوه. بعض مواقع السفر بتكتب Camp في الاسم، لكنه نفس الفندق.','是的。部分旅游网站使用“Camp”名称，实为同一家酒店。']],
   [['Is there a swimming pool?','فيه مسبح؟','有游泳池吗？'],['Yes, an outdoor pool with a sun terrace beside the garden.','أيوه، مسبح خارجي وتراس شمس جنب الحديقة.','有，花园旁设有室外泳池与日光露台。']],
   [['Can I arrive early or leave late?','ينفع أوصل بدري أو أمشي متأخر؟','可以提前入住或延迟退房吗？'],['Ask the hotel in advance; it depends on the rooms that day.','اسأل الفندق قبلها، لأنه بيعتمد على الغرف في اليوم ده.','请提前咨询，视当日房况而定。']]
  ]},
 {path:'/guides/planning-a-desert-stay/',image:'desert.jpg',
  title:['How to Plan a Desert Stay in Egypt','إزاي تخطط لإقامة في صحراء مصر','如何规划埃及沙漠之旅'],
  q:['Where do I start?','أبدأ منين؟','从哪里开始？'],
  a:['Pick your dates, count your guests, then choose one thing you really want to do: rest, a safari or the stars. Send those three to the hotel and build the rest around them.','حدد تواريخك وعددكم، وبعدها اختار حاجة واحدة نفسك فيها فعلًا: راحة أو سفاري أو نجوم. ابعت التلاتة للفندق ورتب الباقي حواليهم.','先定日期与人数，再选出最想做的一件事：休息、探险或观星。把这三点告诉酒店，其余行程围绕它安排。'],
  s:[
   [['Choose the room','اختار الغرفة','选择客房'],['Match the beds to the people travelling, not to the photo. If you need a step-free room, a cot or an extra bed, say so in your first message.','اختار الأسرّة حسب اللي مسافرين، مش حسب الصورة. ولو محتاج غرفة من غير سلالم أو سرير طفل أو سرير إضافي، اكتب ده في أول رسالة.','请按同行人选择床型，而不是按照片。如需无障碍客房、婴儿床或加床，请在首次联系时说明。']],
   [['Plan one outing at a time','خطط لرحلة واحدة كل مرة','一次只安排一个行程'],['Desert drives are long. One trip a day with a free afternoon is easier than two trips back to back.','مشاوير الصحراء طويلة. رحلة واحدة في اليوم مع عصرية فاضية أريح من رحلتين ورا بعض.','沙漠车程较长。每天一个行程、留出一个闲适的下午，比连续两个行程更轻松。']],
   [['Get it in writing','خد كل حاجة مكتوبة','保留书面确认'],['Before you pay, make sure one message lists the room, the dates, the guests, the total and the cancellation terms.','قبل ما تدفع، اتأكد إن فيه رسالة واحدة فيها الغرفة والتواريخ وعدد الضيوف والإجمالي وشروط الإلغاء.','付款前，请确认有一份信息列明房型、日期、人数、总价与取消条款。']],
   [['Pack for two climates','جهز شنطتك لجوّين','准备两种气候的衣物'],['Bring sun cover for the day and a warm layer for the night, whatever the season.','هات حاجة تحميك من الشمس بالنهار وحاجة تدفيك بالليل، في أي موسم.','无论什么季节，都请备好白天的防晒用品与夜间的保暖衣物。']]
  ],f:['confirm','paid','terms']},
 {path:'/guides/white-and-black-desert-safari/',image:'exterior.jpg',footer:true,
  title:['White & Black Desert Safari Guide','دليل سفاري الصحراء البيضا والسودا','白沙漠与黑沙漠探险指南'],
  q:['How are the two deserts different?','إيه الفرق بين الصحراتين؟','两片沙漠有什么不同？'],
  a:['The Black Desert is a field of dark volcanic hills close to Bahariya. The White Desert, nearer Farafra, is a national park of pale chalk shapes cut by the wind. Both are reached from the road that passes the hotel.','الصحراء السودا تلال بركانية غامقة قريبة من البحرية. والصحراء البيضا أقرب للفرافرة، محمية فيها تكوينات طباشيرية نحتها الهوا. والاتنين بتوصلهم من الطريق اللي عليه الفندق.','黑沙漠是靠近拜哈里耶的深色火山丘陵；白沙漠更近法拉夫拉，是由风蚀白垩岩构成的国家公园。两地均可从酒店门前的公路前往。'],
  s:[
   [['Black Desert','الصحراء السودا','黑沙漠'],['Black stone lies over yellow sand, so the contrast is strongest in low sun. It is close enough for a half-day trip.','الحجر الأسود فوق الرمل الأصفر، وأحلى تباين بيبان والشمس واطية. وقريبة كفاية لرحلة نص يوم.','黑石散布于黄沙之上，日出日落时对比最强。距离较近，半天即可往返。']],
   [['White Desert','الصحراء البيضا','白沙漠'],['The rocks look like mushrooms, birds and sails, and turn pink at sunset. It is protected: walk around the formations and leave every stone and fossil in place.','الصخور شكلها زي عيش الغراب والطيور والأشرعة، وبتقلب وردي وقت الغروب. المكان محمية: امشي حوالين التكوينات وسيب كل حجر وحفرية مكانها.','岩石形似蘑菇、飞鸟与船帆，日落时染上粉色。此处受保护，请绕行岩体，勿带走石块与化石。']],
   [['Day trip or overnight','يوم واحد ولا مبيت','一日游或过夜'],['A long day can cover both. Sleeping in the desert gives you sunset, stars and sunrise in one place, with less rushing.','يوم طويل يكفي الاتنين. والمبيت في الصحراء بيديك الغروب والنجوم والشروق في مكان واحد ومن غير استعجال.','一整天可游览两处。若在沙漠过夜，可从容欣赏日落、星空与日出。']],
   [['Before you leave','قبل ما تتحرك','出发之前'],['Agree on the car, the hours, the meals, the park fees and the price. Take water, closed shoes, a hat, a warm layer and your passport.','اتفق على العربية والساعات والوجبات ورسوم المحمية والسعر. وخد مية وجزمة مقفولة وكاب وحاجة تدفي والباسبور.','确认车辆、时长、餐食、公园费用与价格。请携带饮水、包趾鞋、帽子、保暖衣物与护照。']]
  ],
  f:[
   [['Can I see both in one day?','ينفع أشوف الاتنين في يوم؟','一天能看完两处吗？'],['Yes, on a long day. An overnight route is more relaxed.','أيوه، في يوم طويل. والمبيت أريح.','可以，但行程较长；过夜路线更从容。']],
   [['Is there an entrance fee?','فيه رسوم دخول؟','需要门票吗？'],['The White Desert is a national park and may charge one. Ask if your price covers it.','الصحراء البيضا محمية وممكن يكون ليها رسوم. اسأل لو سعرك شاملها.','白沙漠为国家公园，可能收取费用。请确认报价是否已包含。']],
   [['Is camping part of my room booking?','التخييم ضمن حجز الغرفة؟','露营包含在客房预订中吗？'],['No, a night in the desert is arranged and priced on its own.','لا، ليلة الصحراء بتترتب وتتحسب لوحدها.','不包含，沙漠过夜需单独安排与计价。']]
  ]},
 {path:'/guides/bahariya-oasis-and-crystal-mountain/',image:'desert.jpg',footer:true,
  title:['Bahariya Oasis & Crystal Mountain Guide','دليل الواحات البحرية وجبل الكريستال','拜哈里耶绿洲与水晶山指南'],
  q:['What can I see around the oasis?','أشوف إيه حوالين الواحة؟','绿洲周边有什么值得看？'],
  a:['Palm groves, warm springs and the town of Bawiti sit in the green valley. South of it the road opens onto Crystal Mountain, the Black Desert and, further on, the White Desert.','نخيل وعيون مية دافية ومدينة الباويطي في الوادي الأخضر. وجنوبها الطريق بيفتح على جبل الكريستال والصحراء السودا، وبعدهم الصحراء البيضا.','绿谷中有棕榈林、温泉与巴维提镇。向南沿公路可达水晶山、黑沙漠，再往前便是白沙漠。'],
  s:[
   [['Bawiti','الباويطي','巴维提'],['Walk the old gardens and see finds linked to the Valley of the Golden Mummies, discovered nearby in 1996. Opening hours change, so check first.','اتمشى في الجناين القديمة وشوف الآثار المرتبطة بوادي المومياوات الذهبية اللي اكتشف قريب منها سنة 1996. المواعيد بتتغير، فاتأكد الأول.','漫步古老园林，参观与1996年在附近发现的黄金木乃伊谷相关的文物。开放时间会变，请先确认。']],
   [['The springs','عيون المية','泉水'],['Some springs are open for bathing. Ask which are clean, open and comfortable for your group before you go.','بعض العيون مفتوحة للنزول. اسأل أنهي واحدة نضيفة ومفتوحة ومناسبة ليكم قبل ما تروح.','部分泉水可供沐浴。前往前请询问哪些开放、洁净并适合您的同行者。']],
   [['Crystal Mountain','جبل الكريستال','水晶山'],['A small ridge where the rock itself sparkles. It is a short photo stop on the way to Farafra; the crystals are protected, so leave them there.','تل صغير الصخر نفسه بيلمع فيه. وقفة قصيرة للتصوير في طريق الفرافرة، والكريستال محمي فسيبه مكانه.','一道闪烁晶光的小山脊，是前往法拉夫拉途中的拍照点。水晶受保护，请勿带走。']],
   [['How many days','كام يوم','安排几天'],['Two nights give you one full day out and one slow morning. Add a third if the White Desert is on your list.','ليلتين يدوك يوم كامل برا وصباحية على مهلك. زود التالتة لو الصحراء البيضا في الخطة.','两晚可安排一整天外出与一个悠闲早晨；若想去白沙漠，建议再加一晚。']]
  ],
  f:[
   [['Can I stop at Crystal Mountain on the way?','ينفع أقف عند جبل الكريستال في السكة؟','途中可以停靠水晶山吗？'],['Yes, it is beside the Bahariya–Farafra road.','أيوه، هو على طريق البحرية – الفرافرة.','可以，它就在拜哈里耶—法拉夫拉公路旁。']],
   [['When is the light best for photos?','إمتى أحسن نور للتصوير؟','什么时候光线最适合拍照？'],['The first and last hour of daylight.','أول وآخر ساعة في النهار.','日出后与日落前的一小时。']]
  ]},
 {path:'/guides/best-time-to-visit-western-desert/',image:'04-1.jpg',footer:true,
  title:['Best Time to Visit Egypt’s Western Desert','أحسن وقت لزيارة الصحراء الغربية','埃及西部沙漠最佳旅行时间'],
  q:['Which months are the most comfortable?','أنهي شهور أريح؟','哪些月份最舒适？'],
  a:['Autumn to spring. Days are warm, evenings are cool and the air is often clear. Summer is very hot by day, and winter nights can be properly cold.','من الخريف للربيع. النهار دافي والمسا لطيف والجو غالبًا صافي. الصيف حر جدًا بالنهار، وليالي الشتا ممكن تبقى برد بجد.','秋季至春季。白天温暖、傍晚凉爽，空气通常清澈。夏季白天酷热，冬季夜晚可能相当寒冷。'],
  s:[
   [['Autumn and spring','الخريف والربيع','秋季与春季'],['The easiest seasons for walking and long drives, and the busiest, so ask about rooms early.','أسهل مواسم للمشي والمشاوير الطويلة، وأكترها زحمة، فاسأل عن الغرف بدري.','最适合步行与长途行车，也是旺季，请尽早询房。']],
   [['Winter','الشتا','冬季'],['Bright days for sightseeing and cold nights. Bring a coat, a hat and gloves if you will be outside after dark.','نهار منوّر للفسح وليل برد. هات جاكيت وطاقية وجوانتي لو هتقعد برا بعد الغروب.','白天晴朗适合观光，夜晚寒冷。若夜间外出，请带外套、帽子与手套。']],
   [['Summer','الصيف','夏季'],['Go out at sunrise or after sunset, and keep midday for shade and the pool. Drink more water than you think you need.','اخرج مع الشروق أو بعد الغروب، وسيب الضهر للضل والمسبح. واشرب مية أكتر ما تتوقع.','请在日出时或日落后外出，中午留在阴凉处与泳池边，并多喝水。']],
   [['Dates for the stars','تواريخ للنجوم','观星日期'],['Look up the new moon before you choose your nights. The days around it are the darkest.','شوف معاد أول الشهر القمري قبل ما تختار لياليك. الأيام اللي حواليه أضلم ليالي.','选日期前先查新月时间，前后几天夜空最暗。']]
  ],
  f:[
   [['Is summer a bad idea?','الصيف فكرة وحشة؟','夏天不适合去吗？'],['Not if you rest through the hot hours and plan early or late trips.','لا، لو ارتحت في ساعات الحر وخططت للخروج بدري أو متأخر.','并非如此，只要避开炎热时段，安排清晨或傍晚出行即可。']],
   [['How early should I ask about rooms?','أسأل عن الغرف قبلها بقد إيه؟','需要提前多久询房？'],['As soon as your dates are set, especially between autumn and spring.','أول ما تحدد تواريخك، خصوصًا من الخريف للربيع.','日期确定后请尽快联系，尤其是秋季至春季。']]
  ]},
 {path:'/guides/bahariya-itinerary-2-3-days/',image:'05-1.jpg',
  title:['2–3 Day Itinerary: Bahariya Oasis & Deserts','برنامج يومين أو 3: الواحات البحرية والصحراء','两至三日行程：拜哈里耶绿洲与沙漠'],
  q:['Are two days enough?','يومين كفاية؟','两天够吗？'],
  a:['Two days fit one desert trip and one night of stars. A third day adds the White Desert or simply a slower pace. This is a sample; the hotel confirms the real route, hours and price.','يومين يكفوا رحلة صحراء واحدة وليلة نجوم. واليوم التالت يضيف الصحراء البيضا أو إيقاع أهدى. ده مثال، والفندق بيأكد المسار والساعات والسعر.','两天可安排一次沙漠行程与一晚观星；第三天可加入白沙漠，或放慢节奏。以下为示例，实际路线、时间与价格由酒店确认。'],
  s:[
   [['Day 1: arrive','اليوم 1: الوصول','第1天：抵达'],['Leave Cairo in the morning, stop in Bawiti, and reach the hotel in daylight. Swim, watch the sunset and keep the evening for the sky.','اتحرك من القاهرة الصبح، واقف في الباويطي، واوصل الفندق والدنيا نور. انزل المسبح واتفرج على الغروب وسيب المسا للسما.','早晨从开罗出发，途经巴维提，白天抵达酒店。游泳、看日落，把夜晚留给星空。']],
   [['Day 2: the desert','اليوم 2: الصحراء','第2天：沙漠'],['Take a 4x4 south past the Black Desert and Crystal Mountain. With a full day, or a night outside, you can carry on to the White Desert.','اركب 4×4 ناحية الجنوب، عدي على الصحراء السودا وجبل الكريستال. ولو معاك يوم كامل أو مبيت برا، كمل للصحراء البيضا.','乘四驱车向南，途经黑沙漠与水晶山。若有一整天或在外过夜，可继续前往白沙漠。']],
   [['Day 3: slow down','اليوم 3: على مهلك','第3天：放慢脚步'],['A late breakfast, an hour by the pool, and the drive home before dark.','إفطار متأخر، ساعة جنب المسبح، والرجوع قبل الضلمة.','悠闲早餐，泳池边小憩，天黑前返程。']],
   [['Short on time?','وقتك قليل؟','时间不多？'],['Do the Black Desert and Crystal Mountain on day two, and leave the White Desert for the next visit.','خلي الصحراء السودا وجبل الكريستال لليوم التاني، وسيب الصحراء البيضا للزيارة الجاية.','第二天只游黑沙漠与水晶山，把白沙漠留到下次。']]
  ],
  f:[
   [['Are there packages from Cairo?','فيه باقات من القاهرة؟','有从开罗出发的套餐吗？'],['The hotel lists two-day and three-day round trips with a safari. Ask for availability on your dates.','الفندق عنده باقات يومين و3 أيام ذهاب وعودة مع سفاري. اسأل عن المتاح في تواريخك.','酒店提供含探险的两日与三日往返套餐，请按日期咨询。']],
   [['Can children do this route?','ينفع للأطفال؟','适合儿童吗？'],['Tell the hotel their ages; shorter drives and an early evening usually work better.','قول للفندق أعمارهم. المشاوير الأقصر والرجوع بدري غالبًا أنسب.','请告知孩子年龄；较短车程与较早结束通常更合适。']]
  ]},
 {path:'/guides/stargazing-in-the-western-desert/',image:'04-1.jpg',
  title:['Stargazing in Egypt’s Western Desert','مشاهدة النجوم في الصحراء الغربية','埃及西部沙漠观星指南'],
  q:['What makes a good night for stars?','إيه اللي يخلي ليلة النجوم حلوة؟','怎样的夜晚适合观星？'],
  a:['No moon, no cloud and no lamps nearby. The desert gives you the darkness; the calendar and the weather do the rest. The hotel has telescopes and can arrange an evening on request.','مفيش قمر ولا سحاب ولا لمبات قريبة. الصحراء عليها الضلمة، والتقويم والجو عليهم الباقي. الفندق عنده تلسكوبات وممكن يرتب أمسية لو طلبت.','无月、无云、远离灯光。沙漠提供黑暗，其余交给日历与天气。酒店配有望远镜，可应要求安排观星之夜。'],
  s:[
   [['Pick the night','اختار الليلة','选对夜晚'],['Aim for the week around the new moon. Under a full moon you will still enjoy the desert, but the faint stars disappear.','استهدف الأسبوع اللي حوالين أول الشهر القمري. مع البدر هتستمتع بالصحراء برضو، بس النجوم الخافتة بتختفي.','选择新月前后一周。满月时沙漠依旧迷人，但暗星会隐去。']],
   [['What you may see','ممكن تشوف إيه','可能看到什么'],['The Milky Way, bright planets and star clusters by eye, and the craters of the moon through a telescope.','درب التبانة والكواكب المنورة وعناقيد النجوم بعينك، وفوهات القمر بالتلسكوب.','肉眼可见银河、明亮行星与星团，用望远镜可看月球环形山。']],
   [['Help your eyes','ساعد عينيك','让眼睛适应'],['Give them about twenty minutes without a phone screen. A red torch lets you move around without starting again.','سيبهم حوالي 20 دقيقة من غير شاشة موبايل. والكشاف الأحمر يخليك تتحرك من غير ما تبدأ من الأول.','约20分钟不看手机屏幕。使用红光手电，走动时不会破坏夜视。']],
   [['Take a photo','صوّر','拍摄星空'],['Rest the camera or phone on a tripod, use night mode or a long exposure, and keep the flash off.','ثبت الكاميرا أو الموبايل على حامل، واستخدم الوضع الليلي أو تعريض طويل، واقفل الفلاش.','将相机或手机固定在三脚架上，使用夜景模式或长曝光，并关闭闪光灯。']]
  ],
  f:[
   [['Will I see the Milky Way?','هشوف درب التبانة؟','能看到银河吗？'],['Often, on a dark clear night in the right season, but nobody can promise it.','غالبًا في ليلة ضلمة وصافية وفي الموسم المناسب، بس محدش يقدر يضمنها.','在合适季节的晴朗暗夜常能看到，但无法保证。']],
   [['Does it get cold?','الجو بيبرد؟','夜里冷吗？'],['Yes, soon after sunset. Bring a warm layer even in warm months.','أيوه، بعد الغروب على طول. هات حاجة تدفيك حتى في الشهور الدافية.','会，日落后很快降温。即使在温暖月份也请带保暖衣物。']]
  ]},
 {path:'/guides/cairo-to-bahariya-oasis/',image:'exterior.jpg',
  title:['Cairo to Bahariya Oasis: How to Get There','من القاهرة للواحات البحرية: إزاي توصل','从开罗到拜哈里耶绿洲：交通指南'],
  q:['How do I reach the hotel from Cairo?','أوصل الفندق إزاي من القاهرة؟','从开罗如何前往酒店？'],
  a:['By road, in less than five hours. Drive to Bawiti, then carry on about 20 km along the Farafra road. You can take your own car or ask the hotel for a transfer.','بالطريق، في أقل من 5 ساعات. روح الباويطي وكمل حوالي 20 كم على طريق الفرافرة. ممكن بعربيتك أو تطلب توصيل من الفندق.','走公路，车程不到5小时。先到巴维提，再沿法拉夫拉公路行驶约20公里。可自驾，也可向酒店预约接送。'],
  s:[
   [['On the road','على الطريق','行车途中'],['The road is long and straight with few places to stop. Start with a full tank, water, snacks and a charged phone.','الطريق طويل ومستقيم والوقفات قليلة. ابدأ بتانك مليان ومية وسناكس وموبايل مشحون.','公路漫长笔直，停靠点少。请加满油，备好饮水、零食与充满电的手机。']],
   [['Transfers','التوصيل','接送服务'],['Cars, SUVs and larger vehicles can be arranged from Cairo. Fix the pick-up point, the time and the price before the day.','ممكن ترتيب عربيات ملاكي وSUV وعربيات أكبر من القاهرة. ثبت مكان التحرك والمعاد والسعر قبلها.','可从开罗安排轿车、SUV或更大车辆。请提前确定上车地点、时间与价格。']],
   [['Papers','الأوراق','证件'],['Keep your passport or national ID within reach for checkpoints, along with the hotel’s number.','خلي الباسبور أو البطاقة قريبين منك للكمائن، ومعاهم رقم الفندق.','请随身携带护照或身份证以备检查，并保存酒店电话。']],
   [['Arrive in daylight','اوصل والدنيا نور','白天抵达'],['The drive is easier and the view is better. If you are running late, call so check-in and dinner can wait for you.','السواقة أسهل والمنظر أحلى. ولو اتأخرت، كلم الفندق عشان يستناك في الوصول والعشا.','白天行车更轻松，风景也更美。若晚到，请致电酒店，以便安排入住与晚餐。']]
  ],
  f:[
   [['Is there parking?','فيه ركنة؟','有停车场吗？'],['Yes, private parking on site. Ask whether it is free for your stay.','أيوه، ركنة خاصة جوه الفندق. اسأل لو مجانية مع إقامتك.','有，酒店内设私人停车场。请咨询是否免费。']],
   [['What time can I check in?','أستلم الغرفة إمتى؟','几点可以入住？'],['From 14:00. Check-out is at 12:00.','من الساعة 2 الضهر. والمغادرة الساعة 12 الضهر.','14:00起入住，12:00前退房。']]
  ]}
 ];
 window.hotelGuides = {answers, pages, compare, guides};
})();
