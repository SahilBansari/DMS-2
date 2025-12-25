class AuthService {
    constructor() {
        this.users = [
            {
                id: 1,
                email: 'admin@dms.com',
                password: 'admin123',
                name: 'System Administrator',
                role: 'admin',
                department: 'IT',
                permissions: ['all']
            },
            {
                id: 2,
                email: 'operator@dms.com',
                password: 'operator123',
                name: 'Document Operator',
                role: 'operator',
                department: 'Legal',
                permissions: ['create_index', 'scan_upload', 'view_documents', 'edit_metadata']
            },
            {
                id: 3,
                email: 'scanner@dms.com',
                password: 'scanner123',
                name: 'Document Scanner',
                role: 'scanner',
                department: 'Records',
                permissions: ['scan_upload', 'view_documents']
            },
            {
                id: 4,
                email: 'viewer@dms.com',
                password: 'viewer123',
                name: 'Document Viewer',
                role: 'viewer',
                department: 'Finance',
                permissions: ['view_documents', 'search']
            }
        ];
        this.currentUser = null;
        this.currentLang = localStorage.getItem('dms_language') || 'en';
        this.init();
    }

    init() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    }

    login(email, password, language = 'en') {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            this.currentLang = language;
            localStorage.setItem('currentUser', JSON.stringify(user));
            localStorage.setItem('dms_language', language);
            return { success: true, user };
        }
        return { success: false, message: 'Invalid credentials' };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        localStorage.removeItem('dms_language');
    }

    isAuthenticated() {
        return !!this.currentUser;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    hasPermission(permission) {
        if (!this.currentUser) return false;
        return this.currentUser.permissions.includes('all') || 
               this.currentUser.permissions.includes(permission);
    }

    getRoleBasedRedirect() {
        if (!this.currentUser) return 'login.html';
        return 'dashboard.html';
    }

    translate(key) {
        // Comprehensive Dictionary for full app coverage
        const dictionary = {
            // General UI
            'Dashboard': {
                hi: 'डैशबोर्ड', mr: 'डॅशबोर्ड', gu: 'ડેશબોર્ડ', te: 'డాష్‌బోర్డ్', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', ta: 'டாஷ்போர்டு', ar: 'لوحة القيادة', ur: 'ڈیش بورڈ'
            },
            'Search': {
                hi: 'खोजें', mr: 'शोधा', gu: 'શોધ', te: 'శోధన', kn: 'ಹುಡುಕಿ', ta: 'தேடல்', ar: 'بحث', ur: 'تلاش کریں'
            },
            'Index Master': {
                hi: 'इंडेक्स मास्टर', mr: 'इंडेक्स मास्टर', gu: 'ઇન્ડેક્સ માસ્ટર', te: 'ఇండెక్స్ మాస్టర్', kn: 'ಸೂಚ್ಯಂಕ ಮಾಸ್ಟರ್', ta: 'இண்டெக்ஸ் மாஸ்டர்', ar: 'الرئيسي', ur: 'انڈیکس ماسٹر'
            },
            'Settings': {
                hi: 'सेटिंग्स', mr: 'सेटिंग्ज', gu: 'સેટિંગ્સ', te: 'సెట్టింగులు', kn: 'ಸಂಯೋಜನೆಗಳು', ta: 'அமைப்புகள்', ar: 'إعدادات', ur: 'ترتیبات'
            },
            'Logout': {
                hi: 'लॉग आउट', mr: 'बाहेर पडा', gu: 'લ log આઉટ', te: 'లాగ్ అవుట్', kn: 'ಲಾಗ್ ಔಟ್', ta: 'வெளியேறு', ar: 'تسجيل خروج', ur: 'لاگ آؤٹ'
            },
            'Welcome Back': {
                hi: 'वापसी पर स्वागत है', mr: 'परत स्वागत आहे', gu: 'પાછા સ્વાગત છે', te: 'తిరిగి స్వాగతం', kn: 'ಮತ್ತೆ ಸ್ವಾಗತ', ta: 'மீண்டும் வருக', ar: 'مرحبًا بعودتك', ur: 'واپسی پر خوش آمدید'
            },
            'Sign In': {
                hi: 'साइन इन करें', mr: 'साइन इन करा', gu: 'સાઇન ઇન કરો', te: 'సైన్ ఇన్ చేయండి', kn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ', ta: 'உள்நுழைய', ar: 'تسجيل الدخول', ur: 'سائن ان کریں'
            },

            // Departments
            'Legal': { hi: 'कानूनी', mr: 'कायदेशीर', ar: 'قانوني', ur: 'قانونی' },
            'Finance': { hi: 'वित्त', mr: 'वित्त', ar: 'تمويل', ur: 'مالیات' },
            'HR': { hi: 'मानव संसाधन', mr: 'मानव संसाधन', ar: 'الموارد البشرية', ur: 'انسانی وسائل' },
            'IT': { hi: 'आईटी', mr: 'आयटी', ar: 'تكنولوجيا المعلومات', ur: 'آئی ٹی' },
            'Admin': { hi: 'प्रशासन', mr: 'प्रशासन', ar: 'مشرف', ur: 'ایڈمن' },
            'Engineering': { hi: 'अभियांत्रिकी', mr: 'अभियांत्रिकी', ar: 'هندسة', ur: 'انجینئرنگ' },
            'Records': { hi: 'अभिलेख', mr: 'रेकॉर्ड', ar: 'سجلات', ur: 'ریکارڈز' },
            'Operations': { hi: 'संचालन', mr: 'ऑपरेशन्स', ar: 'عمليات', ur: 'آپریشنز' },

            // Dashboard KPIs
            'Total Files': { hi: 'कुल फाइलें', mr: 'एकूण फाइल्स', ar: 'إجمالي الملفات', ur: 'کل فائلیں' },
            'Active Users': { hi: 'सक्रिय उपयोगकर्ता', mr: 'सक्रिय वापरकर्ते', ar: 'المستخدمين النشطين', ur: 'فعال صارفین' },
            'Storage Used': { hi: 'भंडारण उपयोग', mr: 'स्टोरेज वापरले', ar: 'تخزين مستخدم', ur: 'استعمال شدہ اسٹوریج' },
            'System Health': { hi: 'सिस्टम स्वास्थ्य', mr: 'प्रणाली आरोग्य', ar: 'صحة النظام', ur: 'سسٹم کی صحت' },
            'Pending Indexing': { hi: 'इंडेक्सिंग बाकी', mr: 'इंडेक्सिंग प्रलंबित', ar: 'فهرسة معلقة', ur: 'انڈیکسنگ زیر التواء' },
            'Completed Today': { hi: 'आज पूरा हुआ', mr: 'आज पूर्ण', ar: 'اكتمل اليوم', ur: 'آج مکمل ہوا' },
            'Avg Time/Doc': { hi: 'औसत समय', mr: 'सरासरी वेळ', ar: 'متوسط الوقت', ur: 'اوسط وقت' },
            'Accuracy Score': { hi: 'सटीकता स्कोर', mr: 'अचूकता गुण', ar: 'درجة الدقة', ur: 'درستگی کا اسکور' },
            'Scanned Today': { hi: 'आज स्कैन किया', mr: 'आज स्कॅन केले', ar: 'مسح اليوم', ur: 'آج اسکین کیا گیا' },
            'Upload Queue': { hi: 'अपलोड कतार', mr: 'अपलोड रांग', ar: 'قائمة انتظار التحميل', ur: 'اپ لوڈ قطار' },
            'Rescan Req.': { hi: 'पुनः स्कैन आवश्यक', mr: 'पुन्हा स्कॅन आवश्यक', ar: 'مطلوب إعادة المسح', ur: 'دوبارہ اسکین درکار' },
            'Device Status': { hi: 'डिवाइस स्थिति', mr: 'डिव्हाइस स्थिती', ar: 'حالة الجهاز', ur: 'ڈیوائس کی حیثیت' },
            'Documents Viewed': { hi: 'देखे गए दस्तावेज़', mr: 'कागदपत्रे पाहिली', ar: 'المستندات التي تم عرضها', ur: 'دیکھے گئے دستاویزات' },
            'My Bookmarks': { hi: 'मेरे बुकमार्क', mr: 'माझे बुकमार्क', ar: 'إشاراتي المرجعية', ur: 'میرے بک مارکس' },
            'New in Dept': { hi: 'विभाग में नया', mr: 'विभागात नवीन', ar: 'جديد في القسم', ur: 'محکمہ میں نیا' },
            'Recent Searches': { hi: 'हाल की खोजें', mr: 'अलीकडील शोध', ar: 'عمليات البحث الأخيرة', ur: 'حالیہ تلاشیں' },

            // Charts Titles
            'System Traffic & Throughput': { hi: 'सिस्टम ट्रैफिक', mr: 'सिस्टम ट्रॅफिक', ar: 'حركة النظام', ur: 'سسٹم ٹریفک' },
            'Storage Forecast': { hi: 'भंडारण पूर्वानुमान', mr: 'स्टोरेज अंदाज', ar: 'توقعات التخزين', ur: 'اسٹوریج کی پیشن گوئی' },
            'Department Velocity': { hi: 'विभाग गति', mr: 'विभाग गती', ar: 'سرعة القسم', ur: 'محکمانہ رفتار' },
            'User Activity Heatmap': { hi: 'उपयोगकर्ता गतिविधि', mr: 'वापरकर्ता क्रियाकलाप', ar: 'نشاط المستخدم', ur: 'صارف کی سرگرمی' },
            'Cost Savings vs Physical': { hi: 'लागत बचत', mr: 'खर्च बचत', ar: 'توفير التكاليف', ur: 'لاگت کی بچت' },
            'Error Rate Trends': { hi: 'त्रुटि दर रुझान', mr: 'त्रुटी दर ट्रेंड', ar: 'اتجاهات معدل الخطأ', ur: 'غلطی کی شرح کے رجحانات' },
            'File Type Distribution': { hi: 'फाइल प्रकार वितरण', mr: 'फाइल प्रकार वितरण', ar: 'توزيع نوع الملف', ur: 'فائل کی قسم کی تقسیم' },
            'Workload Burndown': { hi: 'कार्यभार', mr: 'कामाचा ताण', ar: 'عبء العمل', ur: 'ورک لوڈ برن ڈاؤن' },
            'Data Quality Radar': { hi: 'डेटा गुणवत्ता', mr: 'डेटा गुणवत्ता', ar: 'جودة البيانات', ur: 'ڈیٹا کوالٹی' },
            'Avg Handling Time (AHT)': { hi: 'औसत हैंडलिंग समय', mr: 'सरासरी हाताळणी वेळ', ar: 'متوسط وقت التعامل', ur: 'اوسط ہینڈلنگ کا وقت' },
            'Hourly Scan Throughput': { hi: 'प्रति घंटा स्कैन', mr: 'ताशी स्कॅन', ar: 'إنتاجية المسح بالساعة', ur: 'فی گھنٹہ اسکین تھرو پٹ' },
            'Device Utilization': { hi: 'डिवाइस उपयोग', mr: 'डिव्हाइस वापर', ar: 'استخدام الجهاز', ur: 'ڈیوائس کا استعمال' },
            'Search Trends': { hi: 'खोज रुझान', mr: 'शोध ट्रेंड', ar: 'اتجاهات البحث', ur: 'تلاش کے رجحانات' },
            'Content Freshness': { hi: 'सामग्री ताजगी', mr: 'सामग्री ताजेपणा', ar: 'حداثة المحتوى', ur: 'مواد کی تازگی' },
            'Most Accessed Categories': { hi: 'सर्वाधिक एक्सेस श्रेणियां', mr: 'सर्वाधिक प्रवेश श्रेण्या', ar: 'الفئات الأكثر زيارة', ur: 'سب سے زیادہ رسائی شدہ زمرے' },

            // Other UI Elements
            'Create New Index': { hi: 'नया इंडेक्स बनाएं', mr: 'नवीन इंडेक्स तयार करा', ar: 'إنشاء فهرس جديد', ur: 'نیا انڈیکس بنائیں' },
            'Bulk Upload': { hi: 'थोक अपलोड', mr: 'बल्क अपलोड', ar: 'تحميل جماعي', ur: 'بلک اپ لوڈ' },
            'Upload PDF Files': { hi: 'पीडीएफ फाइलें अपलोड करें', mr: 'पीडीएफ फाइल्स अपलोड करा', ar: 'تحميل ملفات PDF', ur: 'پی ڈی ایف فائلیں اپ لوڈ کریں' },
            'User Management': { hi: 'उपयोगकर्ता प्रबंधन', mr: 'वापरकर्ता व्यवस्थापन', ar: 'إدارة المستخدم', ur: 'صارف کا انتظام' },
            'Quick Actions': { hi: 'त्वरित कार्रवाई', mr: 'त्वरित क्रिया', ar: 'إجراءات سريعة', ur: 'فوری کارروائیاں' },
            'Refresh View': { hi: 'रिफ्रेश करें', mr: 'रिफ्रेश करा', ar: 'تحديث العرض', ur: 'منظر کو ریفریش کریں' }
        };

        if (this.currentLang === 'en' || !dictionary[key]) return key;
        return dictionary[key][this.currentLang] || key;
    }
}

window.authService = new AuthService();