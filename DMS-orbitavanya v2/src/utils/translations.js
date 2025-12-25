class TranslationManager {
    constructor() {
        this.currentLanguage = 'en';
        this.translations = {
            en: {
                // Navigation
                dashboard: 'Dashboard',
                search: 'Search',
                createIndex: 'Create Index',
                scanQueue: 'Scan Queue',
                ocrStatus: 'OCR Status',
                indexMaster: 'Index Master',
                userManagement: 'User Management',
                settings: 'Settings',
                logout: 'Logout',

                // Login Page
                welcomeBack: 'Welcome Back',
                signIn: 'Sign in to access your documents',
                emailAddress: 'Email Address',
                password: 'Password',
                rememberMe: 'Remember me',
                forgotPassword: 'Forgot password?',
                signInBtn: 'Sign In',
                demoAccounts: 'Demo Accounts',
                admin: 'Admin',
                operator: 'Operator',
                scanner: 'Scanner',
                viewer: 'Viewer',

                // Dashboard
                totalFiles: 'Total Files',
                scannedToday: 'Scanned Today',
                pendingOCR: 'Pending OCR',
                ocrErrors: 'OCR Errors',
                recentActivity: 'Recent Activity',
                quickActions: 'Quick Actions',
                uploadPDF: 'Upload PDF',
                searchFiles: 'Search Files',

                // Create Index
                createDocumentIndex: 'Create Document Index',
                generateMetadata: 'Generate metadata and barcode for new documents',
                basicInformation: 'Basic Information',
                fileType: 'File Type',
                fileNumber: 'File Number',
                dateRegistered: 'Date of File Registered',
                documentDate: 'Document Date',
                landOwnerName: 'Land Owner Name',
                villageName: 'Village Name',
                surveyNumber: 'Survey Number',
                category: 'Category',
                documentType: 'Document Type',
                pageType: 'Page Type',
                numberOfPages: 'Number of Pages',
                classification: 'Classification',
                physicalLocation: 'Physical Location',
                storageDate: 'Storage Date',
                fileName: 'File Name',
                tags: 'Tags',
                generateUniqueId: 'Generate Unique ID',
                previewIndexPage: 'Preview Index Page',
                sendToScanningQueue: 'Send to Scanning Queue',
                resetForm: 'Reset Form',
                barcodePreview: 'Barcode Preview',
                documentSummary: 'Document Summary',
                status: 'Status',
                createdBy: 'Created by',
                createdAt: 'Created at',
                ocrStatus: 'OCR Status',
                confidence: 'Confidence',

                // Common
                save: 'Save',
                cancel: 'Cancel',
                delete: 'Delete',
                edit: 'Edit',
                view: 'View',
                search: 'Search',
                filter: 'Filter',
                all: 'All',
                pending: 'Pending',
                processed: 'Processed',
                error: 'Error',
                success: 'Success',
                failed: 'Failed',
                loading: 'Loading',
                noResults: 'No results found',
                confirmDelete: 'Are you sure you want to delete?',
                confirmAction: 'Are you sure you want to proceed?',

                // Departments
                revenue: 'Revenue',
                forest: 'Forest',
                panchayat: 'Panchayat',
                irrigation: 'Irrigation',
                pwd: 'Public Works',
                cooperation: 'Cooperation',
                agriculture: 'Agriculture',
                education: 'Education',
                health: 'Health',

                // File Types
                landRegistry: 'Land Registry',
                surveyMap: 'Survey Map',
                titleDeed: 'Title Deed',
                legalDocument: 'Legal Document',
                technicalDrawing: 'Technical Drawing',
                correspondence: 'Correspondence',
                contract: 'Contract',
                permit: 'Permit',
                report: 'Report',
                noting: 'Noting',
                correspondence: 'Correspondence'
            },
            hi: {
                // Hindi translations
                dashboard: 'डैशबोर्ड',
                search: 'खोज',
                createIndex: 'इंडेक्स बनाएं',
                scanQueue: 'स्कैन कतार',
                ocrStatus: 'ओसीआर स्थिति',
                indexMaster: 'इंडेक्स मास्टर',
                userManagement: 'उपयोगकर्ता प्रबंधन',
                settings: 'सेटिंग्स',
                logout: 'लॉगआउट',

                welcomeBack: 'वापसी पर स्वागत है',
                signIn: 'अपने दस्तावेज़ों तक पहुंचने के लिए साइन इन करें',
                emailAddress: 'ईमेल पता',
                password: 'पासवर्ड',
                rememberMe: 'मुझे याद रखें',
                forgotPassword: 'पासवर्ड भूल गए?',
                signInBtn: 'साइन इन करें',
                demoAccounts: 'डेमो खाते',

                totalFiles: 'कुल फ़ाइलें',
                scannedToday: 'आज स्कैन किए गए',
                pendingOCR: 'लंबित ओसीआर',
                ocrErrors: 'ओसीआर त्रुटियां',

                landRegistry: 'भूमि रजिस्ट्री',
                surveyMap: 'सर्वेक्षण मानचित्र',
                titleDeed: 'हकनामा',
                legalDocument: 'कानूनी दस्तावेज',
                technicalDrawing: 'तकनीकी चित्र',
                correspondence: 'पत्राचार',
                contract: 'अनुबंध',
                permit: 'परमिट',
                report: 'रिपोर्ट',
                noting: 'नोटिंग',

                revenue: 'राजस्व',
                forest: 'वन',
                panchayat: 'पंचायत',
                irrigation: 'सिंचाई',
                pwd: 'लोक निर्माण',
                cooperation: 'सहकारिता',
                agriculture: 'कृषि',
                education: 'शिक्षा',
                health: 'स्वास्थ्य'
            },
            mr: {
                // Marathi translations
                dashboard: 'डॅशबोर्ड',
                search: 'शोध',
                createIndex: 'सूची तयार करा',
                scanQueue: 'स्कॅन रांग',
                ocrStatus: 'ओसीआर स्थिती',
                indexMaster: 'सूची मास्टर',
                userManagement: 'वापरकर्ते व्यवस्थापन',
                settings: 'सेटिंग्ज',
                logout: 'बाहेर पडा',

                welcomeBack: 'परत स्वागत आहे',
                signIn: 'आपले दस्तऐवज प्रवेश करण्यासाठी साइन इन करा',
                emailAddress: 'ईमेल पत्ता',
                password: 'पासवर्ड',
                rememberMe: 'माझे लक्षात ठेवा',
                forgotPassword: 'पासवर्ड विसरलात?',
                signInBtn: 'साइन इन करा',
                demoAccounts: 'डेमो खाती',

                totalFiles: 'एकूण फाईल्स',
                scannedToday: 'आज स्कॅन केलेले',
                pendingOCR: 'प्रलंबित ओसीआर',
                ocrErrors: 'ओसीआर त्रुटी',

                landRegistry: 'जमीन नोंदणी',
                surveyMap: 'सर्वेक्षण नकाशा',
                titleDeed: 'हक्कनामा',
                legalDocument: 'कायदेशीर दस्तऐवज',
                technicalDrawing: 'तांत्रिक चित्र',
                correspondence: 'पत्रव्यवहार',
                contract: 'करार',
                permit: 'परवाना',
                report: 'अहवाल',
                noting: 'नोटिंग',

                revenue: 'राजस्व',
                forest: 'वन',
                panchayat: 'पंचायत',
                irrigation: 'सिंचन',
                pwd: 'सार्वजनिक बांधकाम',
                cooperation: 'सहकार',
                agriculture: 'शेती',
                education: 'शिक्षण',
                health: 'आरोग्य'
            },
            gu: {
                // Gujarati translations
                dashboard: 'ડેશબોર્ડ',
                search: 'શોધ',
                createIndex: 'ઇન્ડેક્સ બનાવો',
                scanQueue: 'સ્કેન કતાર',
                ocrStatus: 'ઓસીઆર સ્થિતિ',
                indexMaster: 'ઇન્ડેક્સ માસ્ટર',
                userManagement: 'વપરાશકર્તા વ્યવસ્થાપન',
                settings: 'સેટિંગ્સ',
                logout: 'લૉગઆઉટ',

                welcomeBack: 'પાછા આવકારો',
                signIn: 'તમારા દસ્તાવેજો ઍક્સેસ કરવા સાઇન ઇન કરો',
                emailAddress: 'ઇમેઇલ સરનામું',
                password: 'પાસવર્ડ',
                rememberMe: 'મને યાદ રાખો',
                forgotPassword: 'પાસવર્ડ ભૂલી ગયા?',
                signInBtn: 'સાઇન ઇન કરો',
                demoAccounts: 'ડેમો એકાઉન્ટ્સ',

                totalFiles: 'કુલ ફાઈલો',
                scannedToday: 'આજે સ્કેન કરેલ',
                pendingOCR: 'બાકી ઓસીઆર',
                ocrErrors: 'ઓસીઆર ભૂલો',

                landRegistry: 'જમીન નોંદણી',
                surveyMap: 'સર્વેક્ષણ નકશો',
                titleDeed: 'હક્કનામું',
                legalDocument: 'કાનૂની દસ્તાવેજ',
                technicalDrawing: 'ટેક્નિકલ ડ્રોઈંગ',
                correspondence: 'પત્રવ્યવહાર',
                contract: 'કરાર',
                permit: 'પરવાનો',
                report: 'રિપોર્ટ',
                noting: 'નોટિંગ',

                revenue: 'રાજસ્વ',
                forest: 'વન',
                panchayat: 'પંચાયત',
                irrigation: 'સિંચાઈ',
                pwd: 'જાહેર બાંધકામ',
                cooperation: 'સહકાર',
                agriculture: 'કૃષિ',
                education: 'શિક્ષણ',
                health: 'આરોગ્ય'
            },
            te: {
                // Telugu translations
                dashboard: 'డాష్బోర్డ్',
                search: 'వెతుకు',
                createIndex: 'ఇండెక్స్ సృష్టించండి',
                scanQueue: 'స్కాన్ క్యూ',
                ocrStatus: 'ఓసీఆర్ స్థితి',
                indexMaster: 'ఇండెక్స్ మాస్టర్',
                userManagement: 'వినియోగదారుల నిర్వహణ',
                settings: 'సెట్టింగులు',
                logout: 'లాగ్అవుట్',

                welcomeBack: 'తిరిగి స్వాగతం',
                signIn: 'మీ పత్రాలను యాక్సెస్ చేయడానికి సైన్ ఇన్ చేయండి',
                emailAddress: 'ఇమెయిల్ చిరునామా',
                password: 'పాస్వర్డ్',
                rememberMe: 'నన్ను గుర్తుంచుకో',
                forgotPassword: 'పాస్వర్డ్ మర్చిపోయారు?',
                signInBtn: 'సైన్ ఇన్ చేయండి',
                demoAccounts: 'డెమో ఖాతాలు',

                totalFiles: 'మొత్తం ఫైళ్లు',
                scannedToday: 'ఈరోజు స్కాన్ చేసినవి',
                pendingOCR: 'పెండింగ్ ఓసీఆర్',
                ocrErrors: 'ఓసీఆర్ లోపాలు',

                landRegistry: 'భూమి రిజిస్ట్రీ',
                surveyMap: 'సర్వే మ్యాప్',
                titleDeed: 'టైటిల్ డీడ్',
                legalDocument: 'చట్టపరమైన పత్రం',
                technicalDrawing: 'టెక్నికల్ డ్రాయింగ్',
                correspondence: 'లేఖల మార్పిడి',
                contract: 'ఒప్పందం',
                permit: 'అనుమతి',
                report: 'నివేదిక',
                noting: 'నోటింగ్',

                revenue: 'రెవెన్యూ',
                forest: 'అరణ్యం',
                panchayat: 'పంచాయతీ',
                irrigation: 'నీటిపారుదల',
                pwd: 'పబ్లిక్ వర్క్స్',
                cooperation: 'సహకారం',
                agriculture: 'వ్యవసాయం',
                education: 'విద్య',
                health: 'ఆరోగ్యం'
            },
            kn: {
                // Kannada translations
                dashboard: 'ಡ್ಯಾಶ್ಬೋರ್ಡ್',
                search: 'ಹುಡುಕಿ',
                createIndex: 'ಸೂಚಿಕೆಯನ್ನು ರಚಿಸಿ',
                scanQueue: 'ಸ್ಕ್ಯಾನ್ ಕ್ಯೂ',
                ocrStatus: 'ಓಸಿಆರ್ ಸ್ಥಿತಿ',
                indexMaster: 'ಸೂಚಿಕಾ ಮಾಸ್ಟರ್',
                userManagement: 'ಬಳಕೆದಾರರ ನಿರ್ವಹಣೆ',
                settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
                logout: 'ಲಾಗ್ ಔಟ್',

                welcomeBack: 'ಪುನಃ ಸ್ವಾಗತ',
                signIn: 'ನಿಮ್ಮ ದಸ್ತಾವೇಜುಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ',
                emailAddress: 'ಇಮೇಲ್ ವಿಳಾಸ',
                password: 'ಪಾಸ್ವರ್ಡ್',
                rememberMe: 'ನನ್ನನ್ನು ನೆನಪಿಡಿ',
                forgotPassword: 'ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?',
                signInBtn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
                demoAccounts: 'ಡೆಮೋ ಖಾತೆಗಳು',

                totalFiles: 'ಒಟ್ಟು ಫೈಲ್‌ಗಳು',
                scannedToday: 'ಇಂದು ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗಿದೆ',
                pendingOCR: 'ಬಾಕಿ ಓಸಿಆರ್',
                ocrErrors: 'ಓಸಿಆರ್ ದೋಷಗಳು',

                landRegistry: 'ಭೂಮಿ ನೋಂದಣಿ',
                surveyMap: 'ಸರ್ವೇ ನಕ್ಷೆ',
                titleDeed: 'ಹಕ್ಕುಪತ್ರ',
                legalDocument: 'ಕಾನೂನು ದಸ್ತಾವೇಜು',
                technicalDrawing: 'ತಾಂತ್ರಿಕ ಚಿತ್ರಣ',
                correspondence: 'ಪತ್ರವ್ಯವಹಾರ',
                contract: 'ಕರಾರು',
                permit: 'ಪರವಾನಗಿ',
                report: 'ವರದಿ',
                noting: 'ನೋಟಿಂಗ್',

                revenue: 'ರಾಜಸ್ವ',
                forest: 'ಅರಣ್ಯ',
                panchayat: 'ಪಂಚಾಯತ್',
                irrigation: 'ನೀರಾವರಿ',
                pwd: 'ಪಬ್ಲಿಕ್ ವರ್ಕ್ಸ್',
                cooperation: 'ಸಹಕಾರ',
                agriculture: 'ಕೃಷಿ',
                education: 'ಶಿಕ್ಷಣ',
                health: 'ಆರೋಗ್ಯ'
            },
            ta: {
                // Tamil translations
                dashboard: 'டாஷ்போர்டு',
                search: 'தேடல்',
                createIndex: 'குறியீட்டை உருவாக்கு',
                scanQueue: 'ஸ்கேன் வரிசை',
                ocrStatus: 'ஓசிஆர் நிலை',
                indexMaster: 'குறியீட்டு மாஸ்டர்',
                userManagement: 'பயனர் மேலாண்மை',
                settings: 'அமைப்புகள்',
                logout: 'வெளியேறு',

                welcomeBack: 'மீண்டும் வரவேற்கிறோம்',
                signIn: 'உங்கள் ஆவணங்களை அணுகுவதற்காக உள்நுழைக',
                emailAddress: 'மின்னஞ்சல் முகவரி',
                password: 'கடவுச்சொல்',
                rememberMe: 'என்னை நினைவில் வைத்துக்கொள்',
                forgotPassword: 'கடவுச்சொல் மறந்துவிட்டதா?',
                signInBtn: 'உள்நுழைக',
                demoAccounts: 'டெமோ கணக்குகள்',

                totalFiles: 'மொத்த கோப்புகள்',
                scannedToday: 'இன்று ஸ்கேன் செய்யப்பட்டவை',
                pendingOCR: 'நிலுவையில் உள்ள ஓசிஆர்',
                ocrErrors: 'ஓசிஆர் பிழைகள்',

                landRegistry: 'நில பதிவு',
                surveyMap: 'ஆய்வு வரைபடம்',
                titleDeed: 'தலைப்பு சான்றிதழ்',
                legalDocument: 'சட்ட ஆவணம்',
                technicalDrawing: 'தொழில்நுட்ப வரைவு',
                correspondence: 'கடித தொடர்பு',
                contract: 'ஒப்பந்தம்',
                permit: 'அனுமதி',
                report: 'அறிக்கை',
                noting: 'குறிப்பிடுதல்',

                revenue: 'வருமானம்',
                forest: 'காடு',
                panchayat: 'பஞ்சாயத்து',
                irrigation: 'நீர்ப்பாசனம்',
                pwd: 'பொது பணிகள்',
                cooperation: 'ஒத்துழைப்பு',
                agriculture: 'விவசாயம்',
                education: 'கல்வி',
                health: 'ஆரோக்கியம்'
            },
            ar: {
                // Arabic translations
                dashboard: 'لوحة التحكم',
                search: 'بحث',
                createIndex: 'إنشاء فهرس',
                scanQueue: 'قائمة المسح',
                ocrStatus: 'حالة OCR',
                indexMaster: 'رئيس الفهرس',
                userManagement: 'إدارة المستخدمين',
                settings: 'الإعدادات',
                logout: 'تسجيل الخروج',

                welcomeBack: 'مرحباً بعودتك',
                signIn: 'سجل الدخول للوصول إلى مستنداتك',
                emailAddress: 'عنوان البريد الإلكتروني',
                password: 'كلمة المرور',
                rememberMe: 'تذكرني',
                forgotPassword: 'نسيت كلمة المرور؟',
                signInBtn: 'تسجيل الدخول',
                demoAccounts: 'حسابات تجريبية',

                totalFiles: 'إجمالي الملفات',
                scannedToday: 'الممسوحة اليوم',
                pendingOCR: 'OCR معلقة',
                ocrErrors: 'أخطاء OCR',

                landRegistry: 'سجل الأراضي',
                surveyMap: 'خريطة المسح',
                titleDeed: 'سند الملكية',
                legalDocument: 'وثيقة قانونية',
                technicalDrawing: 'رسم فني',
                correspondence: 'مراسلات',
                contract: 'عقد',
                permit: 'تصريح',
                report: 'تقرير',
                noting: 'ملاحظة',

                revenue: 'الإيرادات',
                forest: 'غابة',
                panchayat: 'بنچايات',
                irrigation: 'الري',
                pwd: 'الأشغال العامة',
                cooperation: 'التعاون',
                agriculture: 'الزراعة',
                education: 'التعليم',
                health: 'الصحة'
            },
            ur: {
                // Urdu translations
                dashboard: 'ڈیش بورڈ',
                search: 'تلاش',
                createIndex: 'انڈیکس بنائیں',
                scanQueue: 'اسکین قطار',
                ocrStatus: 'او سی آر حالت',
                indexMaster: 'انڈیکس ماسٹر',
                userManagement: 'صارفین کا انتظام',
                settings: 'ترتیبات',
                logout: 'لاگ آؤٹ',

                welcomeBack: 'خوش آمدید',
                signIn: 'اپنے دستاویزات تک رسنے کے لیے سائن ان کریں',
                emailAddress: 'ای میل پتہ',
                password: 'پاس ورڈ',
                rememberMe: 'مجھے یاد رکھو',
                forgotPassword: 'پاس ورڈ بھول گئے؟',
                signInBtn: 'سائن ان کریں',
                demoAccounts: 'ڈیمو اکاؤنٹس',

                totalFiles: 'کل فائلیں',
                scannedToday: 'آج اسکین کی گئیں',
                pendingOCR: 'زیر التواء OCR',
                ocrErrors: 'OCR خرابیاں',

                landRegistry: 'زمین کی رجسٹری',
                surveyMap: 'سروے کا نقشہ',
                titleDeed: 'دستاویز حق ملکیت',
                legalDocument: 'قانونی دستاویز',
                technicalDrawing: 'تکنیکی نقشہ',
                correspondence: 'مراسلات',
                contract: 'معاہدہ',
                permit: 'پرمیٹ',
                report: 'رپورٹ',
                noting: 'نوٹنگ',

                revenue: 'محصول',
                forest: 'جنگل',
                panchayat: 'پنچایت',
                irrigation: 'آبیاری',
                pwd: 'عوامی کام',
                cooperation: 'تعاون',
                agriculture: 'زراعت',
                education: 'تعلیم',
                health: 'صحت'
            }
        };

        // Department and sub-department structure
        this.departments = {
            revenue: {
                name: 'Revenue Department',
                subDepartments: ['Land Records', 'Taxation', 'Registration', 'Municipal Records']
            },
            forest: {
                name: 'Forest Department',
                subDepartments: ['Wildlife', 'Conservation', 'Timber', 'Forest Protection']
            },
            panchayat: {
                name: 'Panchayat Department',
                subDepartments: ['Rural Development', 'Local Governance', 'Infrastructure', 'Social Welfare']
            },
            irrigation: {
                name: 'Irrigation Department',
                subDepartments: ['Water Management', 'Canal Systems', 'Dam Operations', 'Agricultural Water']
            },
            pwd: {
                name: 'Public Works Department',
                subDepartments: ['Roads & Bridges', 'Buildings', 'Water Supply', 'Sanitation']
            },
            cooperation: {
                name: 'Cooperation Department',
                subDepartments: ['Cooperative Societies', 'Agricultural Cooperatives', 'Credit Societies', 'Marketing']
            },
            agriculture: {
                name: 'Agriculture Department',
                subDepartments: ['Crop Production', 'Horticulture', 'Animal Husbandry', 'Agricultural Research']
            },
            education: {
                name: 'Education Department',
                subDepartments: ['Primary Education', 'Secondary Education', 'Higher Education', 'Vocational Training']
            },
            health: {
                name: 'Health Department',
                subDepartments: ['Primary Healthcare', 'Hospital Services', 'Public Health', 'Medical Education']
            }
        };

        // Tag options for dynamic checkboxes
        this.tagOptions = [
            'Urgent', 'Confidential', 'Draft', 'Final', 'Approved', 'Rejected', 'Pending Review',
            'Legal Document', 'Technical Document', 'Financial Document', 'Administrative',
            'Correspondence', 'Report', 'Contract', 'Permit', 'License', 'Certificate',
            'Land Record', 'Property Document', 'Survey Document', 'Map', 'Plan',
            'Agriculture', 'Irrigation', 'Revenue', 'Forest', 'Panchayat', 'Health',
            'Education', 'Public Works', 'Cooperation', 'Taxation', 'Registration',
            'Municipal', 'Rural Development', 'Urban Planning', 'Environmental',
            'Safety', 'Quality Control', 'Audit', 'Inspection', 'Assessment',
            'Valuation', 'Estimation', 'Budget', 'Accounts', 'Invoice', 'Receipt',
            'Agreement', 'MoU', 'Resolution', 'Minutes', 'Notification', 'Order'
        ];
    }

    setLanguage(lang) {
        this.currentLanguage = lang;
        this.applyTranslations();
        this.saveLanguagePreference(lang);
    }

    getCurrentLanguage() {
        return this.currentLanguage;
    }

    translate(key) {
        return this.translations[this.currentLanguage][key] || key;
    }

    applyTranslations() {
        // Apply translations to elements with data-translate attribute
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            const translation = this.translate(key);
            
            if (element.tagName === 'INPUT' && element.type !== 'submit') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });

        // Update document title
        const titleKey = document.title.replace(/[^a-zA-Z]/g, '').toLowerCase();
        if (this.translations[this.currentLanguage][titleKey]) {
            document.title = this.translate(titleKey);
        }
    }

    saveLanguagePreference(lang) {
        localStorage.setItem('dms_language', lang);
    }

    loadLanguagePreference() {
        const saved = localStorage.getItem('dms_language');
        if (saved && this.translations[saved]) {
            this.currentLanguage = saved;
        }
        return this.currentLanguage;
    }

    getDepartmentOptions() {
        return Object.keys(this.departments).map(key => ({
            key: key,
            name: this.translate(key)
        }));
    }

    getSubDepartmentOptions(departmentKey) {
        const dept = this.departments[departmentKey];
        if (!dept) return [];
        
        return dept.subDepartments.map(subDept => ({
            name: subDept,
            label: this.translate(subDept.toLowerCase().replace(/\s+/g, ''))
        }));
    }

    getTagOptions() {
        return this.tagOptions;
    }

    generateTagCheckboxes(containerId, selectedTags = []) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = this.tagOptions.map(tag => `
            <label class="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                <input type="checkbox" 
                       value="${tag}" 
                       ${selectedTags.includes(tag) ? 'checked' : ''}
                       class="rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                <span class="text-sm text-gray-700">${tag}</span>
            </label>
        `).join('');

        // Add grid layout
        container.className = 'grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-4 border border-gray-200 rounded-lg';
    }

    getSelectedTags(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return [];

        const checkboxes = container.querySelectorAll('input[type="checkbox"]:checked');
        return Array.from(checkboxes).map(cb => cb.value);
    }
}

// Initialize translation manager
window.translationManager = new TranslationManager();