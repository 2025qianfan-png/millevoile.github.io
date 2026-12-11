// ============================================================
// DICTIONNAIRE BILINGUE
// ============================================================
const dict = {
    fr: {
        mainTitle: "Nos formations civiques",
        mainSubtitle: "Association Mille Voiles - Préparez-vous à l'examen civique 2026",
        navBrand: "Mille Voiles",
        navBackText: "Retour",
        navDebutant: "Débutant",
        navIntermediaire: "Intermédiaire",
        navAvance: "Avancé",
        heroTitle: "Choisissez la formation <span class=\"highlight\">adaptée à votre niveau</span>",
        heroDesc: "Trois parcours conçus pour vous accompagner pas à pas vers la réussite de l'examen civique.",
        featuresTitle: "Examen civique français · Formation",
        featuresSub: "À partir du 1er janvier 2026, toute demande de nationalité française, de carte de résident ou de carte de séjour pluriannuelle nécessite la réussite de l'examen civique. L'examen couvre l'histoire, la culture, les valeurs, les devoirs civiques et les compétences linguistiques. Avec une préparation adaptée, même un niveau de français modeste permet de réussir !",
        feature1Title: "🎓 Accompagnement personnalisé",
        feature1Desc: "Un programme sur mesure adapté à votre niveau de français et à votre progression.",
        feature2Title: "🎯 Analyse précise des sujets",
        feature2Desc: "Décryptage des thèmes clés et des questions fréquentes de l'examen.",
        feature3Title: "💡 Techniques et stratégies",
        feature3Desc: "Simulations et méthodes pour gagner en confiance et en efficacité.",
        feature4Title: "📚 Plateforme d'entraînement",
        feature4Desc: "Accès à des exercices en ligne pour renforcer vos connaissances à votre rythme.",
        feature5Title: "📋 Aide à l'inscription",
        feature5Desc: "Nous vous guidons dans toutes les démarches administratives liées à l'examen.",
        feature6Title: "🌱 Débutants acceptés",
        feature6Desc: "Une progression pas à pas, idéale pour les apprenants avec un niveau de français débutant.",
        audienceTitle: "🎯 Public concerné :",
        audience1: "✅ Demande de nationalité française",
        audience2: "✅ Demande de carte de résident (10 ans)",
        audience3: "✅ Demande de carte de séjour pluriannuelle (4 ans)",
        audience4: "✅ Convocation à l'examen civique",
        audience5: "✅ Préparation anticipée pour maximiser les chances",
        audience6: "✅ Niveau de français débutant ou intermédiaire",
        ctaText: "<strong>Formation professionnelle + accompagnement personnalisé</strong>, pour réussir l'examen civique et franchir une nouvelle étape en France !",
        ctaBtn: "📩 Demander une évaluation gratuite",
        cours1Title: "📘 Cours débutant · Initiation",
        cours1Price: "200 €",
        cours1Subtitle: "👤 À qui s'adresse ce cours ?",
        cours1Audience: "Ce cours est conçu pour les personnes qui débutent totalement leur apprentissage :",
        cours1Audience1: "Vous n'avez aucune connaissance du français",
        cours1Audience2: "Vous découvrez la France et ses institutions",
        cours1Audience3: "Vous partez de zéro et souhaitez tout apprendre",
        cours1Audience4: "Vous avez besoin d'un accompagnement pas à pas",
        cours1Duration: "8 séances · 16 heures",
        cours1Group: "Groupe 4-8 pers.",
        cours1PriceLabel: "200 €",
        cours1ProgrammeTitle: "📖 Programme",
        cours1Module1: "🇫🇷 La France et ses symboles",
        cours1Module2: "🏛️ Les institutions de la République",
        cours1Module3: "📜 La Constitution et les lois",
        cours1Module4: "🤝 Les droits et devoirs du citoyen",
        cours1Module5: "🎭 La culture et l'histoire de France",
        cours1Module6: "🏙️ La vie sociale et les services publics",
        cours1Module7: "🗳️ La démocratie et la participation citoyenne",
        cours1Module8: "✅ Révision générale et simulation",
        cours1Btn: "S'inscrire",
        cours1Next: "Voir le niveau suivant →",
        cours2Title: "📘 Cours intermédiaire · Perfectionnement",
        cours2Price: "120 €",
        cours2Subtitle: "👤 À qui s'adresse ce cours ?",
        cours2Audience: "Ce cours est conçu pour les personnes qui ont déjà une base et souhaitent approfondir :",
        cours2Audience1: "Vous avez un niveau A2 en français",
        cours2Audience2: "Vous vivez en France depuis quelques années",
        cours2Audience3: "Vous connaissez déjà les bases de la société française",
        cours2Audience4: "Vous souhaitez consolider vos connaissances",
        cours2Duration: "4 séances · 8 heures",
        cours2Group: "Groupe 4-8 pers.",
        cours2PriceLabel: "120 €",
        cours2ProgrammeTitle: "📖 Programme",
        cours2Module1: "🏛️ Approfondissement des institutions",
        cours2Module2: "📜 Analyse de la Constitution",
        cours2Module3: "⚖️ Droits et devoirs en pratique",
        cours2Module4: "🎯 Entraînement sur sujets réels",
        cours2Module5: "📝 Techniques de réponse efficace",
        cours2Module6: "🔄 Renforcement des points faibles",
        cours2Module7: "🎭 Culture et actualité françaises",
        cours2Module8: "✅ Simulation d'examen complète",
        cours2Btn: "S'inscrire",
        cours2Next: "Voir le niveau suivant →",
        cours3Title: "📘 Cours avancé · Expertise",
        cours3Price: "70 €",
        cours3Subtitle: "👤 À qui s'adresse ce cours ?",
        cours3Audience: "Ce cours est conçu pour les personnes qui ont déjà une bonne maîtrise et veulent optimiser leurs chances :",
        cours3Audience1: "Vous avez un niveau B1 en français",
        cours3Audience2: "Vous maîtrisez déjà les bases de l'examen",
        cours3Audience3: "Vous souhaitez une préparation intensive",
        cours3Audience4: "Vous voulez maximiser vos chances de réussite",
        cours3Duration: "2 séances · 4 heures",
        cours3Group: "Groupe 2-6 pers.",
        cours3PriceLabel: "70 €",
        cours3ProgrammeTitle: "📖 Programme",
        cours3Module1: "🎯 Synthèse des sujets clés",
        cours3Module2: "📝 Analyse des erreurs fréquentes",
        cours3Module3: "⏱️ Tests en temps limité",
        cours3Module4: "💡 Pronostics et sujets probables",
        cours3Module5: "🎤 Accompagnement personnalisé",
        cours3Module6: "🧠 Stratégies de préparation mentale",
        cours3Module7: "📋 Simulation d'examen complète",
        cours3Module8: "✅ Feedback et plan de révision",
        cours3Btn: "S'inscrire",
        cours3Next: "← Retour aux tests",
        comparaisonTitle: "📊 Comparaison des formations",
        comp1Title: "Débutant",
        comp1Dur: "8 séances · 16h",
        comp1Group: "4-8 pers.",
        comp1Level: "Aucun prérequis",
        comp1Support: "Supports inclus",
        comp2Title: "Intermédiaire",
        comp2Dur: "4 séances · 8h",
        comp2Group: "4-8 pers.",
        comp2Level: "Niveau A2",
        comp2Support: "Supports inclus",
        comp3Title: "Avancé",
        comp3Dur: "2 séances · 4h",
        comp3Group: "2-6 pers.",
        comp3Level: "Niveau B1",
        comp3Support: "Supports inclus",
        footerAbout: "Association d'intégration et de formation",
        footerAddr: "Paris, France",
        footerYear: "Fondée en 2025",
        footerContactTitle: "Contact",
        footerNavTitle: "Navigation",
        fNav1: "Examen civique",
        fNav2: "Débutant",
        fNav3: "Intermédiaire",
        fNav4: "Avancé",
        footerCopy: "© 2025-2026 Mille Voiles · Tous droits réservés",
        modalTitle: "📩 Demande d'inscription",
        modalText: "Veuillez nous contacter par email ou WeChat pour vous inscrire à une formation.",
        modalCloseBtn: "Fermer",
        modalPreRegister: "Ou pré-inscrivez-vous en ligne",
        pricingTitle: "Des formules simples et claires",
        pricingSubtitle: "Des forfaits tout compris ou des cours à la carte, à vous de choisir",
        price1Level: "Forfait · 8 séances",
        price1Title: "Débutant",
        price1Desc: "Pour bien démarrer : toutes les bases de l'examen civique, pas à pas.",
        price1Hours: "16 heures · 2 h / séance",
        price1Price: "200 €",
        price2Level: "Forfait · 4 séances",
        price2Title: "Intermédiaire",
        price2Desc: "Pour consolider vos connaissances et surmonter les points difficiles de l'examen.",
        price2Hours: "8 heures · 2 h / séance",
        price2Price: "120 €",
        price3Level: "Forfait · 2 séances",
        price3Title: "Avancé",
        price3Desc: "Synthèse intensive et préparation finale avant l'examen.",
        price3Hours: "4 heures · 2 h / séance",
        price3Price: "70 €",
        price4Level: "Sur mesure",
        price4Title: "À la carte",
        price4Desc: "Vous choisissez le nombre de séances, selon vos besoins et votre rythme.",
        price4Rate: "35 € / séance · 2 h",
        price4Bulk: "5–8 séances : 30 € / séance · 9 et + : 25 € / séance",
        price4Price: "35 €",
        price4Note: "/ séance"
    },
    zh: {
        mainTitle: "我们的公民课程",
        mainSubtitle: "千帆协会 - 备战2026年公民考试",
        navBrand: "千帆协会",
        navBackText: "返回",
        navDebutant: "初级",
        navIntermediaire: "中级",
        navAvance: "高级",
        heroTitle: "选择适合 <span class=\"highlight\">您水平的课程</span>",
        heroDesc: "三个课程，循序渐进，助您成功通过公民考试。",
        featuresTitle: "法国公民考试 · 培训",
        featuresSub: "从2026年1月1日起，申请法国国籍、十年居留卡或四年居留卡，都必须通过公民考试。考试内容涵盖法国历史、文化、价值观、公民义务及语言交流能力。只要准备充分，即使法语基础一般，也能顺利通过！",
        feature1Title: "🎓 一对一专业辅导",
        feature1Desc: "根据每位学员的法语水平和考试进度，量身定制学习方案。",
        feature2Title: "🎯 考试重点精准讲解",
        feature2Desc: "深入解析考试内容，梳理高频考点，帮助学员高效备考。",
        feature3Title: "💡 实用考试技巧培训",
        feature3Desc: "模拟真实考试场景，教授答题技巧、表达方法及应试策略，提高通过率。",
        feature4Title: "📚 专业练习平台",
        feature4Desc: "配套专业在线练习系统，随时随地刷题巩固，让学习更高效。",
        feature5Title: "📋 全程协助报名",
        feature5Desc: "全程指导考试报名流程，省时省心，无需担心手续问题。",
        feature6Title: "🌱 法语基础薄弱也能学",
        feature6Desc: "课程循序渐进，从基础到实战，帮助法语较弱的学员建立信心，顺利通过考试。",
        audienceTitle: "🎯 适合人群：",
        audience1: "✅ 准备申请法国国籍",
        audience2: "✅ 准备申请十年居留卡",
        audience3: "✅ 准备申请四年居留卡",
        audience4: "✅ 已收到公民考试通知",
        audience5: "✅ 希望提前备考，提高通过率",
        audience6: "✅ 法语基础较弱，希望获得专业辅导",
        ctaText: "<strong>专业培训 + 一对一辅导 + 全程陪伴</strong>，助您顺利通过法国公民考试，开启在法国的全新篇章！",
        ctaBtn: "📩 预约免费学习评估",
        cours1Title: "📘 初级课程 · 启蒙",
        cours1Price: "200 €",
        cours1Subtitle: "👤 适合谁？",
        cours1Audience: "本课程专为零基础学员设计：",
        cours1Audience1: "完全没有法语基础",
        cours1Audience2: "刚来法国，对法国一无所知",
        cours1Audience3: "从零开始，希望系统学习",
        cours1Audience4: "需要一步步引导和陪伴",
        cours1Duration: "8节课 · 16小时",
        cours1Group: "小组 4-8人",
        cours1PriceLabel: "200 €",
        cours1ProgrammeTitle: "📖 课程内容",
        cours1Module1: "🇫🇷 法国及其象征",
        cours1Module2: "🏛️ 共和国的机构",
        cours1Module3: "📜 宪法与法律",
        cours1Module4: "🤝 公民的权利与义务",
        cours1Module5: "🎭 法国的文化与历史",
        cours1Module6: "🏙️ 社会生活与公共服务",
        cours1Module7: "🗳️ 民主与公民参与",
        cours1Module8: "✅ 总复习与模拟考试",
        cours1Btn: "报名",
        cours1Next: "查看下一级别 →",
        cours2Title: "📘 中级课程 · 提升",
        cours2Price: "120 €",
        cours2Subtitle: "👤 适合谁？",
        cours2Audience: "本课程适合已有基础、希望进一步提升的学员：",
        cours2Audience1: "法语水平达到A2",
        cours2Audience2: "已在法国生活数年",
        cours2Audience3: "对法国社会已有基本了解",
        cours2Audience4: "希望巩固和深化知识",
        cours2Duration: "4节课 · 8小时",
        cours2Group: "小组 4-8人",
        cours2PriceLabel: "120 €",
        cours2ProgrammeTitle: "📖 课程内容",
        cours2Module1: "🏛️ 机构深入讲解",
        cours2Module2: "📜 宪法深度分析",
        cours2Module3: "⚖️ 权利与义务实践",
        cours2Module4: "🎯 真题实战训练",
        cours2Module5: "📝 高效答题技巧",
        cours2Module6: "🔄 薄弱环节强化",
        cours2Module7: "🎭 法国文化与时事",
        cours2Module8: "✅ 完整模拟考试",
        cours2Btn: "报名",
        cours2Next: "查看下一级别 →",
        cours3Title: "📘 高级课程 · 精通",
        cours3Price: "70 €",
        cours3Subtitle: "👤 适合谁？",
        cours3Audience: "本课程适合已有较好基础、希望冲刺高分的学员：",
        cours3Audience1: "法语水平达到B1",
        cours3Audience2: "已掌握考试基础知识",
        cours3Audience3: "希望进行强化训练",
        cours3Audience4: "希望最大化通过机会",
        cours3Duration: "2节课 · 4小时",
        cours3Group: "小组 2-6人",
        cours3PriceLabel: "70 €",
        cours3ProgrammeTitle: "📖 课程内容",
        cours3Module1: "🎯 核心考点总结",
        cours3Module2: "📝 高频错误分析",
        cours3Module3: "⏱️ 限时模拟测试",
        cours3Module4: "💡 押题与预测",
        cours3Module5: "🎤 个性化辅导",
        cours3Module6: "🧠 考前心理准备",
        cours3Module7: "📋 完整模拟考试",
        cours3Module8: "✅ 反馈与复习计划",
        cours3Btn: "报名",
        cours3Next: "← 返回测试",
        comparaisonTitle: "📊 课程对比",
        comp1Title: "初级",
        comp1Dur: "8节课 · 16小时",
        comp1Group: "4-8人",
        comp1Level: "零基础",
        comp1Support: "含学习资料",
        comp2Title: "中级",
        comp2Dur: "4节课 · 8小时",
        comp2Group: "4-8人",
        comp2Level: "A2水平",
        comp2Support: "含学习资料",
        comp3Title: "高级",
        comp3Dur: "2节课 · 4小时",
        comp3Group: "2-6人",
        comp3Level: "B1水平",
        comp3Support: "含学习资料",
        footerAbout: "融入与培训协会",
        footerAddr: "法国巴黎",
        footerYear: "成立于2025年",
        footerContactTitle: "联系我们",
        footerNavTitle: "导航",
        fNav1: "公民考试",
        fNav2: "初级",
        fNav3: "中级",
        fNav4: "高级",
        footerCopy: "© 2025-2026 千帆协会 · 版权所有",
        modalTitle: "📩 报名咨询",
        modalText: "请通过邮件或微信联系我们报名课程。",
        modalCloseBtn: "关闭",
        modalPreRegister: "或者直接在线预注册",
        pricingTitle: "收费简单明了",
        pricingSubtitle: "套餐全包或单节自选，由您选择",
        price1Level: "套餐 · 8 节课",
        price1Title: "初级课程",
        price1Desc: "从零开始：循序渐进掌握公民考试的全部基础。",
        price1Hours: "16 小时 · 每节 2 小时",
        price1Price: "200 €",
        price2Level: "套餐 · 4 节课",
        price2Title: "中级课程",
        price2Desc: "巩固知识，攻克考试难点。",
        price2Hours: "8 小时 · 每节 2 小时",
        price2Price: "120 €",
        price3Level: "套餐 · 2 节课",
        price3Title: "高级课程",
        price3Desc: "考前密集总结与最后冲刺。",
        price3Hours: "4 小时 · 每节 2 小时",
        price3Price: "70 €",
        price4Level: "量身定制",
        price4Title: "自选课程",
        price4Desc: "根据您的需求和节奏，自己选择上多少节课。",
        price4Rate: "35 € / 节 · 每节 2 小时",
        price4Bulk: "5–8 节：30 € / 节 · 9 节以上：25 € / 节",
        price4Price: "35 €",
        price4Note: "/ 节"
    },
    en: {
        mainTitle: "Our civic courses",
        mainSubtitle: "Mille Voiles Association - Prepare for the 2026 civic exam",
        navBrand: "Mille Voiles",
        navBackText: "Back",
        navDebutant: "Beginner",
        navIntermediaire: "Intermediate",
        navAvance: "Advanced",
        heroTitle: "Choose the course <span class=\"highlight\">that fits your level</span>",
        heroDesc: "Three paths designed to guide you step by step towards passing the civic exam.",
        featuresTitle: "French Civic Exam · Training",
        featuresSub: "From 1 January 2026, any application for French nationality, a resident card or a multi-year residence permit requires passing the civic exam. The exam covers history, culture, values, civic duties and language skills. With the right preparation, even a modest level of French is enough to pass!",
        feature1Title: "🎓 Personalised support",
        feature1Desc: "A tailor-made programme adapted to your level of French and your progress.",
        feature2Title: "🎯 In-depth topic analysis",
        feature2Desc: "A breakdown of the key topics and the most frequent exam questions.",
        feature3Title: "💡 Techniques and strategies",
        feature3Desc: "Practice tests and methods to build confidence and work more effectively.",
        feature4Title: "📚 Online training platform",
        feature4Desc: "Access online exercises to strengthen your knowledge at your own pace.",
        feature5Title: "📋 Help with registration",
        feature5Desc: "We guide you through all the administrative steps linked to the exam.",
        feature6Title: "🌱 Beginners welcome",
        feature6Desc: "Step-by-step progress, ideal for learners with a beginner level of French.",
        audienceTitle: "🎯 Who is it for?",
        audience1: "✅ Applying for French nationality",
        audience2: "✅ Applying for a resident card (10 years)",
        audience3: "✅ Applying for a multi-year residence permit (4 years)",
        audience4: "✅ Called to sit the civic exam",
        audience5: "✅ Preparing early to maximise your chances",
        audience6: "✅ Beginner or intermediate level of French",
        ctaText: "<strong>Professional training + personalised support</strong>, to pass the civic exam and take a new step forward in France!",
        ctaBtn: "📩 Request a free assessment",
        cours1Title: "📘 Beginner Course · Introduction",
        cours1Price: "200 €",
        cours1Subtitle: "👤 Who is this course for?",
        cours1Audience: "This course is designed for people who are just starting out:",
        cours1Audience1: "You have no knowledge of French",
        cours1Audience2: "You are discovering France and its institutions",
        cours1Audience3: "You are starting from scratch and want to learn everything",
        cours1Audience4: "You need step-by-step guidance",
        cours1Duration: "8 sessions · 16 hours",
        cours1Group: "Group of 4-8 people",
        cours1PriceLabel: "200 €",
        cours1ProgrammeTitle: "📖 Programme",
        cours1Module1: "🇫🇷 France and its symbols",
        cours1Module2: "🏛️ The institutions of the Republic",
        cours1Module3: "📜 The Constitution and the laws",
        cours1Module4: "🤝 The rights and duties of citizens",
        cours1Module5: "🎭 French culture and history",
        cours1Module6: "🏙️ Social life and public services",
        cours1Module7: "🗳️ Democracy and civic participation",
        cours1Module8: "✅ General revision and mock test",
        cours1Btn: "Sign up",
        cours1Next: "See the next level →",
        cours2Title: "📘 Intermediate Course · Advanced Training",
        cours2Price: "120 €",
        cours2Subtitle: "👤 Who is this course for?",
        cours2Audience: "This course is designed for people who already have a foundation and want to go further:",
        cours2Audience1: "You have an A2 level in French",
        cours2Audience2: "You have been living in France for a few years",
        cours2Audience3: "You already know the basics of French society",
        cours2Audience4: "You want to consolidate your knowledge",
        cours2Duration: "4 sessions · 8 hours",
        cours2Group: "Group of 4-8 people",
        cours2PriceLabel: "120 €",
        cours2ProgrammeTitle: "📖 Programme",
        cours2Module1: "🏛️ A deeper look at the institutions",
        cours2Module2: "📜 Analysing the Constitution",
        cours2Module3: "⚖️ Rights and duties in practice",
        cours2Module4: "🎯 Training on real exam topics",
        cours2Module5: "📝 Techniques for effective answers",
        cours2Module6: "🔄 Strengthening weak points",
        cours2Module7: "🎭 French culture and current affairs",
        cours2Module8: "✅ Full mock exam",
        cours2Btn: "Sign up",
        cours2Next: "See the next level →",
        cours3Title: "📘 Advanced Course · Expertise",
        cours3Price: "70 €",
        cours3Subtitle: "👤 Who is this course for?",
        cours3Audience: "This course is designed for people who already have a good command and want to optimise their chances:",
        cours3Audience1: "You have a B1 level in French",
        cours3Audience2: "You already master the exam basics",
        cours3Audience3: "You want intensive preparation",
        cours3Audience4: "You want to maximise your chances of success",
        cours3Duration: "2 sessions · 4 hours",
        cours3Group: "Group of 2-6 people",
        cours3PriceLabel: "70 €",
        cours3ProgrammeTitle: "📖 Programme",
        cours3Module1: "🎯 Summary of key topics",
        cours3Module2: "📝 Analysis of frequent mistakes",
        cours3Module3: "⏱️ Timed tests",
        cours3Module4: "💡 Forecasts and likely topics",
        cours3Module5: "🎤 Personalised support",
        cours3Module6: "🧠 Mental preparation strategies",
        cours3Module7: "📋 Full mock exam",
        cours3Module8: "✅ Feedback and revision plan",
        cours3Btn: "Sign up",
        cours3Next: "← Back to the tests",
        comparaisonTitle: "📊 Compare the courses",
        comp1Title: "Beginner",
        comp1Dur: "8 sessions · 16h",
        comp1Group: "4-8 people",
        comp1Level: "No prerequisites",
        comp1Support: "Materials included",
        comp2Title: "Intermediate",
        comp2Dur: "4 sessions · 8h",
        comp2Group: "4-8 people",
        comp2Level: "A2 level",
        comp2Support: "Materials included",
        comp3Title: "Advanced",
        comp3Dur: "2 sessions · 4h",
        comp3Group: "2-6 people",
        comp3Level: "B1 level",
        comp3Support: "Materials included",
        footerAbout: "Integration and training association",
        footerAddr: "Paris, France",
        footerYear: "Founded in 2025",
        footerContactTitle: "Contact",
        footerNavTitle: "Navigation",
        fNav1: "Civic exam",
        fNav2: "Beginner",
        fNav3: "Intermediate",
        fNav4: "Advanced",
        footerCopy: "© 2025-2026 Mille Voiles · All rights reserved",
        modalTitle: "📩 Registration request",
        modalText: "Please contact us by email or WeChat to register for a course.",
        modalCloseBtn: "Close",
        modalPreRegister: "Or pre-register online",
        pricingTitle: "Simple, clear pricing",
        pricingSubtitle: "All-inclusive packages or pay-as-you-go lessons — you choose",
        price1Level: "Package · 8 lessons",
        price1Title: "Beginner",
        price1Desc: "Start from scratch: all the basics of the civic exam, step by step.",
        price1Hours: "16 hours · 2 h / lesson",
        price1Price: "200 €",
        price2Level: "Package · 4 lessons",
        price2Title: "Intermediate",
        price2Desc: "Strengthen your knowledge and overcome the tricky parts of the exam.",
        price2Hours: "8 hours · 2 h / lesson",
        price2Price: "120 €",
        price3Level: "Package · 2 lessons",
        price3Title: "Advanced",
        price3Desc: "Intensive review and final preparation before the exam.",
        price3Hours: "4 hours · 2 h / lesson",
        price3Price: "70 €",
        price4Level: "Tailor-made",
        price4Title: "À la carte",
        price4Desc: "You choose how many lessons you take, at your own pace.",
        price4Rate: "35 € / lesson · 2 h",
        price4Bulk: "5–8 lessons: 30 € / lesson · 9+: 25 € / lesson",
        price4Price: "35 €",
        price4Note: "/ lesson"
    }
};

// ============================================================
// 全局变量
// ============================================================
let currentLang = (window.MVLang ? MVLang.get() : 'fr');

// Langue globale : dictionnaire de la page enregistré dans lang.js (clé unique siteLang).
if (window.MVLang) MVLang.register(dict);
document.addEventListener('mv:langchange', function (e) { currentLang = e.detail.lang; });

// ============================================================
// 语言切换
// ============================================================
function switchLanguage(lang) {
    if (window.MVLang) { MVLang.set(lang); return; }
    // Secours si lang.js n'est pas chargé : ancien comportement local.
    currentLang = lang;
    const data = dict[lang] || dict.fr;

    document.querySelectorAll('[id]').forEach(el => {
        const key = el.id;
        if (data[key] !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = data[key];
            } else {
                el.innerHTML = data[key];
            }
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    var _activeBtn = document.getElementById(lang === 'fr' ? 'langFr' : (lang === 'en' ? 'langEn' : 'langZh'));
    if (_activeBtn) _activeBtn.classList.add('active');
}

// ============================================================
// 模态框
// ============================================================
function openInscriptionModal() {
    document.getElementById('inscriptionModal').classList.add('show');
    document.getElementById('inscriptionModal').style.display = 'flex';
}

function closeInscriptionModal() {
    document.getElementById('inscriptionModal').classList.remove('show');
    document.getElementById('inscriptionModal').style.display = 'none';
}

// ============================================================
// 关闭模态框（点击外部）
// ============================================================
document.querySelectorAll('.modal').forEach(function(modal) {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
            this.style.display = 'none';
        }
    });
});

// ============================================================
// 导航高亮
// ============================================================
var sections = document.querySelectorAll('.cours-section');
var navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
    var current = '';
    var navHeight = document.querySelector('.main-nav').offsetHeight;
    var offset = navHeight + 80;

    sections.forEach(function(section) {
        var sectionTop = section.offsetTop - offset;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(function(link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// HAMBURGER MENU (mobile drawer, <=768px)
// Same pattern as index_script.js initHamburger()
// ============================================
function initHamburger() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (!hamburgerBtn || !navLinks) return;

    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        navLinks.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        document.body.classList.remove('menu-open');
    }

    hamburgerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const willOpen = !navLinks.classList.contains('active');
        hamburgerBtn.classList.toggle('active', willOpen);
        navLinks.classList.toggle('active', willOpen);
        hamburgerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        document.body.style.overflow = willOpen ? 'hidden' : '';
        document.body.classList.toggle('menu-open', willOpen);
    });

    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) closeMenu();
        });
    });

    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 &&
            navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) &&
            !hamburgerBtn.contains(e.target)) {
            closeMenu();
        }
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) closeMenu();
    });
}

// ============================================================
// 初始化
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    // 汉堡先绑：语言切换抛错也不能让汉堡失效
    try { initHamburger(); } catch (e) { if (window.console) console.error('[cours-civique] initHamburger failed:', e); }
    try { switchLanguage(currentLang); } catch (e) { if (window.console) console.error('[cours-civique] switchLanguage failed:', e); }
});

// 暴露函数给 HTML
window.switchLanguage = switchLanguage;
window.openInscriptionModal = openInscriptionModal;
window.closeInscriptionModal = closeInscriptionModal;