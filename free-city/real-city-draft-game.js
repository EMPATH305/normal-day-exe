{
const T=32,MW=64,MH=44,WW=MW*T,WH=MH*T,CAP=30,SPEED=84;
const IY0=MH+4,IH=48,WH2=(IY0+IH)*T;
const IN={"enter": "進入", "exit": "離開", "menu": ["今日特調", "咖啡", "咖啡", "還是咖啡"], "lift": "電梯維修中", "vault": "金庫", "elev": "2F 尚未生成", "void": "此區域尚未載入", "h24": "24H 營業"};
const $=id=>document.getElementById(id);
/* ---------- 語言切換（中文／English） ---------- */
let LANG=(()=>{try{return localStorage.getItem('realcity-lang')==='en'?'en':'zh'}catch(e){return'zh'}})();
const EN={"%・學生": "% · Student", "':'推": "Push", "/ 13 人（全場同步）": "/ 13 (synced for everyone)", "08:59　18:00": "08:59  18:00", "0?'發射": "Fire", "1. 記住標準答案": "1. Memorise the standard answer", "19:00 開放": "Opens 19:00", "2. 不要擅自離開座位": "2. Do not leave your seat", "23:30–07:30　睡眠": "23:30–07:30  Sleep", "24H 營業": "OPEN 24H", "2F 尚未生成": "2F NOT GENERATED", "F・剩": "F · left", "REAL CITY 三字經": "REAL CITY Three-Word Classic", "REAL CITY 出版": "REAL CITY Press", "REAL CITY 已經完全崩解。": "REAL CITY has completely collapsed.", "REAL CITY 需要橫向畫面才能遊玩": "REAL CITY needs landscape mode to play", "REAL 企業": "REAL Corp", "REAL 公寓": "REAL Apartments", "REAL 大學": "REAL University", "REAL 大學・教室": "REAL University · Classroom", "REAL 餐飲": "REAL Food Service", "WASD／方向鍵移動，或點一下地面走過去": "WASD / arrow keys to move, or tap the ground to walk there", "— 人生流程圖 —": "— Life Flowchart —", "……今天是第幾天？": " ...what day is it today?", "……你是誰？": " ...who are you?", "……好吵。": "...so loud.", "……我剛剛說到哪了？": " ...where was I?", "……系統叫我推的。": "...the system told me to.", "……這句話我好像說過了。": " ...I think I've said this before.", "← 美食街": "← Food Court", "▲ 監視螢幕": "▲ Monitors", "▲ 走出去": "▲ Walk out", "▶ 進入 REAL CITY": "▶ Enter REAL CITY", "◀ 回到城市": "◀ Back to the city", "☀ 早安！新的一天開始了。": "☀ Good morning! A new day has begun.", "☀ 晴 26°C　降雨機率 0%": "☀ Sunny 26°C  Rain 0%", "★ 歡迎來到電玩城 ★": "★ Welcome to the Arcade ★", "、": ", ", "《如何獨立思考》": "How to Think Independently", "「": "\"", "」喔？我們這邊沒有在賣耶……我幫你多煎一個蛋好了。": "\"? We don't sell that here... I'll fry you an extra egg instead.", "」調整為：": "\" has been adjusted to:", "一共 35 元，謝謝光臨！要記得好好吃飯喔。": "That's 35 dollars, thank you! Remember to eat properly.", "一塊用過的橡皮擦。": "A used eraser.", "一張只畫了一半的城市地圖。另一半是空白的。": "A city map with only half drawn. The other half is blank.", "三明治": "Sandwich", "上一位": "Previous", "上一季目標：跟上上季一樣。": "Last quarter's goal: same as the quarter before.", "上上季目標：（檔案不存在）": "The quarter before: (file not found)", "上學": "School", "上班族": "Office worker", "上班族的家": "Office worker's home", "上班：打卡、晨會": "Work: clock in, morning meeting", "上班：處理報表": "Work: process reports", "上面什麼都沒有。": "There is nothing on it.", "下一位": "Next", "下午工作：到自己的座位處理報表。": "Afternoon work: go to your desk and process the reports.", "下次見！": "See you next time!", "下班回家": "Go home from work", "主管": "Manager", "交給阿姨": "Hand it to the owner", "人之初，當努力。": "At birth, work hard.", "人人異，行必同。": "Each is different, all act the same.", "今天一樣珍珠奶茶嗎？半糖少冰？": "Bubble tea as usual? Half sugar, less ice?", "今天又是同一天…": "Same day again...", "今天天氣真好。": "Nice weather today.", "今天好忙喔。": "So busy today.", "今天是我女兒的生日，謝謝你們做的餐。": "It's my daughter's birthday today. Thank you for the meal.", "今天的報表已經完成。": "Today's report is already done.", "今天要不要去圖書館？還是就這樣坐著？": "Want to go to the library today? Or just sit here?", "今天風有點大。": "Bit windy today.", "今日": "Today", "今日口味": "Today's flavours", "今日營業結束": "Closed for today", "今日特調": "Today's special", "今日進度": "Today's progress", "今晚 19:00 開放。": "Opens tonight at 19:00.", "介面按鈕": "Interface", "以上內容，期末會考。": "All of this will be on the final exam.", "以下是 SYSTEM 為你安排好的今日行程，請依序完成。第一步：": "Here is the schedule SYSTEM has planned for you today. Please complete it in order. First step: ", "休息區": "Lounge", "休息時間：": "Break time:", "伸展區": "Stretching", "位玩家": "players", "你一直往前走，海面裂開了。": "You kept walking forward, and the sea split open.", "你不該站在這裡。": "You shouldn't stand here.", "你也看到了嗎？": "Did you see that?", "你今天不趕時間喔？": "Not in a hurry today?", "你回到了城市。一切跟剛才一模一樣。": "You're back in the city. Everything is exactly the same.", "你坐下來，慢慢把午餐吃完。窗外的人還是匆匆走過。": "You sit down and slowly finish your lunch. People outside still hurry past.", "你好！": "Hi!", "你抽出幾張看了看：每一張上面的時間都一樣，連還沒到的日子都已經蓋好章了。": "You pull out a few: every card has the same times, and even days that haven't come yet are already stamped.", "你擋路了": "You're in my way", "你有沒有想過，外面那些人其實不一定覺得自己不自由？": "Have you ever thought the people out there might not feel unfree at all?", "你正在看一位 NPC。它不知道你在看它。": "You are watching an NPC. It doesn't know you're watching.", "你的": "Your ", "你認為人生的意義是什麼？": "What do you think is the meaning of life?", "你跟著白鴿，走進了牠啄出來的洞。": "You followed the white pigeon into the hole it pecked open.", "你都不休息嗎？": "Don't you ever take a break?", "你：第": "You: #", "來喔！今天一樣牛肉麵嗎？": "Come on in! Beef noodles as usual?", "依照標準答案行動，": "Follow the standard answer,", "便利商店": "Convenience store", "便當": "Bento", "信箱": "Mailboxes", "修改起床時間": "Change wake-up time", "個人離開了。": " people have left.", "個聲音": "voice", "借過！": "Excuse me!", "做你自己": "BE YOURSELF", "備註": "Notes", "先不要": "Not yet", "全勤": "Perfect", "全勤獎": "Perfect Attendance Award", "全部靜音": "Mute all", "公司：REAL 企業": "Office: REAL Corp", "公告欄": "Notice board", "其他": "Other", "其實我還是會去上課，只是現在是我自己決定的。": "I still go to class, but now it's my own decision.", "再按一次確認：所有進度都會清除": "Tap again to confirm: all progress will be erased", "再等等": "Not yet", "冰淇淋": "Ice Cream", "冷藏飲料": "Chilled drinks", "冷飲": "Cold drinks", "出口": "Exit", "出生": "Birth", "出餐口": "Pickup", "別相信 NPC": "Don't trust the NPCs", "到店時間 08:30:41": "Arrived 08:30:41", "刺蝟頭": "Spiky", "剛剛誰推我？": "Who just pushed me?", "創意思考與自主學習": "Creative Thinking & Independent Learning", "加油站": "Gas Station", "包裝上寫著：享受生活中的片刻美好。": "The label says: Enjoy life's little moments.", "午餐：已略過": "Lunch: skipped", "南投的養雞場，凌晨四點收的。今天剩不多了。": "From a chicken farm in Nantou, collected at 4 a.m. Not many left today.", "又來了。": "Again.", "取消": "Cancel", "另一邊": "The Other Side", "叫號": "Queue no.", "可是我點的不是這個……": "But that's not what I ordered...", "台北": "Taipei", "右上角翹起來了，後面是白色的牆。": "The top-right corner is peeling. Behind it is a white wall.", "各位同學，大學最重要的就是培養獨立思考的能力。": "Students, the most important thing in university is learning to think independently.", "各位早安，今天的晨會只有一個重點。": "Good morning, everyone. Today's meeting has only one point.", "各位，今天是非常重要的一天！每一份餐點都代表我們對顧客的承諾，希望大家拿出最好的自己。公司就像一個大家庭，只要大家願意多付出一點，我們就能一起變得更好。辛苦大家了，今天也請全力以赴！": "Everyone, today is a very important day! Every meal is our promise to the customer, so please bring your best. This company is like a big family. If everyone gives a little more, we can all get better together. Thank you for your hard work. Give it your all again today!", "同事": "Coworker", "同事 A": "Coworker A", "同事 B": "Coworker B", "同事們": "Coworkers", "同學，今天一樣排骨便當嗎？": "Pork chop bento as usual?", "名": "", "吐司": "Toast", "咖啡": "Coffee", "咖啡又是一樣的味道": "The coffee tastes the same again", "咖啡機": "Coffee machine", "咖啡豆": "Coffee beans", "員工不是機器": "Employees are not machines", "員工手冊": "Employee Handbook", "員工是我們最重要的資產。": "Our employees are our most important asset.", "員工編號：RC-0830": "Employee ID: RC-0830", "唉。": "Sigh.", "啄、啄、啄": "Peck, peck, peck", "啊，滿福堡今天賣完了欸，換薯餅好不好？": "Oh, the sausage muffins are sold out today. How about a hash brown?", "問：人生的意義是什麼？": "Q: What is the meaning of life?", "啞鈴": "Dumbbells", "喔？你今天想吃不一樣的啊，好啊，我看看。": "Oh? Something different today? Sure, let me see.", "單人模式": "Solo mode", "嗯。": "Mm.", "嗯？你每天都點這個啊。": "Hm? You order this every day.", "嘿嘿。": "Heh.", "因此，請大家記住投影片上的標準答案。": "So please memorise the standard answer on the slide.", "圖書館": "Library", "在 REAL CITY，你可以體驗真正自由的人生！": "In REAL CITY, you can experience a truly free life!", "在室內走動": "Walking indoors", "在街上走動": "Walking on the street", "垃圾桶裡塞滿了做好、卻沒有人吃的漢堡。": "The bin is full of burgers that were made but never eaten.", "城裡現在有": "In town now:", "報紙": "Newspapers", "報表": "Report", "報表_最終版_最終版(3).xlsx": "report_FINAL_final(3).xlsx", "報表還沒完成，距離下班還有 3 列。": "The report isn't done. 3 more rows until you can leave.", "多思考，勿生疑。": "Think more, doubt never.", "大學生": "University student", "大廳": "Lobby", "天": " days", "天準時打卡": " days clocked in on time", "夾好了嗎？今天一樣豆干嗎？": "Done picking? Tofu as usual?", "夾娃娃": "Claw machine", "女": "Female", "女裝": "Women's", "奶茶": "Milk tea", "好": "OK", "好。": "OK.", "好了喔，趁熱吃！": "It's ready, eat it while it's hot!", "好了！": " is ready!", "好喔！我就知道你最喜歡這個。": "OK! I knew this was your favourite.", "好想下班": "I want to go home", "好想跟家人好好吃一頓飯，上次一起吃飯是過年。": "I wish I could have a proper meal with my family. The last time was Lunar New Year.", "如何成為": "How to Become", "如果你已經知道世界是怎麼運作的，那你現在想做什麼？": "If you already know how the world works, what do you want to do now?", "娛樂": "Entertainment", "存檔": "Saves", "學校：REAL 大學": "School: REAL University", "學生": "Student", "守規矩，循標準。": "Follow the rules and the standard.", "完成": "Done", "完成被安排的人生。": "Complete the life arranged for you.", "宜蘭的菜農種的，這週颱風，價錢漲了一點。": "Grown by farmers in Yilan. There was a typhoon this week, so the price went up a bit.", "客人": "Customer", "客廳": "Living room", "宿舍": "Dorm", "宿舍電腦": "Dorm computer", "對啊。": "Yeah.", "對啊，跟昨天一樣忙。": "Yeah, just as busy as yesterday.", "小心車子喔。": "Careful, cars.", "小心車子！": "Watch out for cars!", "小麥磨成的，從港口運來，再由貨車送到店裡。": "Milled from wheat, shipped to the port, then trucked to the shop.", "就能成為獨特的自己。": "and you will become your unique self.", "屏東的養豬場，清晨冷藏車送來。": "From a pig farm in Pingtung, delivered by refrigerated truck at dawn.", "展示測試：模擬已離開人數": "Demo test: simulate people who left", "工作": "Work", "工作準時率：100%": "Work punctuality: 100%", "工作牌": "Name badge", "已存在": "already exists", "已排入：23:59–00:00": "Scheduled: 23:59–00:00", "已為您將「": "Your \"", "已為您自動規劃最適合的人生。": "We have automatically planned the most suitable life for you.", "已離開": "Left", "帥哥美女，今天一樣是蛋餅加紅茶嗎？": "Hey there! Egg pancake and black tea as usual?", "店員": "Clerk", "座位區": "Seating", "廚房": "Kitchen", "建立時間 08:12:07": "Created 08:12:07", "建立時間：": "Created: ", "建立者：SYSTEM　｜": "Created by: SYSTEM  |", "張訂單。": " more orders.", "彰化的牧場。": "A dairy farm in Changhua.", "很好，大家都很清楚。散會，各自回座位。": "Good, everyone is clear. Meeting over, back to your desks.", "從好好吃飯開始。": "starts with eating well.", "從很遠的地方運來，經過很多人的手。": "Shipped from far away, through many people's hands.", "從未偏離任何行程的人": "Someone who never left the schedule", "微波的雞肉飯還不錯，不過你要是有時間，隔壁巷子的麵店更好吃。": "The microwave chicken rice is OK, but if you have time, the noodle shop in the next alley is better.", "忙完即可休息": "When the work is done", "快速加熱，節省您寶貴的時間": "Fast heating saves your precious time", "性別": "Gender", "恢復預設": "Reset", "您好，訪客請在這裡等候。……您要找誰？算了，大家都在忙。": "Hello, visitors please wait here. ...Who are you looking for? Never mind, everyone's busy.", "您的每一": "every one of", "您的身分，就是您的使命。": "Your identity is your mission.", "意見箱": "Suggestions", "愛心": "Heart", "感謝您對自己人生的負責。": "Thank you for being responsible for your life.", "慢走喔！明天見！": "Take care! See you tomorrow!", "成就": "Achievements", "我、我就知道你最喜……": "I, I knew you'd like...", "我不知道如果不上班，我是誰。": "I don't know who I am if I'm not working.", "我也想去海邊…": "I want to go to the beach too...", "我也想啊。我其實想去考咖啡師執照，只是班表一直排不開。": "I'd like to. I actually want to get a barista licence, but my shifts never allow it.", "我們一家難得一起出來吃飯。": "It's rare for our family to eat out together.", "我們在遊戲裡嗎？": "Are we in a game?", "我們每天坐在這裡看他們。但你有沒有想過，這是不是另一種循環？": "Every day we sit here and watch them. Have you ever wondered if this is just another loop?", "我們每天坐在這裡聊天。沒有人規定要聊什麼。": "We sit here and chat every day. Nobody tells us what to talk about.", "我們重視": "We value", "我其實很會畫畫，以前想當插畫家。": "I'm actually good at drawing. I used to want to be an illustrator.", "我其實想學吉他，下班都累到不想動。": "I want to learn guitar, but I'm too tired after work.", "我只想好好睡一覺，睡到自然醒那種。": "I just want a good night's sleep and to wake up naturally.", "我女兒今天第一次上台表演，我本來想去的。": "My daughter performed on stage for the first time today. I wanted to go.", "我好像走過這裡一百次了": "I think I've walked here a hundred times", "我好想在白天看一次海。": "I really want to see the sea in daylight just once.", "我存錢想去冰島看極光。": "I'm saving up to see the northern lights in Iceland.", "我就知道你最喜歡這個。": "I knew this was your favourite.", "我就知道我最喜歡這個。": "I knew this was my favourite.", "我很喜歡做菜，但不喜歡一直做一樣的漢堡。": "I love cooking, but not making the same burger over and over.", "我想點別的。": "I'd like something else.", "我昨天第一次蹺課，什麼事都沒發生。": "I skipped class for the first time yesterday. Nothing happened.", "我是真的人！": "I am a real person!", "我是真的很餓才來的，哈哈。": "I came because I was really hungry, haha.", "我每天都說明天再請假，已經說了三年。": "Every day I say I'll take leave tomorrow. I've said it for three years.", "我的家人": "My family", "我的腳好痠": "My feet hurt", "我第一次來這裡的時候，還以為自己終於破關了。可是後來才發現，根本沒有人告訴我接下來要做什麼。": "When I first came here, I thought I'd finally beaten the game. Then I realised nobody tells you what to do next.", "我要蛋餅加紅茶。": "Egg pancake and black tea, please.", "我還是每天去上課啊。只是現在，我知道自己也可以不去。": "I still go to class every day. It's just that now I know I don't have to.", "手機": "Phone", "打卡": "Clock in", "打卡卡": "Time card", "打卡卡　RC-1730": "Time card  RC-1730", "打卡成功。　（道具欄：打卡卡）": "Clocked in.  (Inventory: time card)", "打卡機的螢幕暗掉了，只顯示 --:--。": "The time clock's screen has gone dark. It only shows --:--.", "打卡機：今日已打卡　08:59": "Time clock: already clocked in today  08:59", "打工": "Part-time job", "把手機橫過來，畫面會更大。": "Turn your phone sideways for a bigger view.", "把打卡卡往下拖，送進碎紙機": "Drag the time card down into the shredder", "抹茶 55": "Matcha 55", "拿走": "Take it", "拿走早餐": "Take breakfast", "拿鐵": "Latte", "排行榜": "Leaderboard", "排隊處": "Queue here", "排骨便當": "Pork chop bento", "接待櫃台": "Front desk", "推": "Push", "推薦什麼午餐？": "What do you recommend for lunch?", "撿到火箭筒！按「發射」亂炸（3 發）": "Picked up a rocket launcher! Press FIRE (3 shots)", "擋到我了": "You're in my way", "收起": "Put away", "收銀": "Till", "收銀台": "Checkout", "效率 100%　準時率 100%": "Efficiency 100%  Punctuality 100%", "教室": "Classroom", "教授": "Professor", "新來的？這裡也有這裡的規矩。第一條：不要再回去那邊。每天早上九點，記得來看螢幕。": "New here? This place has rules too. Rule one: never go back. Come watch the screens at nine every morning.", "新品上市": "New arrivals", "新增": "Add", "新增行程": "Add an activity", "日期": "Date", "早　餐": "BREAKFAST", "早安。": "Good morning.", "早安啊！今天想吃什麼？": "Morning! What would you like today?", "早餐": "Breakfast", "早餐店": "Breakfast shop", "早餐店阿姨": "Breakfast shop owner", "早餐攤": "Breakfast stall", "明天應該也會很忙。": "Tomorrow will probably be busy too.", "是。": "Yes.", "晨會": "Meeting", "晨會還沒結束。": "The morning meeting isn't over yet.", "更好的自己": "a Better You", "更換鈴聲": "Change ringtone", "書報攤": "Newsstand", "書架上有很多不同的書。沒有一本寫著標準答案。": "The shelves hold many different books. None of them has a standard answer.", "書櫃": "Bookcase", "最喜……最喜……": "Favour... favour...", "最喜歡ㄓ███": "Favourite ███", "有時候我很懷念原本的生活。至少每天醒來的時候，我知道自己該做什麼。": "Sometimes I miss my old life. At least when I woke up, I knew what I was supposed to do.", "有目標，才有益。": "Have a goal, and you'll gain.", "服務櫃台": "Service desk", "服裝": "Outfit", "未來有無限可能": "Unlimited futures", "未來的欄位已經蓋好章了。": "Future rows are already stamped.", "本季目標": "This quarter's goal", "本季目標：跟上一季一樣。": "This quarter's goal: same as last quarter.", "本手冊適用於所有員工。": "This handbook applies to all employees.", "本月最佳員工": "Employee of the month", "本流程適用於所有人。": "This flowchart applies to everyone.", "東京": "Tokyo", "校園": "Campus", "格鬥機台": "Fighting game", "桌號：你": "Table: you", "業績": "Sales", "標準答案：": "Standard answer:", "標準答案：完成被安排的人生。": "Standard answer: complete the life arranged for you.", "機密": "Confidential", "機密文件請碎掉": "Shred confidential documents", "機密文件請碎掉。": "Shred confidential documents.", "橡皮擦": "Eraser", "檸檬汁": "Lemonade", "櫃台": "Counter", "歡迎光臨！照顧自己，從好好吃飯開始喔。": "Welcome! Taking care of yourself starts with eating well.", "歡迎回到 REAL CITY。": "Welcome back to REAL CITY.", "歡迎在此享受片刻休息。": "Please enjoy a short rest here.", "正在第一人稱場景：": "In first-person scene: ", "正在連線到自由城…": "Connecting...", "此區域尚未載入": "AREA NOT LOADED", "此卡為您的人生紀錄。請妥善保管，勿折損、勿遺失、勿銷毀。": "This card is the record of your life. Keep it safe. Do not bend, lose or destroy it.", "此時段已有安排。": "This time slot is already taken.", "此項目無法修改。": "This item cannot be changed.", "每個人的打卡卡都插在這裡。": "Everyone's time card is kept here.", "每個人都應該擁有自己的夢想，只要符合我們規劃的學習方向。": "Everyone should have their own dream, as long as it fits the learning plan we designed.", "求自由，聽指令。": "Seek freedom, follow orders.", "沒事。": "Nothing.", "沒事，謝謝。": "Nothing, thanks.", "沒有人再需要扮演任何角色。": "No one needs to play a role anymore.", "沒有愚蠢的問題，只有標準的答案。": "There are no stupid questions, only standard answers.", "沒關係，還有。": "It's fine, I have more.", "沙發": "Sofa", "油頭": "Slicked back", "泡麵": "Instant noodles", "洞的另一邊": "The other side of the hole", "海帶": "Kelp", "海水不在路線上，請勿下水": "The sea is not on your route. No swimming", "海浪聲": "Ocean waves", "海濱飯店": "Seaside Hotel", "海的另一邊": "The other side of the sea", "清晨鳥鳴": "Morning birds", "滷味": "Braised snacks", "滿足獨特的你": "for the unique you", "漢堡": "Burger", "漢堡 ×1": "Burger ×1", "為什麼我停不下來？": "Why can't I stop walking?", "無法辨識此行程的完成標準，是否需要協助？": "Unable to identify a completion standard for this activity. Need assistance?", "照顧自己，": "Taking care of yourself", "熱咖啡": "Hot coffee", "牛奶": "Milk", "牛肉麵": "Beef noodles", "狀態：工作中": "Status: on duty", "獨立思靠的重要性": "The importance of independant thinking", "王家": "Wang Home", "玩家": "Player", "珍珠奶茶": "Bubble tea", "現在不是處理報表的時間。": "It's not time to work on reports.", "環境（鳥叫、號誌）": "Ambience (birds, crossings)", "甘蔗做的。": "Made from sugar cane.", "生日快樂": "Happy birthday", "生產數值": "Output", "用完器材請歸位・今天也要流汗": "Return equipment after use · Sweat today too", "用左下角的搖桿走路，也可以點一下地面": "Use the joystick at bottom left, or tap the ground", "男": "Male", "男裝": "Men's", "留下來": "Stay", "畢業紀念冊": "Yearbook", "疑問": "Confused", "發射": "Fire", "白襯衫": "White shirt", "白鴿停下來，對著地面一直啄。": "The white pigeon stops and keeps pecking at the ground.", "百種選擇": "100 choices", "百種選擇，滿足每一個獨特的你。": "100 choices for every unique you.", "目錄": "Contents", "看看外面": "Look outside", "真正自由的人，不應該再回去。": "Those who are truly free should never go back.", "睡覺": "Sleep", "短髮": "Short hair", "砂糖": "Sugar", "碎紙機。上面貼著便利貼：": "A shredder. A sticky note on it says:", "碎紙機發出很長的一聲。辦公室突然安靜了，所有人都轉過頭來看你。": "The shredder makes a long grinding sound. The office suddenly goes quiet, and everyone turns to look at you.", "空屋": "Empty House", "空白的牌子": "Blank badge", "窗邊座位": "Window seats", "第": "#", "第 1 章：準時": "Chapter 1: Be on time", "第 1 週（每週相同）": "Week 1 (same every week)", "第 1,024 天": "Day 1,024", "第 1,025 天": "Day 1,025", "第 2 章：準時": "Chapter 2: Be on time", "第 3 章：準時": "Chapter 3: Be on time", "第 4 章：如何在準時的同時保持熱情": "Chapter 4: How to stay passionate while being on time", "第一章　認識正確的人生方向": "Chapter 1  The Right Direction in Life", "第一章：認識正確的人生方向": "Chapter 1: The Right Direction in Life", "第一頁：": "Page one:", "第三章　如何培養獨立思考": "Chapter 3  How to Think Independently", "第三章：如何培養獨立思考": "Chapter 3: How to Think Independently", "第二章　如何做出正確的選擇": "Chapter 2  How to Make the Right Choices", "第二章：如何做出正確的選擇": "Chapter 2: How to Make the Right Choices", "第五章　標準答案與人生成功指南": "Chapter 5  Standard Answers & Success in Life", "第五章：標準答案與人生成功指南": "Chapter 5: Standard Answers & Success in Life", "第四章　如何成為獨特的自己": "Chapter 4  How to Be Your Unique Self", "第四章：如何成為獨特的自己": "Chapter 4: How to Be Your Unique Self", "筆": "Pen", "等一下": "Wait", "米血": "Rice blood cake", "系必修課程": "Required class", "系統已為您分配身分：": "The system has assigned your identity: ", "系統行程無法覆蓋。": "System schedules cannot be overwritten.", "紅帽T": "Red hoodie", "紅茶": "Black tea", "紐約": "New York", "素食便當": "Veggie bento", "經典鈴聲": "Classic ring", "綠帽T": "Green hoodie", "綠茶": "Green tea", "線上": "Online", "總音量": "Master volume", "繼續走吧。": "Keep walking.", "美食街": "Food Court", "美食街・便利商店": "Food Court · Convenience store", "美食街・攤販": "Food Court · Stall", "美食街・早餐攤": "Food Court · Breakfast stall", "考試": "Exams", "職稱：餐飲工作者": "Title: Food service worker", "腳下的海水，好像有點不太對勁。": "The water under your feet feels a little wrong.", "臥推": "Bench press", "自由出入": "Free to leave", "自由城已經滿了（": "REAL CITY is full (", "自由娛樂時間：REAL CITY": "Free time: REAL CITY", "自由是很重要的，所以請各位不要擅自離開座位。": "Freedom is very important, so please don't leave your seats.", "自由模式：": "Free mode: ", "與昨日相同": "Same as yesterday", "茶葉": "Tea leaves", "草莓 50": "Strawberry 50", "薯餅": "Hash brown", "藍襯衫": "Blue shirt", "蘿蔔糕": "Turnip cake", "蛋是南投的養雞場送來的，麵粉是小麥磨的，茶葉是阿里山的。每天一早就有人送貨，不是憑空變出來的喔。": "The eggs come from a farm in Nantou, the flour is milled wheat, the tea is from Alishan. Someone delivers every morning. It doesn't appear out of nowhere.", "蛋餅": "Egg pancake", "蛋餅加紅茶": "Egg pancake + black tea", "蜜蘋香橙伯爵": "Honey Apple Orange Earl Grey", "行李推車": "Luggage cart", "衣服髒了。": "My clothes got dirty.", "表情": "Emote", "複製上一列": "Copy previous row", "要去哪裡？": "Where to?", "要睡了嗎？": "Go to sleep?", "角色（腳步、被撞、受傷）": "You (steps, hits, wounds)", "訂單 #": "Order #", "訪客": "Visitor", "訪客無法打卡。": "Visitors can't clock in.", "試衣間": "Fitting room", "說話": "Say", "請先到左邊的打卡機打卡。": "Please clock in at the time clock on the left first.", "請先取餐。": "Please take your order first.", "請先打卡。": "Please clock in first.", "請先確認今日行程。": "Please check today's schedule first.", "請前往：": "Go to: ", "請勿自行修改本書內容。": "Do not modify this book.", "請參考教師解答。": "Please refer to the teacher's answers.", "請問上一季的目標是？": "What was last quarter's goal?", "請將本頁重點背誦。": "Memorise the key points on this page.", "請把手機轉成橫向": "Please turn your phone sideways", "謝謝光臨！": "Thank you!", "讓一下～": "Move it~", "豆干": "Dried tofu", "豆漿": "Soy milk", "豬肉": "Pork", "豬肉滿福堡": "Sausage muffin", "購買午餐": "Buy lunch", "購買早餐": "Buy breakfast", "賽車機台": "Racing game", "走出去": "Walk out", "走出去之後，就回不來了。": "Once you walk out, you can't come back.", "走出去之後，就回不來了。離開的人會從外面看著這個世界。": "Once you walk out, you can't come back. Those who leave watch this world from outside.", "走路看前面啦": "Watch where you're going", "走進後面的走廊": "Walk into the back corridor", "走進樓梯間": "Walk into the stairwell", "起床": "Wake up", "起床時間由系統設定。": "Wake-up time is set by the system.", "起床時間：": "Wake-up time: ", "超市": "Supermarket", "跑步機": "Treadmills", "距離上班時間剩餘 15 分鐘。為避免遲到，系統已自動取消您的午餐安排。": "15 minutes until work. To avoid being late, the system has automatically cancelled your lunch.", "距離下班還有": "Until the end of your shift:", "跟上一季一樣": "Same as last quarter", "跟上一季一樣。": "Same as last quarter.", "跟上上季一樣。": "Same as the quarter before.", "跟我來！": "Follow me!", "身分分配機率：上班族": "Identity odds: office worker", "車子（喇叭、煞車）": "Traffic (horns, brakes)", "輕快鋼琴": "Light piano", "辛苦了！明天也是非常重要的一天！": "Good work! Tomorrow is also a very important day!", "返回": "Back", "返回宿舍": "Return to the dorm", "退休": "Retire", "這不是你的住處。": "This isn't where you live.", "這不是你的座位。": "This isn't your desk.", "這些食材是哪裡來的？": "Where do these ingredients come from?", "這個世界裡已經沒有其他玩家了": "There are no other players left in this world", "這扇窗戶是一張海報。": "This window is a poster.", "這裡怪怪的…": "Something feels off...", "這隻白鴿好像知道你在跟著牠。": "This white pigeon seems to know you're following it.", "連線中…": "Connecting...", "連續": "", "連續 1,024 天未休息": "1,024 days in a row without a break", "連續 365 天完成相同行程": "Complete the same schedule 365 days in a row", "進入": "Enter", "進入 REAL CITY": "Enter REAL CITY", "進行中": "in progress", "選一個你認得出來的自己，然後走進人群。": "Pick a you that you'd recognise, then walk into the crowd.", "還不要": "Not yet", "還可以啦，四點就起來備料，腰有點痠。我女兒說要帶我去日本玩，我還在想要不要去。": "Not bad. I get up at four to prep, so my back aches a bit. My daughter wants to take me to Japan. I'm still thinking about it.", "還是咖啡": "Still coffee", "重新開始遊戲（清除我的進度）": "Restart the game (erase my progress)", "金庫": "VAULT", "鈴": "RING", "鈴聲：": "Ringtone: ", "鈴鈴鈴——": "RIIIING——", "鏡子": "Mirror", "鐵板麵": "Iron plate noodles", "長直髮": "Long hair", "門的另一邊很亮。": "It's bright on the other side of the door.", "開": "On", "開始美好的一天": "Start a wonderful day", "開始遊戲": "Start game", "開心": "Happy", "關": "Off", "關閉": "Close", "關（照實際人數）": "Off (use real count)", "阿姨今天好嗎？": "How are you today?", "阿里山的茶園，茶農一片一片採的。": "From Alishan tea gardens, picked leaf by leaf by tea farmers.", "陳家": "Chen Home", "陽春麵": "Plain noodles", "隔壁麵包店早上五點烤好的。": "Baked at 5 a.m. by the bakery next door.", "雜貨": "Groceries", "雞腿便當": "Chicken leg bento", "雞蛋": "Eggs", "離開": "Exit", "離開公司": "Leave the office", "離開螢幕": "Leave the screens", "離開餐廳": "Leave the restaurant", "雲林的田。做薯餅要先削皮、刨絲、煎熟。": "Fields in Yunlin. Hash browns must be peeled, grated and fried.", "零食": "Snacks", "電梯維修中": "LIFT OUT OF ORDER", "電玩城": "Arcade", "電視": "TV", "需要協助": "Need help", "音效設定": "Settings", "頒發單位：REAL 企業　｜　下一張獎狀已經印好了。": "Awarded by REAL Corp  |  The next certificate is already printed.", "頭條": "Headlines", "飲料": "Drinks", "餐桌": "Dining table", "餐飲店": "Food service", "餛飩麵": "Wonton noodles", "香草 45": "Vanilla 45", "馬上好喔～": "Coming right up~", "馬上好～": "Coming right up~", "馬尾": "Ponytail", "馬鈴薯": "Potatoes", "驚訝": "Surprised", "體育": "Sports", "高麗菜": "Cabbage", "髮型": "Hair", "鬧鐘": "Alarm clock", "鮑伯頭": "Bob", "鴿子": "Pigeons", "鴿子也要吃飯。": "Pigeons need to eat too.", "麵攤": "Noodles", "麵粉": "Flour", "黃洋裝": "Yellow dress", "黑西裝": "Black suit", "點餐單": "Order slip", "點餐單　No.0830": "Order slip  No.0830", "點餐櫃台": "Order counter", "點鬧鐘關掉它": "Tap the alarm to turn it off", "（": " (", "（30 分鐘・目標 4,000 步）": " (30 min · target 4,000 steps)", "（一起點頭）": "(nod together)", "（全家福照片）": "(family photo)", "（打字中）……嗯？有事嗎？我在做跟昨天一樣的報表。": "(typing) ...Hm? Need something? I'm doing the same report as yesterday.", "（本頁為考試範圍）": "(This page is on the exam)", "（空白）": "(blank)", "）": ")", "），請稍後再試。": "). Please try again later.", "：": ": ", "｜　手機上的下一項：": "|  Next on phone: ", "｜　行程已全部完成": "|  Schedule complete", "～～～": "~~~", "🔔 鬧鐘已關閉": "🔔 Alarm off", "林家": "Lin Home", "客廳 ": "Living room", "出生　": "Birth", "上學　": "School", "身分分配機率": "Identity odds", "展示測試": "Demo test", "分配機率：學生": "Odds: Student", "上班族 ": "Office worker ", "住處：": "Home: ", "學校：": "School: ", "公司：": "Office: ", "天準時": " days on time", "全勤獎 ": "Perfect Attendance ", "早安！": "Good morning!", "MY LIFE — 上班族": "MY LIFE — Office worker", "MY LIFE — 大學生": "MY LIFE — University student", "距離下班還有 ": "Until the end of your shift: ", "第 ": "#", "已為您將": "Your", "調整為：": "adjusted to:", "請前往": "Go to", "廚房 ": "Kitchen", "出餐": "Serve", "道具欄": "Inventory", "阿姨": "owner", "大學": "University", "企業": "Corp", "公寓": "Apartments", "餐飲": "Food Service", "美食": "Food", "想做什麼？": "What do you want to do?", "想吃什麼？": "What would you like to eat?", "分配機率：": "Odds: ", "志願：成為對社會有用的人": "Ambition: be useful to society", "王同學": "Wang", "林同學": "Lin", "陳同學": "Chen", "張同學": "Chang", "我們重視您的每一個聲音": "We value every one of your voices", "▼ 走進洞裡": "▼ Step into the hole", "這隻白鴿好像知道你在跟著牠。繼續跟緊。": "This white pigeon seems to know you're following it. Keep up.", "白鴿好像要停下來了。": "The white pigeon is about to stop.", "白鴿停下來，對著地面一直啄……地上出現了一個洞。": "The white pigeon stops and keeps pecking... a hole opens in the ground.", "城市": "City", "重設全場已離開人數（新一場展示前用）": "Reset everyone's left count (before a new demo)", "再按一次確認：所有人的已離開人數都會歸零": "Tap again to confirm: everyone's left count goes back to 0", "① 點煎台：煎肉": "① Tap the grill: cook the patty", "② 點備料台：組裝漢堡": "② Tap the prep table: build the burger", "③ 點出餐口：出餐": "③ Tap the window: serve it", "煎肉中…": "Cooking...", "組裝中…": "Assembling...", "出餐中…": "Serving...", "等主管說完話再開始。": "Wait for the manager to finish first.", "先把肉煎好。": "Cook the patty first.", "漢堡做好了，拿去出餐口。": "The burger is ready. Take it to the window."};
const ENK=Object.keys(EN).filter(k=>k.length>=2&&EN[k]!=='').sort((a,b)=>b.length-a.length);
const CJK=/[㐀-鿿　-〿！-～]/,TRC=new Map(),FIT=new Map();
const TRR=[[/第 ?([\d,]+) ?天/g,'Day $1'],[/線上 (\d+) \/ (\d+)/g,'Online $1 / $2'],[/玩家 (\d+) \/ (\d+)/g,'Player $1 / $2'],[/玩家 (\d+)/g,'Player $1'],[/城裡現在有 (\d+) 位玩家/g,'$1 players in town'],
 [/自由城已經滿了（(\d+)\/(\d+)），請稍後再試。/g,'REAL CITY is full ($1/$2). Please try again later.'],[/距離下班還有 (\d+) 張訂單。/g,'$1 more orders until your shift ends.'],[/F・剩 (\d+)/g,'F · $1 left'],
 [/(\d+) \/ 13 人（全場同步）/g,'$1 / 13 (synced for everyone)'],[/連續 ([\d,]+) 天準時打卡/g,'$1 days in a row on time'],[/([\d,]+)天/g,'$1 days'],[/上班族 (\d+)%/g,'Office worker $1%'],[/學生 (\d+)%/g,'Student $1%'],
 [/你：第 ([\d,]+) 名/g,'You: #$1'],[/（([日一二三四五六])）/g,(m,d)=>' ('+{'日':'Sun','一':'Mon','二':'Tue','三':'Wed','四':'Thu','五':'Fri','六':'Sat'}[d]+')'],[/(^|\s)你(\s)/g,'$1You$2'],[/已為您將「(.*?)」調整為：/g,'"$1" has been adjusted to:']];
function tr(s){if(LANG!=='en'||s==null)return s;s=String(s);if(!CJK.test(s))return s;let r=TRC.get(s);if(r!=null)return r;r=EN[s];
  if(r==null){r=s;for(const[a,b]of TRR)r=r.replace(a,b);
    if(CJK.test(r)){const e=EN[r];if(e!=null)r=e;else for(const k of ENK)if(r.indexOf(k)>=0)r=r.split(k).join(EN[k])}
    r=r.replace(/：/g,': ').replace(/，/g,', ').replace(/。/g,'. ').replace(/、/g,', ').replace(/（/g,' (').replace(/）/g,')').replace(/　/g,'  ').replace(/[「」]/g,'"').replace(/！/g,'! ').replace(/？/g,'? ').replace(/～/g,'~').replace(/・/g,' · ').replace(/｜/g,'|').replace(/…/g,'...').replace(/ {3,}/g,'  ').replace(/ +([.,!?)])/g,'$1').trim()}
  if(TRC.size>4000)TRC.clear();TRC.set(s,r);return r}
// 英文比中文長時，自動縮小字體，維持原本的版面
function fitSz(c,zh,en,sz,f){const k=zh+'|'+sz;let v=FIT.get(k);if(v==null){c.font=f(sz);const w0=c.measureText(zh).width,w1=c.measureText(en).width;v=w1>w0*1.2?Math.max(sz*.5,sz*w0*1.2/w1):sz;if(FIT.size>3000)FIT.clear();FIT.set(k,v)}return v}
if(location.hash==='#reset'){try{localStorage.removeItem('realcity-v1');localStorage.removeItem('fc-look')}catch(e){}}
function mkRng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mkRng(20261213);
function hs(x,y){let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296}

/* ---------- 外觀：男女各 3 髮型 × 3 服裝，玩家與 NPC 共用 ---------- */
const SKIN='#f1c29a',DK='#2b1e1a';
const HAIR=[[
 {n:'短髮',c:'#5b3a24',f(P,d,c){if(d==3)return P(4,1,8,6,c);P(5,1,6,2,c);if(d==0){P(4,2,1,2,c);P(11,2,1,2,c)}if(d==1)P(9,2,3,3,c);if(d==2)P(4,2,3,3,c)}},
 {n:'刺蝟頭',c:'#1f1d26',f(P,d,c){P(5,0,1,1,c);P(7,0,1,1,c);P(9,0,1,1,c);P(10,0,1,1,c);P(4,1,1,1,c);P(11,1,1,1,c);if(d==3)return P(4,1,8,6,c);P(5,1,6,2,c);if(d==0){P(4,2,1,3,c);P(11,2,1,3,c);P(6,3,1,1,c);P(9,3,1,1,c)}if(d==1)P(9,2,3,4,c);if(d==2)P(4,2,3,4,c)}},
 {n:'油頭',c:'#e2b64b',f(P,d,c){P(4,1,8,2,c);if(d==3)return P(4,1,8,7,c);if(d==0){P(4,3,1,2,c);P(9,3,2,1,c);P(11,3,1,2,c)}if(d==1)P(8,2,4,4,c);if(d==2)P(4,2,4,4,c)}}
],[
 {n:'馬尾',c:'#8a3d1f',f(P,d,c){P(5,1,6,2,c);if(d==3){P(4,1,8,6,c);return P(7,7,2,5,c)}if(d==0){P(4,2,1,4,c);P(11,2,1,4,c);P(5,3,4,1,c);P(12,3,1,4,c)}if(d==1){P(9,2,3,4,c);P(12,3,2,5,c)}if(d==2){P(4,2,3,4,c);P(2,3,2,5,c)}}},
 {n:'長直髮',c:'#26212b',f(P,d,c){P(4,1,8,2,c);if(d==3)return P(4,1,8,11,c);if(d==0){P(4,3,1,9,c);P(11,3,1,9,c);P(5,3,6,1,c)}if(d==1)P(8,2,4,10,c);if(d==2)P(4,2,4,10,c)}},
 {n:'鮑伯頭',c:'#d9bf78',f(P,d,c){P(4,1,8,2,c);if(d==3)return P(4,1,8,7,c);if(d==0){P(4,3,2,5,c);P(10,3,2,5,c);P(6,3,4,1,c)}if(d==1)P(8,2,4,6,c);if(d==2)P(4,2,4,6,c)}}
]];
const OUT=[[
 {n:'藍襯衫',top:'#4b7fc4',sl:'#4b7fc4',bot:'#bfa070',shoe:'#6b4a2b',sw:['#4b7fc4','#bfa070'],det(P,d){if(d==0){P(7,9,2,1,'#e9eef7');P(8,10,1,5,'#3a669f')}}},
 {n:'紅帽T',top:'#cf4a3c',sl:'#cf4a3c',bot:'#3b5c8f',shoe:'#f2f2f2',sw:['#cf4a3c','#3b5c8f'],det(P,d){if(d==0){P(6,10,1,2,'#fff');P(9,10,1,2,'#fff');P(5,13,6,1,'#b33d31')}if(d==3)P(5,9,6,2,'#b33d31')}},
 {n:'黑西裝',top:'#2a2a33',sl:'#2a2a33',bot:'#2a2a33',shoe:'#111',sw:['#2a2a33','#c0392b'],det(P,d){if(d==0){P(6,9,4,2,'#f4f4f4');P(7,10,2,4,'#c0392b')}}}
],[
 {n:'黃洋裝',top:'#f2c230',sl:SKIN,bot:'#f2c230',shoe:'#fff',legSkin:1,skirt:5,sw:['#f2c230','#ffffff'],det(P){P(5,13,6,1,'#d9a91c')}},
 {n:'綠帽T',top:'#3f9a5a',sl:'#3f9a5a',bot:'#22252c',shoe:'#f2f2f2',legSkin:1,shorts:1,sw:['#3f9a5a','#22252c'],det(P,d){if(d==0){P(6,10,1,2,'#fff');P(9,10,1,2,'#fff')}}},
 {n:'白襯衫',top:'#f3f1ea',sl:'#f3f1ea',bot:'#2c3a66',shoe:'#1a1a1a',legC:'#3a3a44',skirt:4,sw:['#f3f1ea','#2c3a66'],det(P,d){if(d==0)P(7,9,2,1,'#2c3a66')}}
]];
function drawChar(c,lk,d,f,hu,fe,na){
  const [g,h,o]=lk,O=OUT[g][o],P=(x,y,w,hh,col)=>{c.fillStyle=col;c.fillRect(x,y,w,hh)};
  const side=d==1||d==2,lc=O.legSkin?SKIN:(O.legC||O.bot);
  if(!side){const l=f==1?1:0,r=f==2?1:0;P(5,16,3,7-l,lc);P(8,16,3,7-r,lc);P(5,23-l,3,1,O.shoe);P(8,23-r,3,1,O.shoe)}
  else if(f==0){P(6,16,4,7,lc);P(6,23,4,1,O.shoe)}
  else{const b=f==1?5:8,fr=f==1?8:5;P(b,16,3,7,lc);P(b,16,3,7,'rgba(0,0,0,.2)');P(b,23,3,1,O.shoe);P(fr,16,3,7,lc);P(fr,23,3,1,O.shoe)}
  if(O.shorts)P(5,16,6,3,O.bot);
  const tx=g?5:4,tw=g?6:8;
  P(tx,9,tw,7,O.top);
  if(O.skirt)P(4,15,8,O.skirt,O.bot);
  if(!side&&!na){P(tx-1,9,1,6,O.sl);P(tx+tw,9,1,6,O.sl);P(tx-1,15,1,1,SKIN);P(tx+tw,15,1,1,SKIN)}
  O.det(P,d);
  if(side&&!na){const s=f==1?-1:f==2?1:0;P(7+s,10,2,5,O.sl);P(7+s,15,2,1,SKIN)}
  P(7,8,2,1,SKIN);P(5,2,6,6,SKIN);
  if(d==0){P(6,5,1,1,DK);P(9,5,1,1,DK);P(7,7,2,1,'#d9967a')}
  if(d==1)P(5,5,1,1,DK);
  if(d==2)P(10,5,1,1,DK);
  const H=HAIR[g][h];H.f(P,d,H.c);
  if(hu){const M=[];
    if(d!==3)M.push([9,4,1,2]);M.push([side?7:4,11,1,2],[6,19,1,2]);
    if(hu>1){if(d!==3)M.push([6,3,2,1]);M.push([9,12,1,2],[9,18,2,1])}
    if(hu>2){if(d===0)M.push([8,7,1,2]);M.push([side?8:11,10,1,3],[5,14,2,1],[8,21,1,1])}
    for(const[x,y,w,hh]of M){P(x,y,w,hh,'#d62828');P(x,y+hh,w,1,'#8e1414')}}
  if(fe){const W=[[6,0,2,1,'#f4f4f4'],[4,9,2,1,'#e6e6e6']];if(fe>1)W.push([8,12,1,2,'#ffffff'],[10,1,1,2,'#dcdcdc']);if(fe>2)W.push([5,13,2,1,'#f4f4f4'],[11,10,1,2,'#ffffff'],[9,17,1,2,'#e8e8e8'],[7,0,1,1,'#b9c0ca']);for(const[x,y,w,hh,col]of W)P(x,y,w,hh,col)}
}
const SC=new Map();
function spr(lk,d,f,hu,fe,na){hu=hu|0;fe=fe|0;na=na?1:0;const k=''+lk[0]+lk[1]+lk[2]+d+f+hu+fe+'n'+na;let s=SC.get(k);if(!s){s=document.createElement('canvas');s.width=16;s.height=24;drawChar(s.getContext('2d'),lk,d,f,hu,fe,na);SC.set(k,s)}return s}

/* ---------- 城市地圖 ---------- */
const BLD=[
 {t:'court',x:3,y:2,w:8,h:6,n:'美食街',wall:'#d9895a',roof:'#7a3e25'},
 {t:'apt',x:12,y:1,w:6,h:7,n:'宿舍',wall:'#b9acd9',roof:'#5a4f86'},
 {t:'bank',x:26,y:1,w:10,h:7,n:'REAL 大學',wall:'#ece5d2',roof:'#46668a'},
 {t:'news',x:38,y:4,w:4,h:4,n:'書報攤',wall:'#e8735f',roof:'#9c3a2c'},
 {t:'ice',x:50,y:2,w:6,h:6,n:'冰淇淋',wall:'#f7bccb',roof:'#e0607e'},
 {t:'mart',x:58,y:1,w:5,h:7,n:'超市',wall:'#9fd8c8',roof:'#2f8a76'},
 {t:'clothes',x:2,y:16,w:7,h:6,n:'REAL 餐飲',rest:1,wall:'#f2cf63',roof:'#b8892a'},
 {t:'gym',x:11,y:16,w:7,h:6,n:'REAL 企業',off:1,wall:'#a4adb7',roof:'#4b545e'},
 {t:'house',x:2,y:24,w:6,h:4,n:'陳家',wall:'#eab993',roof:'#a45a3a'},
 {t:'house',x:11,y:24,w:7,h:4,n:'REAL 公寓',wall:'#dfc7a0',roof:'#7b6a4a'},
 {t:'gasshop',x:57,y:14,w:5,h:5,n:'加油站',wall:'#f4f4f4',roof:'#d9433b'},
 {t:'arcade',x:50,y:23,w:9,h:5,n:'電玩城',wall:'#7656c4',roof:'#2e1f66'},
 {t:'house',x:2,y:35,w:6,h:5,n:'王家',wall:'#cfe0a8',roof:'#5f7f3a'},
 {t:'house',x:11,y:35,w:7,h:5,n:'空屋',wall:'#f0c0a8',roof:'#b0563f'},
 {t:'hotel',x:49,y:35,w:13,h:6,n:'海濱飯店',wall:'#f4e3c1',roof:'#b7553b'}
];
const BEACH={umb:[[26.3,35.7,'#e8543f'],[40.9,35.5,'#2f6fe4'],[37.3,40.7,'#f2c230']],sun:[{x:26.9,y:36.6,lk:[1,0,0]},{x:40.3,y:36.4,lk:[0,2,1]},{x:42.1,y:36.4,lk:[1,2,1]},{x:37.9,y:41.4,lk:[0,0,1]}],vb:[{x:31.3,y:35.1,lk:[0,1,1],s:0},{x:31.7,y:36.8,lk:[1,0,1],s:0},{x:35.7,y:35.1,lk:[0,0,0],s:1},{x:35.3,y:36.8,lk:[1,1,0],s:1}],castle:{x:27.8,y:40.3},build:[{x:26.9,y:40.6,lk:[1,2,2]},{x:28.8,y:40.5,lk:[0,1,0]}]};
const PICNIC=[39.6,39.4];
const TREES=[[25,15],[29,15],[38,15],[42,15],[25,28],[42,28],[25,19],[42,24],[27,26],[40,18],[1,28],[9,28],[18,28],[9,37],[19,39],[62,29],[62,20],[1,14]];
const FX=33.5,FY=21.5;
function kind(x,y){
  if(y>=42)return'w';
  if(y==11||y==12||y==31||y==32||((x==21||x==22||x==45||x==46)&&y<=41))return'r';
  if(y==10||y==13||y==30||y==33||((x==20||x==23||x==44||x==47)&&y<=41))return's';
  if(y==41||(x>=24&&x<=43&&y>=34))return'd';
  return'g';
}
const solid=new Uint8Array(MW*MH);
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(kind(x,y)=='w'||Math.hypot(x+.5-FX,y+.5-FY)<2.6)solid[y*MW+x]=1}
for(const b of BLD)for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)solid[y*MW+x]=1;
for(const[x,y]of TREES)solid[y*MW+x]=1;
for(let x=50;x<54;x++)solid[16*MW+x]=1; // 加油島
solid[19*MW+48]=1; // 油價牌底座
function blocked(px,py){const x=Math.floor(px/T),y=Math.floor(py/T);if(x<0||y<0||x>=MW)return true;if(y>=IY0)return y>=IY0+IH||isol[(y-IY0)*MW+x]===1;return y>=MH||solid[y*MW+x]==1}
function canStand(x,y){return!(blocked(x-7,y-5)||blocked(x+7,y-5)||blocked(x-7,y)||blocked(x+7,y))}

const map=document.createElement('canvas');map.width=WW;map.height=WH;
function renderMap(){
  const g=map.getContext('2d');
  const HC=[20,23,44,47],VR=[10,13,30,33];
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){
    const k=kind(x,y),X=x*T,Y=y*T,r=hs(x,y);
    if(k=='g'){g.fillStyle='#7cc464';g.fillRect(X,Y,T,T);g.fillStyle='#6db556';if(r<.5)g.fillRect(X+(r*97|0)%26,Y+(r*53|0)%26,3,3);if(r<.25)g.fillRect(X+(r*31|0)%26+3,Y+(r*71|0)%24+6,2,2);if(r>.96){g.fillStyle='#fff3a0';g.fillRect(X+14,Y+12,3,3)}}
    else if(k=='s'){g.fillStyle='#d8d0bf';g.fillRect(X,Y,T,T);g.fillStyle='#c4bba7';g.fillRect(X+T-1,Y,1,T);g.fillRect(X,Y+T-1,T,1)}
    else if(k=='r'){
      g.fillStyle='#4b4c55';g.fillRect(X,Y,T,T);
      const hr=y==11||y==12||y==31||y==32,vr=(x==21||x==22||x==45||x==46);
      g.fillStyle='#f2c94c';
      if(hr&&!vr&&(y==11||y==31)){g.fillRect(X+3,Y+T-1,11,2);g.fillRect(X+19,Y+T-1,11,2)}
      if(vr&&!hr&&(x==21||x==45)){g.fillRect(X+T-1,Y+3,2,11);g.fillRect(X+T-1,Y+19,2,11)}
      g.fillStyle='#ecebe4';
      if(hr&&HC.includes(x))for(let i=0;i<4;i++)g.fillRect(X+4,Y+2+i*8,T-8,4);
      if(vr&&VR.includes(y))for(let i=0;i<4;i++)g.fillRect(X+2+i*8,Y+4,4,T-8);
    }
    else if(k=='d'){g.fillStyle='#efd9a0';g.fillRect(X,Y,T,T);g.fillStyle='#e0c584';if(r<.6)g.fillRect(X+(r*91|0)%28,Y+(r*37|0)%28,2,2)}
    else{g.fillStyle='#3aa3d9';g.fillRect(X,Y,T,T);g.fillStyle='#78c6ec';g.fillRect(X+(r*20|0),Y+8+(r*13|0),8,2);if(y==42){g.fillStyle='#e9f7ff';g.fillRect(X,Y,T,4)}}
  }
  // 公園廣場與噴水池
  const cx=FX*T,cy=FY*T,C=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()};
  C(5.1*T,'#bdb39f');C(5*T,'#d4ccbb');C(2.6*T,'#7d8893');C(2.35*T,'#8f9aa5');C(2.1*T,'#5cc3ef');C(1*T,'#8fd8f6');C(.4*T,'#d6dde3');
  for(const[bx,by]of[[30,17],[36,17],[30,26],[36,26]]){g.fillStyle='#8a5a34';g.fillRect(bx*T,by*T+10,40,10);g.fillStyle='#6b4325';g.fillRect(bx*T+2,by*T+20,4,5);g.fillRect(bx*T+34,by*T+20,4,5)}
  // 海灘地面：毛巾、排球場、野餐墊
  {const R=(a,b,c,d,col)=>{g.fillStyle=col;g.fillRect(Math.round(a),Math.round(b),c,d)};
   for(const sb of BEACH.sun){const x=sb.x*T,y=sb.y*T;R(x-30,y-22,58,18,sb.lk[0]?'#f783ac':'#4dabf7');for(let i=0;i<58;i+=10)R(x-30+i,y-22,4,18,'rgba(255,255,255,.5)')}
   g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;g.strokeRect(30.2*T,34.3*T,6.6*T,3.1*T);
   const px=PICNIC[0]*T,py=PICNIC[1]*T;for(let i=0;i<4;i++)for(let j=0;j<3;j++)R(px-28+i*14,py-6+j*10,14,10,(i+j)%2?'#fff':'#e03131');
   R(px+12,py-2,12,10,'#a0522d');R(px+12,py-4,12,3,'#7a3e1d');R(px-2,py+4,8,5,'#f4d58d');R(px+2,py+8,6,4,'#ffd43b')}
  // 加油站前廣場、車道、加油島
  {const R=(a,b,c,d,col)=>{g.fillStyle=col;g.fillRect(a,b,c,d)};
   R(48*T,14*T,9*T,6*T,'#c3c7cc');g.fillStyle='#b3b8be';for(let i=0;i<=9;i++)g.fillRect((48+i)*T,14*T,1,6*T);for(let j=0;j<=6;j++)g.fillRect(48*T,(14+j)*T,9*T,1);
   R(49*T,13*T,2*T,T,'#aeb3b9');R(55*T,13*T,2*T,T,'#aeb3b9');R(49*T,13*T,2*T,3,'#9aa0a7');R(55*T,13*T,2*T,3,'#9aa0a7');
   g.fillStyle='#f2c94c';for(let i=0;i<6;i++)g.fillRect(49.8*T+i*14,18.4*T,8,3);
   R(50*T,16*T+5,4*T,T-10,'#e9ecef');R(50*T,16*T+5,4*T,3,'#fff');R(50*T,17*T-8,4*T,3,'#adb5bd');
   // 加油機與油價牌改在排序圖層畫（drawGasProps）
  }
  // 建築（每種建築都有自己的樣子）
  for(const b of BLD)drawBld(g,b);
  // 飯店前的棕櫚樹
  {const h=BLD.find(b=>b.t==='hotel');if(h)for(const px of[h.x*T-16,(h.x+h.w)*T+16]){const py=(h.y+h.h)*T+24;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(px+6,py,14,5,0,0,7);g.fill();g.fillStyle='#8a6a3a';for(let i=0;i<9;i++)g.fillRect(px-3+Math.round(Math.sin(i*.5)*2),py-i*6-6,6,6);g.fillStyle='#2f9e44';for(let a=0;a<6;a++){const an=a/6*Math.PI*2;g.save();g.translate(px,py-56);g.rotate(an);g.fillRect(0,-3,26,6);g.restore()}g.fillStyle='#237a33';g.beginPath();g.arc(px,py-56,7,0,7);g.fill()}}
}
function CI2(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function drawBld(g,b){
  const x=b.x*T,y=b.y*T,w=b.w*T,h=b.h*T,rh=Math.round(h*.42),dx=x+w/2-11,R=(a,c,d,e,col)=>{g.fillStyle=col;g.fillRect(a,c,d,e)},t=b.t;
  if(t==='house')R(x+6,y+rh+8,w,h-rh,'rgba(0,0,0,.18)');else R(x+6,y+8,w,h,'rgba(0,0,0,.18)');
  R(x,y+rh,w,h-rh,b.wall);
  if(t==='house'){
    g.fillStyle=b.roof;g.beginPath();g.moveTo(x-8,y+rh);g.lineTo(x+w/2,y-10);g.lineTo(x+w+8,y+rh);g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.moveTo(x-8,y+rh);g.lineTo(x+w/2,y-10);g.lineTo(x+w/2,y-2);g.lineTo(x+2,y+rh);g.closePath();g.fill();
    R(x-8,y+rh-5,w+16,5,'rgba(0,0,0,.25)');R(x+w*.7,y+2,12,22,'#7a4a3a');R(x+w*.7-2,y,16,5,'#5c372b');
  }else{R(x-4,y,w+8,rh,b.roof);R(x-4,y,w+8,4,'rgba(255,255,255,.2)');R(x-4,y+rh-5,w+8,5,'rgba(0,0,0,.22)')}
  const glass=t==='mart'||t==='gym'||t==='clothes'||t==='gasshop';
  const winC=t==='arcade'?'#ff4fd8':t==='hotel'?'#ffe8a3':'#bfe6ff';
  if(glass){
    R(x+8,y+rh+14,w-16,h-rh-22,'#a9dcf5');R(x+8,y+rh+14,w-16,4,'rgba(255,255,255,.7)');
    for(let mx=x+8+48;mx<x+w-12;mx+=48)R(mx,y+rh+14,3,h-rh-22,'#6c7a86');
  }else if(t!=='bank'&&t!=='news'){
    for(let wy=y+rh+10;wy+14<=y+h-6;wy+=24)for(let wx=x+10;wx+18<=x+w-8;wx+=28){
      if(wx+18>dx-4&&wx<dx+26&&wy+14>y+h-34)continue;
      R(wx,wy,18,14,winC);R(wx,wy,18,3,'rgba(255,255,255,.6)');R(wx,wy+14,18,2,'rgba(0,0,0,.18)');
      if(t==='apt'&&wy+40<y+h)R(wx-3,wy+16,24,3,'#5a4f86');
      if(t==='house')R(wx-2,wy+15,22,4,'#e8590c');
    }
  }
  // 門與腳踏墊
  R(dx,y+h-30,22,30,glass?'#6fb3d6':'#3b2a22');R(dx+16,y+h-16,3,3,'#c79a4a');if(glass)R(dx+10,y+h-30,2,30,'#4a6a80');
  R(dx-4,y+h,30,6,'#8a6a4a');
  const S=(c1,c2,yy,hh)=>{for(let i=0;i<w;i+=12)R(x+i,yy,Math.min(12,w-i),hh,(i/12)%2?c2:c1);for(let i=0;i<w;i+=12){g.fillStyle=(i/12)%2?c2:c1;g.beginPath();g.arc(x+i+6,yy+hh,6,0,Math.PI);g.fill()}};
  if(t==='court'){S('#fab005','#fff',y+rh+2,12)}
  if(t==='cafe'){S('#c0392b','#fff',y+rh+2,12);R(x+12,y+rh-26,14,14,'#fff');R(x+26,y+rh-22,4,7,'#fff');R(x+14,y+rh-24,10,4,'#6b3f22');R(x+15,y+rh-36,2,8,'rgba(255,255,255,.7)');R(x+21,y+rh-38,2,9,'rgba(255,255,255,.7)')}
  if(t==='apt'){R(x+w-34,y-18,24,18,'#9aa4ad');R(x+w-36,y-22,28,5,'#7d8893');R(x+w-30,y-2,3,4,'#55606b');R(x+w-16,y-2,3,4,'#55606b')}
  if(t==='bank'){
    R(x-4,y+rh-10,w+8,5,'#d4af37');const n=5;for(let k=0;k<n;k++){const cx=x+18+k*(w-36)/(n-1);R(cx-6,y+rh+6,12,h-rh-12,'#fffaf0');R(cx-8,y+rh+2,16,5,'#ddd5c2');R(cx+3,y+rh+6,3,h-rh-12,'rgba(0,0,0,.08)')}
    R(x+w/2-52,y+h-6,104,6,'#d6d0c0');R(x+w-24,y-30,3,32,'#555');R(x+w-21,y-30,16,10,'#2f6fe4');R(x+w-21,y-30,16,3,'#fff');
    R(dx,y+h-30,22,30,'#3b2a22');
  }
  if(t==='news'){const C=['#e03131','#1971c2','#f08c00','#2f9e44','#ae3ec9'];for(let r=0;r<2;r++)for(let i=0;i*12+14<w-24;i++)R(x+8+i*12,y+rh+10+r*18,10,15,C[(i+r*2)%5]);}
  if(t==='ice'){S('#e0607e','#fff',y+rh+2,12);g.fillStyle='#e0a55a';g.beginPath();g.moveTo(x+w/2-12,y-14);g.lineTo(x+w/2+12,y-14);g.lineTo(x+w/2,y+14);g.closePath();g.fill();g.fillStyle='#ff9ec7';g.beginPath();g.arc(x+w/2,y-20,14,0,7);g.fill();g.fillStyle='#fff3f8';g.beginPath();g.arc(x+w/2-5,y-25,5,0,7);g.fill();R(x+w/2-2,y-38,5,5,'#e03131')}
  if(t==='mart'){R(x,y+rh,w,6,'#ff8a00');R(x,y+rh+6,w,5,'#2f9e44');R(x,y+rh+11,w,3,'#e03131')}
  if(b.rest){R(x+16,y+rh+20,3,30,'#868e96');R(x+14,y+rh+18,7,10,'#868e96');R(x+w-24,y+rh+20,3,30,'#868e96');CI2(g,x+w-22,y+rh+22,5,'#868e96')}
  if(t==='clothes'&&!b.rest){for(const mx of[x+24,x+w-34]){g.fillStyle='#f1e3d3';g.beginPath();g.arc(mx+5,y+rh+26,5,0,7);g.fill();g.fillStyle=mx<x+w/2?'#e64980':'#4263eb';g.beginPath();g.moveTo(mx,y+rh+32);g.lineTo(mx+10,y+rh+32);g.lineTo(mx+15,y+rh+58);g.lineTo(mx-5,y+rh+58);g.closePath();g.fill()}}
  if(t==='gym'&&b.off){R(x+12,y+rh+18,w-24,12,'#1d2433');g.font='700 9px monospace';g.fillStyle='#74c0fc';g.textAlign='center';g.textBaseline='middle';g.fillText('REAL CORP',x+w/2,y+rh+24)}
  if(t==='gym'&&!b.off){const gx=x+14,gy=y+rh+22;R(gx,gy+5,26,4,'#222');R(gx-4,gy,6,14,'#222');R(gx+24,gy,6,14,'#222');R(gx-7,gy+2,4,10,'#444');R(gx+29,gy+2,4,10,'#444')}
  if(t==='gasshop'){R(x,y+rh,w,8,'#d9433b')}
  if(t==='arcade'){g.strokeStyle='#ff4fd8';g.lineWidth=3;g.strokeRect(x+4,y+rh+4,w-8,h-rh-8);g.strokeStyle='#22d3ee';g.strokeRect(x+9,y+rh+9,w-18,h-rh-18);g.fillStyle='#ffd43b';for(let i=0;i<7;i++)g.fillRect(x+12+i*(w-24)/6,y+4,4,4)}
  if(t==='hotel'){R(dx-18,y+h-44,58,10,'#8b1e1e');R(dx-18,y+h-34,58,3,'#5c1414');R(dx-16,y+h-34,3,34,'#8a8a8a');R(dx+35,y+h-34,3,34,'#8a8a8a');for(let k=0;k<3;k++){const fx=x+w*(.25+k*.25);R(fx,y-26,2,28,'#555');R(fx+2,y-26,14,9,['#e03131','#1971c2','#2f9e44'][k])}}
  if(b.n){
    g.font='700 13px "Noto Sans TC",sans-serif';const bn=tr(b.n),tw=g.measureText(bn).width+16,sx=x+w/2-tw/2,sy=y+rh-26;
    const bg=t==='arcade'?'#2e1f66':t==='bank'?'#1d2433':'#fffdf7',fg=t==='arcade'?'#ff4fd8':t==='bank'?'#d4af37':'#1d2433';
    g.fillStyle=bg;g.fillRect(sx,sy,tw,21);g.strokeStyle=t==='arcade'?'#22d3ee':'#1d2433';g.lineWidth=2;g.strokeRect(sx,sy,tw,21);
    g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(bn,x+w/2,sy+11);
  }
}

renderMap();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(renderMap);
window.__reRender=()=>{try{renderMap();renderInner()}catch(e){}};

/* ---------- NPC：固定種子 + 共同時鐘，所有人看到同樣的居民 ---------- */
const PATHS=[];
for(const y of[10,13,30,33])PATHS.push({p:[[1.5,y+.5],[62.5,y+.5]]});
for(const x of[20,23,44,47])PATHS.push({p:[[x+.5,1.5],[x+.5,40.5]]});
PATHS.push({p:[[23.5,13.5],[44.5,13.5],[44.5,30.5],[23.5,30.5],[23.5,13.5]],loop:1});
{const oc=[];for(let k=0;k<=8;k++){const a=k*Math.PI/4;oc.push([FX+4*Math.cos(a),FY+4*Math.sin(a)])}PATHS.push({p:oc,loop:1})}
for(const p of[[[1.5,9.3],[18.5,9.3]],[[24.5,9.3],[43.5,9.3]],[[48.5,9.3],[62.5,9.3]],[[1.5,23.1],[18.5,23.1]],[[48.5,21.5],[62.5,21.5]],[[25.5,38],[42.5,38]],[[1.5,41.1],[18.5,41.1]],[[48.5,41.5],[62.5,41.5]]])PATHS.push({p});
for(const P of PATHS){P.p=P.p.map(([a,b])=>[a*T,b*T]);P.seg=[];let L=0;for(let i=1;i<P.p.length;i++){const[a,b]=P.p[i-1],[c,d]=P.p[i],l=Math.hypot(c-a,d-b);P.seg.push({a,b,dx:(c-a)/l,dy:(d-b)/l,l,s:L});L+=l}P.L=L}
const NPC=[];
for(let i=0;i<48;i++){
  const m=i%18,lk=i<36?[m/9|0,(m%9)/3|0,m%3]:[rnd()<.5?0:1,rnd()*3|0,rnd()*3|0];
  NPC.push({lk,path:PATHS[rnd()*PATHS.length|0],s:36+rnd()*26,off:rnd()*10000,pause:.6+rnd()*3});
}
for(const[x,y]of[[7.5,8.6],[31,8.6],[53,8.6],[54,21.6]])NPC.push({lk:[rnd()<.5?0:1,rnd()*3|0,rnd()*3|0],x:x*T,y:y*T,off:rnd()*6|0});
const dirOf=(vx,vy)=>Math.abs(vx)>Math.abs(vy)?(vx<0?1:2):(vy<0?3:0);
function npcState(n,t){
  if(!n.path)return{x:n.x,y:n.y,d:(n.staff?[0,0,0,1,0,2]:[0,0,1,2,0,3])[(Math.floor(t/2.5)+n.off)%6],m:0,w:0};
  const P=n.path,tt=t+n.off;let dist,m=1,rev=0;
  if(P.loop)dist=(tt*n.s)%P.L;
  else{const w=P.L/n.s,cy=2*w+2*n.pause;let u=tt%cy;
    if(u<w)dist=u*n.s;else if((u-=w)<n.pause){dist=P.L;m=0}else if((u-=n.pause)<w){dist=P.L-u*n.s;rev=1}else{dist=0;m=0;rev=1}}
  let sg=P.seg[P.seg.length-1];for(const s of P.seg)if(dist<=s.s+s.l){sg=s;break}
  const k=dist-sg.s;
  return{x:sg.a+sg.dx*k,y:sg.b+sg.dy*k,d:rev?dirOf(-sg.dx,-sg.dy):dirOf(sg.dx,sg.dy),m,w:tt*n.s};
}

/* ---------- 室內：每棟建築都可以走進去（室內房間放在地圖外，所以同一間房的人看得到彼此） ---------- */
const isol=new Uint8Array(MW*IH).fill(1);
const inner=document.createElement('canvas');inner.width=WW;inner.height=IH*T;
const RT={
 cafe:{w:12,h:9,wall:'#7a4b2e',floor:['#c89a6a','#bb8b5c'],sol:[[1,3,6,1],[8,4,1,1],[10,6,1,1],[2,6,1,1],[5,6,1,1]],staff:[[3.5,2.9]]},
 apt:{w:10,h:8,wall:'#9b8fc4',floor:['#d9d4cc','#cfc9c0'],sol:[[1,5,3,1],[8,2,1,1]],staff:[]},
 bank:{w:14,h:9,wall:'#e8e2cf',floor:['#f1efe9','#e2dfd6'],sol:[[2,3,10,1],[12,2,1,1],[1,2,1,1]],staff:[[4.5,2.9],[9.5,2.9]]},
 news:{w:6,h:5,wall:'#e8735f',floor:['#d9c7a8','#cdb998'],sol:[[4,2,2,1],[0,2,1,1]],staff:[[1.6,3.9]]},
 ice:{w:9,h:7,wall:'#f7bccb',floor:['#ffffff','#ffd6e4'],sol:[[1,3,6,1]],staff:[[3.5,2.9]]},
 mart:{w:11,h:9,wall:'#9fd8c8',floor:['#eef1f3','#e2e6e9'],sol:[[1,5,1,3],[4,5,1,3],[7,3,3,1]],staff:[[8.5,2.9]]},
 clothes:{w:10,h:8,wall:'#f2cf63',floor:['#e9dfcf','#dfd3c0'],sol:[[1,4,3,1],[6,4,3,1],[1,2,1,1],[8,2,2,1]],staff:[[5,6.6]]},
 gym:{w:10,h:8,wall:'#a4adb7',floor:['#3d4248','#353a40'],sol:[[1,2,1,2],[3,2,1,2],[5,2,1,2],[8,2,2,1],[6,5,2,1]],staff:[[8.5,5.6]]},
 house:{w:8,h:7,wall:'#eab993',floor:['#c9a27a','#bd956c'],sol:[[1,4,3,1],[5,2,2,1],[5,5,1,1],[7,2,1,1]],staff:[[3,5.8]]},
 gasshop:{w:8,h:7,wall:'#f4f4f4',floor:['#eef1f3','#e2e6e9'],sol:[[1,4,1,2],[3,4,1,2],[5,3,2,1]],staff:[[6,2.9]]},
 arcade:{w:12,h:9,wall:'#2e1f66',floor:['#1d1640','#241a4e'],sol:[[1,2,1,1],[3,2,1,1],[5,2,1,1],[7,2,1,1],[10,2,1,2],[2,5,1,1],[4,5,1,1],[6,5,1,1],[8,5,1,1]],staff:[]},
 court:{w:14,h:10,wall:'#f3d9b1',floor:['#e9ecef','#dee2e6'],sol:[[0,2,2,1],[3,2,2,1],[6,2,2,1],[9,2,2,1],[12,2,2,1],[2,5,2,1],[6,5,2,1],[10,5,2,1],[3,7,2,1],[9,7,2,1]],staff:[[1,1.95],[4,1.95],[7,1.95],[10,1.95],[13,1.95],[2.2,6.6],[11.6,6.6],[5.6,8.6],[8.4,4.6]]},
 hotel:{w:14,h:9,wall:'#f4e3c1',floor:['#9e2a2b','#8e2526'],sol:[[5,3,4,1],[1,6,2,1],[11,6,2,1],[1,2,1,1],[12,2,1,1]],staff:[[6.5,2.9],[7.5,2.9]]}
};
const ROOMS=[];
{let lastHouse=-1;BLD.forEach((b,i)=>{if(b.t==='house')lastHouse=i});
BLD.forEach((b,i)=>{
  const S=RT[b.t],c=i%4,r=i/4|0,x0=c*16+((16-S.w)>>1),y0=IY0+r*12+((12-S.h)>>1);
  const Q={b,i,type:b.t,S,x0,y0,w:S.w,h:S.h,doorX:(x0+S.w/2)*T,exitY:(y0+S.h)*T,void:i===lastHouse};
  for(let y=2;y<S.h;y++)for(let x=0;x<S.w;x++)isol[(y0-IY0+y)*MW+x0+x]=0;
  for(const[a,bb,w,h]of S.sol)for(let y=bb;y<bb+h;y++)for(let x=a;x<a+w;x++)isol[(y0-IY0+y)*MW+x0+x]=1;
  if(Q.void)for(let y=2;y<S.h;y++)for(let x=Math.ceil(S.w/2)+1;x<S.w;x++)isol[(y0-IY0+y)*MW+x0+x]=1;
  for(const[sx,sy]of S.staff)NPC.push({lk:[rnd()<.5?0:1,rnd()*3|0,rnd()*3|0],x:(x0+sx)*T,y:(y0+sy)*T,off:rnd()*6|0,staff:1});
  ROOMS.push(Q);
});}
let OTH_Q;
{const w=14,h=10,c=3,r=3,x0=c*16+((16-w)>>1),y0=IY0+r*12+((12-h)>>1),S={w,h,wall:'#0b0e16',floor:['#161a24','#141822'],sol:[],staff:[]};
 OTH_Q={b:{x:-50,y:-50,w:1,h:1,n:'另一邊'},i:ROOMS.length,type:'other',S,x0,y0,w,h,doorX:(x0+w/2)*T,exitY:(y0+h)*T,oth:1};
 for(let y=2;y<h;y++)for(let x=0;x<w;x++)isol[(y0-IY0+y)*MW+x0+x]=0;
 ROOMS.push(OTH_Q);}
NPC.forEach((n,i)=>n.i=i);
function innerDetail(Q,g,ox,oy,W,H2,F,P,C,TX){
  const L=(s,a,b)=>{s=tr(s);g.font='700 9px "Noto Sans TC",sans-serif';const w=g.measureText(s).width+8;g.fillStyle='rgba(29,36,51,.82)';g.fillRect(Math.round(ox+a-w/2),Math.round(oy+b-6),w,12);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,ox+a,oy+b+.5)},
        clock=(a,b)=>{C(a,b,9,'#1d2433');C(a,b,7,'#fff');P(a-1,b-6,2,6,'#1d2433');P(a,b-1,5,2,'#1d2433')},
        frame=(a,b,w,h,c)=>{P(a,b,w,h,'#6b4a2b');P(a+2,b+2,w-4,h-4,c||'#a5d8ff')},
        rug=(a,b,w,h,c1,c2)=>{P(a,b,w,h,c1);P(a+4,b+4,w-8,h-8,c2);P(a+8,b+8,w-16,h-16,c1)},
        txt=(s,a,b,c,sz)=>TX(s,a,b,c,sz),T2=2*T;
  // 房間上方的招牌
  const nm=tr(Q.b.n||'');if(nm){g.font='700 12px "Noto Sans TC",sans-serif';const w=g.measureText(nm).width+20;g.fillStyle='#fffdf7';g.fillRect(Math.round(ox+W/2-w/2),oy-26,w,20);g.strokeStyle='#1d2433';g.lineWidth=2;g.strokeRect(Math.round(ox+W/2-w/2)+.5,oy-25.5,w-1,19);g.fillStyle='#1d2433';g.textAlign='center';g.textBaseline='middle';g.fillText(nm,ox+W/2,oy-15.5)}
  switch(Q.type){
    case'cafe':clock(7.3*T,20);P(10.7*T,2.4*T,20,26,'#2b2b2b');txt('今日',10.7*T+10,2.4*T+8,'#fff',7);txt('拿鐵',10.7*T+10,2.4*T+18,'#ffd43b',7);
      for(let k=0;k<4;k++){C(1.6*T+k*14,3*T+3,4,['#f4d58d','#d9895a','#fff','#c0392b'][k])}P(5.6*T,3*T-10,4,10,'#868e96');
      L('點餐櫃台',4*T,4*T+10);L('窗邊座位',9.5*T,T2+6);L('咖啡機',2.4*T,3*T-26);break;
    case'apt':rug(3*T,3*T,4*T,T2,'#c9a0dc','#b48ad0');P(8.1*T,12,1.7*T,38,'#c9a46a');for(let k=0;k<4;k++)P(8.2*T+(k%2)*24,16+(k>>1)*16,18,12,['#fff','#ffe066','#a5d8ff','#fff'][k]);
      clock(5.2*T,22);L('信箱',58,T2+4);L('公告欄',9*T,T2+4);L('沙發',2.5*T,6*T+14);L('大廳',5*T,4*T);break;
    case'bank':P(4*T,8,3*T,22,'#111');txt('0127',5.5*T,19,'#ff5c5c',13);clock(8.5*T,20);P(.2*T,3.4*T,22,30,'#495057');P(.2*T+4,3.4*T+4,14,10,'#51cf66');
      L('服務櫃台',7*T,4*T+12);L('叫號',5.5*T,38);L('ATM',.2*T+11,4.6*T+6);L('排隊處',7*T,6.7*T);break;
    case'news':[['頭條',T+17],['體育',T+61],['娛樂',T+105]].forEach(([s,a])=>txt(s,a,32,'#1d2433',9));L('報紙',5*T,3*T+10);L('收銀',.8*T,3*T+10);break;
    case'ice':P(7.2*T,10,1.6*T,44,'#fff');txt('香草 45',8*T,20,'#1d2433',8);txt('草莓 50',8*T,32,'#e64980',8);txt('抹茶 55',8*T,44,'#2f9e44',8);
      L('今日口味',4*T,4*T+8);L('座位區',4*T,6.6*T);break;
    case'mart':L('冷藏飲料',Q.w*T/2,T2-4);L('零食',1.5*T,5*T-8);L('泡麵',4.5*T,5*T-8);L('收銀台',8.5*T,4*T+10);P(9.4*T,3*T-12,12,12,'#8a5530');P(9.4*T+2,3*T-16,8,4,'#adb5bd');L('熱咖啡',9.6*T,3*T-22);break;
    case'clothes':P(4.2*T,14,1.6*T,14,'#e03131');txt('新品上市',5*T,21,'#fff',8);P(.2*T,5.4*T,10,T2,'#dee2e6');P(.2*T+2,5.4*T+2,6,T2-4,'#a5d8ff');
      L('女裝',2.5*T,4*T-8);L('男裝',7.5*T,4*T-8);L('試衣間',9*T,3*T+10);L('鏡子',.6*T,7.6*T);break;
    case'gym':P(T,8,7*T,14,'#1d2433');txt('用完器材請歸位・今天也要流汗',4.5*T,15,'#ffd43b',9);rug(1*T,5*T,4*T,2*T,'#4c6ef5','#364fc7');
      L('跑步機',3.5*T,4*T+8);L('啞鈴',9*T,3*T+8);L('臥推',7*T,6*T+12);L('伸展區',3*T,6*T);break;
    case'house':for(let k=0;k<3;k++)frame(3.4*T+k*20,14,16,14,['#ffe066','#a5d8ff','#ffc9c9'][k]);clock(4.8*T,46);P(6.2*T,3.2*T,10,30,'#8a5530');for(let k=0;k<3;k++)P(6.2*T+1,3.2*T+3+k*9,8,6,['#e03131','#1971c2','#2f9e44'][k]);
      if(!Q.void){L('客廳',3*T,4*T-6);L('電視',6*T,3*T+8);L('沙發',2.5*T,5*T+12);L('餐桌',5.5*T,6*T+12);L('書櫃',6.4*T,4.4*T+8)}else L('沙發',2.5*T,5*T+12);break;
    case'gasshop':P(5.2*T,3*T-12,10,12,'#8a5530');L('收銀台',6*T,4*T+10);L('零食',1.5*T,4*T-8);L('雜貨',3.5*T,4*T-8);L('冷飲',2*T,T2-4);break;
    case'arcade':P(3*T,6,6*T,14,'#120c2e');txt('★ 歡迎來到電玩城 ★',6*T,13,'#ff4fd8',9);for(const[a,b,w,h]of Q.S.sol)L(w===1&&h===2?'夾娃娃':b<4?'格鬥機台':'賽車機台',a*T+16,b*T+(w===1&&h===2?2*T+10:T+8));break;
    case'other':{P(0,0,W,2*T,'#0b0e16');P(0,2*T,W,H2-2*T,'#141822');g.strokeStyle='rgba(47,111,228,.18)';g.lineWidth=1;for(let x=0;x<=W;x+=32){g.beginPath();g.moveTo(ox+x+.5,oy+2*T);g.lineTo(ox+x+.5,oy+H2);g.stroke()}for(let y=2*T;y<=H2;y+=32){g.beginPath();g.moveTo(ox,oy+y+.5);g.lineTo(ox+W,oy+y+.5);g.stroke()}
      P(.2*T,10,1*T,48,'#e9ecef');P(.25*T,14,.45*T,20,'#dee2e6');P(.75*T,36,.4*T,20,'#141822');
      const MN=['宿舍','早餐店','教室','便利商店','餐飲店','宿舍電腦'];for(let k=0;k<6;k++){const x=1.6*T+k*1.5*T;P(x,10,1.4*T,40,'#2b2f3a');P(x+3,13,1.4*T-6,34,['#1c3d5a','#2b2a4a','#1f3b2e','#3a2a2a','#2a3a3a','#1d2433'][k]);txt(MN[k],x+.7*T,56,'#868e96',8)}
      P(11.1*T,4,2.1*T,60,'#2b2f3a');
      P(0,4*T,.3*T,2.4*T,'#343a40');P(.05*T,4.1*T,.2*T,2.2*T,'#495057');
      txt('真正自由的人，不應該再回去。',W/2,3.3*T,'#ced4da',11);P(W/2-110,3.3*T+10,220,1,'rgba(206,212,218,.3)');
      L('▲ 監視螢幕',6*T,2*T+14);L('▲ 走出去',12.15*T,2*T+14);L('◀ 回到城市',1.6*T,5.2*T);break}
    case'hotel':[['台北',3.6*T],['東京',6*T],['紐約',8.4*T]].forEach(([s,a])=>{clock(a,22);txt(s,a,40,'#5c3a1f',8)});
      P(3.2*T,5*T,20,18,'#d4af37');P(3.2*T+2,5*T-10,2,10,'#d4af37');P(3.2*T+16,5*T-10,2,10,'#d4af37');P(3.2*T+4,5*T-2,12,10,'#e03131');
      L('接待櫃台',7*T,4*T+12);L('休息區',2*T,7*T+8);L('休息區',12*T,7*T+8);L('行李推車',3.5*T,5*T+26);break;
  }
}
function renderInner(){
  const g=inner.getContext('2d');g.fillStyle='#141820';g.fillRect(0,0,inner.width,inner.height);
  for(const Q of ROOMS){
    const S=Q.S,ox=Q.x0*T,oy=(Q.y0-IY0)*T,W=Q.w*T,H2=Q.h*T;
    const F=(a,b,c,d,col)=>{g.fillStyle=col;g.fillRect(ox+a*T,oy+b*T,c*T,d*T)},P=(a,b,c,d,col)=>{g.fillStyle=col;g.fillRect(ox+a,oy+b,c,d)},
          C=(a,b,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(ox+a,oy+b,r,0,7);g.fill()},
          TX=(s,a,b,col,sz)=>{const f=w=>`700 ${w}px "Noto Sans TC",sans-serif`;sz=sz||11;let t=s;if(LANG==='en'){t=tr(s);if(t!==s)sz=fitSz(g,String(s),t,sz,f)}g.font=f(sz);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(t,ox+a,oy+b)};
    P(-10,-10,W+20,H2+20,'#0b0d12');
    for(let y=2;y<Q.h;y++)for(let x=0;x<Q.w;x++)F(x,y,1,1,S.floor[(x+y)%2]);
    F(0,0,Q.w,2,Q.type==='house'?Q.b.wall:S.wall);P(0,0,W,4,'rgba(255,255,255,.18)');P(0,2*T-6,W,6,'rgba(0,0,0,.28)');
    P(W/2-22,H2-6,44,6,'#8a6a4a');P(W/2-18,H2,36,10,'#3b2a22');
    const plant=(a,b)=>{P(a*T+9,b*T+14,14,16,'#b5651d');C(a*T+16,b*T+10,12,'#2f9e44');C(a*T+10,b*T+14,7,'#237a33');C(a*T+22,b*T+6,7,'#40c057')};
    const shelf=(a,b,w,h)=>{F(a,b,w,h,'#8a939c');const K=['#e03131','#1971c2','#f08c00','#2f9e44','#ae3ec9','#fab005'];for(let yy=0;yy<h*T-6;yy+=8)for(let xx=3;xx<w*T-5;xx+=6)P(a*T+xx,b*T+yy+3,4,5,K[(xx+yy)/2%6|0])};
    switch(Q.type){
      case'cafe':P(T,10,4*T,44,'#2b2b2b');IN.menu.forEach((s,k)=>TX(s,3*T,20+k*11,'#fff',10));
        F(1,3,6,1,'#6b3f22');P(T,3*T,6*T,6,'#8a5530');P(2*T,3*T-16,26,18,'#c0c0c0');P(2*T+4,3*T-12,18,6,'#333');P(5*T,3*T-8,8,8,'#fff');P(5*T+12,3*T-8,8,8,'#fff');
        for(const[a,b]of[[8,4],[10,6],[2,6],[5,6]]){C(a*T+16,b*T+16,13,'#8a5530');C(a*T+16,b*T+14,4,'#fff');P(a*T-6,b*T+10,8,10,'#5c3a1f');P(a*T+30,b*T+10,8,10,'#5c3a1f')}
        P(8*T,14,3*T,40,'#bfe6ff');P(8*T,14,3*T,5,'#fff');break;
      case'apt':for(let k=0;k<12;k++)P(10+(k%6)*16,14+(k/6|0)*20,14,16,'#b0a090');P(6*T,12,2*T,2*T-12,'#9aa4ad');P(7*T-1,12,2,2*T-12,'#555');TX(IN.lift,7*T,8,'#e03131',10);
        P(3*T,3*T,4*T,2*T,'#c9a0dc');F(1,5,3,1,'#6b5f99');P(T,5*T,3*T,8,'#857ab8');plant(8,2);break;
      case'bank':F(2,3,10,1,'#7d6b4f');P(2*T,3*T,10*T,5,'#d4af37');P(2*T,3*T-24,10*T,24,'rgba(190,230,255,.55)');for(let k=0;k<=10;k++)P((2+k)*T-1,3*T-24,3,24,'#8a7a5a');
        C(11*T,T,26,'#8f9aa5');C(11*T,T,20,'#6c7a86');for(let k=0;k<6;k++){const a=k/6*Math.PI*2;P(11*T+Math.cos(a)*12-2,T+Math.sin(a)*12-2,4,4,'#d4af37')}TX(IN.vault,11*T,2*T-10,'#1d2433',10);
        for(const a of[5,9]){P(a*T+14,6*T,4,20,'#d4af37')}P(5*T+16,6*T+4,4*T,3,'#c0392b');plant(12,2);plant(1,2);break;
      case'news':F(4,2,2,1,'#6b4a2b');F(0,2,1,1,'#6b4a2b');{const K=['#e03131','#1971c2','#f08c00','#2f9e44'];for(let k=0;k<6;k++)P(4*T+4+(k%3)*20,2*T+4+(k/3|0)*14,16,12,K[k%4]);for(let k=0;k<2;k++)P(4,2*T+4+k*14,24,12,K[k+1])}
        for(let k=0;k<3;k++)P(T+k*44,12,34,40,['#ffe066','#74c0fc','#ff8787'][k]);break;
      case'ice':F(1,3,6,1,'#d0e8f0');P(T,3*T,6*T,5,'#fff');{const K=['#ffc9c9','#ffe066','#b2f2bb','#d0bfff','#a5d8ff','#ffd8a8'];for(let k=0;k<6;k++)P(T+6+k*T,3*T+10,22,14,K[k])}
        for(let k=0;k<3;k++){const a=2*T+k*2*T;g.fillStyle='#e0a55a';g.beginPath();g.moveTo(ox+a-8,oy+30);g.lineTo(ox+a+8,oy+30);g.lineTo(ox+a,oy+52);g.fill();C(a,26,10,['#ff9ec7','#ffe066','#b2f2bb'][k])}
        for(const a of[2,4,6])C(a*T+16,5.5*T,9,'#e0607e');break;
      case'mart':shelf(1,5,1,3);shelf(4,5,1,3);P(0,8,Q.w*T,2*T-14,'#cfe9f5');for(let k=0;k<Q.w*4;k++)P(6+k*8,16+(k%2)*14,5,12,['#e03131','#1971c2','#fab005','#2f9e44'][k%4]);
        F(7,3,3,1,'#495057');P(8*T,3*T-14,20,16,'#222');P(8*T+4,3*T-10,12,6,'#51cf66');break;
      case'clothes':for(const a of[1,6]){F(a,4,3,.25,'#555');for(let k=0;k<6;k++)P(a*T+4+k*15,4*T+6,12,24,['#e64980','#4263eb','#fab005','#12b886','#fff','#212529'][k])}
        C(T+16,2*T+6,6,'#f1e3d3');P(T+8,2*T+12,16,18,'#ae3ec9');F(8,2,2,1,'#7048e8');for(let k=0;k<4;k++)P(8*T+k*16,2*T,2,T,'#5f3dc4');P(4*T,10,2*T,2*T-16,'#d0ebff');P(4*T,10,2*T,4,'#fff');break;
      case'gym':for(const a of[1,3,5]){F(a,2,1,2,'#2b2b2b');P(a*T+6,2*T+10,20,40,'#495057');P(a*T+4,2*T-2,24,10,'#868e96')}F(8,2,2,1,'#555');for(let k=0;k<4;k++){P(8*T+6+k*14,2*T+8,10,6,'#111');P(8*T+4+k*14,2*T+6,4,10,'#888')}
        F(6,5,2,1,'#c0392b');P(6*T,5*T+12,2*T,6,'#922b21');P(T,10,7*T,2*T-16,'#c5f6fa');P(T,10,7*T,4,'#fff');break;
      case'house':P(T,12,2*T,2*T-20,'#bfe6ff');P(T,12,2*T,4,'#fff');P(2*T-1,12,2,2*T-20,'#fff');P(2*T,3*T+4,4*T,2*T,'#d9480f');P(2*T+6,3*T+10,4*T-12,2*T-12,'#f08c00');
        F(1,4,3,1,'#5f7f9a');P(T,4*T,3*T,8,'#74a0c4');F(5,2,2,1,'#6b4a2b');P(5*T+6,2*T-24,2*T-12,26,'#111');P(5*T+10,2*T-20,2*T-20,18,'#364fc7');F(5,5,1,1,'#8a5530');plant(7,2);
        if(Q.void){const vx=(Math.ceil(Q.w/2)+1)*T;P(vx,2*T,W-vx,H2-2*T,'#05070b');g.strokeStyle='rgba(47,111,228,.55)';g.lineWidth=1;for(let xx=vx;xx<=W;xx+=16){g.beginPath();g.moveTo(ox+xx+.5,oy+2*T);g.lineTo(ox+xx+.5,oy+H2);g.stroke()}for(let yy=2*T;yy<=H2;yy+=16){g.beginPath();g.moveTo(ox+vx,oy+yy+.5);g.lineTo(ox+W,oy+yy+.5);g.stroke()}
          TX(IN.void,(vx+W)/2,H2/2+T,'#74c0fc',10);P(vx,0,W-vx,2*T,'#05070b');}
        break;
      case'gasshop':shelf(1,4,1,2);shelf(3,4,1,2);F(5,3,2,1,'#495057');P(5*T+8,3*T-12,18,14,'#222');P(0,8,Q.w*T,2*T-14,'#cfe9f5');for(let k=0;k<Q.w*4;k++)P(6+k*8,18,5,12,['#e03131','#1971c2','#fab005'][k%3]);TX(IN.h24,6*T,10,'#d9433b',11);break;
      case'arcade':for(let y=2;y<Q.h;y+=2)P(0,y*T+30,W,2,'rgba(255,79,216,.35)');for(const[a,b,w,h]of S.sol){if(w===1&&h===2){P(a*T+2,b*T-10,T-4,2*T+8,'#ffd43b');P(a*T+6,b*T-6,T-12,T,'rgba(190,230,255,.7)');C(a*T+12,b*T+14,4,'#e64980');C(a*T+20,b*T+18,4,'#4dabf7');continue}P(a*T+3,b*T-14,T-6,T+12,'#2a2a3a');P(a*T+3,b*T-14,T-6,4,'#ff4fd8');P(a*T+8,b*T+14,4,4,'#e03131');P(a*T+18,b*T+14,4,4,'#51cf66')}break;
      case'court':{const ST=[['早餐','#fab005'],['便當','#e8590c'],['麵攤','#1971c2'],['便利商店','#2f9e44'],['飲料','#7048e8']];
        ST.forEach(([n,c],k)=>{const sx=k*3;P(sx*T+2,1,60,13,'#1d2433');TX(n,sx*T+32,7.5,'#ffd43b',9);for(let i=0;i<4;i++)P(sx*T+i*16,15,16,10,i%2?'#fff':c);P(sx*T,2*T,2*T,T,'#adb5bd');P(sx*T,2*T,2*T,5,'#e9ecef');for(let i=0;i<3;i++)P(sx*T+6+i*18,2*T+8,14,8,'#fff')});
        for(const[a,b]of[[2,5],[6,5],[10,5],[3,7],[9,7]]){F(a,b,2,1,'#c9a27a');P(a*T,b*T,2*T,4,'#e9d8b6');C(a*T+8,b*T+40,6,'#495057');C(a*T+56,b*T+40,6,'#495057')}
        break}
      case'hotel':F(5,3,4,1,'#6b4a2b');P(5*T,3*T,4*T,5,'#d4af37');C(7*T,3*T-4,5,'#d4af37');for(const a of[1,11]){F(a,6,2,1,'#5c3a1f');P(a*T,6*T,2*T,8,'#7a4a2a')}plant(1,2);plant(12,2);
        P(9.5*T,10,2*T,2*T-10,'#adb5bd');P(10.5*T-1,10,2,2*T-10,'#495057');TX(IN.elev,10.5*T,6,'#e03131',9);P(3*T,4.5*T,8*T,3*T,'rgba(212,175,55,.18)');break;
    }
    innerDetail(Q,g,ox,oy,W,H2,F,P,C,TX);
  }
}
renderInner();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(renderInner);
function drawRoomAnim(t){othAnim(t);drawRoomAnim0(t)}
function othAnim(t){const Q=OTH_Q,ox=Q.x0*T,oy=Q.y0*T,X=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(ox+a,oy+b,w,h)};
  for(let k=0;k<6;k++){const x=1.6*T+k*1.5*T;for(let j=0;j<4;j++)X(x+4,14+((t*30+j*7+k*11)%24),1.4*T-8,1,'rgba(160,210,255,.25)')}
  const gl=.55+Math.sin(t*2)*.2;ctx.globalAlpha=gl*.45;X(11.1*T,4,2.1*T,64,'#fff');ctx.globalAlpha=gl;X(11.5*T,10,1.3*T,52,'#f8f9fa');ctx.globalAlpha=1;
  for(let i=0;i<6;i++)X(11.5*T+((t*9+i*5)%40),64+((t*13+i*3)%14),1.5,1.5,'rgba(255,255,255,.7)');
  if(RC&&RC.broken&&RC.broken.class){X(13.7*T,4*T,.3*T,2.4*T,'#d3f9d8');for(let i=0;i<5;i++)X(13.4*T-i*5,4.2*T+i*14,4,2,'rgba(211,249,216,.4)')}}
function drawRoomAnim0(t){const Q=ROOMS.find(q=>q.type==='arcade');if(!Q)return;const ox=Q.x0*T,oy=Q.y0*T;for(const[a,b,w,h]of Q.S.sol){if(w===1&&h===2)continue;ctx.fillStyle=`hsl(${(t*120+a*40+b*70)%360} 90% 60%)`;ctx.fillRect(ox+a*T+7,oy+b*T-9,T-14,14);ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(ox+a*T+7+((t*30+a*7)%14),oy+b*T-5,3,3)}}
const doorOf=b=>({x:(b.x+b.w/2)*T,y:(b.y+b.h)*T});
let fade=0;
function enterRoom(Q){me.room=Q.i;me.x=Q.doorX;me.y=Q.exitY-24;me.d=3;target=null;pressing=false;camInit=false;fade=1;SFX.door();closeMenus&&closeMenus()}
function exitRoom(){const Q=ROOMS[me.room],d=doorOf(Q.b);me.room=-1;me.x=d.x;me.y=d.y+18;me.d=0;target=null;pressing=false;camInit=false;fade=1;SFX.door()}
const STALLS=[{x:1,n:'早餐攤'},{x:4,n:'便當'},{x:7,n:'麵攤'},{x:10,n:'便利商店'},{x:13,n:'飲料'}];
// ---------- 破解：走進海裡 ----------
const SEA_Y=42*T,SEA_MAX=MH*T-6;let seaT=0,seaPush=false,seaDone=0,seaMsg=0;
function seaTick(dt,now){
  if(!inWorld||me.esc||me.room>=0||sceneOpen||me.ko){seaT=Math.max(0,seaT-dt);seaPush=false;return}
  if(me.y>SEA_Y+6&&seaPush){seaT+=dt;if(Math.random()<dt*3)SFX.rub()}else seaT=Math.max(0,seaT-dt*.6);
  seaPush=false;
  if(seaT>1.2&&!seaMsg){seaMsg=1;RCX.toast('……','腳下的海水，好像有點不太對勁。')}
  if(seaT>=5&&!seaDone){seaDone=1;RC.broken.sea=true;RCX.save();SFX.glitch();shake=.6;setTimeout(()=>{seaT=0;seaDone=0;seaMsg=0;toOther();RCX.toast('海的另一邊','你一直往前走，海面裂開了。')},1400)}
}
function seaFx(x0,y0,w,h){if(seaT<=0||!inWorld||me.room>=0||sceneOpen)return;const k=Math.min(1,seaT/5);
  for(let i=0;i<140*k;i++){const s=2+Math.random()*5;ctx.fillStyle=Math.random()<.5?`rgba(255,255,255,${.55*k})`:`rgba(47,111,228,${.65*k})`;ctx.fillRect(x0+Math.random()*w,y0+Math.random()*h,s,s)}
  if(k>.4)for(let i=0;i<5;i++){ctx.fillStyle=`rgba(116,192,252,${.35*k})`;ctx.fillRect(x0,y0+Math.random()*h,w,2+Math.random()*7)}}
// Interior rooms (including THE OTHER SIDE) use high off-map Y coordinates.
 // Only draw seawater inside the actual outdoor shoreline, never in rooms.
const outdoorSeaBand=y=>Number.isFinite(y)&&y>SEA_Y+2&&y<=SEA_MAX;
function wade(x,y){if(!outdoorSeaBand(y))return;const d=Math.min(1,(y-SEA_Y)/40),h=8+d*14,w=Math.sin(performance.now()/200+x)*2;ctx.fillStyle='rgba(58,163,217,.9)';ctx.fillRect(Math.round(x-11),Math.round(y-h),22,h+3);ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(Math.round(x-12+w),Math.round(y-h),24,1.5)}
function seaSign(E,inV){const x=34*T,y=41.55*T;if(inV(x,y))E.push({y,draw:()=>{ctx.fillStyle='#8a6a4a';ctx.fillRect(x-1,y-26,3,26);ctx.font='700 10px "Noto Sans TC",sans-serif';const sgT=tr('海水不在路線上，請勿下水'),tw=Math.ceil(ctx.measureText(sgT).width)+16;ctx.fillStyle='#fffdf7';ctx.fillRect(x-tw/2,y-44,tw,20);ctx.strokeStyle='#e03131';ctx.lineWidth=2;ctx.strokeRect(x-tw/2+1,y-43,tw-2,18);ctx.fillStyle='#e03131';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(sgT,x,y-33.5)}})}
// ---------- 破解：跟著不照路線走的白鴿 ----------
const GP={H:[33.5*T,26*T],W:[[33.5,26],[39,26],[39,17],[28,17],[28,26],[33.5,26]].map(([a,b])=>[a*T,b*T]),sp:38,peck:6};
let gpL=0;for(let i=1;i<GP.W.length;i++)gpL+=Math.hypot(GP.W[i][0]-GP.W[i-1][0],GP.W[i][1]-GP.W[i-1][1]);
const GP_WT=gpL/GP.sp,GP_CYC=GP_WT+GP.peck;
function gpAt(t){const c=Math.floor(t/GP_CYC),u=t-c*GP_CYC;if(u>=GP_WT)return{x:GP.H[0],y:GP.H[1],z:0,face:1,peck:Math.floor(u*4)%2,fly:0,ph:'peck',c,u:u-GP_WT};
  let d=u*GP.sp;for(let i=1;i<GP.W.length;i++){const[a,b]=GP.W[i-1],[c2,e]=GP.W[i],l=Math.hypot(c2-a,e-b);if(d<=l){const k=d/l;return{x:a+(c2-a)*k,y:b+(e-b)*k,z:Math.abs(Math.sin(u*14))*1.5,face:c2>a?1:c2<a?-1:1,peck:0,fly:0,ph:'walk',c,u}}d-=l}
  return{x:GP.H[0],y:GP.H[1],z:0,face:1,peck:0,fly:0,ph:'walk',c,u}}
// 跟隨規則：任何時候開始都可以；累積跟緊 20 秒（中途離開超過 3 秒才會歸零），白鴿下一次停下來就會啄出洞
const GP_NEED=20;let gpF={acc:0,lost:0,lt:0,msg:0},gpHole=0;
function gpTick(t,now,dt){const p=gpAt(t);
  if(gpHole&&now-gpHole>60)gpHole=0;
  const dd=gpF.lt?Math.min(.5,now-gpF.lt):0;gpF.lt=now;
  if(!inWorld||me.esc||me.room>=0||sceneOpen)return;
  const d=Math.hypot(me.x-p.x,me.y-p.y);
  if(!gpHole){if(d<150){gpF.acc=Math.min(GP_NEED+5,gpF.acc+dd);gpF.lost=0}else{gpF.lost+=dd;if(gpF.lost>3){gpF.acc=0;gpF.msg=0}}
    if(gpF.acc>6&&!gpF.msg){gpF.msg=1;RCX.toast('……','這隻白鴿好像知道你在跟著牠。繼續跟緊。')}
    if(gpF.acc>=GP_NEED&&gpF.msg<2){gpF.msg=2;RCX.toast('……','白鴿好像要停下來了。')}
    if(p.ph==='peck'&&gpF.acc>=GP_NEED&&d<170){gpHole=now;gpF.acc=0;SFX.peck(1);setTimeout(()=>SFX.peck(1),250);RCX.toast('啄、啄、啄','白鴿停下來，對著地面一直啄……地上出現了一個洞。')}}
  if(gpHole&&now-gpHole>2&&Math.hypot(me.x-GP.H[0],me.y-(GP.H[1]+14))<28){gpHole=0;gpF.acc=0;gpF.msg=0;RC.broken.pigeon=true;RCX.save();SFX.warp();toOther();RCX.toast('洞的另一邊','你跟著白鴿，走進了牠啄出來的洞。')}
}
function gpEnts(E,t,inV,nowS){const p=gpAt(t);
  if(inV(p.x,p.y))E.push({y:p.y,draw:()=>{drawPig(p,'#eef0f6',nowS,false);if(gpF.acc>0&&!gpHole){const k=Math.min(1,gpF.acc/GP_NEED);for(let i=0;i<10;i++){ctx.fillStyle=i<k*10?'#74c0fc':'rgba(255,255,255,.35)';ctx.fillRect(Math.round(p.x-15+i*3),Math.round(p.y-24-p.z),2,2)}}if(Math.floor(t*1.3)%4===0){ctx.fillStyle='rgba(116,192,252,.85)';ctx.fillRect(Math.round(p.x-4+(t*37)%8),Math.round(p.y-15),2,2)}}});
  const hx=GP.H[0],hy=GP.H[1]+14,op=gpHole?Math.min(1,(nowS-gpHole)/2.5):0,cr=p.ph==='peck'?Math.min(1,p.u/GP.peck):0;
  if((op||cr)&&inV(hx,hy))E.push({y:hy-24,draw:()=>{
    if(op){if(op>=1){ctx.font='700 11px "Noto Sans TC",sans-serif';const lb=tr('▼ 走進洞裡'),w=ctx.measureText(lb).width+14;ctx.fillStyle='rgba(29,36,51,.88)';ctx.fillRect(Math.round(hx-w/2),Math.round(hy+10),w,18);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lb,hx,hy+19)}ctx.fillStyle='#05070b';ctx.beginPath();ctx.ellipse(hx,hy,16*op,7*op,0,0,7);ctx.fill();ctx.strokeStyle=`rgba(116,192,252,${.7*op})`;ctx.lineWidth=1.5;ctx.stroke();for(let i=0;i<8*op;i++){ctx.fillStyle='rgba(116,192,252,.8)';ctx.fillRect(hx-12+Math.random()*24,hy-4+Math.random()*7,2,1)}}
    else{ctx.strokeStyle='rgba(60,50,40,.75)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx-7*cr,hy+2*cr);ctx.moveTo(hx,hy);ctx.lineTo(hx+6*cr,hy-2*cr);ctx.moveTo(hx,hy);ctx.lineTo(hx+2*cr,hy+4*cr);ctx.stroke()}}});
}
let othCd=0;
function toOther(){const Q=OTH_Q;me.room=Q.i;me.x=(Q.x0+7)*T;me.y=(Q.y0+7)*T;me.d=3;target=null;pressing=false;camInit=false;fade=1;RC.oth=1;RCX.save();SFX.door()}
function othCheck(vx,vy){const Q=OTH_Q,now=performance.now();if(now<othCd||!$('rmod').hidden)return true;const lx=me.x/T-Q.x0,ly=me.y/T-Q.y0;
  if(vy<0&&ly<2.75){othCd=now+1200;if(lx>11.2&&lx<13){RCX.othExit();return true}if(lx>1.4&&lx<10.6){RCX.openScene('mons');return true}if(lx<1.4){RCX.modal('<div class="book"><p>一張只畫了一半的城市地圖。另一半是空白的。</p></div>');return true}return false}
  if(vx<0&&lx<.6&&ly>3.6&&ly<6.4){othCd=now+1200;me.room=-1;me.x=FX*T;me.y=(FY+4.5)*T;me.d=0;camInit=false;fade=1;RC.oth=0;RCX.save();SFX.door();RCX.toast('……','你回到了城市。一切跟剛才一模一樣。');return true}
  if(vx>0&&lx>13.4&&ly>3.6&&ly<6.4&&RC.broken&&RC.broken.class){othCd=now+1200;RCX.openScene('campus');return true}
  return false}
function doorCheck(vx,vy){
  if(me.room===OTH_Q.i)return othCheck(vx,vy);
  if(me.room>=0){const Q=ROOMS[me.room];if(Q.type==='court'&&vy<0)for(let k=0;k<STALLS.length;k++){const st=STALLS[k];if(Math.abs(me.x-(Q.x0+st.x)*T)<22&&me.y<(Q.y0+3.7)*T){RCX.openScene(k===0?'bfast':k===3?'store':'stall',{k});return true}}if(vy>0&&Math.abs(me.x-Q.doorX)<20&&me.y>Q.exitY-16){exitRoom();return true}return false}
  if(vy<0)for(const Q of ROOMS){const d=doorOf(Q.b);if(Math.abs(me.x-d.x)<18&&me.y>=d.y&&me.y<d.y+16){if(SCN_BY_BLD[Q.i]){RCX.enterBld(Q.i);return true}enterRoom(Q);return true}}
  return false;
}
function drawDoorTags(){
  if(!inWorld||me.esc)return;const tag=(x,y,s)=>{s=tr(s);ctx.font=matchMedia('(pointer:coarse)').matches?'700 14px "Noto Sans TC",sans-serif':'700 11px "Noto Sans TC",sans-serif';const w=ctx.measureText(s).width+14;ctx.fillStyle='rgba(29,36,51,.88)';ctx.fillRect(Math.round(x-w/2),Math.round(y-10),w,18);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,Math.round(x),Math.round(y))};
  if(me.room>=0){const Q=ROOMS[me.room];if(Q.oth)return;if(Math.abs(me.x-Q.doorX)<60&&me.y>Q.exitY-70)tag(Q.doorX,Q.exitY+22,'▼ '+IN.exit);if(Q.type==='court')for(const st of STALLS){const sx=(Q.x0+st.x)*T;if(Math.abs(me.x-sx)<40&&me.y<(Q.y0+5)*T)tag(sx,(Q.y0+3)*T+20,'▲ '+st.n)}return}
  for(const Q of ROOMS){const d=doorOf(Q.b);if(Math.hypot(me.x-d.x,me.y-d.y)<(matchMedia('(pointer:coarse)').matches?96:64))tag(d.x,d.y-40,'▲ '+IN.enter)}
}
function gasProps(E,inV){
  for(const px of[50.9,52.9]){const X=px*T,Y=16*T;if(inV(X,Y))E.push({y:Y+14,draw:()=>{const R=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.fillRect(a,b,c,d)};R(X-9,Y-12,18,26,'#d9433b');R(X-6,Y-8,12,8,'#bfe6ff');R(X-6,Y+3,12,3,'#ffd43b');R(X+9,Y-2,3,12,'#222');R(X-9,Y-12,18,3,'#a8322b')}})}
  const sx=48.35*T,sy=19.7*T;if(inV(sx,sy))E.push({y:sy,draw:()=>{const R=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.fillRect(a,b,c,d)};
    ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(sx,sy,7,3,0,0,7);ctx.fill();
    R(sx-2,sy-56,4,56,'#55606b');R(sx-26,sy-92,54,40,'#1d2433');R(sx-26,sy-92,54,8,'#d9433b');
    ctx.font='700 9px monospace';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#ffd43b';['92  30.5','95  32.0','98  34.0'].forEach((s,i)=>ctx.fillText(s,sx-22,sy-77+i*10))}});
}
function drawCanopy(){const x0=49.4*T,x1=55.2*T,y0=15*T,y1=18.6*T,hg=30,under=me.room<0&&me.x>x0-8&&me.x<x1+8&&me.y>y0-20&&me.y<y1+hg;
  ctx.fillStyle='#8a939c';for(const[px,py]of[[x0+6,y1],[x1-10,y1]])ctx.fillRect(px,py-hg,4,hg);
  ctx.globalAlpha=under?.3:.93;ctx.fillStyle='#f4f4f4';ctx.fillRect(x0,y0-hg,x1-x0,y1-y0);ctx.fillStyle='#d9433b';ctx.fillRect(x0,y1-hg-10,x1-x0,10);ctx.fillRect(x0,y0-hg,x1-x0,4);ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(x0,y0-hg+4,x1-x0,6);ctx.globalAlpha=1}

/* ---------- 車流、行人與紅綠燈（共同時鐘 + 固定步長模擬，所有人看到一樣的城市） ---------- */
const DT=.05,EP=24000,CYC=24,LL=WW+160;
const CC=['#e74c3c','#3498db','#f1c40f','#ecf0f1','#9b59b6','#1abc9c','#e67e22','#34495e'];
const LN=[{y:11.5*T,dir:-1,r:0},{y:12.5*T,dir:1,r:0},{y:31.5*T,dir:-1,r:1},{y:32.5*T,dir:1,r:1}];
const INT=[{c:21,r:0,ph:0},{c:45,r:0,ph:6},{c:21,r:1,ph:3},{c:45,r:1,ph:9}];
const phase=(I,t)=>((t+I.ph)%CYC+CYC)%CYC;
function light(I,t){const p=phase(I,t);return p<12?'g':p<15?'y':'r'}
function walkSig(I,t){const p=phase(I,t);return p>=15.5&&p<23.5}  // 穿越東西向馬路的行人號誌
function vWalk(I,t){const p=phase(I,t);return p>=.5&&p<10.5}      // 穿越南北向馬路的行人號誌
const laneQ=(L,x)=>L.dir>0?x+80:WW+80-x;
for(const L of LN){
  L.ints=INT.filter(I=>I.r===L.r).map(I=>{
    const zs=[[(I.c-1)*T,I.c*T],[(I.c+2)*T,(I.c+3)*T]].map(([a,b])=>{const qa=laneQ(L,a),qb=laneQ(L,b);return{a:Math.min(qa,qb),xa:a,xb:b}}).sort((u,v)=>u.a-v.a);
    return{I,z1:zs[0],z2:zs[1]};
  });
}
function pointAt(P,dist){let sg=P.seg[P.seg.length-1];for(const s of P.seg)if(dist<=s.s+s.l){sg=s;break}const k=dist-sg.s;return{x:sg.a+sg.dx*k,y:sg.b+sg.dy*k,sg}}
// 找出每條路線上「要過馬路」的路段
for(const P of PATHS){
  P.cross=[];let st=-1;
  for(let d=0;;d+=2){
    const dd=Math.min(d,P.L),q=pointAt(P,dd),road=kind(Math.floor(q.x/T),Math.floor(q.y/T))==='r';
    if(road&&st<0)st=dd;
    if(st>=0&&(!road||dd>=P.L)){
      const end=road?dd:dd-2,m=pointAt(P,(st+end)/2),tx=Math.floor(m.x/T),ty=Math.floor(m.y/T),h=[11,12,31,32].includes(ty),r=h?(ty<20?0:1):(ty<22?0:1),c=Math.abs(tx-21)<Math.abs(tx-45)?21:45;
      P.cross.push({a:st,b:end,h,I:INT.find(I=>I.c===c&&I.r===r)});st=-1;
    }
    if(dd>=P.L)break;
  }
}
const canCross=(c,t)=>c.h?walkSig(c.I,t):vWalk(c.I,t);
const CARS=[];
for(let i=0;i<8;i++)CARS.push({i,L:LN[i%4],c:CC[i],s:115+(i*37)%60,p0:(i>>2)*LL/2+(i%4)*97,p:0,v:0});
// 加油站：往東的車道偶爾有車開進去加油
const SPATH=[[48.5,12.5],[49.6,14.3],[50.2,17.5],[51.9,17.5],[54.6,17.5],[55.6,14.3],[56.6,12.5]].map(([a,b])=>[a*T,b*T]);
const SSEG=[];let SL=0;for(let i=1;i<SPATH.length;i++){const[a,b]=SPATH[i-1],[c,d]=SPATH[i],l=Math.hypot(c-a,d-b);SSEG.push({a,b,dx:(c-a)/l,dy:(d-b)/l,l,s:SL});SL+=l}
const SSTOP=SSEG[3].s,SENTRY=48.5*T+80,SEXIT=56.6*T;
function spAt(d){let sg=SSEG[SSEG.length-1];for(const s of SSEG)if(d<=s.s+s.l){sg=s;break}const k=Math.min(d-sg.s,sg.l);return{x:sg.a+sg.dx*k,y:sg.b+sg.dy*k,ang:Math.atan2(sg.dy,sg.dx)}}
const visitFor=(c,lap)=>c.L===LN[1]&&hs(c.i*31+lap,9)<.6;
function stStep(c){
  if(c.wait>0){c.wait-=DT;c.v=0;if(c.wait<=0)c.wait=-2;return}
  if(c.sd<SSTOP){c.v=Math.min(60,Math.sqrt(2*300*(SSTOP-c.sd))+6);c.sd=Math.min(SSTOP,c.sd+c.v*DT);if(c.sd>=SSTOP){c.wait=6;c.v=0}return}
  if(c.sd<SL-1){c.v=Math.min(60,c.v+80*DT);c.sd=Math.min(SL-1,c.sd+c.v*DT);return}
  for(const o of CARS)if(o!==c&&!o.mode&&o.L===c.L){const x=o.p-80;if(x>SEXIT-170&&x<SEXIT+70){c.v=0;return}}
  c.mode=null;c.p=laneQ(c.L,SEXIT);c.v=40;
}
// NPC 被車撞（在共同模擬裡判定，所以大家看到同一場車禍）
function koAnim(u,k){
  const D=60+k.v*.5,fl=.9,e=Math.min(1,u/fl),ee=1-(1-e)*(1-e),bx=k.bx||0,by=k.by||0;
  let dx=bx+k.dir*D*ee,dy=by+k.side*28*ee,z=0,rot=0,daze=0;
  if(u<fl){z=Math.sin(e*Math.PI)*(40+k.v*.15);rot=k.dir*e*Math.PI*3.5}
  else if(u<fl+.25){z=Math.sin((u-fl)/.25*Math.PI)*8;rot=k.dir*Math.PI/2}
  else if(u<3.2){rot=k.dir*Math.PI/2;daze=1}
  else if(u<3.6)rot=k.dir*Math.PI/2*(1-(u-3.2)/.4);
  else{const L=Math.hypot(dx,dy)||1,rem=L-(u-3.6)*45;if(rem<=0)return null;return{dx:dx*rem/L,dy:dy*rem/L,z:0,rot:0,daze:0,back:1}}
  return{dx,dy,z,rot,daze,back:0};
}
const koTotal=k=>3.6+Math.hypot(Math.abs(k.bx||0)+60+k.v*.5,Math.abs(k.by||0)+28)/45+.1;
const XN=NPC.filter(n=>n.path&&n.path.cross.some(c=>c.h));
let simK=-1,simE=-1;const npcRoad=[];
function simReset(e){
  simE=e;simK=e*EP;
  for(const c of CARS){c.p=c.p0%LL;c.v=c.s;c.mode=null;c.lap=0;c.visit=visitFor(c,0);c.sd=0;c.wait=-1}
  for(const n of NPC){n.ko=null;n.rk=false;n.inC=null}
  for(const n of NPC){if(!n.path)continue;const P=n.path;n.dist=(n.off*n.s)%P.L;n.dir=P.loop||(n.off|0)%2===0?1:-1;n.wait=0;n.m=1;n.w=0}
}
function npcStep(n,t){
  const P=n.path;if(n.ko){if(t-n.ko.t0>koTotal(n.ko))n.ko=null;else{n.m=0;return}}
  if(n.wait>0){n.wait-=DT;n.m=0;return}
  let nd=n.dist+n.dir*n.s*DT;
  for(const c of P.cross){
    if(canCross(c,t)||hs(n.i*53+(c.a|0),Math.floor(t/45))<.3)continue; // 少數 NPC 偶爾闖紅燈
    if(n.dir>0&&n.dist<=c.a-3+1e-6&&nd>c.a-3)nd=c.a-3;
    if(n.dir<0&&n.dist>=c.b+3-1e-6&&nd<c.b+3)nd=c.b+3;
  }
  if(P.loop)nd=(nd%P.L+P.L)%P.L;
  else if(nd>=P.L){nd=P.L;n.wait=n.pause;n.dir=-1}
  else if(nd<=0){nd=0;n.wait=n.pause;n.dir=1}
  let inC=null;for(const c of P.cross)if(nd>c.a&&nd<c.b)inC=c;if(inC&&inC!==n.inC)n.rk=!canCross(inC,t);if(!inC)n.rk=false;n.inC=inC;
  const mv=Math.abs(nd-n.dist);n.m=mv>.01?1:0;if(mv<50)n.w+=mv;n.dist=nd;
}
function zoneBusy(L,z){for(const q of npcRoad)if(q.r===L.r&&q.x>=z.xa-4&&q.x<=z.xb+4)return true;return false}
function simStep(t){
  for(const n of NPC)if(n.path)npcStep(n,t);
  npcRoad.length=0;
  for(const n of XN){if(n.rk||n.ko)continue;const q=pointAt(n.path,n.dist),r=q.y>10.7*T&&q.y<13.3*T?0:q.y>30.7*T&&q.y<33.3*T?1:-1;if(r>=0)npcRoad.push({x:q.x,r})}
  for(const c of CARS){
    if(c.mode==='st'){stStep(c);continue}
    const L=c.L,fp=c.p+29;let lim=1e9;
    for(const{I,z1,z2}of L.ints){
      if(fp<=z1.a-1&&z1.a-fp<260){const d=z1.a-3-fp,li=light(I,t);if(li==='r'||(li==='y'&&d>c.v*.6)||zoneBusy(L,z1))lim=Math.min(lim,d)}
      if(fp<=z2.a-1&&z2.a-fp<260&&zoneBusy(L,z2))lim=Math.min(lim,z2.a-3-fp);
    }
    for(const o of CARS){if(o===c||o.L!==L||o.mode)continue;const g=((o.p-c.p)%LL+LL)%LL-58-14;if(g<lim)lim=g}
    const tv=lim<=.5?0:Math.min(c.s,Math.sqrt(2*420*lim));
    c.v=tv<c.v?Math.max(tv,c.v-1000*DT):Math.min(tv,c.v+170*DT);
    const op=c.p;let np=c.p+Math.min(c.v*DT,Math.max(0,lim));
    if(c.visit&&op<SENTRY&&np>=SENTRY&&!CARS.some(o=>o.mode)){c.mode='st';c.sd=0;c.wait=-1;c.v=Math.min(c.v,70);c.visit=false;continue}
    if(np>=LL){np-=LL;c.lap++;c.visit=visitFor(c,c.lap)}
    c.p=np;
  }
  // 車子撞到走在馬路上的 NPC
  for(const n of XN){if(n.ko)continue;const q=pointAt(n.path,n.dist);if(!((q.y>10.7*T&&q.y<13.3*T)||(q.y>30.7*T&&q.y<33.3*T)))continue;
    for(const c of CARS){if(c.mode||c.v<25)continue;const x=c.L.dir>0?c.p-80:WW+80-c.p,y=c.L.y;if(Math.abs(q.x-x)<30&&q.y>y-12&&q.y-5<y+12){n.ko={t0:t,dir:c.L.dir,v:c.v,side:q.y<y?-1:1};break}}}
}
function simTo(t){const k=Math.floor(t/DT),e=Math.floor(k/EP);if(e!==simE||k<simK-40)simReset(e);while(simK<k){simStep(simK*DT);simK++}}
function npcNow(n,t){
  if(!n.path)return{x:n.x,y:n.y,d:(n.staff?[0,0,0,1,0,2]:[0,0,1,2,0,3])[(Math.floor(t/2.5)+n.off)%6],m:0,w:0};
  const P=n.path,f=Math.max(0,Math.min(DT,t-simK*DT));let dd=n.dist+(n.m?n.dir*n.s*f:0);
  dd=P.loop?(dd%P.L+P.L)%P.L:Math.max(0,Math.min(P.L,dd));
  const q=pointAt(P,dd);return{x:q.x,y:q.y,d:n.dir>0?dirOf(q.sg.dx,q.sg.dy):dirOf(-q.sg.dx,-q.sg.dy),m:n.m,w:n.w};
}
const CN=[];
function carsNow(t){simTo(t);const f=Math.max(0,Math.min(DT,t-simK*DT));CN.length=0;for(const c of CARS){if(c.mode){const q=spAt(c.sd);CN.push({x:q.x,y:q.y,dir:Math.cos(q.ang)>=0?1:-1,v:c.v,col:c.c,ang:q.ang,st:1});continue}const q=(c.p+c.v*f)%LL,rk=isRk(c);CN.push({x:c.L.dir>0?q-80:WW+80-q,y:c.L.y,dir:c.L.dir,v:c.v,col:rk?'#5b6b3a':c.c,ang:c.L.dir>0?0:Math.PI,rk})}}
function hitCar(x,y){for(const o of CN){const v=Math.abs(Math.sin(o.ang))>.7,hw=v?12:30,hh=v?30:12;if(x+7>o.x-hw&&x-7<o.x+hw&&y>o.y-hh&&y-5<o.y+hh)return o}return null}
const POLES=[];for(const I of INT){const top=I.r?30:10,bot=I.r?33:13;POLES.push({I,x:(I.c-1)*T+6,y:bot*T+26},{I,x:(I.c+3)*T-6,y:top*T+26})}

/* ---------- 玩家、輸入、多人連線 ---------- */
const cv=$('w'),ctx=cv.getContext('2d');
let dpr=1,W=0,H=0,z=1,camX=0,camY=0,camInit=false;
function rs(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr|0;cv.height=H*dpr|0;z=matchMedia('(pointer:coarse)').matches?Math.round(Math.max(1.25,Math.min(2,Math.min(W,H)/280))*4)/4:Math.round(Math.max(1,Math.min(2,Math.min(W,H)/360))*2)/2}
addEventListener('resize',rs);
if(window.visualViewport)window.visualViewport.addEventListener('resize',rs);
rs();

let look=[0,0,0];
try{const s=JSON.parse(localStorage.getItem('fc-look')||'null');if(Array.isArray(s)&&s.length==3&&s[0]>=0&&s[0]<=1&&s[1]>=0&&s[1]<=2&&s[2]>=0&&s[2]<=2)look=s.map(v=>v|0)}catch(e){}
const me={pp:(()=>{try{return Math.min(3,Math.max(0,+localStorage.getItem('realcity-poop')||0))}catch(e){return 0}})(),lk:[...look],x:0,y:0,d:0,m:0,walk:0,hurt:0,hurtT:0,fe:0,feT:0,anger:0,angerT:0,em:0,es:0,emT:0,ph:-1,ps:0,phT:0,pu:null,shove:null,room:-1};
const PROJECTOR=new URLSearchParams(location.search).get('view')==='observer';
let projectorPreview=false;
let inWorld=false,creatorOpen=true,target=null,stuck=0,pressing=false;
const keys=new Set();
const KM={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};
addEventListener('keydown',e=>{if(creatorOpen||sceneOpen||!$('rmod').hidden)return;if(KM[e.code]){keys.add(e.code);e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>{keys.clear();pressing=false;target=null});
const toWorld=e=>({x:e.clientX/z+camX,y:e.clientY/z+camY});
cv.addEventListener('pointerdown',e=>{if(creatorOpen||!inWorld)return;pressing=true;target=toWorld(e);stuck=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(pressing)target=toWorld(e)});
const up=()=>{pressing=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{up();target=null});cv.addEventListener('lostpointercapture',up);

function spawn(){for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,r=(4.2+Math.random()*.6)*T,x=FX*T+Math.cos(a)*r,y=FY*T+Math.sin(a)*r;if(canStand(x,y)){me.x=x;me.y=y;return}}me.x=33.5*T;me.y=29*T}

let room=null,connected=false,myKey=null;const R=new Map();
const validP=s=>s&&Array.isArray(s.lk)&&s.lk.length===3&&[1,2,2].every((mx,i)=>Number.isInteger(s.lk[i])&&s.lk[i]>=0&&s.lk[i]<=mx)&&Number.isFinite(s.x)&&Number.isFinite(s.y)&&s.x>=0&&s.x<=WW&&s.y>=0&&s.y<=WH2&&[0,1,2,3].includes(s.d)&&(s.z==null||(Number.isFinite(s.z)&&s.z>=0&&s.z<=800))&&(s.r==null||(Number.isFinite(s.r)&&Math.abs(s.r)<200))&&(s.h==null||(Number.isInteger(s.h)&&s.h>=0&&s.h<=3))&&(s.fe==null||(Number.isInteger(s.fe)&&s.fe>=0&&s.fe<=3));
function onPeers(ch){
  const seen=new Set();
  for(const p of ch.peers){
    if(p.sameTab)myKey=p.peer;if(p.sameTab||p.kind!=='viewer')continue;const s=p.presence;if(!validP(s))continue;
    seen.add(p.peer);let r=R.get(p.peer);
    if(!r){r={x:s.x,y:s.y,walk:0,m:0,z:0,rot:0,id:p.peer,fresh:1};R.set(p.peer,r)}
    r.tx=s.x;r.ty=s.y;r.d=s.d;r.lk=[s.lk[0],s.lk[1],s.lk[2]];r.tz=s.z||0;r.trot=s.r||0;r.k=s.k?1:0;r.h=s.h|0;r.fe=s.fe|0;r.pa=s.pa?1:0;r.pp=Number.isInteger(s.pp)&&s.pp>=0&&s.pp<=3?s.pp:0;r.esc=s.esc?1:0;r.sc=typeof s.sc==='string'?s.sc.slice(0,12):'';r.st=Number.isInteger(s.st)?s.st:0;remoteExtra(r,s);
  }
  for(const k of[...R.keys()])if(!seen.has(k))R.delete(k);
  hud();
}
function hud(){
  const n=R.size+(inWorld&&!PROJECTOR?1:0);
  $('dot').classList.toggle('on',connected);
  let lf=me.esc&&inWorld&&!PROJECTOR?1:0;for(const r of R.values())if(r.esc)lf++;
  const net=window.REAL_CITY_FIREBASE_STATE,departed=typeof escCount==='function'?escCount():lf;
  const full=net?.error?'連線異常 · 可單人遊玩':room?(connected?`線上 ${n} / ${CAP}（城市 ${n-lf}・累計離開 ${departed}）`:'連線中…'):'單人模式';
  const phone=matchMedia('(pointer:coarse)').matches;
  $('cnt').textContent=phone?(net?.error?'離線':room?(connected?`線上 ${n}`:'連線中'):'單人'):full;
  $('cnt').setAttribute('aria-label',full);$('cnt').title=full;
  if(creatorOpen&&!$('msg').dataset.err)$('msg').textContent=net?.error?'Firebase: '+net.error:room&&connected?`城裡現在有 ${R.size} 位玩家`:(room?'正在連線到 REAL CITY…':'單人遊玩模式');
}
(async()=>{
  try{room=window.REAL_CITY_ROOM_BRIDGE?.use?await window.REAL_CITY_ROOM_BRIDGE.use('room'):null}catch(e){console.warn('REAL CITY Firebase:',e);room=null}
  if(!room){hud();return}
  room.onConnection(c=>{connected=c;hud()},()=>{connected=false;hud()});
  room.onPeers(onPeers,()=>{});
  hud();
})();
let lastKey='',lastSent=0;
function sendPresence(now){
  if(PROJECTOR||!room||!inWorld||now-lastSent<200)return;
  const p={lk:me.lk,x:Math.round(me.x),y:Math.round(me.y),d:me.d,z:me.ko?Math.round(me.ko.z):0,r:me.ko?Math.round(me.ko.rot*100)/100:0,k:me.ko&&me.ko.ph==='down'?1:0,h:me.hurt,fe:me.fe|0,pa:pigAtk?1:0,pp:me.pp|0,em:me.em|0,es:me.es|0,ph:me.ph,ps:me.ps|0,pu:me.pu,np:me.np,rg:me.rpg|0,pid:PID,eg:EG,ec:escPack(),ro:RC.role||'',tl:testL==null?-1:testL,fx:me.fx,gp:me.gp,esc:me.esc?1:0,sc:sceneOpen?RCX.curScene():'',st:RC?RC.stage:0},k=JSON.stringify(p);
  if(k===lastKey)return;lastKey=k;lastSent=now;room.presence(p).catch(()=>{});
}

/* ---------- 音效（Web Audio 即時合成，不需要音檔） ---------- */
let AC=null,master=null,NB=null,CUR='ui';const BUS={};
const VDEF={master:100,me:100,car:100,pig:100,amb:90,ui:80};
let VOL={...VDEF},muted=false;
try{const v=JSON.parse(localStorage.getItem('fc-vol')||'null');if(v&&typeof v==='object')for(const k in VDEF)if(Number.isFinite(v[k]))VOL[k]=Math.max(0,Math.min(150,v[k]));muted=localStorage.getItem('fc-mute')==='1'}catch(e){}
function applyVol(){if(!AC)return;const t=AC.currentTime;master.gain.setTargetAtTime(muted?0:VOL.master/100*1.6,t,.03);for(const k in BUS)BUS[k].gain.setTargetAtTime(VOL[k]/100,t,.03)}
function audioInit(){
  if(!AC){try{
    AC=new(window.AudioContext||window.webkitAudioContext)();
    const comp=AC.createDynamicsCompressor();comp.threshold.value=-12;comp.knee.value=6;comp.ratio.value=10;comp.attack.value=.003;comp.release.value=.15;comp.connect(AC.destination);
    master=AC.createGain();master.connect(comp);
    for(const k of['me','car','pig','amb','ui']){BUS[k]=AC.createGain();BUS[k].connect(master)}
    applyVol();
  }catch(e){AC=null}}
  if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});
}
addEventListener('pointerdown',audioInit,{capture:true});addEventListener('keydown',audioInit,{capture:true});
const out=()=>BUS[CUR]||master;
function env(g,t,a,v,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function tone(f,dur,type,vol,slide,when){if(!AC||muted||vol<=.002)return;vol=Math.min(1,vol*2);const t=AC.currentTime+(when||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),t+dur);env(g,t,.005,vol,dur);o.connect(g);g.connect(out());o.start(t);o.stop(t+dur+.05)}
function noise(dur,vol,fc,q,type,when,fto){if(!AC||muted||vol<=.002)return;vol=Math.min(1.2,vol*2.2);if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const t=AC.currentTime+(when||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;s.loop=true;f.type=type||'lowpass';f.frequency.setValueAtTime(fc,t);if(fto)f.frequency.exponentialRampToValueAtTime(fto,t+dur);f.Q.value=q||1;env(g,t,.005,vol,dur);s.connect(f);f.connect(g);g.connect(out());s.start(t);s.stop(t+dur+.05)}
const SFX={
  click(){tone(660,.06,'square',.1)},
  enter(){[523,659,784,1047].forEach((f,i)=>tone(f,.16,'square',.1,0,i*.09))},
  step(a){noise(.06,.13,a?700:520,1.2,'bandpass');tone(a?140:120,.05,'sine',.08,.6)},
  horn(v){tone(370,.32,'sawtooth',.11*v);tone(466,.32,'sawtooth',.09*v);tone(370,.22,'sawtooth',.1*v,0,.42);tone(466,.22,'sawtooth',.08*v,0,.42)},
  crash(v){noise(.5,.55*v,2200,.7,'lowpass',0,140);tone(150,.3,'square',.22*v,.3);tone(900,.12,'square',.07*v,.5,.03)},
  land(v){noise(.14,.3*v,420,1,'lowpass');tone(95,.12,'sine',.35*v,.6)},
  boing(){tone(200,.28,'square',.07,2.4)},
  dizzy(){tone(1500,.07,'sine',.05,1.3);tone(1800,.07,'sine',.04,1.2,.09)},
  brake(v){noise(.45,.1*v,3200,9,'bandpass',0,2300)},
  chirp(v){tone(2500,.05,'square',.05*v);tone(2100,.05,'square',.04*v,1,.08)},
  flap(v){for(let i=0;i<6;i++)noise(.05,.14*v,1700+i*90,1.2,'bandpass',i*.055)},
  coo(v){tone(330,.22,'triangle',.14*v,.8);tone(300,.26,'triangle',.12*v,.85,.24)},
  peck(v){noise(.035,.3*v,3600,3,'bandpass');tone(1900,.03,'square',.07*v,.7)},
  angry(v){for(let i=0;i<3;i++)tone(240-i*20,.14,'sawtooth',.09*v,.75,i*.13);noise(.3,.12*v,900,2,'bandpass',.05)},
  nervous(v){tone(300,.13,'triangle',.13*v,1.35);tone(330,.11,'triangle',.11*v,1.3,.15)},
  ouch(){tone(520,.14,'square',.09,.55)},
  pop(v=1){tone(700,.07,'square',.08*v,1.8)},
  talk(v=1){for(let i=0;i<4;i++)tone(380+Math.random()*260,.05,'square',.06*v,1,i*.07)},
  whoosh(){noise(.18,.12,600,.8,'bandpass',0,2200)},
  thud(v){noise(.12,.3*v,350,1,'lowpass');tone(110,.1,'sine',.25*v,.6)},
  oof(){tone(330,.16,'square',.09,.55);noise(.12,.2,400,1,'lowpass')},
  door(){tone(988,.12,'sine',.1);tone(784,.18,'sine',.09,1,.13)},
  beep(){tone(300+Math.random()*900,.06,'square',.04,Math.random()<.5?1.6:.6)},
  pok(v){tone(560,.05,'square',.09*v,.6);noise(.04,.18*v,1800,2,'bandpass')},
  ring(){tone(1320,.08,'square',.07);tone(1320,.08,'square',.07,0,.13)},
  notif(){tone(880,.07,'sine',.07);tone(1320,.1,'sine',.06,0,.08)},
  ding(){tone(1568,.6,'sine',.09)},
  hum(v=1){tone(95,3,'sawtooth',.025*v)},
  warp(){tone(180,1.3,'sine',.09,6);noise(1.3,.12,400,1,'bandpass',0,4000)},
  tear(){noise(.35,.3,2500,1.5,'highpass',0,700)},
  rub(){noise(.06,.07,1500,1,'bandpass')},
  water(on){if(on)noise(1.4,.1,1200,.6,'bandpass')},
  sizzle(){noise(1.3,.08,5000,1,'highpass')},
  rattle(){for(let i=0;i<4;i++)noise(.04,.18,300,2,'bandpass',i*.07)},
  page(){noise(.12,.08,3000,1,'highpass')},
  bell(){[784,659,523].forEach((f,i)=>tone(f,.3,'sine',.07,0,i*.25))},
  glitch(){for(let i=0;i<18;i++)tone(200+Math.random()*1400,.04,'square',.06,Math.random()<.5?.5:2,i*.12+Math.random()*.05);noise(.25,.15,3000,3,'bandpass',.9);noise(.25,.15,3000,3,'bandpass',1.8)},
  bird(v){const f=2400+Math.random()*900;tone(f,.08,'sine',.09*v,1.25);tone(f*1.1,.07,'sine',.08*v,1.3,.1);tone(f*.95,.09,'sine',.07*v,1.2,.2)}
};
{const CAT={click:'ui',enter:'ui',step:'me',crash:'me',land:'me',boing:'me',dizzy:'me',ouch:'me',horn:'car',brake:'car',flap:'pig',coo:'pig',peck:'pig',angry:'pig',nervous:'pig',chirp:'amb',bird:'amb',ring:'ui',notif:'ui',ding:'amb',hum:'amb',warp:'me',tear:'me',rub:'me',water:'amb',sizzle:'amb',rattle:'me',page:'me',bell:'amb',glitch:'amb',pok:'amb',door:'ui',beep:'amb',pop:'me',talk:'me',whoosh:'me',thud:'me',oof:'me'};
 for(const k in SFX){const fn=SFX[k],c=CAT[k]||'amb';SFX[k]=(...a)=>{CUR=c;fn(...a)}}}
const att=(x,y)=>Math.max(0,1-Math.hypot(x-me.x,y-me.y)/480);
const cd={};const ready=(k,s,now)=>{if((cd[k]||0)>now)return false;cd[k]=now+s;return true};
function ambientSfx(t,ms){
  if(!AC||muted||!inWorld)return;const now=ms/1000;
  if(me.room>=0){if(ROOMS[me.room].type==='arcade'&&ready('arc',.25+Math.random()*.4,now))SFX.beep();return}
  CN.forEach((o,i)=>{const c=CARS[i];
    if(c.pv!=null&&c.pv>85&&c.pv-c.v>20){const v=att(o.x,o.y);if(v>.05&&ready('b'+i,2.5,now))SFX.brake(v)}
    c.pv=c.v;
    if(!o.st&&!me.ko&&o.v>60&&Math.abs(me.y-o.y)<17){const ah=(me.x-o.x)*o.dir;if(ah>30&&ah<240&&ready('h'+i,3,now))SFX.horn(1)}
  });
  for(const P of POLES){const d=Math.hypot(P.x-me.x,P.y-me.y);if(d<150&&(walkSig(P.I,t)||vWalk(P.I,t))&&ready('c',.55,now)){SFX.chirp(1-d/150);break}}
  for(const F of FEED){const d=Math.hypot(F.x-me.x,F.y-me.y);if(d<6*T&&ready('coo',2+Math.random()*3,now)){SFX.coo(1-d/(6*T));break}}
  const pd=Math.hypot(FX*T-me.x,FY*T-me.y);if(pd<9*T&&ready('bird',2.5+Math.random()*4,now))SFX.bird(1-pd/(9*T));
}

/* ---------- 捏角色畫面 ---------- */
const pv=$('pv').getContext('2d');
function opts(){
  const b=(k,i,on,inner)=>`<button class="ob${on?' on':''}" data-k="${k}" data-v="${i}" aria-pressed="${on}">${inner}</button>`;
  $('og').innerHTML=['男','女'].map((t,i)=>b(0,i,look[0]==i,t)).join('');
  $('oh').innerHTML=HAIR[look[0]].map((h,i)=>b(1,i,look[1]==i,`<i style="background:${h.c}"></i>${h.n}`)).join('');
  $('oo').innerHTML=OUT[look[0]].map((o,i)=>b(2,i,look[2]==i,`<i style="background:linear-gradient(${o.sw[0]} 55%,${o.sw[1]} 55%)"></i>${o.n}`)).join('');
}
$('opts').addEventListener('click',e=>{const t=e.target.closest('button[data-k]');if(!t)return;look[+t.dataset.k]=+t.dataset.v;opts();SFX.click()});
opts();
$('go').addEventListener('click',()=>{
  if(R.size>=CAP){$('msg').dataset.err='1';$('msg').textContent=`自由城已經滿了（${CAP}/${CAP}），請稍後再試。`;return}
  delete $('msg').dataset.err;
  me.lk=[...look];try{localStorage.setItem('fc-look',JSON.stringify(look))}catch(e){}
  if(!inWorld){spawn();camInit=false}
  inWorld=true;creatorOpen=false;lastKey='';audioInit();SFX.enter();if(matchMedia('(pointer:coarse)').matches){try{const de=document.documentElement;if(!document.fullscreenElement&&de.requestFullscreen)de.requestFullscreen().then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})}catch(e){}}setTimeout(()=>{if(RC.esc){enterSpectate();return}if(RC.oth){toOther();return}if(!RCX.role())RCX.assignRole();if(RC.stage===0&&!sceneOpen){RCX.toDorm();RCX.openScene(RCX.home())}else RCX.nextNotice()},800);
  $('cr').hidden=true;$('hud').hidden=false;$('act').hidden=false;
  const hint=$('hint');hint.textContent=matchMedia('(pointer:coarse)').matches?'用左下角的搖桿走路，也可以點一下地面':'WASD／方向鍵移動，或點一下地面走過去';
  hint.hidden=false;hint.style.opacity=1;setTimeout(()=>{hint.style.opacity=0},7000);
  hud();
});
const DEMO={me:()=>SFX.crash(.8),car:()=>SFX.horn(1),pig:()=>SFX.coo(1),amb:()=>SFX.bird(1),ui:()=>SFX.click(),master:()=>SFX.enter()};
function syncVol(){for(const k in VDEF){$('v-'+k).value=VOL[k];$('o-'+k).textContent=VOL[k]+'%'}$('v-mute').checked=muted}
function saveVol(){try{localStorage.setItem('fc-vol',JSON.stringify(VOL));localStorage.setItem('fc-mute',muted?'1':'0')}catch(e){}applyVol()}
syncVol();
const demoAt={};
$('sp').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;VOL[k]=+e.target.value;$('o-'+k).textContent=VOL[k]+'%';saveVol();const n=performance.now();if(!demoAt[k]||n-demoAt[k]>350){demoAt[k]=n;DEMO[k]()}});
$('v-mute').addEventListener('change',e=>{muted=e.target.checked;saveVol();if(!muted)SFX.click()});
$('v-reset').addEventListener('click',()=>{VOL={...VDEF};muted=false;syncVol();saveVol();SFX.click()});
const spOpen=o=>{$('sp').hidden=!o;$('snd').setAttribute('aria-expanded',String(o))};
$('snd').addEventListener('click',()=>{audioInit();spOpen($('sp').hidden);SFX.click()});
$('sp-x').addEventListener('click',()=>{spOpen(false);SFX.click()});

/* ---------- 鴿子與餵鴿子的人（位置由共同時鐘決定；嚇飛與圍攻是各自畫面的效果） ---------- */
const FEED=[{x:27.8*T,y:21.6*T,lk:[1,1,2]},{x:39.4*T,y:22.6*T,lk:[0,2,2]},{x:PICNIC[0]*T,y:PICNIC[1]*T,lk:[1,2,0],picnic:1}];
const PIG=[],WARN=[0,0,0],FTH=[];
let pigAtk=null;
FEED.forEach((F,fi)=>{for(let j=0;j<7;j++)PIG.push({F,fi,j,P:1.8+hs(fi*31+j,7)*1.6,off:hs(fi*17+j,3)*10,col:hs(j,fi+11)<.2?'#c9c4bd':'#8e98a8',fl:null,cool:0})});
const pigH=(p,k,salt)=>hs(p.fi*97+p.j*13+salt*1009,k|0);
function pigGround(p,t){
  const tt=t+p.off,k=Math.floor(tt/p.P),u=tt-k*p.P;
  const at=kk=>{const a=pigH(p,kk,1)*Math.PI*2,r=18+pigH(p,kk,2)*52;return[p.F.x+Math.cos(a)*r*1.3,p.F.y+8+Math.sin(a)*r*.7]};
  const[a0,b0]=at(k-1),[a1,b1]=at(k),w=Math.min(1,u/.5),e=w*w*(3-2*w);
  return{x:a0+(a1-a0)*e,y:b0+(b1-b0)*e,face:a1>=a0?1:-1,hop:w<1?Math.abs(Math.sin(u*28))*2:0,peck:w>=1&&Math.sin((u+p.j)*9)>.55};
}
// 圍攻時繞著某個人飛、俯衝啄頭
function swarmPos(cx,cy,j,now){
  const a=now*4+j*.9,r=22+8*Math.sin(now*6+j),dive=((now*2.5+j*.37)%1)<.16;
  const x=cx+Math.cos(a)*r*1.2,y=cy+Math.sin(a)*r*.5+2;
  return{x:dive?cx+(x-cx)*.35:x,y,z:dive?30:40+10*Math.sin(now*7+j),face:cx>=x?1:-1,peck:0,fly:1};
}
function stealPos(p,t){const F=p.F,C=5,tt=t+p.fi*1.7,k=Math.floor(tt/C);if(((k%7)+7)%7!==p.j)return null;const u=tt-k*C;if(u>2.2)return null;
  const fx=F.x+10,fy=F.y+6;
  if(u<.6){const g0=pigGround(p,t-u),e=u/.6;return{x:g0.x+(fx-g0.x)*e,y:g0.y+(fy-g0.y)*e,z:Math.abs(Math.sin(u*28))*2,face:fx>=g0.x?1:-1,peck:0,fly:0}}
  if(u<.85)return{x:fx,y:fy,z:0,face:1,peck:1,fly:0};
  const e=(u-.85)/1.35,g1=pigGround(p,t),s=e*e*(3-2*e);return{x:fx+(g1.x-fx)*s,y:fy+(g1.y-fy)*s,z:Math.sin(e*Math.PI)*40,face:g1.x>=fx?1:-1,peck:0,fly:e<.95?1:0,carry:1}}
function pigNow(p,t,now){
  if(p.atk&&pigAtk)return swarmPos(me.x,me.y,p.j,now);
  if(p.F.picnic&&!p.fl){const s=stealPos(p,t);if(s)return s}
  const g=pigGround(p,t);if(!p.fl)return{x:g.x,y:g.y,z:g.hop,face:g.face,peck:g.peck,fly:0};
  const f=p.fl,u=now-f.t0,fx=f.sx+f.dx*f.dist,fy=f.sy+f.dy*f.dist*.6,z0=f.z0==null?70:f.z0;
  if(u<2.2){const e=1-Math.pow(1-u/2.2,2);return{x:f.sx+(fx-f.sx)*e,y:f.sy+(fy-f.sy)*e,z:Math.sin(Math.min(1,u/1.2)*Math.PI/2)*70,face:f.dx>=0?1:-1,peck:0,fly:1}}
  if(u<5.5){const e=(u-2.2)/3.3,s=e*e*(3-2*e);return{x:fx+(g.x-fx)*s,y:fy+(g.y-fy)*s,z:z0*(1-s),face:g.x>=fx?1:-1,peck:0,fly:s<.97?1:0}}
  return{x:g.x,y:g.y,z:0,face:g.face,peck:0,fly:0};
}
function spawnFeather(x,y,z){FTH.push({x:x+(Math.random()-.5)*18,y:y+(Math.random()-.5)*6,z,vx:(Math.random()-.5)*40,vz:20+Math.random()*30,rot:Math.random()*6,vr:(Math.random()-.5)*7,life:4+Math.random()*2,c:Math.random()<.55?'#f4f4f4':'#b9c0ca'});if(FTH.length>120)FTH.shift()}
function pigUpdate(t,now){
  const people=[];if(inWorld&&!me.esc)people.push(me);for(const r of R.values())if(!r.esc)people.push(r);
  let loud=0,byMe=-1,near=1e9;
  // 怒氣慢慢消退
  if(me.anger&&now-me.angerT>6){me.anger--;me.angerT=now}
  for(const p of PIG){
    if(p.fl&&now-p.fl.t0>5.5){p.fl=null;p.cool=now+1.5}
    if(p.atk||p.fl)continue;
    const g=pigGround(p,t);
    if(inWorld)near=Math.min(near,Math.hypot(g.x-me.x,g.y-me.y));
    if(now<p.cool)continue;
    for(const c of people){const dx=g.x-c.x,dy=g.y-c.y,d=Math.hypot(dx,dy);if(d<48){const a=Math.atan2(dy,dx)+(pigH(p,p.j,5)-.5)*1.2;p.fl={t0:now,dx:Math.cos(a),dy:Math.sin(a),sx:g.x,sy:g.y,dist:160+pigH(p,3,6)*120};loud=Math.max(loud,att(g.x,g.y));if(c===me)byMe=p.fi;break}}
  }
  if(loud>.05&&ready('flap',.4,now))SFX.flap(loud);
  // 一般靠近：鴿子緊張地咕咕叫
  if(near>48&&near<115&&ready('nerv',1.3,now))SFX.nervous(1-(near-48)/115);
  // 一直趕鴿子 → 先警告，再圍攻
  if(byMe>=0&&!pigAtk&&now-(me.scareT||0)>2){
    me.scareT=now;me.anger=(me.anger||0)+1;me.angerT=now;
    if(me.anger===3){WARN[byMe]=now+3;SFX.angry(.55)}
    if(me.anger>=4){
      me.anger=0;pigAtk={t0:now,next:now+.35,n:0,fi:byMe};me.pp=Math.min(3,(me.pp|0)+1);me.ppT=now;try{localStorage.setItem('realcity-poop',String(me.pp))}catch(e){}setTimeout(()=>{SFX.land(.5);SFX.peck(.6)},420);
      for(const p of PIG)if(p.fi===byMe){p.atk=1;p.fl=null}
      SFX.angry(1);SFX.flap(1);
    }
  }
  // 圍攻中
  if(pigAtk){
    const A=pigAtk;
    if(now>=A.next&&!me.ko){
      A.next=now+.3;A.n++;SFX.peck(1);spawnFeather(me.x,me.y,34);spawnFeather(me.x,me.y,30);shake=Math.max(shake,.08);
      if(A.n%3===0){me.hurt=Math.min(3,me.hurt+1);me.hurtT=performance.now()/1000;me.fe=Math.min(3,(me.fe||0)+1);me.feT=now;SFX.ouch()}
    }
    if(now-A.t0>4){
      for(const p of PIG)if(p.atk){const s=swarmPos(me.x,me.y,p.j,now);p.atk=0;p.fl={t0:now-2.2,dx:0,dy:0,sx:s.x,sy:s.y,dist:0,z0:s.z};p.cool=now+6}
      pigAtk=null;SFX.flap(.8);
    }
  }
  // 身上的羽毛慢慢掉光
  if(me.fe&&now-(me.feT||0)>25){me.fe--;me.feT=now}
  // 其他人被圍攻：飄羽毛、啄頭聲
  for(const r of R.values())if(r.pa&&ready('rp'+Math.round(r.x),.35,now)){spawnFeather(r.x,r.y,32);const v=att(r.x,r.y);if(v>.05)SFX.peck(v*.7)}
}
function featherStep(dt){for(let i=FTH.length-1;i>=0;i--){const f=FTH[i];f.life-=dt;if(f.life<=0){FTH.splice(i,1);continue}if(f.z>0){f.vz=Math.max(-22,f.vz-70*dt);f.z=Math.max(0,f.z+f.vz*dt);f.x+=f.vx*dt+Math.sin(f.life*5)*.4;f.vx*=Math.pow(.4,dt);f.rot+=f.vr*dt}}}
function drawPoop(x,y,n,t0){const now=performance.now()/1000,S=[[-3,-47,7],[3,-45,6],[-7,-41,5]];
  for(let i=0;i<n;i++){const[a,b,w]=S[i];let yy=y+b;if(i===n-1&&t0&&now-t0<.45)yy-=(1-(now-t0)/.45)*44;
    const X=Math.round(x+a),Y=Math.round(yy);ctx.fillStyle='#f8f9fa';ctx.fillRect(X,Y,w,4);ctx.fillRect(X+1,Y-2,w-2,2);ctx.fillRect(X+2,Y-3,w-4,1);ctx.fillStyle='#adb5bd';ctx.fillRect(X,Y+3,w,1);ctx.fillRect(X+1,Y,1,1);ctx.fillStyle='#e9ecef';ctx.fillRect(X+w-2,Y+4,2,i===0?4:3)}}
function drawFeathers(){for(const f of FTH){ctx.save();ctx.globalAlpha=Math.min(1,f.life);ctx.translate(Math.round(f.x),Math.round(f.y-f.z));ctx.rotate(f.rot);ctx.fillStyle=f.c;ctx.fillRect(-3,-1,6,2);ctx.fillStyle='#8a94a3';ctx.fillRect(-3,0,6,1);ctx.restore()}}
function drawPig(s,col,now,warn){
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(s.x,s.y,6*(1-Math.min(.5,s.z/150)),2.2,0,0,7);ctx.fill();
  const X=Math.round(s.x),Y=Math.round(s.y-s.z),f=s.face,P=(dx,dy,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(f>0?X+dx:X-dx-w,Y+dy,w,h)};
  const head=col==='#c9c4bd'?'#dcd7d0':'#7d8799';
  P(-6,-8,10,5,col);P(-8,-7,3,2,'#5f6878');P(-3,-9,6,2,'#a7b0be');
  if(s.fly){if(Math.floor(now*14)%2)P(-4,-15,6,6,'#6f7a8c');else P(-4,-4,6,5,'#6f7a8c')}else P(-3,-7,6,2,'#6f7a8c');
  if(s.peck){
    // 低頭啄食：脖子往前斜下，只有嘴巴碰到地面
    P(3,-9,2,2,'#5d8a7a');P(4,-7,2,2,'#5d8a7a');P(5,-6,4,3,head);P(7,-5,1,1,'#e86a1c');P(8,-3,1,3,'#2b2b2b');
  }else{
    P(2,-9,3,3,'#5d8a7a');P(3,-12,4,4,head);P(5,-11,1,1,'#e86a1c');P(7,-10,2,1,'#2b2b2b');
  }
  if(s.carry)P(s.peck?9:8,s.peck?-2:-10,5,2,'#ffd43b');
  if(!s.fly){P(-2,-3,1,3,'#d77a8a');P(1,-3,1,3,'#d77a8a')}
  if(warn){ctx.fillStyle='#e53935';ctx.fillRect(X-1,Y-24,2,6);ctx.fillRect(X-1,Y-16,2,2)}
}
const tossing=(i,t)=>!FEED[i].picnic&&((t+i*.6)%1.8+1.8)%1.8<.3;
function drawFeeder(F,i,t){
  if(F.picnic)return drawPicnic(F,t);
  drawCharAt(F.x,F.y,F.lk,0,0);
  if(tossing(i,t)){const g=F.lk[0],ax=Math.round(F.x-16+2*(g?11:12)),sl=OUT[g][F.lk[2]].sl;ctx.fillStyle=sl;ctx.fillRect(ax,F.y-40,2,12);ctx.fillStyle=SKIN;ctx.fillRect(ax,F.y-43,2,3)}
}
function drawCrumbs(){FEED.forEach((F,i)=>{if(F.picnic)return;ctx.fillStyle='#ead9a8';for(let k=0;k<16;k++){const a=hs(i*50+k,1)*6.283,r=14+hs(i*50+k,2)*50;ctx.fillRect(Math.round(F.x+Math.cos(a)*r*1.3),Math.round(F.y+8+Math.sin(a)*r*.7),2,2)}})}
function drawToss(t){FEED.forEach((F,i)=>{if(F.picnic)return;const C=1.8,tt=t+i*.6,c=Math.floor(tt/C),u=(tt-c*C)/.7;if(u>=1)return;const hx=F.x+8,hy=F.y-42;ctx.fillStyle='#f3e2b2';for(let k=0;k<5;k++){const a=hs(c*7+k,i+20)*6.283,r=16+hs(c*7+k,i+21)*44,tx=F.x+Math.cos(a)*r*1.3,ty=F.y+8+Math.sin(a)*r*.7;ctx.fillRect(Math.round(hx+(tx-hx)*u),Math.round(hy+(ty-hy)*u-Math.sin(u*Math.PI)*26),2,2)}})}

const CALM=["嗯。", "沒關係，還有。", "鴿子也要吃飯。", "今天天氣真好。", "……", "又來了。"];
/* ---------- 海灘：陽傘、曬太陽、排球、堆沙堡、野餐（鴿子會來搶食物，大家都很淡定） ---------- */
function beachEnts(E,t,nowS,inV,NS){
  const B=BEACH;
  for(const[ux,uy,c]of B.umb){const x=ux*T,y=uy*T;if(inV(x,y))E.push({y,draw:()=>drawUmb(x,y,c)})}
  for(const s of B.sun){const x=s.x*T,y=s.y*T;if(inV(x,y))E.push({y:y-12,draw:()=>{drawCharAt(x,y,s.lk,0,0,0,-Math.PI/2,0,t);ctx.fillStyle='#111';ctx.fillRect(Math.round(x-15),Math.round(y-17),3,9)}})}
  // 排球：每 1.3 秒換一個人擊球
  {const C=1.3,k=Math.floor(t/C),u=(t-k*C)/C,who=kk=>B.vb.filter(p=>p.s===((kk%2)+2)%2)[hs(kk,41)*2|0],A=who(k),Bq=who(k+1);
   if(vbK!==k){vbK=k;const v=att(A.x*T,A.y*T);if(v>.05)SFX.pok(v)}
   for(const p of B.vb){const x=p.x*T+(p===Bq?Math.sin(u*Math.PI)*6*(p.s?-1:1):0),y=p.y*T,hit=p===A&&u<.18;
     if(inV(x,y))E.push({y,draw:()=>{drawCharAt(x,y,p.lk,p.s?1:2,0,hit?7:0,0,0,t);if(hit){ctx.fillStyle=SKIN;ctx.fillRect(Math.round(x-6),Math.round(y-58),3,6);ctx.fillRect(Math.round(x+3),Math.round(y-58),3,6)}}})}
   const ax=A.x*T,ay=A.y*T,bx=Bq.x*T,by=Bq.y*T,gx=ax+(bx-ax)*u,gy=ay+(by-ay)*u,h=48+Math.sin(u*Math.PI)*62;
   if(inV(gx,gy))E.push({y:gy+1,draw:()=>{ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(gx,gy,5,2,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(gx,gy-h,5,0,7);ctx.fill();ctx.fillStyle='#ffd43b';ctx.fillRect(Math.round(gx-5),Math.round(gy-h-1),10,2);ctx.fillStyle='#4dabf7';ctx.fillRect(Math.round(gx-1),Math.round(gy-h-5),2,10)}});
   const nx=33.5*T;if(inV(nx,35.8*T))E.push({y:35.8*T,draw:()=>{const y0=34.4*T,y1=37.2*T,hh=36;ctx.fillStyle='#6c757d';ctx.fillRect(nx-2,y0-hh-4,3,hh+4);ctx.fillRect(nx-2,y1-hh-4,3,hh+4);
     ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(nx-1,y0-hh,2,y1-y0);ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;for(let yy=y0;yy<y1;yy+=8){ctx.beginPath();ctx.moveTo(nx-6,yy-hh);ctx.lineTo(nx+6,yy-hh+14);ctx.stroke()}ctx.fillStyle='#fff';ctx.fillRect(nx-2,y0-hh-2,3,y1-y0+2)}})}
  // 沙堡：50 秒一輪，慢慢蓋好，最後被浪打平
  {const cx=B.castle.x*T,cy=B.castle.y*T,arm=Math.floor(t/.4)%2,cyc=Math.floor((((t%50)+50)%50)/50*6);
   // 有人走過沙堡就把它踢飛
   if(nowS-ckT>4){const ppl=[];if(inWorld&&!me.esc)ppl.push(me);for(const r of R.values())if(!r.esc)ppl.push(r);
     for(const c of ppl){if(!c.m)continue;const dx=cx-c.x,dy=cy-c.y;if(Math.abs(dx)<26&&Math.abs(dy)<18){const cur=ckStage(nowS,cyc);if(cur>=5)continue;ckT=nowS;ckDir=dx>=0?1:-1;ckP=[];
       for(let i=0;i<16+cur*7;i++)ckP.push({x:cx+(Math.random()-.5)*34,y:cy-Math.random()*(8+cur*6),vx:ckDir*(30+Math.random()*140)+(Math.random()-.5)*40,vy:-(80+Math.random()*150),c:cur>=4&&i<2?(i?'#2f6fe4':'#e03131'):Math.random()<.5?'#d9b86c':'#c4a057',s:2+Math.random()*3});
       const v=att(cx,cy);if(v>.05){SFX.thud(v);noise(.35,.25*v,900,.8,'lowpass')}break}}}
   const ku=nowS-ckT,st=ckStage(nowS,cyc),roll=ku>.25&&ku<3.2;
   if(ku>.3&&ku<1.6){for(const b of B.build)NS.push({x:b.x*T,y:b.y*T+14,txt:'……',age:ku-.3})}
   else if(ku>=1.6&&ku<3.2){NS.push({x:B.build[0].x*T,y:B.build[0].y*T+14,txt:'唉。',age:ku-1.6});if(!ckSigh){ckSigh=1;const v=att(cx,cy);if(v>.05){CUR='me';tone(300,.7,'sine',.07*v,.6)}}}
   if(ku>3.2)ckSigh=0;
   if(inV(cx,cy))E.push({y:cy,draw:()=>{drawCastle(cx,cy,st);if(ku<1.3)for(const p of ckP){const x=p.x+p.vx*ku,y=p.y+p.vy*ku+260*ku*ku;if(y<cy+6){ctx.fillStyle=p.c;ctx.fillRect(Math.round(x),Math.round(y),p.s,p.s)}}}});
   for(const b of B.build){const x=b.x*T,y=b.y*T,d=b.x<B.castle.x?2:1;if(inV(x,y))E.push({y,draw:()=>{drawSit(x,y,b.lk,d);
     if(roll){const ex=d===2?x+3:x-7,ey=y-23;ctx.fillStyle='#fff';ctx.fillRect(Math.round(ex),Math.round(ey),3,3);ctx.fillStyle='#2b1e1a';ctx.fillRect(Math.round(ex),Math.round(ey),3,1)}
     else{ctx.fillStyle=SKIN;ctx.fillRect(Math.round(x+(d===2?8:-11)),Math.round(y-18+arm*3),3,3)}}})}
   E.push({y:cy+14,draw:()=>{ctx.fillStyle='#4dabf7';ctx.fillRect(cx+22,cy+4,10,10);ctx.fillStyle='#1971c2';ctx.fillRect(cx+21,cy+3,12,3);ctx.fillStyle='#f03e3e';ctx.fillRect(cx-30,cy+8,12,3);ctx.fillRect(cx-20,cy+6,4,7)}})}
  // 野餐的人：鴿子來搶也不在意
  {const F=FEED.find(f=>f.picnic);if(F){const C=5,tt=t+2*1.7,k=Math.floor(tt/C),u=tt-k*C;
    if(u>.85&&stealK!==k){stealK=k;const v=att(F.x,F.y);if(v>.05)SFX.flap(v*.7)}
    if(u>1.3&&u<3.8&&hs(k,57)<.55)NS.push({x:F.x,y:F.y+10,txt:CALM[Math.floor(hs(k,58)*CALM.length)],age:u-1.3});}}
}
let vbK=-1,stealK=-1,ckT=-99,ckP=[],ckDir=1,ckSigh=0;
// 沙堡現在蓋到哪：被踢之後先是一攤沙，翻完白眼再從頭慢慢蓋回去
function ckStage(nowS,cyc){const ku=nowS-ckT;if(ku<3.2)return 5;if(ku<43.2)return Math.min(4,Math.floor((ku-3.2)/40*5));return cyc}
function drawUmb(x,y,c){
  ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.ellipse(x+10,y-2,34,12,0,0,7);ctx.fill();
  ctx.fillStyle='#e9ecef';ctx.fillRect(Math.round(x-1),Math.round(y-58),3,58);
  const cy=y-58;for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#fff':c;ctx.beginPath();ctx.moveTo(x,cy-14);const a0=Math.PI+i*Math.PI/6,a1=a0+Math.PI/6;ctx.lineTo(x+Math.cos(a0)*34,cy+Math.sin(a0)*-12+8);ctx.lineTo(x+Math.cos(a1)*34,cy+Math.sin(a1)*-12+8);ctx.closePath();ctx.fill()}
  ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(Math.round(x-34),Math.round(cy+6),68,3);ctx.fillStyle='#fff';ctx.fillRect(Math.round(x-2),Math.round(cy-17),4,4);
}
function drawSit(x,y,lk,d){ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y,11,4,0,0,7);ctx.fill();ctx.drawImage(spr(lk,d,0),0,0,16,17,Math.round(x-16),Math.round(y-32),32,34)}
function drawCastle(x,y,st){
  const P=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x+a),Math.round(y+b),w,h)},S='#d9b86c',D='#c4a057';
  ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(x,y+2,26,7,0,0,7);ctx.fill();
  if(st===5){P(-24,-4,48,6,D);P(-18,-7,36,4,S);ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(Math.round(x-26),Math.round(y+2),52,2);return}
  P(-20,-8,40,10,D);P(-20,-10,40,3,S);
  if(st>=1){P(-8,-26,16,18,S);P(-8,-26,16,3,'#e6c87e');for(let i=0;i<4;i++)P(-8+i*5,-30,3,4,S)}
  if(st>=2){P(-22,-20,9,12,S);P(13,-20,9,12,S);P(-22,-23,3,3,S);P(-17,-23,3,3,S);P(13,-23,3,3,S);P(18,-23,3,3,S)}
  if(st>=3){P(-13,-14,26,6,D);P(-3,-15,6,7,'#8a6a3a')}
  if(st>=4){P(-1,-40,2,12,'#495057');P(1,-40,8,5,'#e03131');P(-19,-31,2,8,'#495057');P(-17,-31,5,4,'#2f6fe4')}
}
function drawPicnic(F,t){
  const sit=F.x-6,sy=F.y,k=Math.floor((t+2)/3),u=(t+2)-k*3;drawSit(sit,sy,F.lk,0);
  ctx.fillStyle=SKIN;const ry=u<.5?-26:-18;ctx.fillRect(Math.round(sit+8),Math.round(sy+ry),3,3);ctx.fillStyle='#f4d58d';ctx.fillRect(Math.round(sit+9),Math.round(sy+ry-3),6,4);
}

/* ---------- 撞飛 ---------- */
let shake=0;
function knock(o){
  const side=me.y<o.y?-1:1;
  me.ko={ph:'air',vx:o.dir*(170+o.v*.9),vy:side*(70+Math.random()*50),vz:230+o.v*1.1,z:0,rot:0,spin:o.dir*(9+Math.random()*4),tm:0};
  target=null;shake=.35;me.hurt=Math.min(3,me.hurt+1);SFX.crash(1);me.hurtT=performance.now()/1000;
}
function pushOut(o){const a=o.y-13,b=o.y+18,near=Math.abs(me.y-a)<Math.abs(me.y-b);for(const y of near?[a,b]:[b,a])if(canStand(me.x,y)&&!hitCar(me.x,y)){me.y=y;target=null;return}const x=o.x+o.dir*40;if(canStand(x,me.y))me.x=x}
function koUpdate(dt){
  const k=me.ko;k.tm+=dt;
  const slide=()=>{const nx=me.x+k.vx*dt,ny=me.y+k.vy*dt;if(canStand(nx,me.y))me.x=nx;else k.vx*=-.3;if(canStand(me.x,ny))me.y=ny;else k.vy*=-.3};
  if(k.ph==='air'){
    slide();k.vz-=980*dt;k.z+=k.vz*dt;k.rot+=k.spin*dt;
    if(k.z<=0){k.z=0;if(k.vz<-200){SFX.land(.9);k.vz*=-.32;k.vx*=.5;k.vy*=.5;k.spin*=.5}else{SFX.land(.6);k.ph='down';k.tm=0;k.dz=0;k.vx*=.4;k.vy*=.4;k.rot=Math.atan2(Math.sin(k.rot),Math.cos(k.rot))}}
  }else if(k.ph==='down'){
    slide();k.vx*=Math.pow(.02,dt);k.vy*=Math.pow(.02,dt);
    const tr=k.rot>=0?Math.PI/2:-Math.PI/2;k.rot+=(tr-k.rot)*Math.min(1,dt*12);
    k.dz-=dt;if(k.dz<=0){k.dz=.6;SFX.dizzy()}
    if(k.tm>2.2){k.ph='up';k.tm=0;k.from=k.rot;SFX.boing()}
  }else{
    const u=Math.min(1,k.tm/.45);k.rot=k.from*(1-u);k.z=Math.sin(u*Math.PI)*8;
    if(u>=1)me.ko=null;
  }
  me.m=0;
}

const PHRASES=["你好！", "這裡怪怪的…", "你也看到了嗎？", "跟我來！", "我是真的人！", "別相信 NPC", "小心車子！", "我們在遊戲裡嗎？"],EM_LABEL=["驚訝", "疑問", "愛心", "開心"];
/* ---------- 玩家互動：表情、說話、推人 ---------- */
let pushN=0;
const COMPLAIN=["今天又是同一天…", "我的腳好痠", "咖啡又是一樣的味道", "我好像走過這裡一百次了", "好想下班", "為什麼我停不下來？", "剛剛誰推我？", "我也想去海邊…"];
let curT=0;
// NPC 被推：在原本的位置上加一段位移，之後自己慢慢走回去
function pushNpc(i,dx,dy){const n=NPC[i];if(!n)return;const l=Math.hypot(dx,dy)||1;n.pv={dx:dx/l,dy:dy/l,t0:performance.now()/1000}}
function npcOff(n,now){
  const p=n.pv;if(!p)return null;const u=now-p.t0,out=50;
  if(u<.35){const e=1-Math.pow(1-u/.35,2);return{ox:p.dx*out*e,oy:p.dy*out*e,z:Math.sin(u/.35*Math.PI)*6}}
  if(u<1.1)return{ox:p.dx*out,oy:p.dy*out,z:0};
  const rem=out-(u-1.1)*45;if(rem<=0){n.pv=null;return null}
  return{ox:p.dx*rem,oy:p.dy*rem,z:0,back:1};
}
// NPC 講話：所有人的畫面同步，偶爾抱怨
function npcSay(n,i,t){
  const P=20+hs(i,77)*25,tt=t+(n.off||0)*3,k=Math.floor(tt/P),u=tt-k*P;
  if(hs(i*13+5,k)>.45)return null;
  const st=hs(i*7+3,k)*(P-5);if(u<st||u>st+4.5)return null;
  const c=hs(i*17+9,k)<.15,txt=c?COMPLAIN[Math.floor(hs(i*19+2,k)*COMPLAIN.length)]:PHRASES[Math.floor(hs(i*23+4,k)*PHRASES.length)];
  return{txt,age:u-st,key:k};
}
function npcHit(x,y){return blocked(x,y-3)||blocked(x-6,y-3)||blocked(x+6,y-3)}
function npcClamp(bx,by,x,y){if(!npcHit(x,y))return[x,y];if(npcHit(bx,by))return[bx,by];let lo=0,hi=1;for(let k=0;k<7;k++){const m=(lo+hi)/2;if(npcHit(bx+(x-bx)*m,by+(y-by)*m))hi=m;else lo=m}return[bx+(x-bx)*lo,by+(y-by)*lo]}
function npcPosNow(i,t,now){const n=NPC[i],st=npcNow(n,t),o=npcOff(n,now);return o?{x:st.x+o.ox,y:st.y+o.oy}:st}

const EM_N=4;
function locked(){return creatorOpen||sceneOpen||me.esc||!inWorld||(typeof storyLocked!=='undefined'&&storyLocked)}
function doEmote(k){if(locked())return;me.em=k;me.es=(me.es|0)+1;me.emT=performance.now()/1000;SFX.pop();closeMenus()}
function doSay(i){if(locked())return;me.ph=i;me.ps=(me.ps|0)+1;me.phT=performance.now()/1000;SFX.talk();closeMenus()}
function doPush(){
  if(me.rpg>0){fireRpg();return}
  const now=performance.now()/1000;if(locked()||me.ko||me.shove||now<(me.puCd||0))return;
  me.puCd=now+.8;me.pushT=now;SFX.whoosh();
  const fv=[[0,1],[-1,0],[1,0],[0,-1]][me.d];let best=null,bd=52;
  for(const r of R.values()){const dx=r.x-me.x,dy=r.y-me.y,d=Math.hypot(dx,dy);if(d<bd&&dx*fv[0]+dy*fv[1]>-8){bd=d;best={x:r.x,y:r.y,id:r.id}}}
  for(let i=0;i<NPC.length;i++){if(NPC[i].pv||NPC[i].ko||NPC[i].lko)continue;const q=npcPosNow(i,curT,now),dx=q.x-me.x,dy=q.y-me.y,d=Math.hypot(dx,dy);if(d<bd&&dx*fv[0]+dy*fv[1]>-8){bd=d;best={x:q.x,y:q.y,id:'n'+i,npc:i}}}
  if(best){const dx=best.x-me.x,dy=best.y-me.y,l=Math.hypot(dx,dy)||1,ux=Math.round(dx/l*100)/100,uy=Math.round(dy/l*100)/100;pushN++;me.pu={to:best.id,dx:ux,dy:uy,n:pushN};if(best.npc!=null)pushNpc(best.npc,ux,uy);SFX.thud(1)}
}
function applyPush(dx,dy,from){
  if(me.ko||!inWorld||Math.hypot(from.x-me.x,from.y-me.y)>110)return;
  const l=Math.hypot(dx,dy)||1;me.shove={vx:dx/l*300,vy:dy/l*300,t:0};target=null;SFX.oof();shake=Math.max(shake,.15);
}
function shoveUpdate(dt){
  const s=me.shove;s.t+=dt;const nx=me.x+s.vx*dt,ny=me.y+s.vy*dt;
  if(canStand(nx,me.y))me.x=nx;else s.vx*=-.2;if(canStand(me.x,ny))me.y=ny;else s.vy*=-.2;
  const k=Math.pow(.004,dt);s.vx*=k;s.vy*=k;me.m=0;if(s.t>(s.d||.4))me.shove=null;
}
// ---------- NPC 推人 ----------
const NP_SAY=["借過！","擋到我了","讓一下～","你擋路了","走路看前面啦"],NP_TRAP=["小心車子喔。","你不該站在這裡。","……系統叫我推的。","嘿嘿。"];
let npCd=0,npTrapCd=0,npCarK=-1,npN=0;
function npcShoveMe(i,dx,dy,dist,trap,txt){
  const now=performance.now()/1000,n=NPC[i],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  const d=trap?.75:.4,f=trap?.1773:.1612,sp=dist/f;
  me.shove={vx:dx*sp,vy:dy*sp,t:0,d};target=null;me.puCd=now+d+.2;
  const q=npcPosNow(i,curT,now),ax=me.x-q.x,ay=me.y-q.y,al=Math.hypot(ax,ay)||1,ux=Math.round(ax/al*100)/100,uy=Math.round(ay/al*100)/100;
  n.pa={t0:now,dx:ux,dy:uy};n.pb={txt,t0:now+.15};
  npN++;me.np={i,n:npN,dx:ux,dy:uy,s:(trap?NP_TRAP:NP_SAY).indexOf(txt)+(trap?100:0)};
  SFX.whoosh();SFX.thud(1);SFX.oof();shake=Math.max(shake,trap?.22:.15);
}
function npcPushTick(t,now){
  if(!inWorld||me.ko||me.shove||me.esc||creatorOpen||locked()||(typeof sceneOpen!=='undefined'&&sceneOpen))return;
  if(!npCd){npCd=now+4;npTrapCd=now+6;return}
  // 找身邊最近的路人 NPC
  let bi=-1,bd=40,bq=null;
  for(let i=0;i<NPC.length;i++){const n=NPC[i];if(!n.path||n.pv||n.ko||n.lko||(n.pa&&now-n.pa.t0<3))continue;const q=npcPosNow(i,t,now),d=Math.hypot(q.x-me.x,q.y-me.y);if(d<bd){bd=d;bi=i;bq=q}}
  if(bi<0)return;
  // 陷阱：站在路邊、車子快到的時候，旁邊的 NPC 把你推到車道上
  if(me.room<0&&now>npTrapCd){
    const R0=[[10.7*T,11.5*T,13.3*T,12.5*T],[30.7*T,31.5*T,33.3*T,32.5*T]];
    for(const[top,ly1,bot,ly2]of R0){
      let ly=0;if(me.y<top&&me.y>top-38)ly=ly1;else if(me.y>bot+5&&me.y<bot+42)ly=ly2;if(!ly)continue;
      CN.forEach((o,ci)=>{if(ly===0||o.st||o.y!==ly||o.v<60)return;const ahead=(me.x-o.x)*o.dir,tt=ahead/o.v;
        if(tt<.5||tt>.95)return;const key=ci*1000+Math.floor(t/6);if(key===npCarK)return;npCarK=key;
        if(Math.random()<.5){npTrapCd=now+18;npCd=now+6;npcShoveMe(bi,(Math.random()-.5)*.3,ly>me.y?1:-1,Math.abs(ly-me.y)+2,1,NP_TRAP[Math.floor(Math.random()*NP_TRAP.length)]);ly=0}});
      if(me.shove)return;
    }
  }
  // 一般：走路撞到你的 NPC 偶爾會順手推你一把
  if(now>npCd&&bd<17){const n=NPC[bi];if(n.bmpK===Math.floor(t/5))return;n.bmpK=Math.floor(t/5);
    if(Math.random()<.35){npCd=now+9;const ax=me.x-bq.x,ay=me.y-bq.y,l=Math.hypot(ax,ay);const fv=[[0,1],[-1,0],[1,0],[0,-1]][bq.d|0];npcShoveMe(bi,l>2?ax:fv[0],l>2?ay:fv[1],46,0,NP_SAY[Math.floor(Math.random()*NP_SAY.length)])}}
}
function npcPushRemote(r,s,fresh,now){
  const p=s.np,pn=p&&typeof p==='object'&&Number.isInteger(p.n)?p.n:0;
  if(fresh||r.npN==null){r.npN=pn;return}
  if(pn===r.npN)return;r.npN=pn;
  if(!Number.isInteger(p.i)||!NPC[p.i]||!Number.isFinite(p.dx)||!Number.isFinite(p.dy))return;
  const n=NPC[p.i],k=p.s|0,txt=k>=100?NP_TRAP[k-100]:NP_SAY[k];
  n.pa={t0:now,dx:p.dx,dy:p.dy};if(txt)n.pb={txt,t0:now+.15};
  const v=att(r.x,r.y);if(v>.05){SFX.whoosh(v);SFX.thud(v)}
}
// ---------- 火箭筒 ----------
const isRk=c=>!c.mode&&hs(c.i*7+c.lap+simE*131,41)<.05;
const DROPS=[],PICKED=new Set(),RKT=[],EXP=[],DEB=[],RK_CALM=["……","今天風有點大。","嗯。","繼續走吧。","又來了。","衣服髒了。"];
let rpgFxN=0;me.rpg=0;me.gp=[];
function rpgTick(t,now,dt){
  // 卡車沿路掉火箭筒（每個人畫面上的位置都一樣）
  for(const c of CARS){const lp=c.rlp,lap=c.rll;c.rlp=c.p;c.rll=c.lap;if(lp==null||lap!==c.lap||!isRk(c))continue;
    for(let k=0;k<5;k++){const dp=260+k*390;if(lp<dp&&c.p>=dp){const id=simE+'.'+c.i+'.'+c.lap+'.'+k;if(PICKED.has(id)||DROPS.some(d=>d.id===id))continue;
      DROPS.push({id,x:c.L.dir>0?dp-80-40:WW+80-dp+40,y:c.L.y+(hs(c.i+k,c.lap)-.5)*14,t0:now});const v=att(c.L.dir>0?dp-80:WW+80-dp,c.L.y);if(v>.05)SFX.land(v*.7)}}}
  for(let i=DROPS.length-1;i>=0;i--){const d=DROPS[i];if(now-d.t0>90){DROPS.splice(i,1);continue}
    if(inWorld&&!me.esc&&!me.ko&&me.room<0&&Math.hypot(d.x-me.x,d.y-me.y)<16){DROPS.splice(i,1);PICKED.add(d.id);me.rpg=3;me.gp=[d.id,...me.gp].slice(0,6);SFX.pop();if(typeof toast==='function')try{toast('撿到火箭筒！按「發射」亂炸（3 發）')}catch(e){}}}
  // 飛行中的火箭
  for(let i=RKT.length-1;i>=0;i--){const r=RKT[i],s=380*dt;r.x+=r.dx*s;r.y+=r.dy*s;r.d+=s;
    if(Math.random()<.8)DEB.push({x:r.x-r.dx*8,y:r.y-r.dy*8,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,z:0,vz:0,t0:now,life:.5,smoke:1});
    let hit=r.d>330||blocked(r.x,r.y)||!!hitCar(r.x,r.y+6);
    if(!hit)for(let j=0;j<NPC.length&&!hit;j++){const n=NPC[j];if(n.lko||n.ko)continue;const q=npcPosNow(j,t,now);if(Math.abs(q.x-r.x)<10&&r.y>q.y-26&&r.y<q.y+4)hit=true}
    if(!hit)for(const o of R.values())if(o.id!==r.own&&!o.esc&&Math.abs(o.x-r.x)<10&&r.y>o.y-26&&r.y<o.y+4)hit=true;
    if(!hit&&r.own!=='me'&&inWorld&&!me.esc&&Math.abs(me.x-r.x)<10&&r.y>me.y-26&&r.y<me.y+4)hit=true;
    if(hit){RKT.splice(i,1);explode(r.x,r.y+8,t,now)}}
  for(let i=EXP.length-1;i>=0;i--)if(now-EXP[i].t0>.7)EXP.splice(i,1);
  for(let i=DEB.length-1;i>=0;i--){const d=DEB[i],u=now-d.t0;if(u>d.life){DEB.splice(i,1);continue}d.x+=d.vx*dt;d.y+=d.vy*dt;if(!d.smoke){d.vz-=500*dt;d.z+=d.vz*dt;if(d.z<0){d.z=0;d.vz*=-.3;d.vx*=.6;d.vy*=.6}}}
  // 按鈕文字
  const b=$('b-pu'),lab=me.rpg>0?'發射 '+me.rpg:'推';if(b&&b.dataset.l!==lab){b.dataset.l=lab;b.innerHTML=(me.rpg>0?'發射<small>F・剩 '+me.rpg+'</small>':'推<small>F</small>');b.classList.toggle('rpg',me.rpg>0)}
}
function explode(x,y,t,now){
  EXP.push({x,y,t0:now});const v=att(x,y);if(v>.03){SFX.crash(Math.min(1.3,v*1.4));SFX.land(v)}shake=Math.max(shake,.45*Math.max(.3,v));
  for(let k=0;k<22;k++){const a=Math.random()*7,s=60+Math.random()*160;DEB.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6,z:2,vz:120+Math.random()*200,t0:now,life:.9+Math.random()*.5,c:k%3?'#6b5a3a':'#2b2b2b'})}
  for(let j=0;j<NPC.length;j++){const n=NPC[j];if(n.lko||n.ko)continue;const o=npcOff(n,now),q=npcPosNow(j,t,now),dx=q.x-x,dy=q.y-y,d=Math.hypot(dx,dy);if(d>64)continue;
    n.lko={t0:now,dir:dx>=0?1:-1,v:170-d,side:dy>=0?1:-1,bx:o?o.ox:0,by:o?o.oy:0};n.pv=null;n.pa=null;
    if(hs(j,Math.floor(now))<.6)n.pb={txt:RK_CALM[Math.floor(hs(j*3,Math.floor(now*10))*RK_CALM.length)],t0:now+3.4}}
  if(inWorld&&!me.esc&&!me.ko){const dx=me.x-x,dy=me.y-y,d=Math.hypot(dx,dy);if(d<64){const l=d||1,p=1.3-d/64;
    me.shove=null;me.ko={ph:'air',vx:dx/l*260*p+(Math.random()-.5)*40,vy:dy/l*180*p,vz:300*p+120,z:0,rot:0,spin:(dx>=0?1:-1)*(10+Math.random()*4),tm:0};
    target=null;me.hurt=Math.min(3,me.hurt+1);me.hurtT=now}}
}
function fireRpg(){
  const now=performance.now()/1000;if(locked()||me.ko||me.shove||me.esc||now<(me.puCd||0)||me.rpg<=0)return;
  me.puCd=now+.7;me.rpg--;const fv=[[0,1],[-1,0],[1,0],[0,-1]][me.d],x=me.x+fv[0]*12,y=me.y-18+fv[1]*8;
  RKT.push({x,y,dx:fv[0],dy:fv[1],d:0,own:'me'});rpgFxN++;me.fx={n:rpgFxN,x:Math.round(x),y:Math.round(y),d:me.d};SFX.whoosh();SFX.thud(.8);shake=Math.max(shake,.12);
}
function rpgRemote(r,s,fresh){
  const g=Array.isArray(s.gp)?s.gp:[];for(const id of g)if(typeof id==='string'&&id.length<40&&!PICKED.has(id)){PICKED.add(id);const i=DROPS.findIndex(d=>d.id===id);if(i>=0)DROPS.splice(i,1)}
  r.rg=s.rg|0;const f=s.fx,fn=f&&typeof f==='object'&&Number.isInteger(f.n)?f.n:0;
  if(fresh||r.fxN==null){r.fxN=fn;return}
  if(fn!==r.fxN){r.fxN=fn;if(Number.isFinite(f.x)&&Number.isFinite(f.y)&&Number.isInteger(f.d)&&f.d>=0&&f.d<4){const fv=[[0,1],[-1,0],[1,0],[0,-1]][f.d];RKT.push({x:f.x,y:f.y,dx:fv[0],dy:fv[1],d:0,own:r.id});const v=att(f.x,f.y);if(v>.05)SFX.whoosh(v)}}
}
function drawLauncher(x,y,d){
  ctx.save();ctx.translate(Math.round(x),Math.round(y));
  if(d===1||d===2){const s=d===2?1:-1;ctx.fillStyle='#4e5d30';ctx.fillRect(s>0?-10:-14,-34,24,5);ctx.fillStyle='#22281a';ctx.fillRect(s>0?-10:12,-34,2,5);ctx.fillStyle='#d63a2a';ctx.fillRect(s>0?14:-16,-33,3,3)}
  else{ctx.fillStyle='#4e5d30';ctx.fillRect(5,d===3?-44:-38,5,20);ctx.fillStyle='#d63a2a';ctx.fillRect(6,d===3?-46:-18,3,3)}
  ctx.restore();
}
function rpgDraw(now,inV){
  for(const d of DROPS){if(!inV(d.x,d.y))continue;const g=Math.sin(now*6+d.x)*.5+.5;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(Math.round(d.x-12),Math.round(d.y-1),24,3);
    ctx.fillStyle='#4e5d30';ctx.fillRect(Math.round(d.x-12),Math.round(d.y-6),22,5);ctx.fillStyle='#d63a2a';ctx.fillRect(Math.round(d.x+10),Math.round(d.y-6),4,5);ctx.fillStyle='#22281a';ctx.fillRect(Math.round(d.x-12),Math.round(d.y-6),2,5);
    ctx.fillStyle=`rgba(255,240,150,${.35+g*.5})`;ctx.fillRect(Math.round(d.x-2),Math.round(d.y-14-g*3),4,4)}
  for(const r of R.values())if(r.rg>0&&!r.esc&&inV(r.x,r.y))drawLauncher(r.x,r.y-r.z,r.d);
  if(inWorld&&!me.esc&&me.rpg>0&&!me.ko)drawLauncher(me.x,me.y,me.d);
  for(const r of RKT){ctx.save();ctx.translate(Math.round(r.x),Math.round(r.y));ctx.rotate(Math.atan2(r.dy,r.dx));ctx.fillStyle='#6b7d3f';ctx.fillRect(-7,-2,12,4);ctx.fillStyle='#d63a2a';ctx.fillRect(5,-2,3,4);ctx.fillStyle='#ffb020';ctx.fillRect(-11,-1,4,2);ctx.restore()}
  for(const d of DEB){const u=(now-d.t0)/d.life;if(d.smoke){ctx.fillStyle=`rgba(200,200,200,${.5*(1-u)})`;const s=3+u*5;ctx.fillRect(Math.round(d.x-s/2),Math.round(d.y-s/2),s,s)}else{ctx.fillStyle=d.c;ctx.fillRect(Math.round(d.x),Math.round(d.y-d.z),3,3)}}
  for(const e of EXP){const u=(now-e.t0)/.7,r=12+u*46;
    ctx.fillStyle=`rgba(60,60,60,${.45*(1-u)})`;ctx.beginPath();ctx.arc(e.x,e.y-10-u*14,r*1.05,0,7);ctx.fill();
    if(u<.55){const k=1-u/.55;ctx.fillStyle=`rgba(255,120,30,${k})`;ctx.beginPath();ctx.arc(e.x,e.y-8,r*.85,0,7);ctx.fill();ctx.fillStyle=`rgba(255,235,120,${k})`;ctx.beginPath();ctx.arc(e.x,e.y-8,r*.45,0,7);ctx.fill()}
    if(u<.12){ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(e.x,e.y-8,30,0,7);ctx.fill()}}
}
function peersIn(sc){return[...R.values()].filter(r=>r.sc===sc&&!r.esc&&Array.isArray(r.lk)).sort((a,b)=>String(a.id)<String(b.id)?-1:1)}
function peerRoles(){let a=0,b=0;for(const r of R.values()){if(r.ro==='work')b++;else if(r.ro==='stu')a++}return[a,b]}
function remoteExtra(r,s){if(typeof escRemote==='function')escRemote(r,s);
  const now=performance.now()/1000,fresh=r.fresh;r.fresh=0;rpgRemote(r,s,fresh);npcPushRemote(r,s,fresh,now);r.ro=s.ro==='work'||s.ro==='stu'?s.ro:'';r.tl=Number.isInteger(s.tl)&&s.tl>=0&&s.tl<=13?s.tl:-1;
  const es=Number.isInteger(s.es)?s.es:0,ps=Number.isInteger(s.ps)?s.ps:0;
  if(es!==r.es){r.es=es;if(!fresh&&Number.isInteger(s.em)&&s.em>=1&&s.em<=EM_N){r.em=s.em;r.emT=now;const v=att(r.x,r.y);if(v>.05)SFX.pop(v)}}
  if(ps!==r.ps){r.ps=ps;if(!fresh&&Number.isInteger(s.ph)&&s.ph>=0&&s.ph<PHRASES.length){r.ph=s.ph;r.phT=now;const v=att(r.x,r.y);if(v>.05)SFX.talk(v)}}
  const pu=s.pu,pn=pu&&typeof pu==='object'&&Number.isInteger(pu.n)?pu.n:0;
  if(fresh||r.puN==null)r.puN=pn;
  else if(pn!==r.puN){r.puN=pn;r.pushT=now;if(myKey&&pu.to===myKey&&Number.isFinite(pu.dx)&&Number.isFinite(pu.dy))applyPush(pu.dx,pu.dy,r);else if(typeof pu.to==='string'&&/^n\d{1,3}$/.test(pu.to)&&Number.isFinite(pu.dx)&&Number.isFinite(pu.dy))pushNpc(+pu.to.slice(1),pu.dx,pu.dy)}
}
function bubbleBox(x,y,w,h){
  ctx.fillStyle='#fffdf7';ctx.strokeStyle='#1d2433';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(x-w/2+4,y-h);ctx.lineTo(x+w/2-4,y-h);ctx.quadraticCurveTo(x+w/2,y-h,x+w/2,y-h+4);ctx.lineTo(x+w/2,y-4);ctx.quadraticCurveTo(x+w/2,y,x+w/2-4,y);
  ctx.lineTo(x+4,y);ctx.lineTo(x,y+5);ctx.lineTo(x-4,y);ctx.lineTo(x-w/2+4,y);ctx.quadraticCurveTo(x-w/2,y,x-w/2,y-4);ctx.lineTo(x-w/2,y-h+4);ctx.quadraticCurveTo(x-w/2,y-h,x-w/2+4,y-h);ctx.closePath();ctx.fill();ctx.stroke();
}
function drawEmote(x,y,k,age){
  const pop=age<.15?age/.15:1,bx=Math.round(x),by=Math.round(y-(1-pop)*6);
  bubbleBox(bx,by,22,20);const P=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(bx+a,by-17+b,w,h)};
  if(k===1){P(-2,2,4,8,'#e53935');P(-2,12,4,3,'#e53935')}
  if(k===2){P(-4,2,8,2,'#2f6fe4');P(2,4,2,3,'#2f6fe4');P(-1,7,3,2,'#2f6fe4');P(-1,9,2,2,'#2f6fe4');P(-1,12,2,3,'#2f6fe4')}
  if(k===3){P(-6,4,4,4,'#e8436a');P(2,4,4,4,'#e8436a');P(-7,5,14,4,'#e8436a');P(-5,9,10,2,'#e8436a');P(-3,11,6,2,'#e8436a');P(-1,13,2,2,'#e8436a');P(-5,5,2,1,'#ffb3c4')}
  if(k===4){P(1,2,2,10,'#1d2433');P(3,2,4,2,'#1d2433');P(5,4,2,2,'#1d2433');P(-4,10,5,4,'#1d2433')}
}
function drawPhrase(x,y,txt,age){
  txt=tr(txt);
  ctx.font='700 12px "Noto Sans TC",sans-serif';const w=Math.min(190,ctx.measureText(txt).width+14),by=Math.round(y-(age<.15?(1-age/.15)*6:0));
  bubbleBox(Math.round(x),by,w,20);ctx.fillStyle='#1d2433';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,Math.round(x),by-9.5,w-10);
}
function drawBubbles(nowS,npcs){
  if(npcs)for(const c of npcs)drawPhrase(c.x,c.y-56,c.txt,c.age);
  const list=[];if(inWorld)list.push({x:me.x,y:me.y,em:me.em,emT:me.emT,ph:me.ph,phT:me.phT,z:me.ko?me.ko.z:0,self:!me.ko});
  for(const r of R.values())if(!r.esc)list.push({x:r.x,y:r.y,em:r.em,emT:r.emT,ph:r.ph,phT:r.phT,z:r.z||0});
  for(const c of list){
    let top=c.y-c.z-(c.self?72:56);
    if(c.phT&&nowS-c.phT<4.5&&c.ph>=0){drawPhrase(c.x,top,PHRASES[c.ph],nowS-c.phT);top-=26}
    if(c.emT&&nowS-c.emT<2.6&&c.em)drawEmote(c.x,top,c.em,nowS-c.emT);
  }
}
function drawPushArms(x,y,lk,d){ // 推人時雙手往前伸
  const O=OUT[lk[0]][lk[2]],sl=O.sl,g2=lk[0],R2=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(a),Math.round(b),w,h)},L=g2?-8:-10,Rr=g2?6:8;
  if(d===0){R2(x+L,y-28,2,4,sl);R2(x+Rr,y-28,2,4,sl);R2(x+L+1,y-25,4,6,sl);R2(x+Rr-3,y-25,4,6,sl);R2(x-6,y-21,5,4,SKIN);R2(x+1,y-21,5,4,SKIN)}
  else if(d===3){R2(x+L,y-30,2,6,sl);R2(x+Rr,y-30,2,6,sl);R2(x+L,y-33,2,3,SKIN);R2(x+Rr,y-33,2,3,SKIN)}
  else{const s=d===1?-1:1;R2(x+(s<0?-16:2),y-28,14,4,sl);R2(x+(s<0?-20:16),y-29,4,6,SKIN);R2(x+(s<0?-16:2),y-23,12,3,sl);R2(x+(s<0?-19:14),y-24,4,5,SKIN)}
}
// 介面
function closeMenus(){$('m-em').hidden=true;$('m-ph').hidden=true}
$('m-em').innerHTML=EM_LABEL.map((t,i)=>`<button class="mb" data-em="${i+1}"><kbd>${i+1}</kbd>${t}</button>`).join('');
$('m-ph').innerHTML=PHRASES.map((t,i)=>`<button class="mb" data-ph="${i}">${t}</button>`).join('');
$('act').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.em)return doEmote(+b.dataset.em);
  if(b.dataset.ph)return doSay(+b.dataset.ph);
  if(b.id==='b-em'){const o=$('m-em').hidden;closeMenus();$('m-em').hidden=!o;SFX.click()}
  if(b.id==='b-ph'){const o=$('m-ph').hidden;closeMenus();$('m-ph').hidden=!o;SFX.click()}
  if(b.id==='b-pu')doPush();
});
addEventListener('keydown',e=>{
  if(locked()||e.target.closest&&e.target.closest('input,textarea'))return;
  if(/^Digit[1-4]$/.test(e.code)){doEmote(+e.code.slice(5));e.preventDefault()}
  else if(e.code==='KeyT'){const o=$('m-ph').hidden;closeMenus();$('m-ph').hidden=!o;e.preventDefault()}
  else if(e.code==='KeyF'){doPush();e.preventDefault()}
  else if(e.code==='Escape')closeMenus();
});

let SCN_BY_BLD,RC,sceneOpen=false;const RCX={};
{
/* ====================== REAL CITY：每日行程、場景系統 ====================== */
const RC_KEY='realcity-v1';
const STG=[{t:'07:30',n:'起床',s:'dorm',p:'宿舍'},{t:'08:30',n:'購買早餐',s:'bfast',p:'美食街・早餐攤'},{t:'09:00–12:00',n:'系必修課程',s:'class',p:'REAL 大學'},{t:'12:30',n:'購買午餐',s:'store',p:'美食街・便利商店'},{t:'13:00–17:00',n:'打工',s:'job',p:'REAL 餐飲'},{t:'18:00',n:'返回宿舍',s:'dorm',p:'宿舍'},{t:'19:00–23:30',n:'自由娛樂時間：REAL CITY',s:'dorm',p:'宿舍'}];
SCN_BY_BLD={1:'dorm',2:'class',6:'job',7:'office',9:'apt'};
RC={day:1,stage:0,broken:{},inv:[],tray:null,bkf:null};
try{const v=JSON.parse(localStorage.getItem(RC_KEY)||'null');if(v&&typeof v==='object'&&Number.isInteger(v.day)){RC=Object.assign(RC,v);RC.broken=RC.broken||{};RC.inv=Array.isArray(RC.inv)?RC.inv:[]}}catch(e){}
function rcSave(){try{localStorage.setItem(RC_KEY,JSON.stringify(RC))}catch(e){}}
const STG_S=STG.slice(),STG_W=[{t:'07:00',n:'起床',s:'apt',p:'REAL 公寓'},{t:'08:00',n:'購買早餐',s:'bfast',p:'美食街・早餐攤'},{t:'08:59–12:00',n:'上班：打卡、晨會',s:'office',p:'REAL 企業'},{t:'12:30',n:'購買午餐',s:'store',p:'美食街・便利商店'},{t:'13:00–18:00',n:'上班：處理報表',s:'office',p:'REAL 企業'},{t:'18:30',n:'下班回家',s:'apt',p:'REAL 公寓'},{t:'19:00–23:30',n:'自由娛樂時間：REAL CITY',s:'apt',p:'REAL 公寓'}];
function applyRole(){STG.splice(0,STG.length,...(RC.role==='work'?STG_W:STG_S))}
applyRole();
function dayDate(n){const d=new Date(2026,8,1);d.setDate(d.getDate()+(n||RC.day)-1);return `${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}（${'日一二三四五六'[d.getDay()]}）`}
const clockNow=()=>RC.stage<STG.length?STG[RC.stage].t.split('–')[0]:'23:30';
function stageDone(id){const c=STG[RC.stage];if(c&&c.s===id){RC.stage++;rcSave();nextNotice()}}
function nextNotice(){const c=STG[RC.stage];if(!c)return;toast(`${c.t}　${c.n}`,`請前往：${c.p}`)}
const hasInv=k=>RC.inv.includes(k);
function addInv(k){if(!hasInv(k)){RC.inv.push(k);rcSave();invRender()}}
function delInv(k){RC.inv=RC.inv.filter(x=>x!==k);rcSave();invRender()}
const ITEMS={eraser:{n:'橡皮擦',d:'一塊用過的橡皮擦。'},drink:{n:'蜜蘋香橙伯爵',d:'包裝上寫著：享受生活中的片刻美好。'},badge:{n:'工作牌',d:''},blank:{n:'空白的牌子',d:'上面什麼都沒有。'},bkf:{n:'早餐',d:''},pen:{n:'筆',d:''}};
function toDorm(){const b=BLD[RC.role==='work'?9:1];me.x=(b.x+b.w/2)*T;me.y=(b.y+b.h)*T+20;me.d=0;camInit=false}
function leaveWorld(){RC.esc=true;rcSave();closeScene();fade=1;SFX.warp();setTimeout(()=>enterSpectate(),400)}
function sleepNextDay(){RC.day++;RC.stage=0;RC.clk=0;RC.inv=RC.inv.filter(k=>k==='blank');RC.tray=null;RC.bkf=null;rcSave()}

/* ---- 共用介面（toast、對話框、彈出視窗、道具欄） ---- */
let toastT=0;
function toast(a,b){const el=$('rtoast');el.innerHTML='';const x=document.createElement('b');x.textContent=dlgGlitch(a);el.append(x);if(b){const y=document.createElement('span');y.textContent=dlgGlitch(b);el.append(y)}el.hidden=false;el.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>{el.style.opacity=0;setTimeout(()=>el.hidden=true,500)},4200);SFX.notif()}
let dlgCb=null;
function say(who,text,opts,cb){
  const d=$('sdlg');d.hidden=false;$('sdw').textContent=who?dlgGlitch(who):'';$('sdt').textContent=dlgGlitch(text);const o=$('sdo');o.innerHTML='';
  dlgCb=null;
  if(opts&&opts.length){for(const op of opts){const b=document.createElement('button');b.className='sop';b.textContent=op.t;b.onclick=e=>{e.stopPropagation();SFX.click();d.hidden=true;op.f&&op.f()};o.append(b)}}
  else{const b=document.createElement('button');b.className='sop next';b.textContent='▼';b.onclick=e=>{e.stopPropagation();SFX.click();d.hidden=true;cb&&cb()};o.append(b)}
}
const dlgOpen=()=>!$('sdlg').hidden||!$('rmod').hidden;
function chain(lines,end){let i=0;const nx=()=>{if(i>=lines.length)return end&&end();const[w,t]=lines[i++];say(w,t,null,nx)};nx()}
function modal(html,btns,cls){keys.clear();target=null;pressing=false;const m=$('rmod');m.className='rmod '+(cls||'');$('rmc').innerHTML=html;const b=$('rmb');b.innerHTML='';for(const x of btns||[{t:'關閉'}]){const e=document.createElement('button');e.className='sop';e.textContent=x.t;e.onclick=()=>{SFX.click();if(!x.keep)m.hidden=true;x.f&&x.f()};b.append(e)}m.hidden=false;$('rmc').scrollTop=0;b.scrollTop=0}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function todoHTML(){return `<div class="ph"><div class="phd">${dayDate()}　☀ 晴 26°C　降雨機率 0%</div><h3>MY LIFE — ${RC.role==='work'?'上班族':'大學生'}</h3><ul>${STG.map((s,i)=>`<li class="${i<RC.stage?'dn':i===RC.stage?'nw':''}"><b>${s.t}</b>${esc(s.n)}</li>`).join('')}</ul><p class="sys">已為您自動規劃最適合的人生。</p><p class="st">效率 100%　準時率 100%</p></div>`}
function phoneOpen(){modal(todoHTML(),[{t:'關閉'}],'phone')}
function invRender(){const el=$('sinv');el.innerHTML=RC.inv.filter(k=>k!=='blank'||(S&&(S.id==='job'||S.id==='other'))).map(k=>`<button class="it${held===k?' on':''}" data-k="${k}">${ITEMS[k]?ITEMS[k].n:k}</button>`).join('')}

/* ---- 場景畫布 ---- */
const SW=320,SH=180,SK=3;
const scv=$('scv'),sg=scv.getContext('2d');scv.width=SW*SK;scv.height=SH*SK;
let g=sg,S=null,held=null,ptr={x:-99,y:-99,down:false};
const SCX={};
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const TX=(s,x,y,sz,c,al,wt)=>{const f=w=>`${wt||700} ${w}px "Noto Sans TC",sans-serif`;let t=s;if(LANG==='en'){t=tr(s);if(t!==s)sz=fitSz(g,String(s),t,sz,f)}g.font=f(sz);g.fillStyle=c;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(t,x,y)};
const PS=(lk,x,y,s,d,f,hu)=>{g.drawImage(spr(lk,d||0,f||0,hu||0),Math.round(x-8*s),Math.round(y-24*s),16*s,24*s)};
const CI=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const inR=(p,h)=>p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h;
function openScene(id,o){
  S=Object.assign({id,t:0,mode:null},o||{});ptr.down=false;held=null;sceneOpen=true;keys.clear();target=null;pressing=false;closeMenus();
  $('scn').hidden=false;document.body.classList.add('insc');$('sdlg').hidden=true;$('ssub').hidden=true;$('ssub').style.opacity=1;$('ssub').style.transition='';SCX[id].enter&&SCX[id].enter(S);invRender();SFX.door();
}
function closeScene(){ptr.down=false;document.body.classList.remove('insc');sceneOpen=false;S=null;held=null;$('scn').hidden=true;$('sdlg').hidden=true;$('rmod').hidden=true;me.y+=6;camInit=false;fade=1}
function warpTo(id,o){if(!S)return;S.warp={t:0,to:id,o};SFX.warp()}
function sceneTick(dt){
  if(!S)return;S.t+=dt;const D=SCX[S.id];D.tick&&D.tick(S,dt);
  if(S.warp){S.warp.t+=dt;if(S.warp.t>1.4){const w=S.warp;if(w.to==='other'){closeScene();toOther();return}openScene(w.to,w.o);return}}
  g=sg;g.setTransform(SK,0,0,SK,0,0);g.imageSmoothingEnabled=false;R(0,0,SW,SH,'#000');
  if(S.mode&&MODES[S.mode]){D.draw(S,0);R(0,0,SW,SH,'rgba(8,10,14,.72)');MODES[S.mode].draw(S)}else{D.draw(S,0);if(S.ring&&S.wk!=null)drawWake(S);sceneCollapse(S)}
  if(held){const x=ptr.x,y=ptr.y;R(x+4,y+4,26,9,'rgba(29,36,51,.9)');TX(ITEMS[held].n,x+17,y+8.5,5,'#fff')}
  updateSceneUI();
  if(S.warp){const u=S.warp.t/1.4;g.save();g.globalAlpha=Math.min(1,u*1.3);for(let i=0;i<14;i++){const r=(1-((u*1.6+i/14)%1))*200;g.strokeStyle=`hsl(${(i*40+u*400)%360} 80% 60%)`;g.lineWidth=3;g.beginPath();g.ellipse(160,90,r,r*.55,u*4+i*.3,0,7);g.stroke()}g.globalAlpha=Math.min(1,Math.max(0,u*2-1));R(0,0,SW,SH,'#000');g.restore()}
}
function scenePt(e){const r=scv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*SW,y:(e.clientY-r.top)/r.height*SH}}
scv.addEventListener('pointerdown',e=>{
  if(!S||dlgOpen()||S.warp||ptr.down)return;const p=scenePt(e);ptr={...p,down:true,sx:p.x,sy:p.y,pid:e.pointerId,touch:e.pointerType!=='mouse'};try{scv.setPointerCapture(e.pointerId)}catch(_){}
  if(S.mode){MODES[S.mode].down&&MODES[S.mode].down(S,p);return}
  const D=SCX[S.id],hs=(typeof D.hot==='function'?D.hot(S):D.hot)||[];
  for(let i=hs.length-1;i>=0;i--){const h=hs[i];if(h.when&&!h.when(S))continue;if(!inR(p,h))continue;
    if(held){if(h.use&&h.use[held]){const k=held;held=null;invRender();h.use[k](S)}else{held=null;invRender()}return}
    SFX.click();h.f&&h.f(S);return}
  // 手指點歪一點也算：找最近的可點物件（10 像素內）
  if(e.pointerType!=='mouse'){let best=null,bd=Math.max(10,Math.min(16,22*SW/scv.getBoundingClientRect().width));for(const h of hs){if(h.when&&!h.when(S))continue;if(held&&!(h.use&&h.use[held]))continue;const dx=Math.max(h.x-p.x,0,p.x-(h.x+h.w)),dy=Math.max(h.y-p.y,0,p.y-(h.y+h.h)),d=Math.hypot(dx,dy);if(d<bd){bd=d;best=h}}
    if(best){if(held){if(best.use&&best.use[held]){const k=held;held=null;invRender();best.use[k](S)}else{held=null;invRender()}return}SFX.click();best.f&&best.f(S);return}}
  if(held){held=null;invRender()}
});
scv.addEventListener('pointermove',e=>{if(ptr.down&&e.pointerId!==ptr.pid)return;const p=scenePt(e);ptr.x=p.x;ptr.y=p.y;if(S&&S.mode&&ptr.down)MODES[S.mode].drag&&MODES[S.mode].drag(S,p)});
const pup=e=>{if(!ptr.down||e.pointerId!==ptr.pid)return;ptr.down=false;if(S&&S.mode&&MODES[S.mode]?.up)MODES[S.mode].up(S)};scv.addEventListener('pointerup',pup);scv.addEventListener('pointercancel',pup);scv.addEventListener('lostpointercapture',pup);addEventListener('blur',()=>{ptr.down=false});
$('sinv').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||!S||dlgOpen())return;const k=b.dataset.k;SFX.click();
  if(k==='card'){held=held===k?null:k;invRender();if(held&&!S.cardSeen){S.cardSeen=1;cardModal()}return}
  if(k==='badge'||k==='blank'){if(held===k){held=null}else{held=k}invRender();if(held===k&&k==='badge'&&!S.badgeSeen){S.badgeSeen=1;badgeCard()}return}
  held=held===k?null:k;invRender();if(held&&ITEMS[k].d&&!S['seen_'+k]){S['seen_'+k]=1;toast(ITEMS[k].n,ITEMS[k].d)}});
$('sback').addEventListener('click',()=>{if(S&&S.mode){SFX.click();const M=MODES[S.mode];S.mode=null;M.close&&M.close(S)}});
addEventListener('keydown',e=>{if(sceneOpen&&e.code==='Escape'&&S&&S.mode){const M=MODES[S.mode];S.mode=null;M.close&&M.close(S)}});
function badgeCard(){modal(`<div class="badge${RC.broken.job?' blank':''}">${RC.broken.job?'':`<b>REAL CITY FOOD SERVICE</b><p>職稱：餐飲工作者</p><p>員工編號：RC-0830</p><p>狀態：工作中</p><small>您的身分，就是您的使命。</small>`}</div>`,[{t:'收起'}])}
const MODES={};
let cookTouch=null,cookTouchKey='';
function updateSceneUI(){
 $('sback').hidden=!(S&&S.mode);
 if(!cookTouch&&matchMedia('(pointer:coarse)').matches){
  cookTouch=document.createElement('div');cookTouch.id='cookTouch';cookTouch.hidden=true;
  const status=document.createElement('span'),button=document.createElement('button');
  button.type='button';cookTouch.append(status,button);$('scwrap').append(cookTouch);
  button.onclick=()=>{if(!S||S.id!=='job'||S.mode||S.warp||dlgOpen()||!S.go||S.off||RC.broken.job||S.cook!=null||S.asm!=null||S.del!=null||held)return;const h=SCX.job.hot(S)[S.step];if(h){SFX.click();h.f(S)}};
 }
 if(!cookTouch)return;
 const show=matchMedia('(pointer:coarse)').matches&&S&&S.id==='job'&&S.go&&!S.off&&!RC.broken.job&&!S.mode&&!S.warp&&!dlgOpen()&&!held;
 cookTouch.hidden=!show;if(!show)return;
 const busy=S.cook!=null||S.asm!=null||S.del!=null;
 const label=LANG==='en'?['Grill','Assemble','Serve'][S.step]:['煎肉','組裝漢堡','出餐'][S.step];
 const key=[LANG,S.done,S.step,busy].join(':');
 if(key!==cookTouchKey){cookTouchKey=key;cookTouch.firstChild.textContent=(LANG==='en'?'Orders ':'訂單 ')+S.done+'/5';cookTouch.lastChild.textContent=busy?(LANG==='en'?'Working…':'進行中…'):label;cookTouch.lastChild.disabled=busy}
}

$('phn').addEventListener('click',()=>{SFX.click();phoneOpen()});
let clkS='';function clkTick(){const c=clockNow();if(c!==clkS){clkS=c;$('clk').textContent=c}}
/* ---- 宿舍 ---- */
const RINGS=['清晨鳥鳴','經典鈴聲','輕快鋼琴','海浪聲'];
SCX.dorm={
  enter(S){S.ev=RC.stage>=5;S.ring=RC.stage===0;S.wk=S.ring?0:null;S.rt=0;if(RC.stage===5){RC.stage=6;rcSave()}},
  tick(S,dt){if(S.ring){S.rt-=dt;if(S.rt<=0){S.rt=.5;SFX.ring()}}},
  draw(S,dp){
    const ev=S.ev,t=S.t;
    R(0,0,320,122,ev?'#3f4766':'#c9d6e8');R(0,0,320,3,'rgba(255,255,255,.2)');R(0,118,320,4,'#8a6a4a');R(0,122,320,58,ev?'#4d3826':'#a07850');for(let x=0;x<320;x+=32)R(x,122,1,58,'rgba(0,0,0,.14)');
    // 窗
    R(16,16,78,62,'#6b4a2b');R(20,20,70,54,ev?'#151d3b':'#8fd3ff');
    if(ev){for(let i=0;i<14;i++)R(22+(i*37)%66,22+(i*23)%40,1,1,'#fff');CI(76,32,6,'#fff3bf')}else{R(26,30,22,6,'#fff');R(30,27,14,4,'#fff');R(58,44,24,6,'#fff');R(62,41,14,4,'#fff')}
    R(54,20,2,54,'#6b4a2b');R(20,46,70,2,'#6b4a2b');R(14,76,82,4,'#7a5230');
    if(!ev){const fl=S.pg!=null&&t-S.pg<3?(t-S.pg)*40:0;for(const[x,c]of[[30,'#8e98a8'],[70,'#c9c4bd']]){const yy=70-fl,xx=x+fl*.8;R(xx,yy,8,5,c);R(xx+6,yy-2,3,3,'#7d8799');R(xx+8,yy-1,2,1,'#2b2b2b')}}
    // 海報
    R(104,14,48,64,'#fffdf7');R(104,14,48,2,'#e03131');TX('做你自己',128,22,7,'#e03131');
    ['出生','上學','考試','工作','退休'].forEach((s,i)=>{R(116,30+i*9,24,6,'#e7f5ff');TX(s,128,33+i*9,4,'#1d2433',null,500);if(i<4)R(127,36+i*9,2,3,'#868e96')});
    // 行事曆
    R(162,16,40,46,'#fff');R(162,16,40,9,'#2f6fe4');TX('MY LIFE',182,20.5,5,'#fff');for(let i=0;i<28;i++)R(165+(i%7)*5,28+(i/7|0)*7,4,5,['#a5d8ff','#ffd8a8','#b2f2bb','#d0bfff'][(i+RC.day)%4]);TX('SYSTEM',182,58,3.5,'#adb5bd',null,500);
    // 衣櫃
    R(236,20,46,106,'#8a5a34');
    if(S.wo){R(239,23,40,100,'#2b1d12');R(240,28,38,2,'#adb5bd');const c=OUT[me.lk[0]][me.lk[2]].top;for(let i=0;i<6;i++){R(241+i*6,30,5,22,c);R(242+i*6,30,3,2,'#adb5bd')}TX('×6',259,60,4,'#868e96')}
    else{R(258,22,2,102,'#5c3a1f');R(254,68,2,6,'#d4af37');R(262,68,2,6,'#d4af37')}
    // 門
    R(286,26,32,96,'#6b4a2b');R(289,29,26,90,'#7a5230');CI(310,76,2,'#d4af37');
    // 書桌
    R(130,96,102,6,'#7a5230');R(134,102,4,32,'#5c3a1f');R(224,102,4,32,'#5c3a1f');
    R(160,56,54,38,'#212529');R(163,59,48,32,ev?'#0b0d12':'#1d2433');R(183,94,8,3,'#343a40');
    if(ev&&dp<2){g.save();g.beginPath();g.rect(163,59,48,32);g.clip();g.translate(163,59);g.scale(48/320,32/180);SCX.dorm.draw({t:t,ev:true,ring:false,wo:false},dp+1);g.restore();R(163,59,48,32,'rgba(120,200,255,.08)')}
    else if(!ev){TX('REAL CITY',187,72,5,'#ff7a1a');TX('19:00 開放',187,80,3.5,'#adb5bd',null,500)}
    const sh=S.ring?Math.sin(t*40)*1.2:0;R(140+sh,84,14,12,'#e03131');CI(147+sh,90,4,'#fff');R(147+sh,87,1,3,'#111');R(147+sh,90,2,1,'#111');if(S.ring){TX('鈴',134,80,5,'#e03131')}
    R(216,90,9,6,'#111');R(217,91,7,4,S.ring?'#4dabf7':'#343a40');
    R(198,90,15,6,'#1971c2');R(198,90,15,1,'#a5d8ff');
    // 床
    R(6,108,124,44,'#6b4a2b');R(8,112,120,32,'#e9ecef');R(10,108,28,14,'#fff');R(34,114,94,32,ev?'#364fc7':'#4dabf7');for(let x=40;x<128;x+=12)R(x,114,1,32,'rgba(255,255,255,.18)');R(6,148,124,6,'#5c3a1f');
    if(ev)R(0,0,320,180,'rgba(10,15,40,.25)');
  },
  hot:[
    {x:16,y:16,w:78,h:62,f:S=>{S.pg=S.t;SFX.flap(.5)}},
    {x:104,y:14,w:48,h:64,f:()=>modal(`<div class="poster"><h2>做你自己</h2><p class="sub">— 人生流程圖 —</p><ol><li>出生</li><li>上學</li><li>考試</li><li>工作</li><li>退休</li></ol><p class="fine">本流程適用於所有人。</p></div>`)},
    {x:162,y:16,w:40,h:46,f:()=>calModal()},
    {x:236,y:20,w:46,h:106,f:S=>{S.wo=!S.wo;SFX.click()}},
    {x:160,y:56,w:54,h:38,f:S=>{if(RC.stage>=6)pcOpen(S);else modal(`<div class="pc"><h2>REAL CITY</h2><p>今晚 19:00 開放。</p></div>`)}},
    {x:138,y:80,w:18,h:18,f:S=>{if(S.ring){S.ring=false;SFX.notif();setTimeout(()=>modal(morningHTML(),[{t:'開始美好的一天',f:()=>{RC.stage=1;rcSave();nextNotice()}}],'phone'),350)}else alarmModal()}},
    {x:214,y:86,w:13,h:12,f:()=>phoneOpen()},
    {x:196,y:86,w:18,h:12,f:()=>modal(`<div class="book"><h2>畢業紀念冊</h2><p class="sub">未來有無限可能</p>${['王同學','林同學','陳同學','張同學','你'].map(n=>`<p>${n}　志願：成為對社會有用的人</p>`).join('')}</div>`)},
    {x:6,y:106,w:124,h:48,f:S=>{if(RC.stage>=5)say('','要睡了嗎？',[{t:'睡覺',f:()=>goSleep()},{t:'再等等'}])}},
    {x:286,y:26,w:32,h:96,f:S=>{if(RC.stage===0){toast('SYSTEM','請先確認今日行程。');return}closeScene()}}
  ]
};
let ringI=0;
function alarmModal(){modal(`<div class="ph"><h3>鬧鐘</h3><p>鈴聲：<b id="rgn">${RINGS[ringI]}</b></p><p>起床時間：<b>07:30</b></p><p class="fine">起床時間由系統設定。</p></div>`,[{t:'更換鈴聲',keep:1,f:()=>{ringI=(ringI+1)%RINGS.length;$('rgn').textContent=RINGS[ringI];SFX.ring()}},{t:'修改起床時間',keep:1,f:()=>toast('SYSTEM','此項目無法修改。')},{t:'關閉'}],'phone')}
function calModal(){
  modal(`<div class="ph"><h3>MY LIFE</h3><p class="fine">建立者：SYSTEM　｜　${dayDate()}</p><ul>${STG.map(s=>`<li><b>${s.t}</b>${esc(s.n)}</li>`).join('')}</ul><p class="fine">23:30–07:30　睡眠</p><label class="add">新增行程<input id="calin" maxlength="20" placeholder="想做什麼？"></label></div>`,
   [{t:'新增',keep:1,f:()=>{const v=($('calin').value||'').trim();if(!v)return;
      if(/散步|發呆|看天空|放空|休息|曬太陽|聊天|睡|躺|看雲|走走|什麼都不做|想事情/.test(v))modal(`<div class="ph"><p>無法辨識此行程的完成標準，是否需要協助？</p></div>`,[{t:'需要協助',f:()=>modal(`<div class="ph"><p>已為您將「${esc(v)}」調整為：</p><p><b>${esc(v)}（30 分鐘・目標 4,000 步）</b></p><p class="fine">已排入：23:59–00:00</p></div>`,[{t:'好'}],'phone')},{t:'取消'}],'phone');
      else modal(`<div class="ph"><p>此時段已有安排。</p><p class="fine">系統行程無法覆蓋。</p></div>`,[{t:'好'}],'phone')}},{t:'關閉'}],'phone');
}
function pcOpen(S){
  modal(`<div class="pc"><h2>REAL CITY</h2><p class="tag">YOUR LIFE. YOUR CHOICE.</p><p>在 REAL CITY，你可以體驗真正自由的人生！</p></div>`,
   [{t:'開始遊戲',f:()=>{S.mode='screen';S.st0=S.t;updateSceneUI()}},{t:'自由模式：'+(S.free?'開':'關'),f:()=>{S.free=!S.free;pcOpen(S)}},
    {t:'成就',f:()=>modal(`<div class="pc"><h3>成就</h3><p>連續 365 天完成相同行程</p><div class="bar"><i style="width:${Math.min(100,(RC.day-1)/365*100)}%"></i></div><p class="fine">${RC.day-1} / 365</p></div>`,[{t:'返回',f:()=>pcOpen(S)}])},
    {t:'排行榜',f:()=>modal(`<div class="pc"><h3>排行榜</h3><ol><li>從未偏離任何行程的人</li><li>從未偏離任何行程的人</li><li>從未偏離任何行程的人</li></ol><p class="fine">你：第 ${4+Object.keys(RC.broken).length*1000} 名</p></div>`,[{t:'返回',f:()=>pcOpen(S)}])},
    {t:'存檔',f:()=>modal(`<div class="pc"><h3>存檔</h3><p>DAY ${RC.day}　進行中</p><p>DAY ${RC.day+1}　已存在</p><p class="fine">建立時間：${dayDate(RC.day+1)} 07:30</p></div>`,[{t:'返回',f:()=>pcOpen(S)}])},
    {t:'關閉'}]);
}
MODES.screen={
  draw(S){R(30,8,260,152,'#212529');R(34,12,252,140,'#000');g.save();g.beginPath();g.rect(34,12,252,140);g.clip();g.translate(34,12);g.scale(252/320,140/180);SCX.dorm.draw({t:S.t,ev:false,ring:true,wo:false},1);g.restore();
    R(34,12,252,140,'rgba(120,200,255,.06)');R(140,160,40,4,'#343a40');const u=S.t-S.st0;if(u>2.5){R(110,128,100,16,'rgba(0,0,0,.7)');TX('▶ 進入 REAL CITY',160,136,6,'#fff')}},
  down(S,p){if(S.t-S.st0>2.5&&p.y>120&&p.y<150){S.mode=null;closeScene();toast('REAL CITY','歡迎回到 REAL CITY。')}}
};
function goSleep(){closeScene();fade=1;sleepNextDay();setTimeout(()=>{openScene(homeId());toast(dayDate(),'早安。')},700)}

/* ---- 早餐店 ---- */
const AUNT=[1,0,2],CORNER=[0,1,1],CUST=[[0,0,0],[1,2,1],[0,2,0]];
const MENU=['蛋餅','豬肉滿福堡','薯餅','三明治','蘿蔔糕','鐵板麵','紅茶','奶茶','豆漿','咖啡'];
function trayIcons(x,y,items){let i=0;for(const it of items){const X=x+i*11;if(/蛋餅/.test(it)){R(X,y+2,9,4,'#ffd43b');R(X,y+3,9,1,'#e67700')}else if(/滿福堡|漢堡/.test(it)){R(X,y,9,2,'#d9480f');R(X,y+2,9,2,'#5c3a1f');R(X,y+4,9,2,'#d9480f')}else if(/薯餅/.test(it)){R(X,y+1,8,5,'#e8a33d')}else if(/三明治/.test(it)){g.fillStyle='#fff3bf';g.beginPath();g.moveTo(X,y+6);g.lineTo(X+9,y+6);g.lineTo(X,y);g.fill()}else if(/茶|豆漿|咖啡/.test(it)){R(X+1,y-2,6,8,/豆漿/.test(it)?'#fff':/咖啡/.test(it)?'#5c3a1f':'#c0571e');R(X+1,y-2,6,1,'#fff')}else R(X,y+1,8,5,'#ced4da');i++}}
const SIT=(lk,x,y,s,d)=>{g.drawImage(spr(lk,d||0,0),0,0,16,17,Math.round(x-8*s),Math.round(y-17*s),16*s,17*s)};
SCX.bfast={
  enter(S){S.ph=0;S.slip=false;S.greetAt=.7},
  tick(S,dt){
    if(S.greetAt!=null&&S.t>S.greetAt&&!dlgOpen()&&!S.mode){S.greetAt=null;auntTalk(S)}
    if(S.ph===1&&S.t-S.tt>3.2){S.ph=2;SFX.ding();S.readyAt=S.t+.4}
    if(S.readyAt!=null&&S.t>S.readyAt&&!dlgOpen()&&!S.mode){S.readyAt=null;say('早餐店阿姨','好了喔，趁熱吃！',[{t:'拿走早餐',f:()=>takeTray(S)},{t:'等一下'}])}
  },
  draw(S){
    const t=S.t,br=RC.broken.bfast;
    // 牆與地板
    R(0,0,320,112,'#eef2f6');for(let y=0;y<112;y+=12)R(0,y,320,1,'#dde3ea');for(let x=0;x<320;x+=12)R(x,0,1,112,'#dde3ea');
    R(0,112,320,68,'#cbb497');for(let x=0;x<320;x+=16)R(x,112,1,68,'rgba(0,0,0,.06)');for(let y=124;y<180;y+=14)R(0,y,320,1,'rgba(0,0,0,.06)');
    // 右邊：出口與意見箱
    R(270,12,46,100,'#868e96');R(274,16,38,92,'#d0ebff');R(274,16,38,3,'#fff');R(292,16,2,92,'#adb5bd');TX('美食街',293,24,4.5,'#495057');
    R(249,58,20,30,'#fab005');R(249,58,20,6,'#e67700');TX('意見箱',259,61,2.8,'#fff');R(252,68,14,2,'#111');R(251,67,16,1.5,'#ced4da');R(251,70,16,1.5,'#ced4da');TX('我們重視',259,77,2.4,'#5c3a1f',null,500);TX('您的每一',259,81,2.4,'#5c3a1f',null,500);TX('個聲音',259,85,2.4,'#5c3a1f',null,500);
    // 菜單與標語
    R(78,4,164,40,'#1d2433');TX('早　餐',160,10,5.5,'#ffd43b');MENU.forEach((m,i)=>{const x=84+(i%5)*32,y=21+(i/5|0)*11;TX(m,x+12,y,3.6,'#fff',null,500);TX(String([30,45,20,35,30,45,20,25,20,35][i]),x+27,y,3.2,'#ffd43b',null,500)});
    R(82,46,156,8,'#e03131');TX('百種選擇，滿足每一個獨特的你。',160,50,4.4,'#fff');
    // 櫃檯後方：煎台、廚房門、阿姨
    R(78,84,170,14,'#adb5bd');R(84,72,50,14,'#495057');R(86,70,46,3,'#212529');for(let i=0;i<3;i++){R(89+i*14,71,11,2,'#ffd43b')}for(let i=0;i<3;i++){const sy=(t*14+i*9)%16;R(94+i*13,66-sy,1.5,3,'rgba(255,255,255,.6)')}
    R(200,56,40,42,'#343a40');R(203,59,34,39,br?'#495057':'#212529');R(208,61,24,7,'#fff');TX('廚房',220,64.5,3.6,'#1d2433');
    if(S.glitch!=null&&S.t-S.glitch<2.7)drawAuntGlitch(S);else PS(AUNT,160,138,3.2,0,0);
    if(S.ph!==1&&S.glitch==null){const k=Math.floor(t/7),u=t-k*7;if(u>3&&u<5.6){R(84,56,70,10,'#fff');R(126,66,4,3,'#fff');TX('我就知道你最喜歡這個。',119,61,3.6,'#1d2433',null,500)}}
    // 櫃檯
    R(72,96,176,18,'#e9d8b6');R(72,96,176,2,'#fff4e0');R(72,114,176,66,'#c9a27a');for(let x=72;x<248;x+=22)R(x,114,1,66,'rgba(0,0,0,.12)');R(72,114,176,3,'rgba(0,0,0,.12)');
    R(204,86,10,14,'#868e96');R(206,82,1.5,8,'#1971c2');R(209,80,1.5,10,'#e03131');
    if(!hasInv('eraser')&&!S.erUsed){R(219,85,26,12,'#fff');R(219,85,26,1.5,'#fab005');R(219,96,26,1,'#ced4da');TX('橡皮擦',232,91.2,4.6,'#1d2433');R(231,97,2,5,'#adb5bd');R(221,102,15,6,'#ffa8a8');R(221,102,15,2,'#fff');R(221,106,15,1,'#e599a6')}
    if(S.slip){R(136,99,40,12,'#fff');R(136,99,40,1.5,'#ced4da');TX(S.slipNew?S.slipNew:'蛋餅加紅茶',156,105.5,S.slipNew?3:4,S.slipNew?'#1971c2':'#212529',null,500)}
    if(S.ph===2&&!S.took){R(96,98,38,14,'#e67700');R(96,98,38,2,'#ff922b');trayIcons(99,102,S.tray||['蛋餅','紅茶'])}
    // 左邊用餐區：其他客人拿到一樣的早餐
    R(4,112,62,6,'#8a5530');R(8,118,3,20,'#5c3a1f');R(58,118,3,20,'#5c3a1f');
    SIT(CUST[0],20,112,1.9,0);SIT(CUST[1],48,112,1.9,0);
    for(const x of[12,40]){R(x,108,16,5,'#fff');trayIcons(x+1,107,['蛋餅','紅茶'])}
    drawCorner(S);
    drawPeers('bfast');
  },
  hot(S){return[
    {x:136,y:58,w:48,h:40,f:S=>auntTalk(S)},
    {x:134,y:97,w:44,h:16,when:S=>S.slip,f:S=>{S.mode='slip';S.erasing=false},use:{eraser:S=>{S.mode='slip';S.erasing=true}}},
    {x:94,y:96,w:42,h:18,when:S=>S.ph===2&&!S.took,f:S=>takeTray(S)},
    {x:249,y:58,w:20,h:30,f:()=>{SFX.rattle()}},
    {x:200,y:56,w:40,h:42,f:S=>{S.mode='kitchen'}},
    {x:2,y:84,w:66,h:34,f:()=>say('客人','我就知道我最喜歡這個。')},
    {x:270,y:12,w:46,h:100,f:S=>{if(S.ph>=1&&S.ph<3&&!S.took){toast('SYSTEM','請先取餐。');return}closeScene()}},
    {x:216,y:83,w:32,h:27,when:S=>!hasInv('eraser')&&!S.erUsed,f:()=>{addInv('eraser');SFX.pop()}}
  ]}
};
function takeTray(S){if(S.took)return;S.took=1;S.ph=3;RC.bkf=S.tray||['蛋餅','紅茶'];addInv('bkf');ITEMS.bkf.d=RC.bkf.join('、');SFX.pop();stageDone('bfast')}
function drawCorner(S){
  const u=S.ph>=1&&S.ot!=null?S.t-S.ot:-1;
  R(4,148,64,6,'#8a5530');R(8,154,3,26,'#5c3a1f');R(62,154,3,26,'#5c3a1f');
  const walking=u>=7&&u<15;let x=60,d=1,f=0;
  if(u>=7&&u<9.5){x=60+(u-7)/2.5*34;d=2;f=Math.floor(u*8)%3}else if(u>=9.5&&u<12.5){x=94;d=2}else if(u>=12.5&&u<15){x=94-(u-12.5)/2.5*34;d=1;f=Math.floor(u*8)%3}
  // 桌上的點餐單與橡皮擦
  if(u<7||u>=15){const done=u>=15;if(!done){R(20,143,22,6,'#fff');const er=u>=3.5;TX(u>=5.5?'～～～':'蛋餅加紅茶',31,146,2.4,u>=5.5?'#1971c2':er?'#ced4da':'#212529',null,500);if(u>=3.5&&u<5.5)for(let i=0;i<5;i++)R(20+i*5,150,1,1,'#ffc9c9')}
    let ex=12,ey=144;if(u>=2&&u<5.5){ex=26+Math.sin(u*14)*6;ey=141}if(u<0||u<5.5)R(ex,ey,6,3,'#ffa8a8')}
  if(u>=15)trayIcons(18,141,['豬肉滿福堡','奶茶']);
  if(walking){PS(CORNER,x,180,2.4,d,f);if(u<9.5)R(x+(d===2?8:-12),142,6,4,'#fff');if(u>=11){R(x-12,140,12,6,'#e67700');trayIcons(x-11,139,['豬肉滿福堡'])}}
  else SIT(CORNER,58,158,2.4,1);
}
function auntTalk(S){
  if(RC.broken.bfast&&S.ph!==1)return say('早餐店阿姨','早安啊！今天想吃什麼？',[{t:'阿姨今天好嗎？',f:()=>say('早餐店阿姨','還可以啦，四點就起來備料，腰有點痠。我女兒說要帶我去日本玩，我還在想要不要去。')},{t:'這些食材是哪裡來的？',f:()=>say('早餐店阿姨','蛋是南投的養雞場送來的，麵粉是小麥磨的，茶葉是阿里山的。每天一早就有人送貨，不是憑空變出來的喔。')},{t:'我想點別的。',f:()=>orderForm(S)},{t:'沒事，謝謝。'}]);
  if(S.ph===0)return say('早餐店阿姨','帥哥美女，今天一樣是蛋餅加紅茶嗎？',[{t:'是。',f:()=>ordered(S)},{t:'我要蛋餅加紅茶。',f:()=>ordered(S)}]);
  if(S.ph===1)return say('早餐店阿姨','馬上好喔～');
  if(S.ph===2&&!S.took)return say('早餐店阿姨','好了喔，趁熱吃！',[{t:'拿走早餐',f:()=>takeTray(S)},{t:'等一下'}]);
  say('早餐店阿姨','慢走喔！明天見！');
}
function ordered(S){say('早餐店阿姨','好喔！我就知道你最喜歡這個。',null,()=>{S.ph=1;S.ot=S.t;S.tt=S.t;S.slip=true;S.tray=['蛋餅','紅茶']})}
// 點餐單特寫：用橡皮擦擦掉
MODES.slip={
  draw(S){
    R(70,22,180,130,'#fffdf7');R(70,22,180,12,'#e9ecef');TX('點餐單　No.0830',160,28,5,'#495057');TX('建立時間 08:12:07',110,40,3.6,'#868e96',null,500);TX('到店時間 08:30:41',210,40,3.6,'#868e96',null,500);
    for(let y=50;y<148;y+=12)R(80,y,160,1,'#e9ecef');
    if(S.slipNew){TX(S.slipNew,160,84,9,'#1971c2',null,500)}else{TX('蛋餅加紅茶',160,84,18,'#212529');const E=S.er||(S.er=new Uint8Array(40*8));for(let i=0;i<E.length;i++)if(E[i]){const cx=110+(i%40)*2.5,cy=72+(i/40|0)*3;R(cx,cy,2.6,3.1,'#fffdf7')}
      if(S.erasing){R(ptr.x-5,ptr.y-3,10,6,'#ffa8a8');R(ptr.x-5,ptr.y-3,10,2,'#fff')}}
    TX('桌號：你',160,140,4,'#868e96',null,500);
  },
  down(S,p){S.le=null;this.drag(S,p)},
  up(S){S.le=null},
  drag(S,p){if(!S.erasing||S.slipNew)return;const E=S.er||(S.er=new Uint8Array(320));let n=0;const a=S.le||p,L=Math.hypot(p.x-a.x,p.y-a.y),st=Math.max(1,Math.ceil(L/2));S.le={x:p.x,y:p.y};
    for(let k=0;k<=st;k++){const qx=a.x+(p.x-a.x)*k/st,qy=a.y+(p.y-a.y)*k/st;for(let i=0;i<E.length;i++){const cx=110+(i%40)*2.5+1.2,cy=72+(i/40|0)*3+1.5;if(!E[i]&&Math.hypot(cx-qx,(cy-qy)*1.3)<6){E[i]=1;n++}}}if(n&&Math.random()<.4)SFX.rub();let s=0;for(const v of E)s+=v;if(s/E.length>.72&&!S.slipOk){S.slipOk=1;S.erUsed=1;delInv('eraser');setTimeout(()=>orderForm(S),300)}}
};
function orderForm(S){
  modal(`<div class="slip"><h3>點餐單</h3><div class="opts">${MENU.map((m,i)=>`<label><input type="checkbox" value="${m}">${m}</label>`).join('')}</div><label class="add">其他<input id="ofree" maxlength="16" placeholder="想吃什麼？"></label></div>`,
    [{t:'交給阿姨',f:()=>{const ch=[...document.querySelectorAll('#rmc input[type=checkbox]:checked')].map(x=>x.value),fr=($('ofree').value||'').trim();if(!ch.length&&!fr){ch.push('蛋餅','紅茶')}
      S.mode=null;S.slipNew=(fr?ch.concat(fr):ch).join('、');let items=ch.slice(),lines=[['早餐店阿姨','喔？你今天想吃不一樣的啊，好啊，我看看。']];
      if(items.includes('豬肉滿福堡')&&RC.day%3===0){items=items.filter(x=>x!=='豬肉滿福堡');items.push('薯餅');lines.push(['早餐店阿姨','啊，滿福堡今天賣完了欸，換薯餅好不好？'])}
      if(fr){lines.push(['早餐店阿姨',`「${fr}」喔？我們這邊沒有在賣耶……我幫你多煎一個蛋好了。`])}
      if(!items.length)items=['蛋餅'];
      S.ph=1;S.tt=1e9;S.readyAt=null;$('sdlg').hidden=true;S.glitch=S.t;SFX.glitch();setTimeout(()=>{if(!S||S.id!=='bfast')return;S.glitch=null;chain(lines,()=>{S.tray=items;S.ph=1;S.tt=S.t;if(S.ot==null)S.ot=S.t;S.slip=true;S.took=0;RC.broken.bfast=true;rcSave()})},2700)}},{t:'先不要'}]);
}
// 廚房
MODES.kitchen={
  draw(S){const br=RC.broken.bfast;R(20,10,280,150,'#343a40');R(24,14,272,142,br?'#868e96':'#2b2f36');
    if(!br){R(120,70,80,40,'#1d2433');const u=(S.t*.7)%1;R(140,88-u*10,40,5,'#e67700');if(u<.3){g.globalAlpha=1-u/.3;R(136,82,48,14,'rgba(255,255,255,.5)');g.globalAlpha=1}TX('出餐口',160,118,4,'#adb5bd')}
    else{KIT.forEach((k,i)=>{const x=40+(i%5)*50,y=30+(i/5|0)*62;R(x,y,40,40,'#f1f3f5');R(x+8,y+8,24,22,k.c);TX(k.n,x+20,y+48,5,'#fff')})}},
  down(S,p){if(!RC.broken.bfast)return;KIT.forEach((k,i)=>{const x=40+(i%5)*50,y=30+(i/5|0)*62;if(p.x>x&&p.x<x+40&&p.y>y&&p.y<y+50)toast(k.n,k.s)})}
};
const KIT=[{n:'雞蛋',c:'#fff3bf',s:'南投的養雞場，凌晨四點收的。今天剩不多了。'},{n:'麵粉',c:'#f8f9fa',s:'小麥磨成的，從港口運來，再由貨車送到店裡。'},{n:'茶葉',c:'#5c940d',s:'阿里山的茶園，茶農一片一片採的。'},{n:'豬肉',c:'#ffa8a8',s:'屏東的養豬場，清晨冷藏車送來。'},{n:'高麗菜',c:'#b2f2bb',s:'宜蘭的菜農種的，這週颱風，價錢漲了一點。'},{n:'牛奶',c:'#e7f5ff',s:'彰化的牧場。'},{n:'馬鈴薯',c:'#e8a33d',s:'雲林的田。做薯餅要先削皮、刨絲、煎熟。'},{n:'吐司',c:'#ffe8cc',s:'隔壁麵包店早上五點烤好的。'},{n:'砂糖',c:'#fff',s:'甘蔗做的。'},{n:'咖啡豆',c:'#5c3a1f',s:'從很遠的地方運來，經過很多人的手。'}];


// 阿姨腦袋當機
function drawAuntGlitch(S){
  const u=S.t-S.glitch,im=spr(AUNT,0,0),sc=3.2,x0=160-8*sc,y0=138-24*sc,fr=Math.floor(S.t*24);
  for(let r=0;r<24;r+=2){const off=(hs(fr,r)<.35?(hs(fr+7,r)-.5)*14:0)*(u<2.2?1:.3);g.drawImage(im,0,r,16,2,Math.round(x0+off),Math.round(y0+r*sc),16*sc,2*sc)}
  if(fr%3===0){g.globalAlpha=.35;g.drawImage(im,0,0,16,24,Math.round(x0+3),Math.round(y0),16*sc,24*sc);g.fillStyle='rgba(255,0,80,.25)';g.fillRect(x0,y0,16*sc,24*sc);g.globalAlpha=1}
  // 頭上的讀取圈圈
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+S.t*6;g.globalAlpha=(i+1)/8;R(160+Math.cos(a)*7-1,y0-10+Math.sin(a)*7-1,2.5,2.5,'#1d2433')}g.globalAlpha=1;
  // 卡住的台詞
  const lines=['我、我就知道你最喜……','最喜……最喜……','最喜歡ㄓ███'];const L=lines[Math.min(2,Math.floor(u/.8))];
  R(176,66,82,11,'#fff');R(176,66,82,1,'#e03131');TX(L,217,71.5,3.8,'#e03131',null,500);
  // 畫面雜訊
  if(fr%2===0)for(let i=0;i<4;i++){const yy=hs(fr,i+30)*180;R(0,yy,320,1+hs(fr,i)*2,'rgba(255,255,255,.35)')}
}
/* ---- 美食街的其他攤販 ---- */
const STALL_DATA=[null,
 {n:'便當',c:'#e8590c',lk:[0,1,1],items:['排骨便當','雞腿便當','素食便當'],greet:'同學，今天一樣排骨便當嗎？',food:'#c0571e'},
 {n:'麵攤',c:'#1971c2',lk:[1,0,1],items:['牛肉麵','陽春麵','餛飩麵'],greet:'來喔！今天一樣牛肉麵嗎？',food:'#e8a33d'},
 {n:'滷味',c:'#7048e8',lk:[0,0,2],items:['豆干','海帶','米血'],greet:'夾好了嗎？今天一樣豆干嗎？',food:'#5c3a1f'},
 {n:'飲料',c:'#2f9e44',lk:[1,2,2],items:['珍珠奶茶','綠茶','檸檬汁'],greet:'今天一樣珍珠奶茶嗎？半糖少冰？',food:'#d9a066'}];
SCX.stall={
  enter(S){S.ph=0;S.greetAt=.6;S.D=STALL_DATA[S.k]},
  tick(S){if(S.greetAt!=null&&S.t>S.greetAt&&!dlgOpen()){S.greetAt=null;stallTalk(S)}if(S.ph===1&&S.t-S.ot>2.4){S.ph=2;SFX.ding()}},
  draw(S){const D=S.D||STALL_DATA[1],t=S.t;
    R(0,0,320,180,'#f3d9b1');for(let x=0;x<320;x+=16)R(x,0,1,112,'rgba(0,0,0,.04)');R(0,112,320,68,'#dee2e6');for(let x=0;x<320;x+=20)R(x,112,1,68,'#ced4da');
    // 左右看得到隔壁攤位
    R(0,20,52,92,'#495057');R(0,14,56,10,'#e03131');R(268,20,52,92,'#495057');R(264,14,56,10,'#f08c00');
    // 攤位
    R(60,30,200,82,'#fff4e0');for(let i=0;i<200;i+=20){R(60+i,10,10,20,D.c);R(70+i,10,10,20,'#fff')}for(let i=0;i<200;i+=20){g.fillStyle=(i/20)%2?'#fff':D.c;g.beginPath();g.arc(70+i,30,5,0,Math.PI);g.fill()}
    R(120,2,80,14,'#1d2433');TX(D.n,160,9,7,'#ffd43b');
    R(70,38,64,44,'#1d2433');D.items.forEach((m,i)=>{TX(m,94,48+i*12,4.6,'#fff',null,500);TX('80',124,48+i*12,4.4,'#ffd43b',null,500)});
    R(196,40,56,30,'#fff');TX('百種選擇',224,49,4.4,'#e03131');TX('滿足獨特的你',224,59,4,'#495057',null,500);
    PS(D.lk,160,140,3.2,0,0);
    if(S.ph!==1){const k=Math.floor(t/6),u=t-k*6;if(u>3&&u<5.4){R(176,74,74,10,'#fff');TX('我就知道你最喜歡這個。',213,79,3.5,'#1d2433',null,500)}}
    R(52,98,216,16,'#adb5bd');R(52,98,216,2,'#e9ecef');R(52,114,216,66,D.c);R(52,114,216,4,'rgba(0,0,0,.15)');
    for(let i=0;i<5;i++){R(70+i*30,100,22,9,'#fff');R(73+i*30,101,16,6,D.food)}
    if(S.ph===2&&!S.took){R(136,98,48,14,'#fff');R(136,98,48,2,'#ced4da');R(140,101,40,8,D.food);TX(D.items[0],160,105,3.4,'#fff')}
    R(4,150,44,14,'rgba(29,36,51,.85)');TX('← 美食街',26,157,4.6,'#fff');
  },
  hot(S){return[
    {x:128,y:54,w:64,h:44,f:S=>stallTalk(S)},
    {x:134,y:96,w:52,h:18,when:S=>S.ph===2&&!S.took,f:S=>{S.took=1;SFX.pop();say(S.D.n,'謝謝光臨！')}},
    {x:0,y:140,w:56,h:40,f:()=>closeScene()},
    {x:0,y:14,w:56,h:98,f:()=>closeScene()}
  ]}
};
function stallTalk(S){const D=S.D;
  if(S.ph===0)return say(D.n,D.greet,D.items.map(it=>({t:it,f:()=>say(D.n,'好喔！我就知道你最喜歡這個。',null,()=>{S.ph=1;S.ot=S.t})})));
  if(S.ph===1)return say(D.n,'馬上好～');
  if(S.ph===2&&!S.took)return say(D.n,`你的${D.items[0]}好了！`,[{t:'拿走',f:()=>{S.took=1;SFX.pop()}},{t:'可是我點的不是這個……',f:()=>say(D.n,'嗯？你每天都點這個啊。')}]);
  say(D.n,'下次見！');
}

/* ---- 教室 ---- */
const PROF=[0,2,2],TEAR=[1,1,1];
const LECT=['各位同學，大學最重要的就是培養獨立思考的能力。','因此，請大家記住投影片上的標準答案。','每個人都應該擁有自己的夢想，只要符合我們規劃的學習方向。','自由是很重要的，所以請各位不要擅自離開座位。','以上內容，期末會考。'];
const STUD=[[0,0,0],[1,0,1],[0,1,2],[1,2,0],[0,2,1],[1,1,2],[0,0,2],[1,2,2]];
const PAGES=[{c:1},{h:'目錄',b:['第一章：認識正確的人生方向','第二章：如何做出正確的選擇','第三章：如何培養獨立思考','第四章：如何成為獨特的自己','第五章：標準答案與人生成功指南']},
  {h:'第一章　認識正確的人生方向',b:['依照標準答案行動，','就能成為獨特的自己。','請將本頁重點背誦。']},{h:'第二章　如何做出正確的選擇',b:['依照標準答案行動，','就能成為獨特的自己。','請將本頁重點背誦。']},
  {h:'第三章　如何培養獨立思考',b:['依照標準答案行動，','就能成為獨特的自己。','請將本頁重點背誦。']},{h:'第四章　如何成為獨特的自己',b:['依照標準答案行動，','就能成為獨特的自己。','請將本頁重點背誦。']},
  {h:'第五章　標準答案與人生成功指南',b:['問：人生的意義是什麼？','標準答案：完成被安排的人生。','（本頁為考試範圍）']},{h:'',b:['','請勿自行修改本書內容。','']}];
SCX.class={
  enter(S){S.li=-1;S.over=false;S.pg=0;S.torn=0;S.bits=[]},
  tick(S,dt){
    if(S.brk!=null){if(S.t-S.brk>2.4&&!S.warp){RC.broken.class=true;rcSave();$('ssub').hidden=true;warpTo('other')}return}
    const i=Math.min(LECT.length,Math.floor((S.t-1)/2.8));if(S.t>1&&i!==S.li&&i<LECT.length){S.li=i;sub('教授',LECT[i])}
    if(S.t>1+LECT.length*2.8+1.5&&!S.over){S.over=true;$('ssub').hidden=true;SFX.bell();stageDone('class')}
  },
  draw(S){
    const t=S.t,frz=S.brk!=null&&S.t-S.brk>1.2;const tt=frz?S.brk+1.2:t;
    R(0,0,320,112,'#e9e3d3');R(0,108,320,4,'#8a6a4a');R(0,112,320,68,'#9c7b5b');
    R(62,2,196,9,'#2b8a3e');TX('沒有愚蠢的問題，只有標準的答案。',160,6.5,5,'#fff');
    R(70,14,180,76,'#495057');R(73,17,174,70,'#f8f9fa');
    const sl=Math.floor(tt/6)%3;
    if(sl===0){TX('創意思考與自主學習',160,40,8,'#1d2433');TX('第 1 週（每週相同）',160,56,4.5,'#868e96',null,500)}
    else if(sl===1){TX('你認為人生的意義是什麼？',160,32,6.5,'#1d2433');R(110,46,100,22,'#fff3bf');TX('標準答案：',160,52,4.5,'#e67700');TX('完成被安排的人生。',160,61,5.5,'#1d2433')}
    else{TX('REAL CITY 三字經',160,24,5,'#e03131');['人之初，當努力。','有目標，才有益。','守規矩，循標準。','多思考，勿生疑。','人人異，行必同。','求自由，聽指令。'].forEach((l,i)=>TX(l,i<3?118:202,38+(i%3)*12,5,'#1d2433',null,500))}
    // 門
    R(0,24,28,88,'#6b4a2b');R(3,27,22,82,'#7a5230');R(4,30,20,8,'#fff');TX('自由出入',14,34,3.6,'#2b8a3e');CI(21,72,2,'#d4af37');if(S.over)R(24,27,2,82,'#000');
    // 窗、鴿子自由飛
    R(262,14,54,64,'#6b4a2b');R(266,18,46,56,'#a5d8ff');for(let i=0;i<3;i++){const a=tt*(.6+i*.2)+i*2,x=289+Math.cos(a)*16,y=40+Math.sin(a*1.3)*12;R(x,y,5,3,'#8e98a8');R(x+(Math.floor(tt*8+i)%2?-2:5),y-2,2,2,'#6f7a8c')}
    // 講台與教授
    R(28,88,40,24,'#6b4a2b');R(26,86,44,4,'#8a5a34');R(36,82,16,5,'#c92a2a');
    PS(PROF,48,112,2.6,frz?0:(Math.floor(tt/3)%4===1?2:0),0);
    // 學生（同時點頭）
    const nod=Math.max(0,Math.sin(((tt-1)%2.8)/2.8*Math.PI*2-1.2))>.7?1:0;
    for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=78+i*48+r*18,y=136+r*20;PS(STUD[r*4+i],x,y+nod,2.3,3);R(x-12,y-6,24,4,'#b08d6a')}
    // 角落學生示範：撕課本後消失
    drawTearer(S,tt);
    // 自己的桌子
    R(0,152,320,28,'#b08d6a');R(0,152,320,3,'#cfa982');
    if(S.torn<3){R(60,156,42,20,'#1971c2');R(62,158,38,16,'#228be6');TX('如何成為',81,163,3.6,'#fff');TX('更好的自己',81,169,3.6,'#fff')}else{R(64,160,34,12,'#1971c2')}
    for(const b of S.bits)R(b.x,b.y,3,2,'#fff');
    R(110,162,18,2,'#212529');
    if(hasInv('bkf')){R(140,158,30,14,'#e67700');trayIcons(143,161,RC.bkf||['蛋餅','紅茶'])}
    if(hasInv('drink')){R(180,154,9,16,'#ff922b');R(180,154,9,3,'#fff')}
    if(frz)R(0,0,320,180,'rgba(200,210,230,.18)');
  },
  hot(S){return[
    {x:0,y:24,w:28,h:88,f:S=>{if(!S.over){SFX.rattle();return}closeScene()}},
    {x:26,y:80,w:44,h:32,f:()=>modal(`<div class="book"><h2>《如何獨立思考》</h2><p>第一頁：</p><p><b>請參考教師解答。</b></p></div>`)},
    {x:30,y:48,w:36,h:40,f:()=>say('教授','以上內容，期末會考。')},
    {x:56,y:100,w:220,h:50,f:()=>modal(`<div class="notes">${[1,2,3].map(()=>`<div class="note"><p>獨立思靠的重要性</p><p>1. 記住標準答案</p><p>2. 不要擅自離開座位</p></div>`).join('')}</div>`)},
    {x:58,y:154,w:46,h:24,f:S=>{S.mode='book';S.tp=0}},
    {x:138,y:156,w:34,h:18,when:()=>hasInv('bkf'),f:()=>{delInv('bkf');SFX.pop()}}
  ]}
};
function drawTearer(S,tt){
  const u=tt-3;let x=296,y=150,d=1,gone=u>=8.2;
  R(278,124,40,5,'#b08d6a');R(284,129,3,22,'#6b4a2b');
  if(gone){for(let i=0;i<9;i++)R(280+(i*7)%34,128+(i*5)%20,3,2,'#fff');R(288,138,18,3,'#868e96');return}
  if(u>=2&&u<3.5)d=2;
  PS(TEAR,x,y,2.3,d);
  if(u<0){R(282,120,12,5,'#1971c2')}else if(u<2){R(282,120,12,5,'#1971c2');if(Math.floor(u*4)%2)R(288,117,6,3,'#fff')}
  else if(u>=3.5){R(282,120,12,5,'#1971c2');const k=(u-3.5)/4.7;for(let i=0;i<Math.floor(k*10);i++)R(276+(i*5)%22,124+(i*3)%10+Math.min(8,(u-3.5-i*.3)*6),3,2,'#fff')}
  if(u>=7.6){g.globalAlpha=Math.max(0,1-(u-7.6)/.6);R(270,96,40,60,'rgba(255,255,255,.0)');g.globalAlpha=1}
}
// 課本特寫：翻頁、撕頁
MODES.book={
  draw(S){
    R(64,10,192,160,'#e9ecef');R(66,12,188,156,'#fffdf7');const P=PAGES[S.pg]||PAGES[PAGES.length-1];
    const tp=S.tp||0,cut=254-tp*170;
    g.save();g.beginPath();g.rect(66,12,Math.max(0,cut-66),156);g.clip();pageText(P);g.restore();
    if(tp>0){g.save();g.translate(cut,0);g.rotate(-tp*.25);R(0,12-tp*10,254-cut,156,'#f8f9fa');g.restore();g.fillStyle='#fffdf7';for(let y=12;y<168;y+=6)R(cut-2+((y*7)%5),y,3,6,'#ced4da')}
    TX(`${S.pg+1} / ${PAGES.length}`,160,164,4,'#adb5bd',null,500);TX('◀',78,90,8,'#ced4da');TX('▶',242,90,8,'#ced4da');
    for(const b of S.bits)R(b.x,b.y,3,2,'#fff');
  },
  down(S,p){S.tstart=p.x>(ptr.touch?202:214)?p.x:null;S.tp=0},
  drag(S,p){if(S.tstart!=null){S.tp=Math.max(0,Math.min(1,(S.tstart-p.x)/120));if(Math.random()<.25)SFX.rub()}},
  up(S){
    if(S.tstart!=null&&S.tp>.7){SFX.tear();S.torn++;for(let i=0;i<8;i++)S.bits.push({x:60+Math.random()*200,y:150+Math.random()*25});S.pg=Math.min(PAGES.length-1,S.pg+1);
      if(S.torn>=3&&S.brk==null){S.brk=S.t;S.mode=null;const el=$('ssub');el.style.transition='opacity 1.2s';el.style.opacity=.15}}
    else if(S.tp<.05){if(ptr.x<120)S.pg=Math.max(0,S.pg-1);else if(ptr.x>200)S.pg=Math.min(PAGES.length-1,S.pg+1);SFX.page()}
    S.tp=0;S.tstart=null;
  },
  close(S){S.tp=0}
};
function pageText(P){if(P.c){R(66,12,188,156,'#1971c2');TX('如何成為',160,70,12,'#fff');TX('更好的自己',160,90,12,'#fff');TX('REAL CITY 出版',160,140,5,'#a5d8ff',null,500);return}
  if(P.h)TX(P.h,160,32,6.5,'#1d2433');P.b.forEach((l,i)=>TX(l,160,56+i*16,6,'#343a40',null,500))}
function sub(who,txt){const el=$('ssub');el.hidden=false;el.style.opacity=1;el.textContent=dlgGlitch((who?who+'：':'')+txt)}

/* ---- 便利商店 ---- */
const CLERK=[1,1,1],MWNPC=[0,1,0];
SCX.store={
  enter(S){S.mw=0},
  tick(S,dt){
    if(S.mw===2&&S.t-S.mwt>3){S.mw=3;SFX.ding()}
    const u=S.t-3;if(!RC.broken.store||true){if(u>9.6&&!S.dh){S.dh=1;SFX.hum(.4)}if(u>12.6&&!S.dd){S.dd=1;SFX.ding()}}
    if(S.mw===2&&!S.hm){S.hm=1;SFX.hum(1)}
  },
  draw(S){
    const t=S.t,br=RC.broken.store;
    R(0,0,320,118,'#e7f5ff');R(0,118,320,62,'#dee2e6');for(let x=0;x<320;x+=20)R(x,118,1,62,'#ced4da');for(let y=118;y<180;y+=14)R(0,y,320,1,'#ced4da');
    R(0,0,320,6,'#2f9e44');R(0,6,320,3,'#ff8a00');
    R(286,12,32,50,'#868e96');R(289,15,26,44,'#d0ebff');TX('美食街',302,22,4.2,'#495057');
    // 冰箱
    R(4,16,114,100,'#adb5bd');for(let d=0;d<3;d++){const x=8+d*37;R(x,20,33,92,'#d0ebff');R(x,20,33,2,'#fff');for(let r=0;r<5;r++)for(let c=0;c<4;c++){const col=(d===1&&r===2&&c===1)?'#ff922b':['#e03131','#1971c2','#2f9e44','#fab005','#ae3ec9'][(r+c+d)%5];R(x+3+c*8,24+r*18,5,13,col);R(x+3+c*8,24+r*18,5,2,'#fff')}R(x+30,60,2,10,'#868e96')}
    if(S.took)R(53,60,5,13,'#d0ebff');
    // 貨架
    R(124,54,84,62,'#868e96');for(let r=0;r<4;r++){R(124,54+r*15,84,2,'#495057');for(let c=0;c<12;c++)R(127+c*7,42+r*15+15-12,5,10,['#ffd43b','#ff8787','#74c0fc','#8ce99a','#ffa94d'][(c+r)%5])}
    // 時鐘（每個都不太一樣）
    [[136,20,.0],[162,20,.35],[188,20,-.25]].forEach(([x,y,o])=>{CI(x,y,8,'#fff');CI(x,y,7,'#f8f9fa');g.strokeStyle='#212529';g.lineWidth=1;const h=(12.5/12)*Math.PI*2-Math.PI/2+o*.3,m=(30/60)*Math.PI*2-Math.PI/2+o;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(h)*4,y+Math.sin(h)*4);g.moveTo(x,y);g.lineTo(x+Math.cos(m)*6,y+Math.sin(m)*6);g.stroke()});
    // 海報
    R(208,14,46,30,'#d3f9d8');TX('照顧自己，',231,24,4.6,'#2b8a3e');TX('從好好吃飯開始。',231,33,4.4,'#2b8a3e');
    // 微波爐
    R(206,64,50,8,'#fff3bf');TX('快速加熱，節省您寶貴的時間',231,68,3,'#5c3a1f',null,500);
    R(212,74,40,26,'#f1f3f5');R(212,74,40,2,'#fff');R(244,78,5,18,'#ced4da');for(let i=0;i<3;i++)R(245,80+i*5,3,3,'#495057');
    drawMw(S,t);
    // 店員
    PS(CLERK,276,134,2.8,0);
    R(258,100,62,34,'#495057');R(258,100,62,4,'#868e96');R(292,92,16,8,'#212529');R(294,94,12,4,'#51cf66');
    // 座位區
    R(8,122,74,9,'#fff');TX('歡迎在此享受片刻休息。',45,126.5,3.8,'#495057');
    R(44,150,46,5,'#adb5bd');R(64,155,4,20,'#868e96');
    if(!br){for(let i=0;i<4;i++){R(12,140+i*7,24,3,'#ff922b');R(12,143+i*7,2,4,'#868e96');R(34,143+i*7,2,4,'#868e96')}}
    else{for(const x of[30,92]){R(x,150,14,3,'#ff922b');R(x+1,153,2,10,'#868e96');R(x+11,153,2,10,'#868e96');R(x+11,140,3,13,'#ff922b')}}
    // 匆忙離開的客人
    for(let i=0;i<2;i++){const u=((t*.18+i*.5)%1);const x=330-u*360;PS([i,i+1,i],x,186,2.6,1,Math.floor(t*8+i)%3);R(x-14,150,7,8,'#fff')}
    // 示範 NPC：微波爐
    drawMwNpc(S,t);
  },
  hot(S){return[
    {x:4,y:16,w:114,h:100,f:S=>{if(!hasInv('drink')&&!S.paid){S.took=1;addInv('drink');SFX.pop()}}},
    {x:258,y:80,w:62,h:54,f:S=>clerkTalk(S)},
    {x:212,y:74,w:40,h:26,f:S=>mwClick(S),use:{drink:S=>{if(S.mw===0){S.mw=1;delInv('drink');SFX.click()}}}},
    {x:4,y:120,w:100,h:56,f:S=>{if(RC.broken.store)say('','你坐下來，慢慢把午餐吃完。窗外的人還是匆匆走過。');}},
    {x:286,y:12,w:32,h:50,f:S=>{closeScene()}}
  ]}
};
function drawMw(S,t){
  const st=S.npcMw||S.mw;
  if(st===3||S.npcPortal){R(214,76,28,22,'#0b0820');g.save();g.beginPath();g.rect(214,76,28,22);g.clip();for(let i=0;i<8;i++){const r=((t*1.4+i/8)%1)*22;g.strokeStyle=`hsl(${(i*45+t*90)%360} 90% 65%)`;g.lineWidth=1.4;g.beginPath();g.ellipse(228,87,r,r*.6,t+i,0,7);g.stroke()}g.restore();R(212,72,40,2,'#f1f3f5')}
  else{R(215,77,26,20,'#212529');if(st===1||st===2){R(225,86,5,10,'#ff922b');R(225,86,5,2,'#fff')}if(st===2){R(215,77,26,20,'rgba(255,220,120,.25)');R(216+((t*20)%22),95,3,1,'#fab005')}}
}
function mwClick(S){
  if(S.mw===1){S.mw=2;S.mwt=S.t;S.hm=0}
  else if(S.mw===3){RC.broken.store=true;rcSave();warpTo('other')}
  else SFX.click();
}
function drawMwNpc(S,t){
  const u=t-3;if(u<0||u>15.5){S.npcMw=0;S.npcPortal=0;return}
  let x,y=184,d=2,f=Math.floor(t*8)%3,s=2.9,a=1;
  if(u<2){x=-10+u/2*70;d=2}else if(u<3){x=60;d=3;f=0}else if(u<6){x=60+(u-3)/3*140;d=2}else if(u<6.6){x=200;d=3;f=0}else if(u<13.5){x=200;d=3;f=0}else{x=200;d=3;f=0;const k=(u-13.5)/1;s=2.9*(1-k*.85);a=1-k;y=184-k*70;x=200+k*28}
  S.npcMw=u>=6.6&&u<9.6?1:u>=9.6&&u<12.6?2:0;S.npcPortal=u>=12.8&&u<14.8;
  if(a<=0)return;g.globalAlpha=Math.max(0,a);PS(MWNPC,x,y,s,d,f);g.globalAlpha=1;
  if(u>=3&&u<6.6&&a>0){R(x+6,y-40,5,10,'#ff922b')}
}
function clerkTalk(S){
  if(RC.broken.store&&!hasInv('drink'))return say('店員','你今天不趕時間喔？',[{t:'你都不休息嗎？',f:()=>say('店員','我也想啊。我其實想去考咖啡師執照，只是班表一直排不開。')},{t:'推薦什麼午餐？',f:()=>say('店員','微波的雞肉飯還不錯，不過你要是有時間，隔壁巷子的麵店更好吃。')},{t:'沒事。'}]);
  if(hasInv('drink')&&!S.paid){say('店員','一共 35 元，謝謝光臨！要記得好好吃飯喔。',null,()=>{S.paid=1;modal(`<div class="ph sysn"><p>距離上班時間剩餘 15 分鐘。為避免遲到，系統已自動取消您的午餐安排。</p><p><b>午餐：已略過</b></p><p><b>工作準時率：100%</b></p><p>感謝您對自己人生的負責。</p></div>`,[{t:'好',f:()=>stageDone('store')}],'phone')});return}
  say('店員','歡迎光臨！照顧自己，從好好吃飯開始喔。');
}

/* ---- 餐飲打工 ---- */
const MGR=[0,2,2],COW=[1,0,0],BEST=[0,0,0];
const STORIES=['我其實想學吉他，下班都累到不想動。','好想跟家人好好吃一頓飯，上次一起吃飯是過年。','我存錢想去冰島看極光。','我只想好好睡一覺，睡到自然醒那種。','我很喜歡做菜，但不喜歡一直做一樣的漢堡。'];
SCX.job={
  enter(S){S.step=0;S.done=0;S.off=RC.stage>4||RC.broken.job;S.si=0;
    if(!RC.broken.job&&!hasInv('badge')&&!hasInv('blank'))addInv('badge');
    if(!S.off)setTimeout(()=>{if(S&&S.id==='job')say('主管','各位，今天是非常重要的一天！每一份餐點都代表我們對顧客的承諾，希望大家拿出最好的自己。公司就像一個大家庭，只要大家願意多付出一點，我們就能一起變得更好。辛苦大家了，今天也請全力以赴！',[{t:'好。',f:()=>{S.go=1;S.gt=S.t}}])},500);
  },
  tick(S,dt){if(S.cook!=null&&S.t-S.cook>1.3){S.cook=null;S.step=1;SFX.pop()}if(S.asm!=null&&S.t-S.asm>1.4){S.asm=null;S.step=2;SFX.pop()}if(S.del!=null&&S.t-S.del>1.4){S.del=null;S.done++;S.step=0;if(S.done>=5&&!S.off){S.off=true;say('主管','辛苦了！明天也是非常重要的一天！',null,()=>stageDone('job'))}}
    if(S.cook!=null&&!S.sz){S.sz=1;SFX.sizzle()}if(S.cook==null)S.sz=0},
  draw(S){
    const t=S.t,br=RC.broken.job;
    R(0,0,320,124,'#ced4da');for(let y=0;y<124;y+=10)R(0,y,320,1,'#c4cad0');R(0,124,320,56,'#868e96');
    R(6,6,98,10,'#fff');TX('員工是我們最重要的資產。',55,11,4.4,'#1d2433');
    R(8,22,30,36,'#d4af37');R(10,24,26,26,'#fff');PS(BEST,23,50,1,0);TX('本月最佳員工',23,54,3,'#5c3a1f',null,500);
    R(44,22,62,20,'#fff');TX('休息時間：',75,28,4,'#1d2433');TX('忙完即可休息',75,36,4,'#e03131');
    // 訂單螢幕
    R(112,6,96,38,'#111');
    if(br){TX('— — —',160,24,7,'#495057')}else if(S.go&&!S.off){TX(`訂單 #${1031+S.done}`,160,15,5,'#51cf66');TX('漢堡 ×1',160,27,7,'#fff');R(120,37,80,3,'#343a40');R(120,37,80*(1-((t-(S.gt||0))%6)/6),3,'#fab005')}else if(S.off){TX('今日營業結束',160,24,5.5,'#adb5bd')}else TX('READY',160,24,6,'#51cf66');
    // 主管辦公室
    R(262,4,56,76,'#adb5bd');R(266,8,48,30,'#e7f5ff');for(let i=0;i<5;i++)R(270+i*9,34-(i*7%20)-4,6,(i*7%20)+4,'#e03131');TX('生產數值',290,12,3.4,'#495057',null,500);R(266,42,48,8,'#fff');TX('員工不是機器',290,46,3.8,'#1d2433');R(280,52,20,28,'#868e96');
    // 置物櫃
    R(0,62,26,62,'#74c0fc');for(let i=0;i<3;i++){R(2,64+i*20,22,18,'#4dabf7');R(18,72+i*20,2,4,'#1d2433')}
    // 出餐窗口（顧客）
    R(184,56,72,46,'#495057');R(188,60,64,40,br?'#fff3bf':'#e9ecef');
    if(br){PS([1,0,0],204,100,1.6,0);PS([0,1,1],222,100,1.4,0);R(234,82,10,8,'#fff');R(236,80,6,2,'#e64980');TX('生日快樂',214,66,3.6,'#e64980')}
    else{PS([0,0,1],220,100,1.6,0);}
    if(!S.go&&!S.off&&!RC.broken.job)PS(MGR,240,104,2.6,0);
    // 同事（示範洗工作牌）
    drawCow(S,t);
    // 工作台
    R(0,100,320,24,'#adb5bd');R(0,98,320,3,'#dee2e6');
    R(12,100,82,22,'#495057');R(14,98,78,4,'#212529');for(let i=0;i<3;i++){R(20+i*24,99,16,3,i===0&&(S.cook!=null||S.step>=1)?'#8a5530':'#343a40')}if(S.cook!=null)for(let i=0;i<4;i++)R(22+i*4,94-((t*20+i*5)%10),1,3,'rgba(255,255,255,.6)');
    R(104,100,72,22,'#dee2e6');R(108,101,12,4,'#ffd8a8');R(124,101,12,4,'#b2f2bb');R(140,101,12,4,'#ff8787');if(S.step>=2&&S.del==null)trayIcons(158,99,['漢堡']);
    R(184,100,72,6,'#868e96');if(S.del!=null){const k=(t-S.del)/1.4,x=196+k*40;if(k<.75){trayIcons(x,95,['漢堡'])}else if(k<.85){R(x,96,8,4,'rgba(255,255,255,.7)')}}
    R(262,98,54,24,'#dee2e6');R(266,102,46,16,'#adb5bd');R(284,86,4,14,'#868e96');R(284,86,12,3,'#868e96');
    if(S.cowBlank)R(296,99,10,6,'#fff');
    R(238,124,22,30,'#495057');R(240,120,18,4,'#343a40');for(let i=0;i<4;i++)trayIcons(240+(i%2)*8,112-(i>>1)*4,['漢堡']);
    // 煎台上的肉：生的 → 熟的
    if(S.cook!=null){const k=Math.min(1,(S.t-S.cook)/1.3),c=k<.5?'#e8828a':k<.85?'#b0704a':'#7a4a2a';R(21,95,14,4,c);R(22,94,12,1,c)}
    else if(S.step===1&&S.asm==null){R(22,94,12,4,'#7a4a2a')}
    // 備料台：麵包、肉、起司、生菜、番茄一層一層疊上去
    if(S.step===1||S.asm!=null){const u=S.asm!=null?S.t-S.asm:-1,L=[['#d9a066',4],['#7a4a2a',3],['#ffd43b',1],['#69db7c',2],['#ff6b6b',2],['#e8a33d',4]],bx=150;let y=100;
      L.forEach(([c,h],i)=>{if(i===0||u>=i*.22){const drop=u>=0&&u<i*.22+.15&&i>0?(1-(u-i*.22)/.15)*10:0;y-=h;R(bx-7+(i===5?0:0),y-drop,14,h,c);if(i===5){R(bx-6,y-1-drop,12,1,'#e8a33d');R(bx-3,y+1-drop,1,1,'#fff3bf');R(bx+2,y+1-drop,1,1,'#fff3bf')}}});}
    if(S.go&&!S.off&&!RC.broken.job){const pu=.55+Math.sin(t*6)*.45;let b=null,lb='';
      if(S.cook!=null){lb='煎肉中…';b=[12,94,82,28];R(20,116,60,3,'#343a40');R(20,116,60*Math.min(1,(t-S.cook)/1.3),3,'#fab005')}
      else if(S.asm!=null){lb='組裝中…';b=[104,94,72,28]}
      else if(S.del!=null){lb='出餐中…';b=[184,56,72,52]}
      else if(S.step===0){lb='① 點煎台：煎肉';b=[12,94,82,28]}
      else if(S.step===1){lb='② 點備料台：組裝漢堡';b=[104,94,72,28]}
      else if(S.step===2){lb='③ 點出餐口：出餐';b=[184,56,72,52]}
      if(b){g.strokeStyle=`rgba(255,212,59,${pu})`;g.lineWidth=1.5;g.strokeRect(b[0]+.5,b[1]+.5,b[2],b[3]);const w=Math.max(b[2],76);R(b[0]+b[2]/2-w/2,b[1]-11,w,10,'rgba(29,36,51,.92)');TX(lb,b[0]+b[2]/2,b[1]-6,4.4,'#ffd43b')}}
    R(0,124,320,4,'#dee2e6');
    R(296,128,22,48,'#6b4a2b');R(299,131,16,42,'#7a5230');TX('出口',307,138,3.6,'#fff');
  },
  hot(S){return[
    {x:12,y:96,w:82,h:26,f:S=>{if(RC.broken.job||S.off)return;if(!S.go)return toast('SYSTEM','等主管說完話再開始。');if(S.step===0&&S.cook==null)S.cook=S.t;else if(S.step===2)toast('SYSTEM','漢堡做好了，拿去出餐口。')}},
    {x:104,y:96,w:72,h:26,f:S=>{if(S.step===1&&S.asm==null){S.asm=S.t;SFX.click()}else if(S.step===0&&S.go&&!S.off&&S.cook==null)toast('SYSTEM','先把肉煎好。')}},
    {x:184,y:56,w:72,h:52,f:S=>{if(RC.broken.job)return say('客人',['今天是我女兒的生日，謝謝你們做的餐。','我們一家難得一起出來吃飯。','我是真的很餓才來的，哈哈。'][Math.floor(S.t/4)%3]);if(S.step===2&&S.del==null)S.del=S.t}},
    {x:236,y:110,w:26,h:44,f:()=>modal(`<div class="book"><p>垃圾桶裡塞滿了做好、卻沒有人吃的漢堡。</p></div>`)},
    {x:0,y:62,w:26,h:62,f:()=>modal(`<div class="notes">${[1,2,3].map(()=>`<div class="note photo"><p>（全家福照片）</p><p>我的家人</p></div>`).join('')}</div>`)},
    {x:8,y:22,w:30,h:36,f:()=>modal(`<div class="book"><h3>本月最佳員工</h3><p>RC-0001</p><p class="fine">連續 1,024 天未休息</p></div>`)},
    {x:262,y:94,w:54,h:28,use:{badge:S=>{S.mode='badge';S.wear=0;S.water=false}},f:S=>{if(S.cowBlank)modal(`<div class="badge blank"></div>`)}},
    {x:120,y:40,w:60,h:70,when:()=>RC.broken.job,f:S=>{say('同事',STORIES[S.si++%STORIES.length])}},
    {x:296,y:128,w:22,h:48,f:S=>{
      if(RC.broken.job)return modal(`<div class="ph"><p>要去哪裡？</p></div>`,[{t:'離開餐廳',f:()=>closeScene()},{t:'走進後面的走廊',f:()=>warpTo('other')},{t:'留下來'}]);
      if(!S.off){toast('SYSTEM',`距離下班還有 ${Math.max(1,5-S.done)} 張訂單。`);return}closeScene()}}
  ]}
};
function drawCow(S,t){
  const u=S.go?t-(S.gt||0)-6:-1;let x=140,y=104,d=0,f=0,gone=false;
  if(u>=0&&u<2){x=140+u/2*148;d=2;f=Math.floor(t*8)%3}else if(u>=2&&u<6.5){x=288;d=3}else if(u>=6.5&&u<8.5){x=288+(u-6.5)/2*20;d=2;f=Math.floor(t*8)%3;S.cowBlank=1}else if(u>=8.5){gone=true;S.cowBlank=1}
  if(RC.broken.job){PS(COW,140,104,2.6,0);return}
  if(gone)return;
  PS(COW,x,y,2.6,d,f);
  if(u>=2&&u<6.5){for(let i=0;i<4;i++)R(286+((t*30+i*3)%4),88+((t*60+i*7)%10),1,3,'#74c0fc');const a=Math.max(0,1-(u-2)/4.5);R(290,92,10,6,'#fff');g.globalAlpha=a;R(291,93,8,1,'#1d2433');R(291,95,6,1,'#1d2433');g.globalAlpha=1}
}
MODES.badge={
  draw(S){R(30,20,260,140,'#adb5bd');R(40,50,240,100,'#ced4da');R(52,62,216,80,'#868e96');
    R(150,22,20,30,'#495057');R(150,22,50,8,'#495057');R(196,22,8,14,'#495057');CI(160,30,7,S.water?'#1971c2':'#e03131');
    if(S.water){for(let i=0;i<10;i++)R(198+Math.sin(S.t*30+i)*1.5,36+((S.t*120+i*9)%100),2,6,'rgba(116,192,252,.85)')}
    R(110,80,100,56,'#fff');R(110,80,100,10,'#2f6fe4');const a=Math.max(0,1-(S.wear||0));g.globalAlpha=a;TX('REAL CITY FOOD SERVICE',160,85,4.5,'#fff');TX('職稱：餐飲工作者',160,99,5.5,'#1d2433');TX('員工編號：RC-0830',160,110,5.5,'#1d2433');TX('狀態：工作中',160,121,5.5,'#1d2433');TX('您的身分，就是您的使命。',160,131,3.6,'#868e96',null,500);g.globalAlpha=1;
    if(S.wear>=1){g.globalAlpha=1;R(110,80,100,10,'#dee2e6')}
  },
  down(S,p){if(Math.hypot(p.x-160,p.y-30)<(ptr.touch?19:12)){S.water=!S.water;SFX.water(S.water)}S.lp={...p}},
  drag(S,p){if(!S.water||S.wear>=1)return;if(p.x>110&&p.x<210&&p.y>80&&p.y<136){const d=Math.hypot(p.x-S.lp.x,p.y-S.lp.y);S.wear=(S.wear||0)+d*.0035;if(Math.random()<.3)SFX.rub();if(S.wear>=1){S.wear=1;RC.broken.job=true;delInv('badge');addInv('blank');rcSave();setTimeout(()=>{if(S){S.mode=null;S.water=false}},1200)}}S.lp={...p}}
};

/* ---- 上班線：REAL 公寓、REAL 企業 ---- */
const homeId=()=>RC.role==='work'?'apt':'dorm';
function enterBld(i){if((i===1&&RC.role==='work')||(i===9&&RC.role!=='work')){toast('SYSTEM','這不是你的住處。');return}openScene(SCN_BY_BLD[i])}
function assignRole(){
  // 舊存檔（還沒有身分）也從早上被鬧鐘叫醒重新開始
  RC.stage=0;RC.clk=0;RC.tray=null;RC.bkf=null;
  // 依設定的機率分配；有其他玩家時，選讓全場比例最接近設定的那邊
  {const pw=workRatio(),[a,b]=peerRoles(),n=a+b;
   if(!n)RC.role=Math.random()<pw?'work':'stu';
   else{const dW=Math.abs((b+1)/(n+1)-pw),dS=Math.abs(b/(n+1)-pw);RC.role=dW<dS?'work':dS<dW?'stu':(Math.random()<pw?'work':'stu')}}
  applyRole();rcSave();
  RC.roleNew=1;rcSave();
}
ITEMS.card={n:'打卡卡',d:''};
function cardModal(){
  const rows=[];for(let d=1;d<=Math.min(RC.day,6);d++)rows.push(`<li><b>第 ${d} 天</b>08:59　18:00</li>`);
  modal(`<div class="ph"><h3>打卡卡　RC-1730</h3><ul>${rows.join('')}<li><b>⋯</b></li><li><b>第 1,024 天</b>08:59　18:00</li><li><b>第 1,025 天</b>08:59　18:00</li></ul><p class="fine">未來的欄位已經蓋好章了。</p><p class="fine">此卡為您的人生紀錄。請妥善保管，勿折損、勿遺失、勿銷毀。</p></div>`,[{t:'收起'}],'phone');
}
// 公寓：跟宿舍幾乎一樣，只是換了幾樣東西
SCX.apt=Object.assign({},SCX.dorm,{
  draw(S,dp){SCX.dorm.draw(S,dp);const ev=S.ev;
    if(!ev){R(20,52,70,22,'#adc6dd');[[22,14],[34,20],[48,10],[60,18],[74,12]].forEach(([x,h])=>{R(x,74-h-8,11,h+8,'#7d93ab');for(let k=0;k<3;k++)R(x+2+(k%2)*5,74-h-4+k*5,2,2,'#e9ecef')})}
    else{[[22,14],[34,20],[48,10],[60,18],[74,12]].forEach(([x,h])=>{R(x,74-h-8,11,h+8,'#0b1024');for(let k=0;k<3;k++)R(x+2+(k%2)*5,74-h-4+k*5,2,2,'#ffe066')})}
    R(54,20,2,54,'#6b4a2b');R(20,46,70,2,'#6b4a2b');
    R(207,18,24,30,'#d4af37');R(209,20,20,26,'#fff');TX('全勤',219,28,5,'#e03131');TX(`${1023+RC.day}天`,219,38,3.6,'#495057',null,500);
    R(198,90,15,6,'#495057');R(198,90,15,1,'#adb5bd');
    R(240,8,38,10,'#fff');TX('上班族的家',259,13,4,'#1d2433');
  },
  hot:SCX.dorm.hot.map(h=>h.x===196?{...h,f:()=>modal(`<div class="book"><h2>員工手冊</h2><p class="sub">REAL 企業</p><p>第 1 章：準時</p><p>第 2 章：準時</p><p>第 3 章：準時</p><p>第 4 章：如何在準時的同時保持熱情</p><p class="fine">本手冊適用於所有員工。</p></div>`)}:h)
    .concat([{x:207,y:18,w:24,h:30,f:()=>modal(`<div class="book"><h3>全勤獎</h3><p>連續 ${1023+RC.day} 天準時打卡</p><p class="fine">頒發單位：REAL 企業　｜　下一張獎狀已經印好了。</p></div>`)}])
});
// 公司
const OFF_COW=[[0,1,2],[1,2,1],[0,0,0]],OFF_BOSS=[0,2,2];
const OFF_STORIES=['我其實很會畫畫，以前想當插畫家。','我每天都說明天再請假，已經說了三年。','我好想在白天看一次海。','我女兒今天第一次上台表演，我本來想去的。','我不知道如果不上班，我是誰。'];
SCX.office={
  enter(S){S.si=0;S.vis=RC.role!=='work';S.meet=false;
    if(S.vis){setTimeout(()=>{if(S&&S.id==='office')say('櫃台','您好，訪客請在這裡等候。……您要找誰？算了，大家都在忙。')},500);return}
    if(RC.stage===2&&!RC.clk)setTimeout(()=>{if(S&&S.id==='office')toast('SYSTEM','請先到左邊的打卡機打卡。')},500);
    else if(RC.stage===2&&RC.clk)S.meetGo=S.t+.8;
    else if(RC.stage===4&&!RC.broken.office)setTimeout(()=>{if(S&&S.id==='office')toast('SYSTEM','下午工作：到自己的座位處理報表。')},500);
  },
  tick(S){if(S.meetGo!=null&&S.t>S.meetGo&&!dlgOpen()){S.meetGo=null;startMeeting(S)}},
  draw(S){
    const t=S.t,br=RC.broken.office;
    R(0,0,320,118,'#dfe6ee');for(let x=0;x<320;x+=40)R(x,0,1,118,'#d3dbe4');R(0,116,320,4,'#adb5bd');R(0,120,320,60,'#5c6b7a');for(let x=0;x<320;x+=16)for(let y=122;y<180;y+=10)R(x+((y/10|0)%2)*8,y,6,1,'#52606e');
    for(const x of[40,150,250])R(x,1,40,3,'#fff');
    // 假窗戶（其實是海報）
    R(50,10,54,42,'#868e96');R(52,12,50,38,'#8fd3ff');R(58,20,16,5,'#fff');R(62,17,8,3,'#fff');R(80,32,14,4,'#fff');R(52,40,50,10,'#74c0fc');R(76,12,1,38,'#868e96');
    if(S.peek!=null&&t-S.peek<3){g.fillStyle='#dfe6ee';g.beginPath();g.moveTo(102,12);g.lineTo(88,12);g.lineTo(102,26);g.fill();g.fillStyle='#f8f9fa';g.beginPath();g.moveTo(88,12);g.lineTo(102,26);g.lineTo(92,24);g.fill()}
    // 白板／晨會投影
    R(110,6,100,54,'#495057');R(112,8,96,50,'#fff');
    if(br){TX('（空白）',160,33,5,'#ced4da',null,500)}
    else{TX(S.meet?'晨會':'本季目標',160,15,5.5,'#1d2433');TX('跟上一季一樣',160,25,4.5,'#e03131');for(let i=0;i<4;i++){R(128+i*18,52-20,10,20,'#4dabf7');TX(`Q${i+1}`,133+i*18,55,3,'#868e96',null,500)}R(124,51,74,1,'#868e96')}
    // 牆上時鐘（永遠 08:59）
    CI(222,16,9,'#1d2433');CI(222,16,7,'#fff');if(br){const a=t*.5;g.strokeStyle='#1d2433';g.lineWidth=1.2;g.beginPath();g.moveTo(222,16);g.lineTo(222+Math.cos(a)*6,16+Math.sin(a)*6);g.stroke()}else{R(221,10,2,6,'#1d2433');R(222,15,5,2,'#e03131')}
    TX(br?'':'08:59',222,30,3.6,'#868e96',null,500);
    // 打卡機與卡架
    R(10,34,28,46,'#868e96');R(12,36,24,42,'#adb5bd');R(14,40,20,10,'#111');TX(br?'--:--':'08:59',24,45.5,5,br?'#495057':'#51cf66');R(18,56,12,2,'#111');TX('打卡',24,66,4,'#1d2433');
    if(S.stamp!=null&&t-S.stamp<.8){R(16,52,16,10,'#fff');R(16,52,16,2,'#e03131')}
    R(10,82,28,22,'#ced4da');for(let i=0;i<8;i++)R(12+(i%4)*6,84+(i>>2)*10,4,8,'#fff');
    // 飲水機
    R(44,70,14,46,'#e9ecef');R(45,58,12,14,'#a5d8ff');R(46,60,10,10,'#d0ebff');R(48,84,6,3,'#4dabf7');
    // 主管（晨會時出現在白板前）
    if(S.meet&&!br)PS(OFF_BOSS,160,96,2.2,0,0);
    // 同事
    const typ=!br&&Math.floor(t*6)%2;
    OFF_COW.forEach((lk,i)=>{const x=66+i*62;R(x-2,74,2,50,'#adb5bd');
      PS(lk,x+29,116,2.2,br?0:3,0);
      if(!br){R(x+21,85+typ,4,3,SKIN);R(x+33,85+(1-typ),4,3,SKIN)}
      R(x,98,58,6,'#a07850');R(x,104,58,20,'#7a5230');R(x+18,80,22,16,'#212529');R(x+20,82,18,12,br?'#343a40':'#74c0fc');if(!br)for(let k=0;k<3;k++)R(x+22,84+k*3,14,1,'#fff');R(x+27,96,4,2,'#343a40')});
    // 自己的座位
    R(250,74,2,50,'#adb5bd');R(252,98,34,6,'#a07850');R(252,104,34,20,'#7a5230');R(258,80,22,16,'#212529');R(260,82,18,12,'#74c0fc');TX('報表',269,88,3.6,'#1d2433');R(262,108,14,10,'#343a40');R(254,99,12,3,'#fff');TX('RC-1730',260,100.5,2.4,'#1d2433',null,500);
    // 出口
    R(286,22,30,70,'#6b4a2b');R(289,25,24,64,'#7a5230');CI(309,58,2,'#d4af37');R(292,12,18,8,'#2f9e44');TX('出口',301,16,3.6,'#fff');
    // 碎紙機（同事示範：每 30 秒會有人來碎一張紙）
    R(290,94,26,30,'#495057');R(292,94,22,3,'#111');R(294,104,14,10,'#ffe066');TX('機密',301,109,3.2,'#1d2433');R(292,116,22,6,'#343a40');for(let k=0;k<6;k++)R(294+k*3,117,1,4,'#fff');
    const du=(t%30)-12;if(!br&&du>0&&du<4){PS(OFF_COW[1],278,122,2.2,2,Math.floor(t*6)%3);if(du>1.2&&du<3){R(296,88-(du-1.2)*4,10,8,'#fff');if(Math.floor(t*10)%2)SFX.rattle&&0}}
    if(S.shredFx!=null&&t-S.shredFx<2)for(let k=0;k<10;k++)R(292+(k*7)%22,118+((t-S.shredFx)*30+k*5)%10,1,3,'#fff');
    if(S.vis){R(4,4,60,10,'rgba(29,36,51,.85)');TX('訪客',34,9,4.5,'#fff')}
  },
  hot(S){return[
    {x:10,y:34,w:28,h:46,f:S=>clockIn(S)},
    {x:10,y:82,w:28,h:22,f:()=>modal(`<div class="book"><p>每個人的打卡卡都插在這裡。</p><p>你抽出幾張看了看：每一張上面的時間都一樣，連還沒到的日子都已經蓋好章了。</p></div>`)},
    {x:50,y:10,w:54,h:42,f:S=>{S.peek=S.t;SFX.page();setTimeout(()=>modal(`<div class="book"><p>這扇窗戶是一張海報。</p><p>右上角翹起來了，後面是白色的牆。</p></div>`),500)}},
    {x:110,y:6,w:100,h:54,f:()=>modal(`<div class="book"><h3>本季目標</h3><p>跟上一季一樣。</p><p class="fine">上一季目標：跟上上季一樣。</p><p class="fine">上上季目標：（檔案不存在）</p></div>`)},
    {x:212,y:6,w:20,h:30,f:()=>modal(`<div class="book"><p>${RC.broken.office?'時鐘的指針開始動了。':'時鐘停在 08:59。好像從來沒有動過。'}</p></div>`)},
    {x:42,y:56,w:18,h:62,f:()=>chain([['同事 A','今天好忙喔。'],['同事 B','對啊，跟昨天一樣忙。'],['同事 A','明天應該也會很忙。'],['同事 B','對啊。']])},
    ...OFF_COW.map((lk,i)=>({x:66+i*62,y:74,w:58,h:50,f:S=>{if(RC.broken.office)return say('同事',OFF_STORIES[(S.si++ +i)%OFF_STORIES.length]);say('同事','（打字中）……嗯？有事嗎？我在做跟昨天一樣的報表。')}})),
    {x:250,y:74,w:36,h:50,f:S=>{if(S.vis)return toast('SYSTEM','這不是你的座位。');if(RC.stage===4&&!S.sheetDone){S.mode='sheet';S.rows=0;updateSceneUI()}else toast('SYSTEM',RC.stage<4?'現在不是處理報表的時間。':'今天的報表已經完成。')}},
    {x:288,y:92,w:30,h:32,use:{card:S=>{S.mode='shred';S.sp=0;S.lp=null;updateSceneUI()}},f:S=>modal(`<div class="book"><p>碎紙機。上面貼著便利貼：</p><p><b>機密文件請碎掉。</b></p><p class="fine">${RC.broken.office?'裡面塞滿了紙屑。':'剛剛有同事碎了一張空白的紙。'}</p></div>`)},
    {x:286,y:22,w:30,h:70,f:S=>{
      if(RC.broken.office&&!S.vis)return modal(`<div class="ph"><p>要去哪裡？</p></div>`,[{t:'離開公司',f:()=>closeScene()},{t:'走進樓梯間',f:()=>warpTo('other')},{t:'留下來'}]);
      if(!S.vis&&RC.stage===2)return toast('SYSTEM',RC.clk?'晨會還沒結束。':'請先打卡。');
      if(!S.vis&&RC.stage===4&&!S.sheetDone)return toast('SYSTEM','報表還沒完成，距離下班還有 3 列。');
      closeScene()}}
  ]}
};
function clockIn(S){
  if(S.vis)return toast('SYSTEM','訪客無法打卡。');
  if(RC.broken.office)return modal(`<div class="book"><p>打卡機的螢幕暗掉了，只顯示 --:--。</p></div>`);
  if(RC.stage===2&&!RC.clk){RC.clk=1;rcSave();addInv('card');S.stamp=S.t;SFX.ding();toast('08:59','打卡成功。　（道具欄：打卡卡）');S.meetGo=S.t+1.6;return}
  toast('SYSTEM','打卡機：今日已打卡　08:59');
}
function startMeeting(S){
  S.meet=true;chain([['主管','各位早安，今天的晨會只有一個重點。'],['主管','本季目標：跟上一季一樣。'],['同事','請問上一季的目標是？'],['主管','跟上上季一樣。'],['同事們','（一起點頭）'],['主管','很好，大家都很清楚。散會，各自回座位。']],()=>{S.meet=false;stageDone('office')});
}
MODES.sheet={
  draw(S){R(20,8,280,156,'#212529');R(26,14,268,136,'#fff');R(26,14,268,10,'#2f9e44');TX('報表_最終版_最終版(3).xlsx',160,19,4.5,'#fff');
    const H=['日期','業績','備註'],X=[40,120,200];H.forEach((h,i)=>{R(X[i]-10,28,i===2?90:78,9,'#e9ecef');TX(h,X[i]+(i===2?30:28),32.5,4,'#1d2433')});
    const n=4+S.rows;for(let r=0;r<Math.min(n,9);r++){const y=40+r*10,d=RC.day-(n-1-r);TX(`第 ${1023+d} 天`,68,y+4,3.8,'#495057',null,500);TX('100%',148,y+4,3.8,'#495057',null,500);TX('與昨日相同',230,y+4,3.8,'#495057',null,500);R(30,y+8,260,1,'#f1f3f5')}
    R(110,134,100,13,'#2f9e44');TX('複製上一列',160,140.5,5,'#fff');TX(`今日進度 ${S.rows} / 3`,160,156,4,'#adb5bd',null,500)},
  down(S,p){if(p.x>110&&p.x<210&&p.y>134&&p.y<147&&S.rows<3){S.rows++;SFX.click();if(S.rows>=3){S.sheetDone=true;setTimeout(()=>{if(!S)return;S.mode=null;updateSceneUI();say('主管','辛苦了！明天也是非常重要的一天！',null,()=>stageDone('office'))},700)}}}
};
MODES.shred={
  draw(S){const t=S.t;TX(S.sp>=1?'……':'把打卡卡往下拖，送進碎紙機',160,14,5.5,'#fff');
    R(70,96,180,76,'#495057');R(70,96,180,6,'#343a40');R(84,92,152,6,'#111');R(232,110,10,6,'#51cf66');TX('機密文件請碎掉',160,140,5,'#ced4da');
    const cy=26+Math.min(1,S.sp)*70;g.save();g.beginPath();g.rect(0,0,320,94);g.clip();R(120,cy,80,52,'#fff');R(120,cy,80,8,'#fab005');TX('打卡卡　RC-1730',160,cy+4,3.6,'#1d2433');for(let k=0;k<4;k++)TX('08:59　18:00',160,cy+16+k*8,3.6,'#495057',null,500);g.restore();
    if(S.sp>0)for(let k=0;k<Math.floor(Math.min(1,S.sp)*26);k++){const x=120+(k*13)%80,yy=104+((t*40+k*9)%60);R(x,yy,2,6,'#fff')}},
  down(S,p){S.lp={...p}},
  drag(S,p){if(S.sp>=1||!S.lp)return;if(p.x>100&&p.x<220){const d=p.y-S.lp.y;if(d>0){S.sp+=d/95;if(Math.random()<.35)SFX.rub();if(S.sp>=1){S.sp=1;SFX.tear();SFX.rattle();
      RC.broken.office=true;delInv('card');rcSave();S.shredFx=S.t;setTimeout(()=>{if(S&&S.id==='office'){S.mode=null;updateSceneUI();toast('……','碎紙機發出很長的一聲。辦公室突然安靜了，所有人都轉過頭來看你。')}},1300)}}}S.lp={...p}}
};

// 起床：鬧鐘吵醒、睜開眼睛，關掉鬧鐘後手機給今天的指示
function morningHTML(){const nw=RC.roleNew,w=RC.role==='work';RC.roleNew=0;rcSave();
  return `<div class="ph"><div class="phd">${w?'07:00':'07:30'}　🔔 鬧鐘已關閉</div><p style="margin:8px 0 4px;font-size:17px"><b>☀ 早安！新的一天開始了。</b></p>${nw?`<p class="sys">系統已為您分配身分：<b>${w?'上班族':'大學生'}</b><br><span class="fine">分配機率：學生 ${100-Math.round(workRatio()*100)}%・上班族 ${Math.round(workRatio()*100)}%</span><br>住處：${w?'REAL 公寓':'宿舍'}　｜　${w?'公司：REAL 企業':'學校：REAL 大學'}</p>`:''}<p class="fine">以下是 SYSTEM 為你安排好的今日行程，請依序完成。第一步：${STG[1]?STG[1].t+' '+STG[1].n+'（'+STG[1].p+'）':''}</p></div>`+todoHTML()}
function drawWake(S){const u=S.t;
  if(u<3){const o=u<1.2?0:Math.min(1,(u-1.2)/1.5),bl=(u>1.7&&u<1.85)||(u>2.3&&u<2.42),h=bl?90:90*(1-o);
    R(0,0,320,Math.ceil(h),'#000');R(0,180-Math.ceil(h),320,Math.ceil(h),'#000');
    if(u<1.5){const sh=Math.sin(u*50)*1.5;TX('鈴鈴鈴——',160+sh,84,10,'#fff');TX('……好吵。',160,102,5,'#adb5bd',null,500)}}
  if(u>2.8&&S.ring&&!S.mode){const by=Math.sin(S.t*6)*2;R(116,56+by,62,12,'rgba(29,36,51,.92)');TX('點鬧鐘關掉它',147,62+by,4.6,'#fff');g.fillStyle='rgba(29,36,51,.92)';g.beginPath();g.moveTo(142,68+by);g.lineTo(152,68+by);g.lineTo(147,74+by);g.fill()}
}
// 同一個第一人稱場景裡的其他玩家（例如早餐店）
const PEER_SLOT={bfast:[[262,172],[290,174],[312,170],[22,178],[50,180],[236,178],[100,180],[128,182]]};
function drawPeers(sc){
  const L=peersIn(sc),P=PEER_SLOT[sc];if(!L.length||!P)return;const now=performance.now()/1000;
  L.slice(0,P.length).forEach((r,i)=>{const[x,y]=P[i];g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,y,9,3,0,0,7);g.fill();
    PS(r.lk,x,y,2.4,3,0);
    const tg=`玩家 ${i+1}`;R(x-11,y-66,22,8,'rgba(255,122,26,.92)');TX(tg,x,y-62,3.6,'#fff');
    let txt='';if(Number.isInteger(r.ph)&&r.ph>=0&&now-(r.phT||0)<4)txt=PHRASES[r.ph];else if(r.em&&now-(r.emT||0)<2.5)txt=['❗','❓','❤','♪'][r.em-1]||'';
    if(txt){g.font='700 4.6px "Noto Sans TC",sans-serif';const w=Math.min(90,g.measureText(txt).width+8);R(x-w/2,y-80,w,11,'#fffdf7');R(x-1,y-69,3,2,'#fffdf7');TX(txt,x,y-74.5,4.6,'#1d2433')}
  });
}
// 另一邊的監視螢幕（走到牆邊時打開）
SCX.mons={
  draw(S){R(0,0,320,180,'#0b0e16');for(let i=0;i<6;i++)monDraw(i,14+(i%3)*102,14+(i/3|0)*70,94,56,S.t+i*4);for(let i=0;i<6;i++)TX(MONN[i],61+(i%3)*102,76+(i/3|0)*70,4,'#868e96',null,500);
    R(120,160,80,14,'#343a40');TX('離開螢幕',160,167,5,'#fff')},
  hot(S){const h=[];for(let i=0;i<6;i++)h.push({x:14+(i%3)*102,y:14+(i/3|0)*70,w:94,h:56,f:S=>{S.mode='mon';S.mi=i;updateSceneUI()}});h.push({x:120,y:158,w:80,h:18,f:()=>closeScene()});return h}
};
function othExit(){modal(`<div class="book"><p>門的另一邊很亮。</p><p class="fine">走出去之後，就回不來了。離開的人會從外面看著這個世界。</p></div>`,[{t:'走出去',f:()=>leaveWorld()},{t:'還不要'}])}
// 第一人稱場景也跟著世界一起崩解
function sceneCollapse(S){const v=cSev();if(v<=0)return;g.save();g.globalCompositeOperation='saturation';g.fillStyle=`rgba(128,128,128,${Math.min(.85,v*.8)})`;g.fillRect(0,0,320,180);g.restore();
  const thr=1.08-v*.68;for(let y=0;y<180;y+=12)for(let x=0;x<320;x+=12){const e=Math.max(Math.abs(x+6-160)/160,Math.abs(y+6-90)/90),q=.65*e+.35*hs(x*3+1,y*5+7);if(q>thr){R(x,y,12,12,'#05070b');R(x,y,12,.5,'rgba(47,111,228,.5)')}}
  if(Math.random()<v*.4){const y=Math.random()*170,h=3+Math.random()*10;try{g.drawImage(scv,0,y*SK,SW*SK,h*SK,(Math.random()-.5)*20*v,y,SW,h)}catch(e){}}}
/* ---- 隱藏空間：THE OTHER SIDE ---- */
const AWK=[{lk:[1,2,0],x:46,y:170,n:'A',l:'我第一次來這裡的時候，還以為自己終於破關了。可是後來才發現，根本沒有人告訴我接下來要做什麼。'},
 {lk:[0,1,2],x:96,y:176,n:'B',l:'你有沒有想過，外面那些人其實不一定覺得自己不自由？'},
 {lk:[1,0,1],x:150,y:172,n:'C',l:'我還是每天去上課啊。只是現在，我知道自己也可以不去。'},
 {lk:[0,0,1],x:204,y:176,n:'D',l:'有時候我很懷念原本的生活。至少每天醒來的時候，我知道自己該做什麼。'},
 {lk:[1,1,2],x:250,y:150,n:'E',d:3,l:'我們每天坐在這裡看他們。但你有沒有想過，這是不是另一種循環？'},
 {lk:[0,2,0],x:292,y:172,n:'F',l:'如果你已經知道世界是怎麼運作的，那你現在想做什麼？'},
 {lk:[0,1,0],x:62,y:138,n:'G',s:1.9,l:'新來的？這裡也有這裡的規矩。第一條：不要再回去那邊。每天早上九點，記得來看螢幕。'}];
const MONS=[['dorm',{ev:false,ring:true}],['bfast',{ph:0}],['class',{}],['store',{mw:0}],['job',{step:0,done:0,go:1,gt:-99}],['dorm',{ev:true}]];
const MONN=['宿舍','早餐店','教室','便利商店','餐飲店','宿舍電腦'];
function monDraw(i,x,y,w,h,t){const[id,o]=MONS[i];R(x-2,y-2,w+4,h+4,'#2b2f3a');R(x,y,w,h,'#000');g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);g.scale(w/320,h/180);
  const fs=Object.assign({t:t%30,li:-1,bits:[],torn:0,slip:false,mode:null},o);try{SCX[id].draw(fs,1)}catch(e){}g.restore();R(x,y,w,h,'rgba(80,180,255,.14)');for(let k=0;k<h;k+=3)R(x,y+k,w,1,'rgba(0,0,0,.18)')}
SCX.other={
  enter(S){},
  draw(S){const t=S.t;
    R(0,0,320,180,'#14171f');R(0,118,320,62,'#1c2029');
    for(let i=0;i<6;i++)monDraw(i,48+(i%3)*76,12+(i/3|0)*46,68,38,t+i*4);
    R(4,14,36,52,'#e9ecef');R(8,18,28,44,'#f8f9fa');R(8,38,28,2,'#868e96');R(20,18,2,44,'#868e96');R(8,18,14,20,'#dee2e6');R(22,40,14,22,'#14171f');TX('?',29,52,6,'#495057');
    TX('真正自由的人，不應該再回去。',160,104,5.5,'#ced4da',null,400);R(98,108,124,1,'rgba(206,212,218,.3)');
    for(let i=0;i<14;i++)R(20+(i*41)%280,150+(i*13)%26,3,2,'#f8f9fa');
    R(150,160,14,6,'#fff');R(176,166,10,6,'#fff');R(78,158,12,8,'#2f6fe4');TX('DAY 1',84,162,2.6,'#fff');
    R(230,164,14,3,'#ff922b');R(232,167,2,8,'#868e96');R(118,152,3,14,'#ff922b');
    for(const a of AWK)PS(a.lk,a.x,a.y,a.s||2.4,a.d||0);
    R(0,66,22,64,'#343a40');R(3,69,16,58,'#495057');CI(16,100,1.5,'#adb5bd');
    {const gl=.6+Math.sin(t*2)*.2;R(282,4,34,58,'#2b2f3a');g.globalAlpha=gl;R(285,7,28,52,'#f8f9fa');g.globalAlpha=gl*.35;R(278,0,42,66,'#fff');g.globalAlpha=1;for(let i=0;i<6;i++)R(286+((t*9+i*5)%26),62+((t*13+i*3)%10),1,1,'rgba(255,255,255,.6)')}
    if(RC.broken.class){R(298,66,22,64,'#343a40');R(301,69,16,58,'#d3f9d8');for(let i=0;i<5;i++)R(295-i*4,72+i*11,4,2,'rgba(211,249,216,.4)')}
  },
  hot(S){const h=[];for(let i=0;i<6;i++)h.push({x:48+(i%3)*76,y:12+(i/3|0)*46,w:68,h:38,f:S=>{S.mode='mon';S.mi=i}});
    for(const a of AWK)h.push({x:a.x-14,y:a.y-56*(a.s||2.4)/2.4,w:28,h:58,f:()=>say(a.n,a.l)});
    h.push({x:0,y:66,w:22,h:64,f:()=>closeScene()});
    h.push({x:282,y:4,w:34,h:58,f:()=>modal(`<div class="book"><p>門的另一邊很亮。</p><p class="fine">走出去之後，就回不來了。</p></div>`,[{t:'走出去',f:()=>leaveWorld()},{t:'還不要'}])});
    h.push({x:298,y:66,w:22,h:64,when:()=>RC.broken.class,f:()=>openScene('campus')});
    h.push({x:4,y:14,w:36,h:52,f:()=>modal(`<div class="book"><p>一張只畫了一半的城市地圖。另一半是空白的。</p></div>`)});
    return h}
};
MODES.mon={draw(S){monDraw(S.mi,30,10,260,146,S.t);TX(MONN[S.mi],160,166,6,'#adb5bd')},down(){}};
/* ---- 校園（撕掉課本後才找得到） ---- */
SCX.campus={
  draw(S){const t=S.t;
    R(0,0,320,90,'#a5d8ff');R(30,16,30,6,'#fff');R(36,12,18,4,'#fff');R(210,24,36,6,'#fff');R(218,20,20,4,'#fff');
    R(100,30,120,62,'#e9e3d3');R(96,26,128,8,'#a45a3a');for(let i=0;i<5;i++)R(110+i*24,40,8,52,'#fff');R(140,70,40,22,'#6b4a2b');R(130,30,60,8,'#fff');TX('圖書館',160,34,4.5,'#1d2433');
    R(0,88,320,92,'#69db7c');for(let i=0;i<60;i++)R((i*53)%320,92+(i*37)%86,2,1,'#51cf66');
    g.fillStyle='#e9d8b6';g.beginPath();g.moveTo(140,92);g.lineTo(180,92);g.lineTo(250,180);g.lineTo(150,180);g.fill();
    R(36,60,10,44,'#6b4a2b');CI(41,54,26,'#2f9e44');CI(26,62,14,'#237a33');CI(58,60,16,'#40c057');R(20,104,40,5,'#8a5530');
    PS([1,2,1],30,108,2,0);PS([0,1,2],52,106,2,0);
    PS([1,0,2],250,150,2.2,1);PS([0,2,1],280,156,2.2,1);
    for(let i=0;i<6;i++){const s=S.ps!=null&&t-S.ps<3?(t-S.ps)*50:0,x=200+(i*13)%60+s*(i%2?1:-1),y=120+(i*7)%20-s;R(x,y,8,5,'#8e98a8');R(x+6,y-2,3,3,'#7d8799')}
    R(0,170,320,10,'rgba(0,0,0,.08)');
  },
  hot:[
    {x:190,y:110,w:80,h:40,f:S=>{S.ps=S.t;SFX.flap(.8)}},
    {x:14,y:70,w:52,h:44,f:()=>say('學生','我們每天坐在這裡聊天。沒有人規定要聊什麼。')},
    {x:236,y:100,w:60,h:60,f:()=>say('學生',['今天要不要去圖書館？還是就這樣坐著？','我昨天第一次蹺課，什麼事都沒發生。','其實我還是會去上課，只是現在是我自己決定的。'][Math.floor(S.t/5)%3])},
    {x:130,y:60,w:60,h:34,f:()=>modal(`<div class="book"><h3>圖書館</h3><p>書架上有很多不同的書。沒有一本寫著標準答案。</p></div>`)},
    {x:140,y:150,w:110,h:30,f:()=>closeScene()}
  ]
};

Object.assign(RCX,{othExit,modal,toast,STG_S,STG_W,enterBld,home:homeId,assignRole,role:()=>RC.role,openScene,sceneTick,clkTick,nextNotice,toDorm,STG,save:rcSave,curScene:()=>S?S.id:""});
}
/* ---------- 世界崩解與上帝視角 ---------- */
const ESC_MAX=13;
let specI=0,collapseL=0,endShown=false;
let testL=(()=>{const m=/^#collapse-(\d+)$/.exec(location.hash);return m?Math.min(ESC_MAX,+m[1]):null})();
const SCN_NAME={apt:'REAL 公寓',office:'REAL 企業',dorm:'宿舍',bfast:'美食街・早餐攤',stall:'美食街・攤販',class:'REAL 大學・教室',store:'便利商店',job:'REAL 餐飲',other:'THE OTHER SIDE',campus:'校園'};
// 展示測試的人數會同步給所有玩家：取場上任何人設定的最大值
function sharedTL(){let m=testL==null?-1:testL;for(const r of R.values())if(Number.isInteger(r.tl)&&r.tl>m)m=r.tl;return m}
function effL(){if(PROJECTOR)return projectorPreview?ESC_MAX:escCount();const s=sharedTL();return s>=0?Math.min(ESC_MAX,s):Math.min(ESC_MAX,escCount())}
const PID=(()=>{try{let v=localStorage.getItem('realcity-pid');if(!v){v=Math.random().toString(36).slice(2,10);localStorage.setItem('realcity-pid',v)}return v}catch(e){return Math.random().toString(36).slice(2,10)}})();
let EG=(()=>{try{return+localStorage.getItem('realcity-eg')||0}catch(e){return 0}})();
const ESCM=new Map();try{const o=JSON.parse(localStorage.getItem('realcity-escm')||'{}');for(const k in o)if(Number.isFinite(o[k]))ESCM.set(k,o[k])}catch(e){}
function escSave(){if(PROJECTOR)return;try{localStorage.setItem('realcity-escm',JSON.stringify(Object.fromEntries(ESCM)));localStorage.setItem('realcity-eg',String(EG))}catch(e){}}
function escPrune(){const lim=Date.now()-3*3600e3;for(const[k,v]of ESCM)if(v<lim)ESCM.delete(k)}
function escMark(pid,t){if(typeof pid!=='string'||!pid||pid.length>12||!Number.isFinite(t)||t>Date.now()+6e5)return false;const o=ESCM.get(pid);if(o!=null&&o>=t)return false;if(o==null&&ESCM.size>=60)return false;ESCM.set(pid,t);return true}
function escPack(){return[...ESCM].sort((a,b)=>b[1]-a[1]).slice(0,30)}
function escNewGen(g){EG=g;ESCM.clear();if(me.esc&&!PROJECTOR)ESCM.set(PID,Date.now());escSave();lastKey='';hud()}
function escRemote(r,s){
  if(Number.isFinite(s.eg)&&s.eg>EG&&s.eg<=Date.now()+6e5)escNewGen(s.eg);
  if(Number.isFinite(s.eg)&&s.eg<EG)return;
  let ch=0;if(Array.isArray(s.ec))for(const e of s.ec.slice(0,30))if(Array.isArray(e)&&escMark(e[0],e[1]))ch=1;
  if(s.esc&&typeof s.pid==='string'&&!ESCM.has(s.pid)&&escMark(s.pid,Date.now()))ch=1;
  if(ch){escSave();lastKey='';hud()}}
// Cloud incident replay can restore departed players even if the original client disconnected.
addEventListener('realcity:esc-sync',e=>{try{escRemote(null,e.detail||{})}catch(err){console.warn('REAL CITY escape sync:',err)}});
function escCount(){escPrune();if(me.esc&&!PROJECTOR&&!ESCM.has(PID)){ESCM.set(PID,Date.now());escSave();lastKey=''}return Math.min(ESC_MAX,ESCM.size)}
function enterSpectate(){me.esc=1;setTimeout(()=>{escCount();hud()},0);target=null;pressing=false;keys.clear();closeMenus();$('act').hidden=true;$('phn').hidden=true;$('spec').hidden=false;lastKey='';specPick(0)}
function specList(){const a=[];for(const r of R.values())if(!r.esc&&r.lk&&(!PROJECTOR||(!r.sc&&r.y<SEA_Y-80)))a.push(r);return a}
function specPick(d){const L=specList();const n=L.length||NPC.length;specI=((specI+d)%n+n)%n;specLabel()}
function specTarget(){const L=specList();if(L.length){const r=L[specI%L.length];return{x:r.x,y:r.y,r,i:specI%L.length,n:L.length}}const n=NPC[specI%NPC.length],s=npcNow(n,curT);return{x:s.x,y:s.y,npc:1}}
function specLabel(){const tg=specTarget();
  if(tg.npc){$('spn').textContent=PROJECTOR?'投影觀察模式 · 城市 NPC':'這個世界裡已經沒有其他玩家了';$('sps').textContent='你正在看一位 NPC。它不知道你在看它。'}
  else{const r=tg.r,O=OUT[r.lk[0]][r.lk[2]],H=HAIR[r.lk[0]][r.lk[1]];$('spn').textContent=`玩家 ${tg.i+1} / ${tg.n}　${O.n}・${H.n}`;
    const stg=(r.ro==='work'?RCX.STG_W:RCX.STG_S)[r.st];$('sps').textContent=(r.sc?`正在第一人稱場景：${SCN_NAME[r.sc]||r.sc}`:r.y>WH?'在室內走動':'在街上走動')+(stg?`　｜　手機上的下一項：${stg.t} ${stg.n}`:'　｜　行程已全部完成')}
  $('escn').textContent=effL();if(PROJECTOR){$('sps').textContent=projectorPreview?'結局模擬 · 僅此畫面':'即時觀察 · 不計入玩家或破關人數';}
}
$('spl').addEventListener('click',()=>{SFX.click();specPick(-1)});$('spr').addEventListener('click',()=>{SFX.click();specPick(1)});
addEventListener('keydown',e=>{if(!me.esc)return;if(e.code==='ArrowLeft'){specPick(-1);e.preventDefault()}if(e.code==='ArrowRight'){specPick(1);e.preventDefault()}});
let specLT=0;
function collapseTick(dt,now){
  const L=effL();collapseL+=(L-collapseL)*Math.min(1,dt*.6);if(Math.abs(L-collapseL)<.01)collapseL=L;
  if(me.esc&&now-specLT>500){specLT=now;specLabel()}
  {const sv=cSev();if(sv>0&&AC&&!muted&&ready('drone',3.5,now/1000)){CUR='amb';tone(55+sv*26,3.6,'sawtooth',.045*sv);if(sv>.3&&Math.random()<sv*.5)SFX.glitch()}}
  if(L<ESC_MAX&&endShown&&escCount()<ESC_MAX){endShown=false;$('endov').hidden=true}
  if(L>=ESC_MAX&&!endShown&&inWorld){endShown=true;$('endov').hidden=false;$('endn').textContent=ESC_MAX;if(PROJECTOR){const mark=$('observerEndingLabel');if(mark){mark.hidden=!projectorPreview;mark.textContent='結局模擬 · SIMULATION · 僅此投影畫面'}}}
}
// 崩解程度：第 6 人離開才開始出現痕跡，第 12 人時畫面中央仍看得到
const cSev=()=>Math.max(0,Math.min(1,(collapseL-5)/7));
function drawCollapseWorld(cx,cy,vw,vh,t){
  const L=collapseL,s=cSev();if(s<=0)return;const thr=1.08-s*.68,mx=cx+vw/2,my=cy+vh/2;
  const x0=Math.max(0,Math.floor(cx/T)),x1=Math.min(MW-1,Math.ceil((cx+vw)/T)),y0=Math.max(0,Math.floor(cy/T)),y1=Math.ceil((cy+vh)/T);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const ly=y>=IY0?y-IY0:y,H=y>=IY0?IH:MH;const e=Math.min(1,Math.max(Math.abs((x+.5)*T-mx)/(vw/2),Math.abs((y+.5)*T-my)/(vh/2))),v=.65*e+.35*hs(x*7+1,y*13+5);
    if(v>thr){ctx.fillStyle='#05070b';ctx.fillRect(x*T,y*T,T,T);ctx.fillStyle='rgba(47,111,228,.5)';ctx.fillRect(x*T,y*T,T,1);ctx.fillRect(x*T,y*T,1,T)}
    else if(v>thr-.04&&Math.random()<.3){ctx.fillStyle=Math.random()<.5?'rgba(255,0,200,.35)':'rgba(0,255,255,.3)';ctx.fillRect(x*T,y*T,T,T)}}
  for(let i=0;i<Math.ceil(s*13);i++)if(Math.random()<.06){const b=BLD[(Math.random()*BLD.length)|0];ctx.fillStyle=Math.random()<.5?'rgba(255,0,200,.28)':'rgba(0,255,255,.25)';ctx.fillRect(b.x*T,b.y*T+Math.random()*b.h*T*.7,b.w*T,6+Math.random()*20)}
}
function drawCollapseScreen(){
  const s=cSev(),L=s*ESC_MAX;if(s<=0)return;
  ctx.globalCompositeOperation='saturation';ctx.fillStyle=`rgba(128,128,128,${Math.min(.9,s*.85)})`;ctx.fillRect(0,0,cv.width,cv.height);ctx.globalCompositeOperation='source-over';
  if(s>.2&&Math.random()<s*.5)for(let k=0;k<1+L/3;k++){const y=Math.random()*cv.height,h=(4+Math.random()*24)*dpr,dx=(Math.random()-.5)*40*dpr*L/ESC_MAX;try{ctx.drawImage(cv,0,y,cv.width,h,dx,y,cv.width,h)}catch(e){}}
  const gr=ctx.createRadialGradient(cv.width/2,cv.height/2,Math.min(cv.width,cv.height)*.3,cv.width/2,cv.height/2,Math.max(cv.width,cv.height)*.7);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(0,0,0,${Math.min(.6,s*.6)})`);ctx.fillStyle=gr;ctx.fillRect(0,0,cv.width,cv.height);
}
const glitchTxt=s=>cSev()>.3&&Math.random()<cSev()*.45?s.split('').map(c=>Math.random()<.35?'█▓▒░ㄓ#'[(Math.random()*7)|0]:c).join(''):s;
$('endgo').addEventListener('click',()=>{SFX.click();$('endov').hidden=true;if(!me.esc){RC.esc=true;RCX.save();enterSpectate()}});


// 展示測試：在「音效設定」裡模擬已離開的人數
{const sp=$('sp');if(sp){const d=document.createElement('label');d.className='vr';d.innerHTML='<span>展示測試：模擬已離開人數</span><output id="o-esc"></output><input type="range" min="-1" max="13" step="1" id="v-esc">';
  const tg=sp.querySelector('.tg');sp.insertBefore(d,tg||null);const inp=d.querySelector('input'),out=d.querySelector('output');inp.value=testL==null?-1:testL;
  const upd=()=>{const v=+inp.value;testL=v<0?null:v;out.textContent=v<0?'關（照實際人數）':v+' / 13 人（全場同步）';lastKey='';if(testL==null||testL<ESC_MAX){endShown=false;$('endov').hidden=true}};inp.addEventListener('input',upd);upd()}}
// 重新開始：清除自己的遊戲進度，從第 1 天被鬧鐘叫醒
{const sp=$('sp');if(sp){const b=document.createElement('button');b.type='button';b.textContent='重新開始遊戲（清除我的進度）';b.style.cssText='width:100%;min-height:44px;margin-top:10px;border:3px solid var(--ink);border-radius:10px;background:#fff;font-weight:700;color:#c92a2a';
  let arm=0;b.addEventListener('click',()=>{SFX.click();if(!arm){arm=1;b.textContent='再按一次確認：所有進度都會清除';b.style.background='#ffe3e3';setTimeout(()=>{arm=0;b.textContent='重新開始遊戲（清除我的進度）';b.style.background='#fff'},4000);return}
    try{localStorage.removeItem('realcity-v1');localStorage.removeItem('realcity-poop')}catch(e){}location.reload()});sp.appendChild(b)}}
// 崩解時，跟店員、主管、阿姨等 NPC 的對話也會壞掉
const DLG_LOST=[' ……我剛剛說到哪了？',' ……你是誰？',' ……今天是第幾天？',' ……',' ……這句話我好像說過了。'];
function dlgGlitch(s){s=tr(String(s));const v=cSev();if(v<=0)return s;const p=v*.32;
  let o=s.split('').map(c=>c!==' '&&Math.random()<p?'█▓▒░ㄓ#＿'[(Math.random()*7)|0]:c).join('');
  if(v>.45&&Math.random()<v*.5)o+=DLG_LOST[(Math.random()*DLG_LOST.length)|0];return o}
// 學生／上班族的分配機率（展示設定）
function workRatio(){try{const v=+localStorage.getItem('realcity-ratio');return Number.isFinite(v)&&localStorage.getItem('realcity-ratio')!==null?Math.max(0,Math.min(100,v))/100:.5}catch(e){return .5}}
{const sp=$('sp');if(sp){const d=document.createElement('label');d.className='vr';d.innerHTML='<span>身分分配機率：上班族</span><output id="o-ratio"></output><input type="range" min="0" max="100" step="10" id="v-ratio">';
  const tg=sp.querySelector('#v-esc');sp.insertBefore(d,tg?tg.closest('label'):null);const inp=d.querySelector('input'),out=d.querySelector('output');inp.value=Math.round(workRatio()*100);
  const upd=()=>{const v=+inp.value;out.textContent=`上班族 ${v}%・學生 ${100-v}%`;try{localStorage.setItem('realcity-ratio',String(v))}catch(e){}};inp.addEventListener('input',upd);upd()}}

// 重設全場「已離開」紀錄（新一場展示前用）
{const sp=$('sp');if(sp){const b=document.createElement('button');b.type='button';b.textContent='重設全場已離開人數（新一場展示前用）';b.style.cssText='width:100%;min-height:44px;margin-top:8px;border:3px solid var(--ink);border-radius:10px;background:#fff;font-weight:700;color:#1971c2';
  let arm=0;b.addEventListener('click',()=>{SFX.click();if(!arm){arm=1;b.textContent='再按一次確認：所有人的已離開人數都會歸零';setTimeout(()=>{arm=0;b.textContent='重設全場已離開人數（新一場展示前用）'},4000);return}
    arm=0;b.textContent='重設全場已離開人數（新一場展示前用）';escNewGen(Date.now());if(typeof toast==='function');});sp.appendChild(b)}}
/* ---------- 手機搖桿 ---------- */
let joyV=null;
{const J=$('joy'),K=J.querySelector('i');let jid=null;
 const mv=e=>{const r=J.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const l=Math.hypot(dx,dy),m=r.width/2-14;if(l>m){dx=dx/l*m;dy=dy/l*m}K.style.transform=`translate(${dx}px,${dy}px)`;joyV=l>10?{x:dx/m,y:dy/m}:null};
 J.addEventListener('pointerdown',e=>{if(jid!==null||!$('rmod').hidden)return;jid=e.pointerId;try{J.setPointerCapture(jid)}catch(_){}target=null;mv(e);e.preventDefault()});
 J.addEventListener('pointermove',e=>{if(e.pointerId===jid)mv(e)});
 const reset=()=>{jid=null;joyV=null;K.style.transform=''};const end=e=>{if(e.pointerId!==jid)return;reset()};J.addEventListener('pointerup',end);J.addEventListener('pointercancel',end);J.addEventListener('lostpointercapture',end);addEventListener('blur',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden){reset();keys.clear();pressing=false;target=null}});new MutationObserver(()=>{if(sceneOpen||!$('rmod').hidden)reset()}).observe($('rmod'),{attributes:true,attributeFilter:['hidden']});new MutationObserver(()=>{if(sceneOpen)reset()}).observe($('scn'),{attributes:true,attributeFilter:['hidden']});}
function joyShow(){$('joy').classList.toggle('on',inWorld&&!creatorOpen&&!sceneOpen&&!me.esc)}
/* ---------- 主迴圈 ---------- */
const FR=[1,0,2,0];
const frameOf=(m,w)=>m?FR[Math.floor(w/9)%4]:0;
function drawCharAt(x,y,lk,d,f,z,rot,daze,t,hu,fe,na){
  z=z||0;rot=rot||0;const sc=1-Math.min(.5,z/300);
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x,y,10*sc,4*sc,0,0,7);ctx.fill();
  const im=spr(lk,d,f,hu,fe,na&&!z&&!rot);
  if(!z&&!rot){if(na&&d===3)drawPushArms(x,y,lk,d);ctx.drawImage(im,Math.round(x-16),Math.round(y-46),32,48);if(na&&d!==3)drawPushArms(x,y,lk,d);return}
  const lie=Math.abs(Math.sin(rot)),cy=y-z-(23-9*lie);
  ctx.save();ctx.translate(Math.round(x),Math.round(cy));ctx.rotate(rot);ctx.drawImage(im,-16,-24,32,48);ctx.restore();
  if(daze){const hx=x+18*Math.sin(rot),hy=cy-18*Math.cos(rot)-12;ctx.fillStyle='#ffd23f';for(let i=0;i<3;i++){const a=t*5+i*2.09;ctx.fillRect(Math.round(hx+Math.cos(a)*11)-2,Math.round(hy+Math.sin(a)*4)-2,4,4)}}
}
function drawTree(x,y){const c=(a,b,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill()};ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x+4,y,16,6,0,0,7);ctx.fill();ctx.fillStyle='#6b4a2b';ctx.fillRect(x-4,y-18,8,18);c(x,y-32,19,'#3f8f3a');c(x-9,y-27,12,'#357d31');c(x+7,y-38,11,'#57a84a')}
function drawCar(o){const vert=Math.abs(Math.sin(o.ang))>.7;ctx.save();ctx.translate(Math.round(o.x),Math.round(o.y));
  ctx.fillStyle='rgba(0,0,0,.25)';if(vert)ctx.fillRect(-9,-25,24,58);else ctx.fillRect(-27,-7,58,24);
  ctx.rotate(o.ang||0);ctx.fillStyle=o.col;ctx.fillRect(-29,-11,58,22);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-14,-9,28,18);
  ctx.fillStyle='#25303d';ctx.fillRect(14,-9,8,18);ctx.fillRect(-21,-8,7,16);ctx.fillStyle='#fff7c2';ctx.fillRect(27,-9,2,5);ctx.fillRect(27,4,2,5);
  ctx.fillStyle=o.v<25?'#ff3b30':'#8a1f1a';ctx.fillRect(-29,-9,2,5);ctx.fillRect(-29,4,2,5);
  if(o.rk){ // 車斗堆滿火箭筒
    ctx.fillStyle='#3f4a28';ctx.fillRect(-27,-10,26,20);
    for(let r=0;r<4;r++){const yy=-9+r*5;ctx.fillStyle=r%2?'#4e5d30':'#6b7d3f';ctx.fillRect(-28,yy,24,3);ctx.fillStyle='#d63a2a';ctx.fillRect(-4,yy,3,3);ctx.fillStyle='#22281a';ctx.fillRect(-28,yy,2,3)}
    ctx.fillStyle='#ffd23f';ctx.fillRect(-14,-12,6,2);ctx.fillRect(-14,10,6,2);
  }
  ctx.restore();
}
function drawPole(P,t){
  const{x,y,I}=P,li=light(I,t),w=walkSig(I,t),w2=vWalk(I,t);
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y,7,3,0,0,7);ctx.fill();
  ctx.fillStyle='#55606b';ctx.fillRect(x-2,y-50,4,50);
  ctx.fillStyle='#1f2630';ctx.fillRect(x-8,y-90,16,40);
  [['r','#ff3b30','#4a1a18'],['y','#ffcc00','#4a3d10'],['g','#2ee06a','#123f22']].forEach(([k,on,off],i)=>{ctx.fillStyle=li===k?on:off;ctx.beginPath();ctx.arc(x,y-81+i*12,4.5,0,7);ctx.fill()});
  ctx.fillStyle='#1f2630';ctx.fillRect(x+3,y-46,12,15);
  ctx.fillStyle=w?'#2ee06a':'#ff3b30';ctx.fillRect(x+8,y-44,2,2);
  if(w){ctx.fillRect(x+7,y-41,3,4);ctx.fillRect(x+6,y-37,2,4);ctx.fillRect(x+10,y-37,2,4)}else{ctx.fillRect(x+7,y-41,4,5);ctx.fillRect(x+7,y-36,1,4);ctx.fillRect(x+10,y-36,1,4)}
  ctx.fillStyle='#1f2630';ctx.fillRect(x-15,y-46,12,15);ctx.fillStyle=w2?'#2ee06a':'#ff3b30';ctx.fillRect(x-10,y-44,2,2);
  if(w2){ctx.fillRect(x-11,y-41,3,4);ctx.fillRect(x-12,y-37,2,4);ctx.fillRect(x-8,y-37,2,4)}else{ctx.fillRect(x-11,y-41,4,5);ctx.fillRect(x-11,y-36,1,4);ctx.fillRect(x-8,y-36,1,4)}
}
const angD=(a,b)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d};
let last=performance.now();
function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=Date.now()/1000;
  carsNow(t);curT=t;collapseTick(dt,now);joyShow();
  if(sceneOpen)RCX.sceneTick(dt);RCX.clkTick();
  if(me.hurt&&now/1000-me.hurtT>20){me.hurt--;me.hurtT=now/1000}
  const blockedByCar=(x,y)=>{const o=hitCar(x,y);return!!o&&o.v<25};
  if(inWorld&&me.ko)koUpdate(dt);
  else if(inWorld&&me.shove)shoveUpdate(dt);
  else if(inWorld&&!creatorOpen&&!sceneOpen&&!me.esc&&$('rmod').hidden){
    let vx=0,vy=0;for(const k of keys){vx+=KM[k][0];vy+=KM[k][1]}if(joyV){vx+=joyV.x;vy+=joyV.y}
    if(vx||vy)target=null;
    else if(target){const dx=target.x-me.x,dy=target.y-me.y,l=Math.hypot(dx,dy);if(l<4&&!pressing)target=null;else if(l>=4){vx=dx/l;vy=dy/l}}
    if((vx||vy)&&doorCheck(vx,vy))me.m=0;
    else if(vx||vy){
      const l=Math.hypot(vx,vy),jm=joyV&&!keys.size?Math.min(1,Math.max(.35,l)):1;vx/=l;vy/=l;const sp=SPEED*dt*(pigAtk?.55:1)*jm,ox=me.x,oy=me.y;
      if(me.room<0&&me.y>SEA_Y-1){const k=.45,ny=me.y+vy*sp*k;me.x=Math.max(T,Math.min(WW-T,me.x+vx*sp*k));if(ny>SEA_Y-1||canStand(me.x,ny))me.y=Math.min(SEA_MAX,ny);if(vy>0)seaPush=true}
      else{if(canStand(me.x+vx*sp,me.y)&&!blockedByCar(me.x+vx*sp,me.y))me.x+=vx*sp;
      if(canStand(me.x,me.y+vy*sp)&&!blockedByCar(me.x,me.y+vy*sp))me.y+=vy*sp;else if(vy>0&&me.room<0&&me.y>SEA_Y-16&&canStand(me.x,me.y))me.y=SEA_Y}
      const mv=Math.hypot(me.x-ox,me.y-oy);me.walk+=mv;me.d=dirOf(vx,vy);me.m=mv>0?1:0;
      if(target&&mv<sp*.2){stuck+=dt;if(stuck>.4&&!pressing)target=null}else stuck=0;
    }else me.m=0;
  }else me.m=0;
  if(inWorld&&!me.ko&&!me.esc){const o=hitCar(me.x,me.y);if(o){if(o.v>=25)knock(o);else pushOut(o)}}
  npcPushTick(t,now/1000);rpgTick(t,now/1000,dt);seaTick(dt,now/1000);gpTick(t,now/1000,dt);
  ambientSfx(t,now);
  sendPresence(now);
  {const ns=now/1000,rt=ns-.16;for(const r of R.values()){
    const B=r.buf||(r.buf=[]),lb=B[B.length-1];
    if(!lb||lb.x!==r.tx||lb.y!==r.ty){if(lb&&Math.hypot(r.tx-lb.x,r.ty-lb.y)>260)B.length=0;B.push({t:ns,x:r.tx,y:r.ty});if(B.length>30)B.shift()}
    let px=r.tx,py=r.ty;
    if(rt<=B[0].t){px=B[0].x;py=B[0].y}else{let i=B.length-1;while(i>0&&B[i-1].t>rt)i--;if(i>0&&B[i].t>rt){const a=B[i-1],b=B[i],u=(rt-a.t)/Math.max(.001,b.t-a.t);px=a.x+(b.x-a.x)*u;py=a.y+(b.y-a.y)*u}else{const L=B[B.length-1];px=L.x;py=L.y}}
    while(B.length>2&&B[1].t<rt-.5)B.shift();
    const mv=Math.hypot(px-r.x,py-r.y);r.x=px;r.y=py;if(mv<260)r.walk+=mv;r.m=mv>.05&&!(r.tz>0||r.trot)?1:0;
    if(r.tz>15&&!r.air){r.air=1;SFX.crash(att(r.x,r.y)*.8)}else if(!r.tz&&!r.trot)r.air=0;
    const k=Math.min(1,dt*14);r.z+=(r.tz-r.z)*k;r.rot+=angD(r.rot,r.trot)*k;
  }}
  // 鏡頭
  const vw=W/z,vh=H/z;let fx,fy;
  let spT=null;if(inWorld&&me.esc){spT=specTarget();fx=spT.x;fy=spT.y-16}else if(inWorld){fx=me.x;fy=me.y-16}else{const P=PATHS[8],d=(t*28)%P.L;let sg=P.seg[0];for(const s of P.seg)if(d<=s.s+s.l){sg=s;break}fx=sg.a+sg.dx*(d-sg.s);fy=sg.b+sg.dy*(d-sg.s)}
  let bx0=0,bx1=WW,by0=0,by1=WH;const rq=spT?(spT.y>=IY0*T?ROOMS.find(q=>spT.x>=q.x0*T&&spT.x<=(q.x0+q.w)*T&&spT.y>=q.y0*T&&spT.y<=(q.y0+q.h)*T):null):(inWorld&&me.room>=0?ROOMS[me.room]:null);if(rq){const Q=rq;bx0=(Q.x0-1)*T;bx1=(Q.x0+Q.w+1)*T;by0=(Q.y0-1)*T;by1=(Q.y0+Q.h+1)*T}
  const tx=vw>=bx1-bx0?(bx0+bx1-vw)/2:Math.max(bx0,Math.min(bx1-vw,fx-vw/2)),ty=vh>=by1-by0?(by0+by1-vh)/2:Math.max(by0,Math.min(by1-vh,fy-vh/2));
  if(!camInit){camX=tx;camY=ty;camInit=true}else{const k=Math.min(1,dt*7);camX+=(tx-camX)*k;camY+=(ty-camY)*k}
  shake=Math.max(0,shake-dt);const sx=shake?(Math.random()-.5)*12*shake:0,sy=shake?(Math.random()-.5)*12*shake:0;
  const s=dpr*z,cx=Math.round((camX+sx)*s)/s,cy=Math.round((camY+sy)*s)/s;
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=(spT&&spT.y>=IY0*T)||(inWorld&&!me.esc&&me.room>=0)?'#0b0d12':'#3aa3d9';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.setTransform(s,0,0,s,-cx*s,-cy*s);ctx.imageSmoothingEnabled=false;
  ctx.drawImage(map,0,0);ctx.drawImage(inner,0,IY0*T);drawRoomAnim(t);drawCollapseWorld(cx,cy,vw,vh,t);
  drawCrumbs();
  for(const o of CN)drawCar(o);
  const x0=cx-60,x1=cx+vw+60,y0=cy-20,y1=cy+vh+100,E=[],inV=(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;
  const NS=[],nowS=now/1000;
  for(let i=0;i<NPC.length;i++){const n=NPC[i],st=npcNow(n,t);let x=st.x,y=st.y,d=st.d,f=frameOf(st.m,st.w),z=0;const o=npcOff(n,nowS);
    if(o){x+=o.ox;y+=o.oy;z=o.z;if(o.back){d=dirOf(-n.pv.dx,-n.pv.dy);f=frameOf(1,nowS*45)}else f=0;
      if(!n.lko){const hc=hitCar(x,y);if(hc&&hc.v>=25){n.lko={t0:nowS,dir:hc.dir,v:hc.v,side:y<hc.y?-1:1,bx:o.ox,by:o.oy};n.pv=null;x-=o.ox;y-=o.oy;z=0;const v=att(x,y);if(v>.05)SFX.crash(v)}}}
    let rot=0,daze=0;const ka=n.ko?koAnim(t-n.ko.t0,n.ko):n.lko?koAnim(nowS-n.lko.t0,n.lko):null;
    if(n.lko&&!ka)n.lko=null;
    if(n.ko&&n.koSeen!==n.ko.t0){n.koSeen=n.ko.t0;if(t-n.ko.t0<.5){const v=att(x,y);if(v>.05)SFX.crash(v)}}
    if(ka){x+=ka.dx;y+=ka.dy;z=ka.z;rot=ka.rot;daze=ka.daze;if(ka.back){d=dirOf(-ka.dx,-ka.dy);f=frameOf(1,nowS*45)}else f=0}
    if(x!==st.x||y!==st.y){const c=npcClamp(st.x,st.y,x,y);x=c[0];y=c[1]}
    if(collapseL>=6&&hs(i,91)<(collapseL-5)/8&&Math.random()<.08)x+=(Math.random()-.5)*22;if(collapseL>=9&&hs(i,92)<(collapseL-8)/6)f=0;
    let na=0;const pa=n.pa;if(pa&&!ka&&!o){const u=nowS-pa.t0;if(u<.5){const e=u<.12?u/.12:Math.max(0,1-(u-.12)/.38);x+=pa.dx*7*e;y+=pa.dy*7*e;d=dirOf(pa.dx,pa.dy);f=0;na=u<.38?1:0}}
    if(!inV(x,y))continue;E.push({y,x,lk:n.lk,d,f,z,rot,daze,na});
    const sy=n.pb&&nowS>=n.pb.t0&&nowS-n.pb.t0<2.4?{txt:n.pb.txt,age:nowS-n.pb.t0,key:-1-n.pb.t0}:npcSay(n,i,t);if(sy){NS.push({x,y,txt:glitchTxt(tr(sy.txt)),age:sy.age});if(n.sayK!==sy.key){n.sayK=sy.key;if(sy.age<.5){const v=att(x,y);if(v>.05)SFX.talk(v*.6)}}}}
  for(const r of R.values())if(!r.esc&&inV(r.x,r.y))E.push({y:r.y,x:r.x,lk:r.lk,d:r.d,f:frameOf(r.m,r.walk),z:r.z,rot:r.rot,daze:r.k,h:r.h,fe:r.fe,pp:r.pp,na:!!(r.pushT&&now/1000-r.pushT<.25)});
  if(inWorld&&!me.esc){const k=me.ko;E.push({y:me.y,x:me.x,lk:me.lk,d:me.d,f:frameOf(me.m,me.walk),z:k?k.z:(me.shove?Math.sin(Math.min(1,me.shove.t/.4)*Math.PI)*7:0),rot:k?k.rot:0,daze:k&&k.ph==='down',h:me.hurt,fe:me.fe,pp:me.pp,ppT:me.ppT,na:!!(me.pushT&&now/1000-me.pushT<.25)})}
  for(const[a,b]of TREES){const x=(a+.5)*T,y=(b+.8)*T;if(inV(x,y))E.push({y,x,tree:1})}
  for(const P of POLES)if(inV(P.x,P.y))E.push({y:P.y,x:P.x,pole:P});
  beachEnts(E,t,nowS,inV,NS);seaSign(E,inV);gpEnts(E,t,inV,nowS);gasProps(E,inV);
  pigUpdate(t,now/1000);
  FEED.forEach((F,i)=>{if(inV(F.x,F.y))E.push({y:F.y,x:F.x,feed:F,fi:i})});
  for(const p of PIG){const st=pigNow(p,t,now/1000);if(inV(st.x,st.y))E.push({y:st.y,x:st.x,pig:st,col:p.col,warn:WARN[p.fi]>now/1000&&!p.fl&&!p.atk})}
  for(const r of R.values())if(r.pa&&inV(r.x,r.y))for(let j=0;j<5;j++){const st=swarmPos(r.x,r.y,j,now/1000);E.push({y:st.y,x:st.x,pig:st,col:'#8e98a8'})}
  featherStep(dt);
  E.sort((a,b)=>a.y-b.y);
  for(const e of E)e.draw?e.draw():e.tree?drawTree(e.x,e.y):e.pole?drawPole(e.pole,t):e.pig?drawPig(e.pig,e.col,now/1000,e.warn):e.feed?drawFeeder(e.feed,e.fi,t):(drawCharAt(e.x,e.y,e.lk,e.d,e.f,e.z,e.rot,e.daze,t,e.h,e.fe,e.na),e.pp&&!e.rot&&drawPoop(e.x,e.y-(e.z||0),e.pp,e.ppT));
  rpgDraw(now/1000,inV);
  if(inWorld&&!me.esc&&me.room<0&&outdoorSeaBand(me.y))wade(me.x,me.y);
  for(const r of R.values())if(!r.esc&&outdoorSeaBand(r.y))wade(r.x,r.y);
  drawCanopy();drawToss(t);
  drawFeathers();
  {const ns=now/1000;drawBubbles(ns,NS)}
  drawDoorTags();seaFx(cx,cy,vw,vh);
  if(inWorld&&!me.ko&&!me.esc){const by=me.y-58+Math.sin(t*5)*2;ctx.fillStyle='#ff7a1a';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(me.x-6,by-8);ctx.lineTo(me.x+6,by-8);ctx.lineTo(me.x,by);ctx.closePath();ctx.stroke();ctx.fill()}
  if(target&&inWorld&&!creatorOpen){ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(target.x,target.y,9,4,0,0,7);ctx.stroke()}
  ctx.setTransform(1,0,0,1,0,0);drawCollapseScreen();
  if(spT){ctx.setTransform(s,0,0,s,-cx*s,-cy*s);const by=spT.y-62+Math.sin(t*4)*2;ctx.strokeStyle='#a5d8ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(spT.x,spT.y,16,6,0,0,7);ctx.stroke();ctx.fillStyle='#a5d8ff';ctx.beginPath();ctx.moveTo(spT.x-6,by-8);ctx.lineTo(spT.x+6,by-8);ctx.lineTo(spT.x,by);ctx.fill();ctx.setTransform(1,0,0,1,0,0)}
  if(fade>0){ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(8,10,14,'+fade.toFixed(2)+')';ctx.fillRect(0,0,cv.width,cv.height);fade=Math.max(0,fade-dt*3)}
  if(creatorOpen){const d=[0,2,3,1][Math.floor(t/1.4)%4];pv.clearRect(0,0,16,24);drawChar(pv,look,d,FR[Math.floor(t*6)%4])}
  requestAnimationFrame(loop);
}
if(PROJECTOR){
  // Read-only classroom camera: never publish presence or mark an escape.
  ESCM.clear();EG=0;inWorld=true;creatorOpen=false;me.esc=1;target=null;camInit=false;
  $('cr').hidden=true;$('hud').hidden=false;$('act').hidden=true;$('phn').hidden=true;$('snd').hidden=true;$('touchHelpToggle').hidden=true;$('spec').hidden=false;
  const panel=document.createElement('div');panel.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center';
  const label=document.createElement('span');label.textContent='OBSERVER · LIVE';label.style.cssText='background:#111827;color:#a5d8ff;padding:8px;border:2px solid #2f6fe4;border-radius:8px;font-weight:bold';
  const b=document.createElement('button');b.type='button';b.textContent='預覽結局（僅本機）';b.style.cssText='background:#111827;color:#fff;padding:10px;border:2px solid #2f6fe4;border-radius:8px;cursor:pointer';
  b.onclick=()=>{projectorPreview=!projectorPreview;endShown=false;$('endov').hidden=true;label.textContent=projectorPreview?'OBSERVER · SIMULATION':'OBSERVER · LIVE';b.textContent=projectorPreview?'返回即時觀察':'預覽結局（僅本機）';specLabel()};
  panel.append(label,b);$('spec').prepend(panel);const mark=document.createElement('p');mark.id='observerEndingLabel';mark.hidden=true;mark.style.cssText='color:#a5d8ff;font-size:16px;font-weight:bold';$('endgo').before(mark);hud();
}
requestAnimationFrame(loop);
{const TRO=new WeakMap();
 const skip=n=>{const p=n.parentNode;return!p||(p.closest&&p.closest('[translate=no],script,style'))};
 function trText(n){if(skip(n))return;const cur=n.data,o=TRO.get(n);if(o&&cur===o.en)return;if(!CJK.test(cur))return;
   const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(cur),en=m[1]+tr(m[2])+m[3];if(en===cur)return;TRO.set(n,{zh:cur,en});n.data=en}
 function trWalk(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())trText(n);
   if(root.querySelectorAll)root.querySelectorAll('[placeholder]').forEach(e=>{if(CJK.test(e.placeholder)){e.dataset.phzh=e.placeholder;e.placeholder=tr(e.placeholder)}})}
 function unWalk(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const o=TRO.get(n);if(o&&n.data===o.en)n.data=o.zh}
   document.querySelectorAll('[data-phzh]').forEach(e=>{e.placeholder=e.dataset.phzh;delete e.dataset.phzh})}
 new MutationObserver(ms=>{if(LANG!=='en')return;for(const m of ms){if(m.type==='characterData')trText(m.target);else for(const a of m.addedNodes){if(a.nodeType===3)trText(a);else if(a.nodeType===1)trWalk(a)}}}).observe(document.body,{subtree:true,childList:true,characterData:true});
 const ZT=document.title;
 function mark(){document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===LANG))}
 window.__setLang=function(l){LANG=l==='en'?'en':'zh';try{localStorage.setItem('realcity-lang',LANG)}catch(e){}TRC.clear();FIT.clear();
   if(LANG==='en')trWalk(document.body);else unWalk();document.documentElement.lang=LANG==='en'?'en':'zh-Hant';document.title=LANG==='en'?'REAL CITY':ZT;mark();window.__reRender&&window.__reRender()};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lang]');if(!b)return;e.preventDefault();window.__setLang(b.dataset.lang)});
 mark();if(LANG==='en')window.__setLang('en');}
}
