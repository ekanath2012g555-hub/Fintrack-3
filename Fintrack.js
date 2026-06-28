import React, { useState, useEffect } from 'react';

// Indian Language Translation Dictionary
const translations = {
en: {
title: "FinTrack",
tagline: "LUXURY FAMILY EXPENSE SUITE",
setupTitle: "Initialize Your Capital",
setupSubtitle: "Please set up the Family Head, primary Monthly Income, and select your preferred language.",
setupRosterTitle: "Build Household Roster",
setupRosterSubtitle: "Mandatory Step: Please add your family members to initialize the per-capita tracking suite before unlocking the dashboard.",
familyHead: "Family Head Name",
familyHeadPlaceholder: "e.g., Rajesh Kumar",
monthlyIncome: "Primary Monthly Income (₹)",
language: "Preferred Language",
activate: "Activate Premium Suite",
nextStep: "Proceed to Roster Setup",
dashboard: "Executive Dashboard",
familyOverview: "Household Roster",
headOfFamily: "Family Head",
membersCount: "Total Members",
remainingBalance: "Vault Balance",
totalExpenses: "Aggregate Expenditures",
perCapitaExpense: "Per-Capita Average Spend",
addMember: "Add Family Member",
memberName: "Member Name",
relationship: "Relationship",
relationshipPlaceholder: "e.g., Spouse, Child, Parent",
add: "Register",
cancel: "Cancel",
expenses: "Expenditures Ledger",
addExpense: "Log New Expenditure",
amount: "Amount (₹)",
category: "Category",
description: "Brief Description",
categories: "Custom Categories",
manageCategories: "Manage Categories",
newCategoryName: "New Category Name",
delete: "Revoke",
noExpenses: "No expenditures logged yet for this billing cycle.",
budgetStatus: "Liquidity Index",
warningBudget: "Warning: High Capital Drain!",
safeBudget: "Stable & Secure Liquidity",
recentTransactions: "Chronological Expenditures",
chartTitle: "Asset Allocation & Outflows",
currency: "₹",
cannotRemoveHead: "The Family Head cannot be removed.",
invalidInput: "Please supply valid inputs.",
requireMembers: "Mandatory: Please add at least one family member to activate the system."
},
hi: {
title: "फिनट्रैक (FinTrack)",
tagline: "लक्ज़री पारिवारिक व्यय सुइट",
setupTitle: "अपनी वित्तीय पूँजी सेटअप करें",
setupSubtitle: "प्रीमियम ट्रैकिंग सुइट को सक्रिय करने के लिए कृपया सबसे पहले परिवार के मुखिया, मासिक आय और अपनी पसंदीदा भाषा दर्ज करें।",
setupRosterTitle: "पारिवारिक रोस्टर तैयार करें",
setupRosterSubtitle: "अनिवार्य कदम: डैशबोर्ड अनलॉक करने से पहले प्रति-व्यक्ति व्यय ट्रैकिंग को सक्षम करने के लिए कृपया परिवार के सदस्यों को जोड़ें।",
familyHead: "परिवार के मुखिया का नाम",
familyHeadPlaceholder: "जैसे, राजेश कुमार",
monthlyIncome: "प्राथमिक मासिक आय (₹)",
language: "पसंदीदा भाषा",
activate: "प्रीमियम सुइट सक्रिय करें",
nextStep: "रोस्टर सेटअप पर आगे बढ़ें",
dashboard: "कार्यकारी डैशबोर्ड",
familyOverview: "पारिवारिक रोस्टर",
headOfFamily: "परिवार के मुखिया",
membersCount: "कुल सदस्य",
remainingBalance: "तिजोरी का शेष",
totalExpenses: "कुल पारिवारिक खर्च",
perCapitaExpense: "प्रति सदस्य औसत खर्च",
addMember: "परिवार का सदस्य जोड़ें",
memberName: "सदस्य का नाम",
relationship: "संबंध / रिश्ता",
relationshipPlaceholder: "जैसे, पत्नी, पुत्र, माता-पिता",
add: "पंजीकृत करें",
cancel: "रद्द करें",
expenses: "व्यय बहीखाता",
addExpense: "नया खर्च दर्ज करें",
amount: "राशि (₹)",
category: "श्रेणी",
description: "संक्षिप्त विवरण",
categories: "कस्टम श्रेणियां",
manageCategories: "श्रेणियों का प्रबंधन",
newCategoryName: "नई श्रेणी का नाम",
delete: "हटाएं",
noExpenses: "इस बिलिंग चक्र के लिए अभी तक कोई खर्च दर्ज नहीं किया गया है।",
budgetStatus: "तरलता सूचकांक",
warningBudget: "चेतावनी: अत्यधिक खर्च हो रहा है!",
safeBudget: "सुरक्षित और स्थिर वित्तीय स्थिति",
recentTransactions: "खर्चों का क्रमवार इतिहास",
chartTitle: "श्रेणी-वार व्यय वितरण",
currency: "₹",
cannotRemoveHead: "परिवार के मुखिया को हटाया नहीं जा सकता।",
invalidInput: "कृपया सही विवरण दर्ज करें।"
},
te: {
title: "ఫిన్‌ట్రాక్ (FinTrack)",
tagline: "లగ్జరీ కుటుంబ ఖర్చుల సూట్",
setupTitle: "మీ ఆర్థిక మూలధనాన్ని నమోదు చేయండి",
setupSubtitle: "ప్రీమియం ఖర్చుల సూట్‌ను ప్రారంభించడానికి దయచేసి ముందుగా కుటుంబ यజమాని పేరు, నెలవారీ ఆదాయం మరియు మీ భాషను నమోదు చేయండి.",
setupRosterTitle: "కుటుంబ సభ్యుల జాబితాను రూపొందించండి",
setupRosterSubtitle: "తప్పనిసరి దశ: డ్యాష్‌బోర్డ్‌ను అన్‌లాక్ చేయడానికి ముందుగా మీ కుటుంబ సభ్యులను ఇక్కడ జోడించండి.",
familyHead: "కుటుంబ యజమాని పేరు",
familyHeadPlaceholder: "ఉదా, రాజేష్ కుమార్",
monthlyIncome: "నెలవారీ ఆదాయం (₹)",
language: "భాష",
activate: "ప్రీమియం సూట్‌ను ప్రారంభించు",
nextStep: "సభ్యుల నమోదుకు వెళ్ళండి",
dashboard: "ప్రధాన డ్యాష్‌బోర్డ్",
familyOverview: "కుటుంబ సభ్యుల జాబితా",
headOfFamily: "కుటుంబ యజమాని",
membersCount: "మొత్తం సభ్యులు",
remainingBalance: "మిగిలిన నిల్వ (వాల్ట్)",
totalExpenses: "మొత్తం కుటుంబ ఖర్చులు",
perCapitaExpense: "ఒక్కొక్కరి సగటు ఖర్చు",
addMember: "కుటుంబ సభ్యుడిని చేర్చండి",
memberName: "సభ్యుని పేరు",
relationship: "బంధుత్వం",
relationshipPlaceholder: "ఉదా, భార్య, కుమారుడు, తల్లిదండ్రులు",
add: "నమోదు చేయి",
cancel: "రద్దు చేయి",
expenses: "ఖర్చుల లెడ్జర్",
addExpense: "ఖర్చు నమోదు చేయి",
amount: "మొత్తం (₹)",
category: "వర్గం",
description: "చిన్న వివరణ",
categories: "గ్రాఫ్ వర్గాలు",
manageCategories: "వర్గాల నిర్వహణ",
newCategoryName: "కొత్త వర్గం పేరు",
delete: "తొలగించు",
noExpenses: "ఈ నెలకు సంబంధించిన ఖర్చులేవీ ఇంకా నమోదు చేయబడలేదు.",
budgetStatus: "బడ్జెట్ భద్రతా సూచిక",
warningBudget: "హెచ్చరిక: ఖర్చులు వేగంగా పెరుగుతున్నాయి!",
safeBudget: "బడ్జెట్ స్థిరంగా మరియు సురక్షితంగా ఉంది.",
recentTransactions: "ఖర్చుల చరిత్ర",
chartTitle: "వర్గాల వారీగా విశ్లేషణ",
currency: "₹",
cannotRemoveHead: "కుటుంబ యజమానిని తొలగించడం సాధ్యం కాదు.",
invalidInput: "దయచేసి సరైన సమాచారాన్ని నమోదు చేయండి."
},
ta: {
title: "பின்ட்ராக் (FinTrack)",
tagline: "அதிநவீன குடும்ப செலவு மேலாளர்",
setupTitle: "உங்கள் நிதி மூலதனத்தைத் தொடங்குங்கள்",
setupSubtitle: "பயன்பாட்டைச் செயல்படுத்த குடும்பத் தலைவர், மாதாந்திர வருமானம் மற்றும் விரும்பிய மொழியைத் தேர்ந்தெடுக்கவும்.",
setupRosterTitle: "குடும்ப உறுப்பினர்கள் பட்டியல்",
setupRosterSubtitle: "கட்டாயப் படி: டாஷ்போர்டைத் திறப்பதற்கு முன் உங்கள் குடும்ப உறுப்பினர்களைச் சேர்க்கவும்.",
familyHead: "குடும்பத் தலைவர் பெயர்",
familyHeadPlaceholder: "எ.கா, ராஜேஷ் குமார்",
monthlyIncome: "மாதாந்திர வருமானம் (₹)",
language: "விருப்பமான மொழி",
activate: "பிரீமியம் சேவையைத் தொடங்கு",
nextStep: "உறுப்பினர்கள் சேர்க்கைக்குச் செல்லவும்",
dashboard: "நிர்வாக டாஷ்போர்டு",
familyOverview: "குடும்ப உறுப்பினர்கள் பட்டியல்",
headOfFamily: "குடும்பத் தலைவர்",
membersCount: "மொத்த உறுப்பினர்கள்",
remainingBalance: "கையிருப்புத் தொகை",
totalExpenses: "ஒட்டுமொத்த செலவுகள்",
perCapitaExpense: "நபர் ஒன்றுக்கு சராசரி செலவு",
addMember: "உறுப்பினரைச் சேர்",
memberName: "உறுப்பினர் பெயர்",
relationship: "உறவுமுறை",
relationshipPlaceholder: "எ.கா, மனைவி, மகன், பெற்றோர்",
add: "பதிவு செய்",
cancel: "ரத்து செய்",
expenses: "செலவுக் கணக்கு பேரேடு",
addExpense: "புதிய செலவைப் பதிவு செய்",
amount: "தொகை (₹)",
category: "பிரிவு / வகை",
description: "சுருக்கமான விளக்கம்",
categories: "தனிப்பயன் வகைகள்",
manageCategories: "வகைகளை நிர்வகி",
newCategoryName: "புதிய வகையின் பெயர்",
delete: "நீக்கு",
noExpenses: "இந்த மாதத்திற்கான செலவுகள் எதுவும் இன்னும் பதிவு செய்யப்படவில்லை.",
budgetStatus: "பட்ஜெட் நிலை",
warningBudget: "எச்சரிக்கை: அதிகப்படியான செலவுகள்!",
safeBudget: "பட்ஜெட் பாதுகாப்பாகவும் நிலையானதாகவும் உள்ளது.",
recentTransactions: "சமீபத்திய பரிவர்த்தனைகள்",
chartTitle: "வகை வாரியான செலவுகள்",
currency: "₹",
cannotRemoveHead: "குடும்பத் தலைவரைப் பட்டியலிலிருந்து நீக்க முடியாது.",
invalidInput: "தயவுசெய்து சரியான விபரங்களை உள்ளிடவும்."
},
kn: {
title: "ಫಿನ್‌ಟ್ರಾಕ್ (FinTrack)",
tagline: "ಲಕ್ಷುರಿ ಕೌಟುಂಬಿಕ ವೆಚ್ಚ ಸೂಟ್",
setupTitle: "ನಿಮ್ಮ ಆರ್ಥಿಕ ಬಂಡವಾಳ ದಾಖಲಿಸಿ",
setupSubtitle: "ಪ್ರೀಮಿಯಂ ಟ್ರ್ಯಾಕಿಂಗ್ ಸಕ್ರಿಯಗೊಳಿಸಲು ದಯವಿಟ್ಟು ಮೊದಲು ಕುಟುಂಬದ ಮುಖ್ಯಸ್ಥರ ಹೆಸರು, ಆದಾಯ ಮತ್ತು ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
setupRosterTitle: "ಕುಟುಂಬದ ಸದಸ್ಯರ ಪಟ್ಟಿ ನಿರ್ಮಿಸಿ",
setupRosterSubtitle: "ಕಡ್ಡಾಯ ಹಂತ: ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯುವ ಮೊದಲು ಕನಿಷ್ಠ ಒಬ್ಬರು ಕುಟುಂಬದ ಸದಸ್ಯರನ್ನು ಇಲ್ಲಿ ಸೇರಿಸುವುದು ಕಡ್ಡಾಯವಾಗಿದೆ.",
familyHead: "ಕುಟುಂಬದ ಮುಖ್ಯಸ್ಥರ ಹೆಸರು",
familyHeadPlaceholder: "ಉದಾ, ರಾಜೇಶ್ ಕುಮಾರ್",
monthlyIncome: "ಮಾಸಿಕ ಆದಾಯ (₹)",
language: "ಆದ್ಯತೆಯ ಭಾಷೆ",
activate: "ಪ್ರೀಮಿಯಂ ಸೂಟ್ ಸಕ್ರಿಯಗೊಳಿಸಿ",
nextStep: "ಸದಸ್ಯರನ್ನು ಸೇರಿಸಲು ಮುಂದುವರಿಯಿರಿ",
dashboard: "ಕಾರ್ಯನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
familyOverview: "ಕುಟುಂಬದ ಸದಸ್ಯರ ಪಟ್ಟಿ",
headOfFamily: "ಕುಟುಂಬದ ಮುಖ್ಯಸ್ಥ",
membersCount: "ಒಟ್ಟು ಸದಸ್ಯರು",
remainingBalance: "ಉಳಿದ ಮೊತ್ತ (ವಾಲ್ಟ್)",
totalExpenses: "ಒಟ್ಟು ಕೌಟುಂಬಿಕ ವೆಚ್ಚಗಳು",
perCapitaExpense: "ಪ್ರತಿ ಸದಸ್ಯರ ಸರಾಸರಿ ವೆಚ್ಚ",
addMember: "ಸದಸ್ಯರನ್ನು ಸೇರಿಸಿ",
memberName: "ಸದಸ್ಯರ ಹೆಸರು",
relationship: "ಸಂಬಂಧ",
relationshipPlaceholder: "ಉದಾ, ಪತ್ನಿ, ಮಗ, ಪೋಷಕರು",
add: "ನೋಂದಾಯಿಸಿ",
cancel: "ರದ್ದುಮಾಡು",
expenses: "ವೆಚ್ಚಗಳ ಲೆಡ್ಜರ್",
addExpense: "ಹೊಸ ವೆಚ್ಚ ದಾಖಲಿಸಿ",
amount: "ಮೊತ್ತ (₹)",
category: "ವರ್ಗ",
description: "ಸಣ್ಣ ವಿವರಣೆ",
categories: "ಕಸ್ಟಮ್ ವರ್ಗಗಳು",
manageCategories: "ವರ್ಗಗಳ ನಿರ್ವಹಣೆ",
newCategoryName: "ಹೊಸ ವರ್ಗದ ಹೆಸರು",
delete: "ತೆಗೆದುಹಾಕಿ",
noExpenses: "ಈ ತಿಂಗಳಲ್ಲಿ ಯಾವುದೇ ವೆಚ್ಚಗಳು ದಾಖಲಾಗಿಲ್ಲ.",
budgetStatus: "ಬಜೆಟ್ ಸ್ಥಿತಿ ಸೂಚಕ",
warningBudget: "ಎಚ್ಚರಿಕೆ: ಹೆಚ್ಚಿನ ವೆಚ್ಚಗಳು ಸಂಭವಿಸುತ್ತಿವೆ!",
safeBudget: "ಬಜೆಟ್ ಸುರಕ್ಷಿತ ಮತ್ತು ನಿಯಂತ್ರಣದಲ್ಲಿದೆ.",
recentTransactions: "ಇತ್ತೀಚಿನ ವೆಚ್ಚಗಳ ವಿವರ",
chartTitle: "ವರ್ಗಾವಾರು ವೆಚ್ಚಗಳ ವಿಶ್ಲೇಷಣೆ",
currency: "₹",
cannotRemoveHead: "ಕುಟುಂಬದ ಮುಖ್ಯಸ್ಥರನ್ನು ತೆಗೆದುಹಾಕಲು ಸಾಧ್ಯವಿಲ್ಲ.",
invalidInput: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ."
},
bn: {
title: "ফিনট্র্যাক (FinTrack)",
tagline: "লাক্সারি পারিবারিক ব্যয় ট্র্যাকার",
setupTitle: "আপনার আর্থিক মূলধন সেটআপ করুন",
setupSubtitle: "প্রিমিয়াম ট্র্যাকিং স্যুট চালু করতে প্রথমে পরিবারের প্রধান, মাসিক আয় এবং ভাষা নির্বাচন করুন।",
setupRosterTitle: "পারিবারিক রোস্টার তৈরি করুন",
setupRosterSubtitle: "বাধ্যতামূলক পদক্ষেপ: ড্যাশবোর্ড খোলার আগে মাথাপিছু ট্র্যাকিং সক্রিয় করতে আপনার পরিবারের সদস্যদের যুক্ত করুন।",
familyHead: "পরিবারের প্রধানের নাম",
familyHeadPlaceholder: "যেমন, রাজেশ কুমার",
monthlyIncome: "প্রাথমিক মাসিক আয় (₹)",
language: "পছন্দের ভাষা",
activate: "প্রিমিয়াম স্যুট চালু করুন",
nextStep: "সদস্য যুক্ত করার ধাপে যান",
dashboard: "এক্সিকিউটিভ ড্যাশবোর্ড",
familyOverview: "পারিবারিক রোস্টার",
headOfFamily: "পরিবারের প্রধান",
membersCount: "মোট সদস্য সংখ্যা",
remainingBalance: "ভল্ট ব্যালেন্স",
totalExpenses: "মোট পারিবারিক ব্যয়",
perCapitaExpense: "মাথাপিছু গড় ব্যয়",
addMember: "পারিবারিক সদস্য যুক্ত করুন",
memberName: "সদস্যের নাম",
relationship: "সম্পর্ক",
relationshipPlaceholder: "যেমন, স্ত্রী, পুত্র, পিতা-মাতা",
add: "নিবন্ধিত করুন",
cancel: "বাতিল করুন",
expenses: "ব্যয় খতিয়ান",
addExpense: "নতুন ব্যয় নথিভুক্ত করুন",
amount: "টাকার পরিমাণ (₹)",
category: "বিভাগ",
description: "সংক্ষিপ্ত বিবরণ",
categories: "কাস্টম বিভাগসমূহ",
manageCategories: "বিভাগ পরিচালনা করুন",
newCategoryName: "নতুন বিভাগের নাম",
delete: "মুছে ফেলুন",
noExpenses: "এই বিলিং চক্রের জন্য এখনও কোনো ব্যয় নথিভুক্ত করা হয়নি।",
budgetStatus: "তারল্য সূচক",
warningBudget: "সতর্কতা: দ্রুত গতিতে অর্থ ব্যয় হচ্ছে!",
safeBudget: "বাজেট নিরাপদ এবং নিয়ন্ত্রণে আছে।",
recentTransactions: "খরচের ক্রমিক বিবরণ",
chartTitle: "বিভাগ-ভিত্তিক ব্যয় বন্টন",
currency: "₹",
cannotRemoveHead: "পরিবারের প্রধানকে তালিকা থেকে সরানো যাবে না।",
invalidInput: "অনুগ্রহ করে সঠিক তথ্য প্রদান করুন।"
},
mr: {
title: "फिनट्रॅक (FinTrack)",
tagline: "लक्झरी कौटुंबिक खर्च व्यवस्थापक",
setupTitle: "तुमची आर्थिक भांडवल पातळी सेट करा",
setupSubtitle: "प्रीमियम ट्रॅकिंग सूट सक्रिय करण्यासाठी कृपया प्रथम कुटुंब प्रमुख, मासिक उत्पन्न आणि आपली भाषा निवडा.",
setupRosterTitle: "कौटुंबिक रोस्टर तयार करा",
setupRosterSubtitle: "अनिवार्य पायरी: डॅशबोर्ड वापरण्यापूर्वी प्रति-व्यक्ति खर्च विश्लेषणासाठी तुमच्या कुटुंबातील सदस्यांची नावे समाविष्ट करा.",
familyHead: "कुटुंब प्रमुखाचे नाव",
familyHeadPlaceholder: "उदा. राजेश कुमार",
monthlyIncome: "प्राथमिक मासिक उत्पन्न (₹)",
language: "पसंतीची भाषा",
activate: "प्रीमियम सूट सक्रिय करा",
nextStep: "सदस्य जोडण्याच्या टप्प्यावर जा",
dashboard: "कार्यकारी डॅशबोर्ड",
familyOverview: "कौटुंबिक रोस्टर",
headOfFamily: "कुटुंब प्रमुख",
membersCount: "एकूण सदस्य",
remainingBalance: "तिजोरीतील शिल्लक",
totalExpenses: "एकूण कौटुंबिक खर्च",
perCapitaExpense: "प्रति सदस्य सरासरी खर्च",
addMember: "कुटुंबातील सदस्य जोडा",
memberName: "सदस्याचे नाव",
relationship: "नाते संबंध",
relationshipPlaceholder: "उदा. पत्नी, मुलगा, पालक",
add: "नोंदणी करा",
cancel: "रद्द करा",
expenses: "खर्च नोंदवही",
addExpense: "नवीन खर्च नोंदवा",
amount: "रक्कम (₹)",
category: "वर्ग",
description: "संक्षिप्त तपशील",
categories: "कस्टम वर्ग",
manageCategories: "वर्ग व्यवस्थापित करा",
newCategoryName: "नवीन वर्गाचे नाव",
delete: "हटवा",
noExpenses: "या बिलिंग चक्रासाठी अद्याप कोणताही खर्च नोंदवलेला नाही.",
budgetStatus: "लिक्विडिटी इंडेक्स",
warningBudget: "इशारा: अतिखर्च होत आहे!",
safeBudget: "आर्थिक बजेट सुरक्षित व नियंत्रणात आहे.",
recentTransactions: "अलीकडील व्यवহারাंचा इतिहास",
chartTitle: "वर्गनिहाय खर्चाची विभागणी",
currency: "₹",
cannotRemoveHead: "कुटुंब प्रमुखाला काढता येऊ शकत नाही.",
invalidInput: "कृपया योग्य माहिती प्रविष्ट करा।"
}
};

const defaultCategories = ["Rent & Housing", "Groceries & Kitchen", "Education & Fees", "Healthcare", "Utilities & Bills", "Entertainment & Travel", "Leisure & Dining"];

export default function App() {
// Localization States
const [lang, setLang] = useState('en');
const t = translations[lang] || translations.en;

// Onboarding States & Wizard Phases
const [isOnboarded, setIsOnboarded] = useState(false);
const [onboardingPhase, setOnboardingPhase] = useState(1); // Phase 1: Head/Income, Phase 2: Members Mandatory Setup
const [tempHead, setTempHead] = useState('');
const [tempIncome, setTempIncome] = useState('');

// Core App States
const [familyHead, setFamilyHead] = useState('');
const [monthlyIncome, setMonthlyIncome] = useState(0);
const [familyMembers, setFamilyMembers] = useState([]);
const [expenses, setExpenses] = useState([]);
const [categories, setCategories] = useState(defaultCategories);

// UI Control States
const [isAddingMember, setIsAddingMember] = useState(false);
const [isAddingExpense, setIsAddingExpense] = useState(false);
const [isManagingCategories, setIsManagingCategories] = useState(false);
const [errorMessage, setErrorMessage] = useState('');

// Form Inputs
const [newMemberName, setNewMemberName] = useState('');
const [newMemberRel, setNewMemberRel] = useState('');
const [expenseAmount, setExpenseAmount] = useState('');
const [expenseCategory, setExpenseCategory] = useState(defaultCategories[0]);
const [expenseDesc, setExpenseDesc] = useState('');
const [newCategory, setNewCategory] = useState('');

// Clear messages automatically
useEffect(() => {
if (errorMessage) {
const timer = setTimeout(() => setErrorMessage(''), 4000);
return () => clearTimeout(timer);
}
}, [errorMessage]);

// Handle Onboarding Phase 1 (Head & Income Setup)
const handlePhase1Submit = (e) => {
e.preventDefault();
if (!tempHead.trim() || !tempIncome || parseFloat(tempIncome) <= 0) {
setErrorMessage(t.invalidInput);
return;
}

const headName = tempHead.trim();
const incomeVal = parseFloat(tempIncome);

setFamilyHead(headName);
setMonthlyIncome(incomeVal);
// Automatically pre-populate the Family Head in the roster array
if (familyMembers.length === 0) {
setFamilyMembers([{ id: 'head', name: headName, relationship: t.headOfFamily }]);
}
setOnboardingPhase(2); // Progress to mandatory member creation screen
};

// Add Family Member inside Onboarding or inside Dashboard
const submitNewMember = (nameInput, relInput) => {
if (!nameInput.trim() || !relInput.trim()) {
setErrorMessage(t.invalidInput);
return false;
}
const newMember = {
id: Date.now().toString(),
name: nameInput.trim(),
relationship: relInput.trim()
};
setFamilyMembers(prev => [...prev, newMember]);
return true;
};

const handleDashboardAddMember = (e) => {
e.preventDefault();
if (submitNewMember(newMemberName, newMemberRel)) {
setNewMemberName('');
setNewMemberRel('');
setIsAddingMember(false);
}
};

const handleOnboardingAddMember = (e) => {
e.preventDefault();
if (submitNewMember(newMemberName, newMemberRel)) {
setNewMemberName('');
setNewMemberRel('');
}
};

// Final Validation: Require at least 1 dependent/family member in addition to the head
const finalizeActivation = () => {
if (familyMembers.length <= 1) {
setErrorMessage(t.requireMembers || "Mandatory: Please add at least one family member to activate the system.");
return;
}
setIsOnboarded(true);
};

// Remove Family Member (Except Head)
const handleRemoveMember = (id) => {
if (id === 'head') {
setErrorMessage(t.cannotRemoveHead);
return;
}
setFamilyMembers(familyMembers.filter(m => m.id !== id));
};

// Add Expense
const handleAddExpense = (e) => {
e.preventDefault();
const amt = parseFloat(expenseAmount);
if (!amt || amt <= 0 || !expenseCategory) {
setErrorMessage(t.invalidInput);
return;
}
const newExpense = {
id: Date.now().toString(),
amount: amt,
category: expenseCategory,
description: expenseDesc.trim() || "Household Expense",
date: new Date().toLocaleDateString()
};
setExpenses([newExpense, ...expenses]);
setExpenseAmount('');
setExpenseDesc('');
setIsAddingExpense(false);
};

// Delete Expense
const handleDeleteExpense = (id) => {
setExpenses(expenses.filter(exp => exp.id !== id));
};

// Add Custom Category
const handleAddCategory = (e) => {
e.preventDefault();
if (!newCategory.trim() || categories.includes(newCategory.trim())) {
setErrorMessage(t.invalidInput);
return;
}
setCategories([...categories, newCategory.trim()]);
setExpenseCategory(newCategory.trim());
setNewCategory('');
};

// Remove Category
const handleDeleteCategory = (catToRemove) => {
setCategories(categories.filter(c => c !== catToRemove));
if (expenseCategory === catToRemove) {
setExpenseCategory(categories[0] || '');
}
};

// Calculations
const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
const vaultBalance = monthlyIncome - totalSpent;
const numMembers = familyMembers.length || 1;
const perCapitaSpend = totalSpent / numMembers;
const spendingPercentage = Math.min((totalSpent / (monthlyIncome || 1)) * 100, 100);

// Grouping for Custom CSS Graph Layout
const categoryTotals = expenses.reduce((acc, item) => {
acc[item.category] = (acc[item.category] || 0) + item.amount;
return acc;
}, {});

const maxCategoryAmt = Math.max(...Object.values(categoryTotals).concat([1]));

return (
<div className="min-h-screen bg-neutral-950 text-stone-100 font-sans selection:bg-amber-500/30 selection:text-amber-400">

{/* Universal Luxury Glass Toast Alert */}
{errorMessage && (
<div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 bg-zinc-900/90 border border-amber-500/40 text-amber-300 rounded-xl shadow-2xl backdrop-blur-xl">
<svg className="w-5 h-5 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
</svg>
<span className="font-medium text-sm tracking-wide">{errorMessage}</span>
</div>
)}

{/* TWO-PHASE MANDATORY ONBOARDING GATE */}
{!isOnboarded ? (
<div className="flex min-h-screen items-center justify-center p-4 bg-radial-gradient">
<div className="w-full max-w-lg bg-zinc-900/80 border border-amber-500/20 rounded-3xl p-8 md:p-10 shadow-3xl backdrop-blur-2xl relative overflow-hidden">

{/* Language Selector in Gate */}
<div className="flex justify-end mb-4">
<div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-neutral-800">
<select
className="bg-transparent text-xs text-stone-300 focus:outline-none cursor-pointer pr-1"
value={lang}
onChange={(e) => setLang(e.target.value)}
>
<option value="en" className="bg-zinc-900 text-stone-300">English</option>
<option value="hi" className="bg-zinc-900 text-stone-300">हिन्दी</option>
<option value="te" className="bg-zinc-900 text-stone-300">తెలుగు</option>
<option value="ta" className="bg-zinc-900 text-stone-300">தமிழ்</option>
<option value="kn" className="bg-zinc-900 text-stone-300">ಕನ್ನಡ</option>
<option value="bn" className="bg-zinc-900 text-stone-300">বাংলা</option>
<option value="mr" className="bg-zinc-900 text-stone-300">मराठी</option>
</select>
</div>
</div>

{/* Brand Title */}
<div className="flex flex-col items-center text-center mb-6">
<h1 className="text-3xl font-light tracking-widest text-amber-400 font-serif">FinTrack</h1>
<p className="text-[10px] uppercase tracking-widest text-neutral-500 mt-0.5">{t.tagline}</p>

{/* Progress Steps Indicator */}
<div className="flex items-center gap-2 mt-4">
<span className={w-2.5 h-2.5 rounded-full ${onboardingPhase === 1 ? 'bg-amber-400' : 'bg-neutral-700'}}&gt;&lt;/span&gt; &lt;span className="w-8 h-[1px] bg-neutral-800"&gt;&lt;/span&gt; &lt;span className={w-2.5 h-2.5 rounded-full ${onboardingPhase === 2 ? 'bg-amber-400' : 'bg-neutral-700'}}></span>
</div>
</div>

{/* PHASE 1: INITIAL CORE ENTRY */}
{onboardingPhase === 1 ? (
<>
<h2 className="text-lg font-medium text-stone-200 mb-1 text-center">{t.setupTitle}</h2>
<p className="text-xs text-neutral-400 mb-6 text-center leading-relaxed">{t.setupSubtitle}</p>

<form onSubmit={handlePhase1Submit} className="space-y-5">
<div>
<label className="block text-[10px] uppercase tracking-wider text-amber-500/80 mb-1.5 font-medium">{t.familyHead} *</label>
<input
type="text"
required
className="w-full bg-black/40 border border-neutral-800 focus:border-amber-500/50 rounded-xl px-4 py-3 text-stone-200 focus:outline-none placeholder-neutral-700 font-light text-sm"
placeholder={t.familyHeadPlaceholder}
value={tempHead}
onChange={(e) => setTempHead(e.target.value)}
/>
</div>

<div>
<label className="block text-[10px] uppercase tracking-wider text-amber-500/80 mb-1.5 font-medium">{t.monthlyIncome} *</label>
<div className="relative">
<span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500 text-sm">₹</span>
<input
type="number"
required
min="1"
step="any"
className="w-full bg-black/40 border border-neutral-800 focus:border-amber-500/50 rounded-xl pl-9 pr-4 py-3 text-stone-200 focus:outline-none placeholder-neutral-700 font-light text-sm"
placeholder="e.g., 150000"
value={tempIncome}
onChange={(e) => setTempIncome(e.target.value)}
/>
</div>
</div>

<button
type="submit"
className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-zinc-950 font-bold tracking-wide rounded-xl py-3.5 transition-all text-xs uppercase"
>
{t.nextStep}
</button>
</form>
</>
) : (
/* PHASE 2: MANDATORY INTERACTIVE ROSTER SETUP */
<>
<h2 className="text-lg font-medium text-stone-200 mb-1 text-center">{t.setupRosterTitle}</h2>
<p className="text-xs text-neutral-400 mb-6 text-center leading-relaxed">{t.setupRosterSubtitle}</p>

{/* Inline Addition Form */}
<form onSubmit={handleOnboardingAddMember} className="bg-black/30 border border-neutral-900 rounded-xl p-4 mb-6 space-y-3">
<div className="grid grid-cols-2 gap-3">
<div>
<label className="block text-[9px] uppercase tracking-wider text-neutral-400 mb-1">{t.memberName}</label>
<input
type="text"
className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-stone-200 focus:outline-none text-xs"
placeholder="e.g., Priya Kumar"
value={newMemberName}
onChange={(e) => setNewMemberName(e.target.value)}
/>
</div>
<div>
<label className="block text-[9px] uppercase tracking-wider text-neutral-400 mb-1">{t.relationship}</label>
<input
type="text"
className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-stone-200 focus:outline-none text-xs"
placeholder={t.relationshipPlaceholder}
value={newMemberRel}
onChange={(e) => setNewMemberRel(e.target.value)}
/>
</div>
</div>
<button
type="submit"
className="w-full bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-xs font-medium py-2 rounded-lg transition-colors border border-neutral-700"
>
+ {t.addMember}
</button>
</form>

{/* Realtime Roster Tracker Display */}
<div className="space-y-2 max-h-[160px] overflow-y-auto mb-6 pr-1">
{familyMembers.map((m) => (
<div key={m.id} className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-950 border border-neutral-900 text-xs">
<div>
<span className="font-medium text-stone-200">{m.name}</span>
<span className="text-[10px] text-neutral-500 uppercase tracking-wide ml-2">({m.relationship})</span>
</div>
{m.id !== 'head' && (
<button
type="button"
onClick={() => handleRemoveMember(m.id)}
className="text-neutral-500 hover:text-rose-400"
>
✕
</button>
)}
</div>
))}
</div>

{/* Master Gate Action Controls */}
<div className="flex items-center gap-3">
<button
type="button"
onClick={() => setOnboardingPhase(1)}
className="w-1/3 bg-neutral-900 hover:bg-neutral-800 text-stone-400 text-xs font-semibold py-3.5 rounded-xl border border-neutral-800 transition-colors"
>
← Back
</button>
<button
type="button"
onClick={finalizeActivation}
className="w-2/3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-zinc-950 font-bold tracking-wide rounded-xl py-3.5 text-xs uppercase shadow-lg shadow-amber-500/5"
>
{t.activate}
</button>
</div>
</>
)}

</div>
</div>
) : (
/* STEP 3: SUITE READY PLATFORM DASHBOARD */
<div className="pb-20">
<header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-neutral-900 px-4 py-3 md:px-8">
<div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-md">
<svg className="w-6 h-6 text-zinc-950" viewBox="0 0 24 24" fill="currentColor">
<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2-1.1 0-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" />
</svg>
</div>
<div>
<h1 className="text-xl font-serif font-light tracking-widest text-amber-400">FinTrack</h1>
<p className="text-[10px] uppercase tracking-wider text-neutral-500">{t.tagline}</p>
</div>
</div>

<div className="flex items-center gap-4">
<div className="hidden md:flex flex-col items-end border-r border-neutral-800 pr-4">
<span className="text-[10px] uppercase tracking-wider text-neutral-500">{t.headOfFamily}</span>
<span className="text-sm font-light text-stone-300">{familyHead}</span>
</div>

<div className="flex items-center gap-2 bg-zinc-900/55 px-3 py-1.5 rounded-full border border-neutral-800">
<select
className="bg-transparent text-xs text-stone-300 focus:outline-none cursor-pointer"
value={lang}
onChange={(e) => setLang(e.target.value)}
>
<option value="en" className="bg-zinc-950 text-stone-300">English</option>
<option value="hi" className="bg-zinc-950 text-stone-300">हिन्दी</option>
<option value="te" className="bg-zinc-950 text-stone-300">తెలుగు</option>
<option value="ta" className="bg-zinc-950 text-stone-300">தமிழ்</option>
<option value="kn" className="bg-zinc-950 text-stone-300">ಕನ್ನಡ</option>
<option value="bn" className="bg-zinc-950 text-stone-300">বাংলা</option>
<option value="mr" className="bg-zinc-950 text-stone-300">मराठी</option>
</select>
</div>
</div>
</div>
</header>

<main className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
<div className="lg:col-span-8 space-y-8">

{/* Core Analytics KPI Cards Grid */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 to-black p-6 border border-neutral-800 shadow-xl">
<div className="flex items-center justify-between mb-4">
<span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">{t.monthlyIncome}</span>
<div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">₹</div>
</div>
<p className="text-3xl font-light tracking-wide text-stone-100">
₹{monthlyIncome.toLocaleString('en-IN')}
</p>
</div>

<div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 to-black p-6 border border-neutral-800 shadow-xl">
<div className="flex items-center justify-between mb-4">
<span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">{t.totalExpenses}</span>
<div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
</svg>
</div>
</div>
<p className="text-3xl font-light tracking-wide text-rose-400">
₹{totalSpent.toLocaleString('en-IN')}
</p>
</div>

<div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 to-black p-6 border border-neutral-800 shadow-xl">
<div className="flex items-center justify-between mb-4">
<span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">{t.perCapitaExpense}</span>
<div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
</svg>
</div>
</div>
<p className="text-3xl font-light tracking-wide text-amber-300">
₹{Math.round(perCapitaSpend).toLocaleString('en-IN')}
</p>
<span className="text-[10px] text-neutral-500 block mt-1">Calculated across {numMembers} active members</span>
</div>
</div>

{/* Liquidity Scale Panel */}
<div className="bg-zinc-900/60 border border-neutral-800 rounded-2xl p-6 shadow-xl">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
<div>
<h3 className="text-sm font-semibold tracking-wider text-stone-300 uppercase">{t.budgetStatus}</h3>
<p className={text-xs mt-1 ${vaultBalance < (monthlyIncome * 0.15) ? 'text-amber-400' : 'text-neutral-400'}}&gt; {vaultBalance &lt; (monthlyIncome * 0.15) ? t.warningBudget : t.safeBudget} &lt;/p&gt; &lt;/div&gt; &lt;div className="text-right"&gt; &lt;span className="text-xs text-neutral-400 block"&gt;{t.remainingBalance}&lt;/span&gt; &lt;span className={text-xl font-medium tracking-wide ${vaultBalance &lt; 0 ? 'text-rose-500' : 'text-emerald-400'}}>
₹{vaultBalance.toLocaleString('en-IN')}
</span>
</div>
</div>

<div className="w-full bg-neutral-950 rounded-full h-3 overflow-hidden border border-neutral-800">
<div
className={h-full rounded-full transition-all duration-500 ${
spendingPercentage > 85 ? 'bg-gradient-to-r from-rose-600 to-rose-400' :
spendingPercentage > 60 ? 'bg-gradient-to-r from-amber-500 to-yellow-400' :
'bg-gradient-to-r from-emerald-600 to-emerald-400'
}} style={{ width: ``${spendingPercentage}% }}
></div>
</div>
</div>

{/* Expense and Allocation Split Panels */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="bg-zinc-900/50 border border-neutral-800 rounded-2xl p-6 shadow-xl">
<div className="flex items-center justify-between mb-6">
<h3 className="text-sm font-semibold tracking-wider text-amber-500 uppercase">{t.chartTitle}</h3>
<button
onClick={() => setIsManagingCategories(!isManagingCategories)}
className="text-xs text-stone-400 hover:text-amber-400 flex items-center gap-1.5"
>
{t.manageCategories}
</button>
</div>

<div className="space-y-4">
{categories.map((cat, idx) => {
const amount = categoryTotals[cat] || 0;
const percentage = maxCategoryAmt > 0 ? (amount / maxCategoryAmt) * 100 : 0;
return (
<div key={idx} className="group">
<div className="flex justify-between items-center text-xs mb-1">
<span className="text-stone-300 font-light">{cat}</span>
<span className="font-medium text-stone-200">₹{amount.toLocaleString('en-IN')}</span>
</div>
<div className="w-full bg-black/60 h-1.5 rounded-full overflow-hidden">
<div className="bg-amber-500/80 h-full rounded-full" style={{ width: ${percentage}%` }}></div>
</div>
</div>
);
})}
</div>
</div>

<div className="bg-zinc-900/50 border border-neutral-800 rounded-2xl p-6 shadow-xl flex flex-col h-[400px]">
<div className="flex items-center justify-between mb-4">
<h3 className="text-sm font-semibold tracking-wider text-amber-500 uppercase">{t.recentTransactions}</h3>
<button
onClick={() => setIsAddingExpense(true)}
className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-500 text-zinc-950 font-semibold text-xs tracking-wide rounded-lg flex items-center gap-1 shadow-lg"
>
{t.addExpense}
</button>
</div>

<div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
{expenses.length === 0 ? (
<div className="h-full flex flex-col items-center justify-center text-center text-neutral-600 px-4">
<p className="text-xs">{t.noExpenses}</p>
</div>
) : (
expenses.map((exp) => (
<div key={exp.id} className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-neutral-900 group">
<div className="min-w-0 flex-1">
<div className="flex items-center gap-2">
<span className="text-xs px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-amber-400 font-light truncate max-w-[120px]">
{exp.category}
</span>
</div>
<p className="text-sm font-light text-stone-200 mt-1 truncate">{exp.description}</p>
</div>
<div className="flex items-center gap-3">
<span className="font-medium text-stone-100 text-sm">₹{exp.amount.toLocaleString('en-IN')}</span>
<button onClick={() => handleDeleteExpense(exp.id)} className="text-neutral-600 hover:text-rose-500">✕</button>
</div>
</div>
))
)}
</div>
</div>
</div>

</div>

{/* Sidebar Member Directory */}
<div className="lg:col-span-4 space-y-8">
<div className="bg-gradient-to-b from-zinc-900 to-black border border-neutral-800 rounded-2xl p-6 shadow-xl">
<div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-800">
<div>
<h3 className="text-sm font-semibold tracking-wider text-amber-500 uppercase">{t.familyOverview}</h3>
<p className="text-xs text-neutral-500 mt-0.5">{numMembers} Members</p>
</div>
<button onClick={() => setIsAddingMember(true)} className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
+
</button>
</div>

<div className="space-y-3 max-h-[420px] overflow-y-auto">
{familyMembers.map((member) => (
<div key={member.id} className={flex items-center justify-between p-3 rounded-xl border${member.id === 'head' ? 'bg-amber-500/5 border-amber-500/20' : 'bg-black/30 border-neutral-900'}}&gt; &lt;div className="flex items-center gap-3"&gt; &lt;div className={w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${member.id === 'head' ? 'bg-amber-400 text-zinc-950' : 'bg-neutral-800 text-stone-300'}`}>
{member.name.charAt(0).toUpperCase()}
</div>
<div>
<p className="text-sm font-medium text-stone-200">{member.name}</p>
<p className="text-[10px] text-neutral-500 tracking-wider uppercase">{member.relationship}</p>
</div>
</div>
{member.id !== 'head' && (
<button onClick={() => handleRemoveMember(member.id)} className="text-neutral-500 hover:text-rose-500">✕</button>
)}
</div>
))}
</div>
</div>
</div>
</main>

{/* CONTROL MODALS (ADD MEMBER IN-SUITE) */}
{isAddingMember && (
<div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
<div className="w-full max-w-md bg-zinc-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl">
<h3 className="text-lg font-serif font-light text-amber-400 mb-4 tracking-wider">{t.addMember}</h3>
<form onSubmit={handleDashboardAddMember} className="space-y-4">
<input type="text" required className="w-full bg-black/40 border border-neutral-800 rounded-lg px-3 py-2 text-stone-200" placeholder={t.memberName} value={newMemberName} onChange={(e) => setNewMemberName(e.target.value)} />
<input type="text" required className="w-full bg-black/40 border border-neutral-800 rounded-lg px-3 py-2 text-stone-200" placeholder={t.relationshipPlaceholder} value={newMemberRel} onChange={(e) => setNewMemberRel(e.target.value)} />
<div className="flex justify-end gap-3"><button type="button" onClick={() => setIsAddingMember(false)} className="text-stone-400">{t.cancel}</button><button type="submit" className="bg-amber-500 text-zinc-950 px-4 py-2 rounded-lg">{t.add}</button></div>
</form>
</div>
</div>
)}

{/* MODAL: LOG NEW EXPENDITURE */}
{isAddingExpense && (
<div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
<div className="w-full max-w-md bg-zinc-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl">
<h3 className="text-lg font-serif font-light text-amber-400 mb-4 tracking-wider">{t.addExpense}</h3>
<form onSubmit={handleAddExpense} className="space-y-4">
<input type="number" required min="0.01" step="any" className="w-full bg-black/40 border border-neutral-800 rounded-lg px-3 py-2 text-stone-200" placeholder={t.amount} value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)} />
<select className="w-full bg-black/40 border border-neutral-800 rounded-lg px-3 py-2 text-stone-200" value={expenseCategory} onChange={(e) => setExpenseCategory(e.target.value)}>{categories.map((c, i) => (<option key={i} value={c}>{c}</option>))}</select>
<input type="text" className="w-full bg-black/40 border border-neutral-800 rounded-lg px-3 py-2 text-stone-200" placeholder={t.description} value={expenseDesc} onChange={(e) => setExpenseDesc(e.target.value)} />
<div className="flex justify-end gap-3"><button type="button" onClick={() => setIsAddingExpense(false)} className="text-stone-400">{t.cancel}</button><button type="submit" className="bg-amber-500 text-zinc-950 px-4 py-2 rounded-lg">{t.add}</button></div>
</form>
</div>
</div>
)}

{/* MODAL: CATEGORY MANAGER */}
{isManagingCategories && (
<div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
<div className="w-full max-w-md bg-zinc-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl">
<div className="flex justify-between items-center mb-4"><h3 className="text-lg font-serif font-light text-amber-400 tracking-wider">{t.manageCategories}</h3><button onClick={() => setIsManagingCategories(false)} className="text-neutral-500">✕</button></div>
<form onSubmit={handleAddCategory} className="flex gap-2 mb-4"><input type="text" required className="flex-1 bg-black/40 border border-neutral-800 rounded-lg px-3 py-2 text-stone-200 text-xs" placeholder={t.newCategoryName} value={newCategory} onChange={(e) => setNewCategory(e.target.value)} /><button type="submit" className="bg-amber-500 text-zinc-950 text-xs px-3 rounded-lg">{t.add}</button></form>
<div className="max-h-40 overflow-y-auto space-y-1">{categories.map((cat, idx) => (<div key={idx} className="flex items-center justify-between p-2 bg-black/40 text-xs text-stone-300"><span>{cat}</span>{categories.length > 1 && (<button type="button" onClick={() => handleDeleteCategory(cat)} className="text-neutral-500 hover:text-rose-400">✕</button>)}</div>))}</div>
</div>
</div>
)}

</div>
)}
</div>
);
}
eof