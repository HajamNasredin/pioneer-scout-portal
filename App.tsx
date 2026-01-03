
import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  FileText, 
  Award, 
  Megaphone, 
  Briefcase, 
  FileCheck, 
  ChevronLeft, 
  Printer, 
  Copy, 
  Sparkles, 
  Home, 
  Menu, 
  X,
  Compass,
  Tent,
  Flame,
  Target,
  CheckCircle2, 
  Lightbulb,
  ShieldCheck,
  Eye,
  PenTool,
  Loader2,
  Layers,
  UserPlus,
  Rocket,
  Users,
  Search,
  Settings,
  PieChart,
  Globe,
  ClipboardList,
  Clock,
  UserCheck,
  History,
  Scale,
  Calendar,
  AlertTriangle,
  FolderOpen,
  Puzzle,
  Gamepad2,
  Moon,
  Trophy,
  Dumbbell,
  MonitorPlay,
  Share2,
  MessageSquare,
  Video,
  Flag,
  Heart,
  Landmark,
  GraduationCap,
  Music,
  Mic2,
  ExternalLink,
  Zap,
  Stethoscope,
  Map,
  Hammer,
  TreePine,
  Wind,
  Infinity,
  LayoutGrid,
  Image as ImageIcon,
  Plus,
  Trash2,
  Info,
  RefreshCcw,
  BookMarked,
  MapPin,
  HandHelping,
  Sun,
  Droplets,
  Recycle,
  Scale as ScaleIcon,
  ShieldAlert,
  Coins,
  Footprints,
  Navigation,
  Lock,
  User,
  LogIn,
  LogOut
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { ViewState, TemplateType, TemplateData } from './types';

// --- Login Component ---

const LoginView = ({ onLogin }: { onLogin: (success: boolean) => void }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Predefined credentials for the demo
    setTimeout(() => {
      if (username === 'leader' && password === 'scout2025') {
        onLogin(true);
      } else {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 font-cairo" dir="rtl">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
        <div className="bg-red-700 p-8 text-center text-white relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          <img src="https://upload.wikimedia.org/wikipedia/ar/d/d4/Scouts_Tunisiens_Emblem.png" alt="Logo" className="h-24 w-auto mx-auto mb-4 drop-shadow-lg" />
          <h1 className="text-2xl font-black">بوابة القائد الرقمية</h1>
          <p className="text-red-100 text-sm mt-1">مفوضية قسم الجوالة - جهة مدنين</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-6">
          {error && (
            <div className="bg-red-50 border-r-4 border-red-600 p-4 rounded-xl text-red-800 text-sm flex items-center gap-2 animate-in slide-in-from-top-2">
              <AlertTriangle size={18} />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 mr-1">اسم المستخدم</label>
            <div className="relative">
              <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-100 p-4 pr-12 rounded-2xl focus:border-red-500 focus:bg-white transition-all outline-none"
                placeholder="ادخل اسم المستخدم..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 mr-1">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-100 p-4 pr-12 rounded-2xl focus:border-red-500 focus:bg-white transition-all outline-none"
                placeholder="ادخل كلمة المرور..."
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-red-700 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-red-200 hover:bg-red-800 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
          >
            {isLoading ? <Loader2 className="animate-spin" size={24} /> : <LogIn size={24} />}
            {isLoading ? 'جاري التحقق...' : 'تسجيل الدخول'}
          </button>

          <div className="pt-4 border-t border-gray-50 text-center">
            <p className="text-xs text-gray-400 leading-relaxed italic">
              "هذه المنصة مخصصة لقادة قسم الجوالة بجهة مدنين فقط لضمان خصوصية العمل التربوي الكشفي"
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Reusable Document Layout Component ---

const DocumentLayout: React.FC<{ 
  type: TemplateType; 
  formData: any; 
  generatedContent: string; 
  isPrintingAll?: boolean; 
  logos?: string[];
}> = ({ 
  type, 
  formData, 
  generatedContent, 
  isPrintingAll = false,
  logos = []
}) => {
  const [copied, setCopied] = useState(false);
  const today = new Date().toLocaleDateString('ar-TN');

  const handleShare = () => {
    const textToCopy = generatedContent || formData.details || formData.content || formData.body || formData.bio || '';
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  return (
    <div className={`bg-white p-6 md:p-12 shadow-2xl border border-gray-100 min-h-[1050px] relative print-content mx-auto w-full max-w-[210mm] text-gray-900 leading-relaxed font-serif origin-top transform-gpu document-grid ${isPrintingAll ? 'page-break-after-always' : ''}`}>
        {/* Share Button Overlay */}
        {!isPrintingAll && (
          <div className="absolute left-4 top-4 no-print z-30">
            <button 
              onClick={handleShare}
              className={`flex items-center gap-2 px-3 py-2 rounded-full shadow-lg transition-all duration-300 font-bold text-xs ${copied ? 'bg-green-600 text-white scale-110' : 'bg-white text-red-700 hover:bg-red-50 border border-red-100'}`}
            >
              {copied ? (
                <>
                  <CheckCircle2 size={16} />
                  تم النسخ
                </>
              ) : (
                <>
                  <Share2 size={16} />
                  مشاركة النص
                </>
              )}
            </button>
          </div>
        )}

        <div className="flex justify-between items-start border-b-4 border-red-800 pb-4 md:pb-6 mb-6 md:mb-10 text-[10px] sm:text-xs md:text-sm avoid-break">
            <div className="text-right">
                <h2 className="text-lg md:text-2xl font-black text-red-800 mb-1">الكشافة التونسية</h2>
                <h3 className="font-bold text-gray-800">جهة مدنين</h3>
                <p className="font-bold text-gray-600">قسم الجوالة</p>
            </div>
            <div className="flex items-center gap-4">
                {logos.length > 0 && logos.map((logo, idx) => (
                    <img key={idx} src={logo} alt={`Logo ${idx+1}`} className="h-10 md:h-16 w-auto object-contain" />
                ))}
                <img src="https://upload.wikimedia.org/wikipedia/ar/d/d4/Scouts_Tunisiens_Emblem.png" alt="Scouts Logo" className="h-12 md:h-24 w-auto" />
            </div>
            <div className="text-left text-gray-600 font-bold">
                <p>التاريخ: {today}</p>
                <p>المكان: مدنين</p>
            </div>
        </div>

        <div className="py-2 min-h-[400px] md:min-h-[600px] text-sm md:text-lg">
            {type === TemplateType.PARTNERSHIP && (
                <div className="space-y-4 md:space-y-8">
                    <h1 className="text-xl md:text-3xl font-black text-center mb-6 underline decoration-double decoration-red-400 break-after-avoid break-inside-avoid">طلب شراكة ودعم رسمي</h1>
                    <div className="avoid-break space-y-2">
                        <p className="font-bold">إلى السيد(ة): {formData.recipient || '..................'}</p>
                        <p className="font-bold">الموضوع: طلب شراكة لمشروع "{formData.projectTitle || '..................'}"</p>
                    </div>
                    <div className="text-justify whitespace-pre-wrap leading-loose">
                        {generatedContent || formData.details || 'بصفتنا قادة في قسم الجوالة بجهة مدنين، نتقدم إليكم بهذا المشروع التنموي الذي يهدف إلى تعزيز روح المبادرة لدى الشباب والمساهمة في التنمية المحلية...'}
                    </div>
                </div>
            )}
            {type === TemplateType.ANNOUNCEMENT && (
                <div className="space-y-6 md:space-y-8 text-center">
                    <div className="bg-red-800 text-white p-2 md:p-4 w-fit mx-auto px-8 md:px-12 rounded-full shadow-lg avoid-break">
                        <h1 className="text-lg md:text-2xl font-black">إعـلان هـام</h1>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-black text-red-900 break-after-avoid">{formData.activityName || 'اسم النشاط الكشفي'}</h2>
                    <div className="grid grid-cols-3 gap-2 md:gap-10 my-4 md:my-10 font-bold border-y-2 py-4 border-gray-100 bg-gray-50 rounded-2xl text-[10px] md:text-xl avoid-break">
                        <div><span className="text-red-700 block mb-1">📅 التاريخ</span>{formData.date || '..../../..'}</div>
                        <div><span className="text-red-700 block mb-1">📍 المكان</span>{formData.location || 'مدنين'}</div>
                        <div><span className="text-red-700 block mb-1">👥 الفئة</span>{formData.target || 'الجوالة'}</div>
                    </div>
                    <div className="whitespace-pre-wrap italic opacity-80">{generatedContent || formData.content || 'تتشرف مفوضية قسم الجوالة بمدنين بدعوة كافة الإخوة القادة والجوالة للمشاركة في هذا النشاط المتميز...'}</div>
                </div>
            )}
            {type === TemplateType.APPRECIATION && (
                <div className="text-center border-4 border-double border-amber-200 p-4 md:p-8 rounded-3xl space-y-4 md:space-y-8 avoid-break">
                    <Award size={48} className="mx-auto text-amber-500" />
                    <h1 className="text-2xl md:text-4xl font-black text-amber-900 break-after-avoid">شهادة شكر وتقدير</h1>
                    <p className="text-sm md:text-xl">تتقدم جهة مدنين، قسم الجوالة، بخالص الشكر إلى:</p>
                    <h2 className="text-3xl md:text-5xl font-black text-red-800 underline decoration-red-100 break-after-avoid">{formData.recipient || 'الاسم الكريم'}</h2>
                    <p className="text-sm md:text-xl leading-loose">لجهوده المتميزة في {formData.occasion || 'إنجاح المبادرة الكشفية'}</p>
                    <div className="whitespace-pre-wrap text-justify">{generatedContent || formData.body || 'تقديراً لعطائكم المستمر وتفانيكم في خدمة الحركة الكشفية والشباب بجهة مدنين...'}</div>
                </div>
            )}
            {(type === TemplateType.DIRECTIVE || type === TemplateType.REPORT) && (
                <div className="space-y-4 md:space-y-8">
                    <h1 className="text-xl md:text-3xl font-black text-center mb-6 underline decoration-double decoration-red-400 break-after-avoid">
                       {type === TemplateType.DIRECTIVE ? 'مذكرة توجيهية داخلية' : 'تقرير إنجاز نشاط'}
                    </h1>
                    <div className="bg-gray-50 p-4 rounded-xl border-r-8 border-red-700 text-xs md:text-lg avoid-break">
                        <p className="font-bold text-red-900 underline">الموضوع: {formData.subject || formData.activityName || '......'}</p>
                        <p className="font-bold">الموجه إليهم: {formData.to || formData.date || '......'}</p>
                    </div>
                    <div className="whitespace-pre-wrap leading-relaxed text-justify">{generatedContent || formData.body || 'يرجى من كافة المعنيين الالتزام بمحتوى هذه المذكرة والعمل على تنفيذ التوصيات الواردة فيها لضمان حسن سير العمل الكشفي...'}</div>
                </div>
            )}
            {type === TemplateType.REGISTRATION && (
                <div className="space-y-6">
                    <h1 className="text-xl md:text-2xl font-black text-center mb-8 border-y-2 border-red-800 py-2 avoid-break">بطاقة انخراط مشارك جديد</h1>
                    <div className="grid grid-cols-2 gap-y-4 text-sm md:text-lg border-2 border-gray-100 p-6 rounded-2xl bg-gray-50/50 avoid-break">
                        <p className="font-bold text-red-800">الاسم واللقب:</p>
                        <p>{formData.fullName || '................................'}</p>
                        <p className="font-bold text-red-800">الصفة:</p>
                        <p>{formData.role || '................................'}</p>
                        <p className="font-bold text-red-800">تاريخ الولادة:</p>
                        <p>{formData.birthDate || '..../../..'}</p>
                        <p className="font-bold text-red-800">رقم بطاقة التعريف:</p>
                        <p>{formData.cin || '................................'}</p>
                        <p className="font-bold text-red-800">رقم الهاتف:</p>
                        <p>{formData.phone || '................................'}</p>
                        <p className="font-bold text-red-800">البريد الإلكتروني:</p>
                        <p>{formData.email || '................................'}</p>
                        <p className="font-bold text-red-800">جهة الاتصال للطوارئ:</p>
                        <p>{formData.emergency || '................................'}</p>
                    </div>
                    <div className="mt-6 border-t pt-4">
                        <h4 className="font-bold text-red-800 mb-2 break-after-avoid">نبذة عن المشارك / دوافع الانخراط:</h4>
                        <div className="whitespace-pre-wrap italic text-gray-700 leading-relaxed bg-white p-4 rounded-xl shadow-inner border min-h-[100px]">
                            {generatedContent || formData.bio || 'تعبئة الدوافع التي جعلتكم تختارون قسم الجوالة بجهة مدنين والمهارات التي تطمحون لتطويرها...'}
                        </div>
                    </div>
                </div>
            )}
            {type === TemplateType.MEETING_MINUTES && (
                <div className="space-y-6">
                    <h1 className="text-xl md:text-3xl font-black text-center mb-6 underline decoration-double decoration-red-400 break-after-avoid">محضر اجتمـاع</h1>
                    <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200 avoid-break">
                        <p><span className="font-bold text-red-800">الموضوع:</span> {formData.subject || '..................'}</p>
                        <p><span className="font-bold text-red-800">التاريخ:</span> {formData.meetingDate || '..../../..'}</p>
                        <p><span className="font-bold text-red-800">الوقت:</span> {formData.time || '..:..'}</p>
                        <p><span className="font-bold text-red-800">المكان:</span> {formData.location || '..................'}</p>
                    </div>
                    <div className="mt-4">
                        <h4 className="font-bold text-red-800 border-b mb-2">قائمة الحضور:</h4>
                        <p className="text-gray-700 italic">{formData.attendees || '..................................................................'}</p>
                    </div>
                    <div className="mt-4">
                        <h4 className="font-bold text-red-800 border-b mb-2">جدول الأعمال:</h4>
                        <p className="text-gray-700">{formData.agenda || '..................................................................'}</p>
                    </div>
                    <div className="mt-6">
                        <h4 className="font-bold text-red-800 border-b mb-2">وقائع الجلسة والقرارات المتخذة:</h4>
                        <div className="whitespace-pre-wrap leading-relaxed text-justify bg-white/50 p-4 rounded-lg">
                            {generatedContent || formData.body || 'تم خلال الجلسة مناقشة النقاط المدرجة بجدول الأعمال وقد خلص الاجتماع إلى القرارات التالية...'}
                        </div>
                    </div>
                </div>
            )}
            {type === TemplateType.TRAINING_PLAN && (
                 <div className="space-y-6">
                    <h1 className="text-xl md:text-3xl font-black text-center mb-6 underline decoration-double decoration-red-400 break-after-avoid">خطة جلسة تدريبية</h1>
                    <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200 avoid-break text-sm">
                        <p><span className="font-bold text-red-800">موضوع التدريب:</span> {formData.subject || '..................'}</p>
                        <p><span className="font-bold text-red-800">الفئة المستهدفة:</span> {formData.target || '..................'}</p>
                        <p><span className="font-bold text-red-800">المدة الزمنية:</span> {formData.duration || '..................'}</p>
                        <p><span className="font-bold text-red-800">القائد المدرب:</span> {formData.trainer || '..................'}</p>
                    </div>
                    <div className="mt-6 border-t pt-4">
                        <h4 className="font-bold text-red-800 mb-2 break-after-avoid">الأهداف والمنهجية ومراحل التنفيذ:</h4>
                        <div className="whitespace-pre-wrap leading-relaxed text-justify bg-white/50 p-4 rounded-lg border shadow-inner">
                            {generatedContent || formData.body || 'تعبئة أهداف الجلسة، الوسائل اللوجستية، وتفاصيل الفقرات التدريبية...'}
                        </div>
                    </div>
                 </div>
            )}
            {type === TemplateType.TECHNICAL_ACTIVITY && (
                 <div className="space-y-6">
                    <h1 className="text-xl md:text-3xl font-black text-center mb-6 underline decoration-double decoration-red-400 break-after-avoid">بطاقة نشاط ريادي/تقني</h1>
                    <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200 avoid-break text-sm">
                        <p><span className="font-bold text-red-800">نوع النشاط:</span> {formData.activityType || '..................'}</p>
                        <p><span className="font-bold text-red-800">المكان والزمان:</span> {formData.locationTime || '..................'}</p>
                    </div>
                    <div className="mt-6 border-t pt-4">
                        <h4 className="font-bold text-red-800 mb-2 break-after-avoid">التفاصيل التقنية (أدوات، خطوات، أمان):</h4>
                        <div className="whitespace-pre-wrap leading-relaxed text-justify bg-white/50 p-4 rounded-lg border shadow-inner">
                            {generatedContent || formData.body || 'وصف النشاط التقني (مثال: إنشاء برج صمود، عقدة الأيائل، قراءة خريطة) مع إجراءات السلامة المتبعة...'}
                        </div>
                    </div>
                 </div>
            )}
        </div>

        <div className="mt-8 md:mt-16 pt-6 md:pt-10 border-t border-gray-100 flex justify-between items-end text-[10px] md:text-lg avoid-break">
            <div className="text-center w-1/3">
                <p className="font-black mb-8 md:mb-16">توقيع المعني</p>
                <p className="opacity-50">................</p>
            </div>
            <div className="text-center w-1/3 opacity-30 italic"><p>"مبادرون من أجل التنمية"</p></div>
            <div className="text-center w-1/3">
                <p className="font-black mb-8 md:mb-16">توقيع القائد المسؤول</p>
                <p className="opacity-50">................</p>
            </div>
        </div>
    </div>
  );
};

const CoverPage: React.FC = () => {
    const today = new Date().toLocaleDateString('ar-TN');
    return (
        <div className="bg-white p-12 shadow-2xl border-8 border-double border-red-800 min-h-[1050px] relative mx-auto w-full max-w-[210mm] text-gray-900 flex flex-col items-center justify-between page-break-after-always">
            <div className="w-full flex justify-between items-start text-sm">
                <div className="text-right">
                    <h2 className="text-xl font-black text-red-800 mb-1">الكشافة التونسية</h2>
                    <h3 className="font-bold text-gray-800">جهة مدنين</h3>
                    <p className="font-bold text-gray-600">قسم الجوالة</p>
                </div>
                <div className="text-left text-gray-600 font-bold">
                    <p>المكان: مدنين</p>
                    <p>تاريخ الملف: {today}</p>
                </div>
            </div>

            <div className="text-center space-y-12">
                <img src="https://upload.wikimedia.org/wikipedia/ar/d/d4/Scouts_Tunisiens_Emblem.png" alt="Logo" className="h-48 w-auto mx-auto mb-10" />
                <div className="space-y-4">
                    <h1 className="text-6xl font-black text-red-900 tracking-widest border-y-4 border-red-800 py-6">ملف المبادرة الكشفية</h1>
                    <p className="text-2xl font-bold text-gray-600 italic">"مبادرون من أجل التنمية"</p>
                </div>
                <div className="bg-red-50 p-8 rounded-[3rem] border-2 border-red-100 shadow-inner inline-block px-16">
                    <p className="text-3xl font-black text-red-800">النسخة الرقمية الموحدة</p>
                </div>
            </div>

            <div className="w-full text-center border-t-2 border-red-100 pt-8 opacity-50 italic">
                <p>تم إعداد هذا الملف باستخدام المنصة الرقمية لمفوضية الجوالة بمدنين</p>
            </div>
        </div>
    );
};

// --- Main Components ---

const Header = ({ 
  currentView, 
  onChangeView, 
  mobileMenuOpen, 
  setMobileMenuOpen,
  onLogout
}: { 
  currentView: ViewState, 
  onChangeView: (v: ViewState) => void,
  mobileMenuOpen: boolean,
  setMobileMenuOpen: (v: boolean) => void,
  onLogout: () => void
}) => (
  <header className="bg-red-700 text-white shadow-lg sticky top-0 z-50 no-print">
    <div className="container mx-auto px-4 py-3 flex justify-between items-center text-right">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onChangeView(ViewState.HOME)}>
        <div className="bg-white p-1.5 rounded-full shadow-sm">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L12 22" />
                <path d="M12 2L7 7C7 7 5 10 5 13C5 16 8 18 12 18" />
                <path d="M12 2L17 7C17 7 19 10 19 13C19 16 16 18 12 18" />
                <path d="M9 22L15 22" />
            </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold leading-none">مفوضية قسم الجوالة</h1>
          <p className="text-xs text-red-100 opacity-90">مدنين - مبادرون من أجل التنمية</p>
        </div>
      </div>

      <nav className="hidden md:flex gap-6 text-sm font-medium items-center">
        <button 
          onClick={() => onChangeView(ViewState.HOME)}
          className={`hover:text-red-200 transition-colors flex items-center gap-2 ${currentView === ViewState.HOME ? 'text-white font-bold border-b-2 border-white pb-1' : 'text-red-100'}`}
        >
          <Home size={16} /> الرئيسية
        </button>
        <button 
          onClick={() => onChangeView(ViewState.GUIDEBOOK)}
          className={`hover:text-red-200 transition-colors flex items-center gap-2 ${currentView === ViewState.GUIDEBOOK ? 'text-white font-bold border-b-2 border-white pb-1' : 'text-red-100'}`}
        >
          <BookOpen size={16} /> الدليل التربوي
        </button>
        <div className="w-px h-6 bg-red-600 mx-2"></div>
        <button 
          onClick={onLogout}
          className="bg-red-800/50 hover:bg-red-900 px-4 py-2 rounded-xl transition-all flex items-center gap-2 text-red-100 border border-red-600/30"
        >
          <LogOut size={16} /> خروج
        </button>
      </nav>

      <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </div>

    {mobileMenuOpen && (
      <div className="md:hidden bg-red-800 p-4 absolute w-full left-0 top-full shadow-2xl border-t border-red-600 animate-in slide-in-from-top duration-200">
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => { onChangeView(ViewState.HOME); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 text-white p-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            <Home size={20} /> الرئيسية
          </button>
          <button 
            onClick={() => { onChangeView(ViewState.GUIDEBOOK); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 text-white p-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            <BookOpen size={20} /> الدليل التربوي
          </button>
          <button 
            onClick={() => { onLogout(); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 text-red-200 p-3 rounded-lg hover:bg-red-900 bg-red-900/40 transition-colors font-bold"
          >
            <LogOut size={20} /> تسجيل الخروج
          </button>
        </div>
      </div>
    )}
  </header>
);

const OrganizationDetails = () => (
  <section className="container mx-auto px-4 py-16">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">منظمة الكشافة التونسية</h2>
      <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
      <p className="text-xl text-gray-600 mt-6 max-w-2xl mx-auto">أكبر منظمة شبابية وطنية، تعمل على بناء أجيال قادرة على العطاء والمبادرة منذ تأسيسها.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* History Card */}
      <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-50 flex flex-col items-center text-center">
        <div className="bg-red-50 p-5 rounded-2xl mb-6 text-red-600">
          <Landmark size={40} />
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-4">تاريخ عريق</h3>
        <p className="text-gray-600 leading-relaxed">
          تأسست الكشافة التونسية عام 1933، ولعبت دوراً محورياً في معركة التحرير الوطني وبناء الدولة الحديثة. حصلت على الاعتراف الدولي من المنظمة العالمية للحركة الكشفية (WOSM) في عام 1957.
        </p>
      </div>

      {/* Values Card */}
      <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-50 flex flex-col items-center text-center">
        <div className="bg-blue-50 p-5 rounded-2xl mb-6 text-blue-600">
          <Heart size={40} />
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-4">قيمنا ومبادئنا</h3>
        <p className="text-gray-600 leading-relaxed">
          نرتكز على نظام قيم الوعد والقانون الكشفي. نؤمن بالواجب نحو الله، الواجب نحو الآخرين، والواجب نحو الذات. نهدف لترسيخ روح المواطنة، السلام، والتعايش السلمي في نفوس الشباب.
        </p>
      </div>

      {/* Impact Card */}
      <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-50 flex flex-col items-center text-center">
        <div className="bg-green-50 p-5 rounded-2xl mb-6 text-green-600">
          <Flag size={40} />
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-4">الأثر التربوي</h3>
        <p className="text-gray-600 leading-relaxed">
          تضم المنظمة آلاف المتطوعين الموزعين على كافة أنحاء الجمهورية. توفر برامج تربوية تخصصية لكل مرحلة عمرية، مما يساهم في بناء شخصيات قيادية ومبدعة تخدم الوطن في كافة المجالات.
        </p>
      </div>
    </div>

    <div className="mt-16 bg-gradient-to-r from-red-600 to-red-800 p-10 rounded-[2.5rem] shadow-2xl text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 opacity-10 -mr-10 -mt-10">
        <ShieldCheck size={240} />
      </div>
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-2/3">
          <h4 className="text-3xl font-black mb-4 flex items-center gap-3">
             <GraduationCap /> الكشافة مدرسة حياة
          </h4>
          <p className="text-red-50 text-lg leading-relaxed">
            ليست الكشافة مجرد مخيمات وأنشطة، بل هي رحلة مستمرة لتعلم المهارات الحياتية، القيادة الذاتية، والخدمة المجتمعية. نحن في جهة مدنين نواصل هذا النهج لتخريج "جوالة" فاعلين ومبادرين.
          </p>
        </div>
        <div className="md:w-1/3 flex justify-center">
           <img 
              src="https://upload.wikimedia.org/wikipedia/ar/d/d4/Scouts_Tunisiens_Emblem.png" 
              alt="Scouts Emblem" 
              className="h-40 w-auto filter drop-shadow-2xl brightness-110" 
           />
        </div>
      </div>
    </div>
  </section>
);

const MissionVision = () => (
  <section className="container mx-auto px-4 py-16">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
      <div className="bg-white p-10 rounded-3xl shadow-xl border-t-8 border-red-600 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform">
        <div className="bg-red-50 p-4 rounded-full mb-6">
          <Target size={40} className="text-red-600" />
        </div>
        <h3 className="text-3xl font-black text-gray-900 mb-4 underline decoration-red-200 underline-offset-8">رسالتنا</h3>
        <p className="text-gray-600 leading-relaxed text-lg">
          تمكين قادة الجوالة بجهة مدنين من خلال توفير أدوات إدارية رقمية متطورة، تهدف إلى رقمنة العمل الكشفي وتيسير الإجراءات الإدارية، مما يتيح للقائد التفرغ الكامل لتأطير الشباب وتنمية قدراتهم الميدانية والمجتمعية.
        </p>
      </div>
      
      <div className="bg-white p-10 rounded-3xl shadow-xl border-t-8 border-red-800 flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform">
        <div className="bg-red-50 p-4 rounded-full mb-6">
          <Lightbulb size={40} className="text-red-800" />
        </div>
        <h3 className="text-3xl font-black text-gray-900 mb-4 underline decoration-red-200 underline-offset-8">رؤيتنا</h3>
        <p className="text-gray-600 leading-relaxed text-lg">
          أن نكون المنصة الرقمية الرائدة وطنياً في دعم المبادرات الكشفية، من خلال تكريس ثقافة التميز الإداري والابتكار التكنولوجي في خدمة التربية والخدمة العامة، والمساهمة في بناء جيل من الجوالة المبادرين والقادرين على قيادة التنمية المستدامة.
        </p>
      </div>
    </div>
  </section>
);

const Hero = ({ onNavigate }: { onNavigate: (type: TemplateType) => void }) => {
  const templates: TemplateData[] = [
    { id: TemplateType.PARTNERSHIP, title: 'طلب شراكة', description: 'نموذج رسمي لطلب دعم أو شراكة لمشاريع الجوالة التنموية والخدمية.', icon: Briefcase, color: 'bg-blue-600' },
    { id: TemplateType.ANNOUNCEMENT, title: 'إعلان نشاط', description: 'قالب لإعداد بيان إعلامي احترافي للأنشطة والندوات الكشفية.', icon: Megaphone, color: 'bg-green-600' },
    { id: TemplateType.APPRECIATION, title: 'رسالة شكر', description: 'شهادة تقدير أو رسالة شكر للشركاء، القادة، والجهات الداعمة.', icon: Award, color: 'bg-amber-600' },
    { id: TemplateType.TRAINING_PLAN, title: 'خطة تدريبية', description: 'نموذج لتخطيط جلسات التدريب واللقاءات التربوية للقادة والجوالة.', icon: Zap, color: 'bg-purple-600' },
    { id: TemplateType.REPORT, title: 'تقرير إنجاز', description: 'نموذج شامل لرفع تقارير الأنشطة الدورية للمفوضية الجهوية.', icon: FileText, color: 'bg-rose-600' },
    { id: TemplateType.TECHNICAL_ACTIVITY, title: 'نشاط تقني', description: 'بطاقة فنية للأنشطة الريادية وحياة الخلاء والمهارات الكشفية.', icon: Hammer, color: 'bg-orange-600' },
    { id: TemplateType.REGISTRATION, title: 'انخراط جديد', description: 'قسيمة تسجيل مشارك جديد في العشيرة.', icon: UserPlus, color: 'bg-indigo-600' },
    { id: TemplateType.MEETING_MINUTES, title: 'محضر اجتماع', description: 'نموذج لتدوين وقائع الاجتماعات والقرارات المتخذة.', icon: ClipboardList, color: 'bg-cyan-600' },
  ];

  return (
    <div className="animate-fade-in pb-12">
      <div className="bg-gradient-to-br from-red-700 via-red-800 to-red-900 text-white py-20 px-4 mb-12 rounded-b-[3rem] shadow-2xl relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">قوالب المبادرة الكشفية</h2>
          <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto leading-relaxed font-light">
            بوابة رقمية توفر الأدوات الإدارية والتربوية لقادة الجوالة بجهة مدنين للتميز في القيادة والتأطير.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3 pr-2 border-r-4 border-red-600">
          اختر نموذج الوثيقة المطلوبة
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 mb-20 items-stretch">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => onNavigate(template.id)}
              className="bg-white p-5 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 text-right group flex flex-col h-full transform hover:-translate-y-2"
            >
              <div className={`${template.color} w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center text-white mb-4 activation:scale-95 mb-4 md:mb-6 shadow-md group-hover:rotate-6 transition-transform`}>
                <template.icon size={20} className="md:hidden" />
                <template.icon size={28} className="hidden md:block" />
              </div>
              <h4 className="text-lg md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">{template.title}</h4>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 flex-grow">{template.description}</p>
              <div className="flex items-center text-red-600 text-xs md:text-sm font-bold mt-auto group-hover:translate-x-[-5px] md:group-hover:translate-x-[-10px] transition-transform">
                ابدأ التحرير <ChevronLeft size={18} className="mr-1" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-100/50 py-12">
        <OrganizationDetails />
      </div>

      <div className="bg-white py-12">
        <div className="container mx-auto px-4 text-center mb-10">
           <h3 className="text-3xl font-black text-gray-900 flex justify-center items-center gap-3">
             <ShieldCheck className="text-red-700" /> هويتنا وأهدافنا
           </h3>
        </div>
        <MissionVision />
      </div>
      
      <div className="bg-white mt-12 py-16 border-y border-gray-100">
         <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">شعار المرحلة</h3>
            <div className="inline-block bg-red-50 px-12 py-8 rounded-full shadow-inner border-2 border-red-200">
               <p className="text-4xl md:text-5xl font-black text-red-800 italic">"مبادرون من أجل التنمية"</p>
            </div>
            <p className="mt-8 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              تعد الجوالة مرحلة حاسمة في حياة الكشاف، حيث يتحول من متلقٍ للتربية إلى فاعل في المجتمع. نهدف من خلال هذه المنصة إلى تيسير العمل الإداري ليتفرغ القائد للعمل الميداني.
            </p>
         </div>
      </div>
    </div>
  );
};

// --- Guidebook Components ---

const GuidebookView = () => {
  const [activeTab, setActiveTab] = useState('principles');

  const tabs = [
    { id: 'principles', title: 'الأساسيات والقيم', icon: Compass },
    { id: 'progression', title: 'درجات التقدم', icon: Target },
    { id: 'leadership', title: 'القيادة والإدارة', icon: UserCheck },
    { id: 'skills', title: 'المهارات الكشفية', icon: Hammer },
    { id: 'games', title: 'أفكار ألعاب كشفية', icon: Gamepad2 },
    { id: 'sdgs', title: 'التنمية المستدامة', icon: Globe },
    { id: 'tswa', title: 'وسام كشافة العالم', icon: Trophy },
    { id: 'virtual', title: 'الأنشطة الافتراضية', icon: MonitorPlay },
    { id: 'paths', title: 'المسارات التنموية', icon: Tent },
    { id: 'projects', title: 'إدارة المشاريع', icon: Flame },
    { id: 'traditions', title: 'التقاليد والبروتوكول', icon: History },
  ];

  return (
    <div className="container mx-auto px-4 py-12 animate-fade-in min-h-screen">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/4">
          <div className="bg-white rounded-2xl shadow-xl p-3 sticky top-24 border border-gray-100">
            <h4 className="px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">الفهرس التربوي الكامل</h4>
            <div className="max-h-[70vh] overflow-y-auto custom-scrollbar">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl text-right transition-all mb-2 ${
                      activeTab === tab.id 
                        ? 'bg-red-600 text-white font-bold shadow-lg scale-105' 
                        : 'text-gray-600 hover:bg-red-50 hover:text-red-700'
                    }`}
                  >
                    <tab.icon size={20} />
                    <span className="text-lg">{tab.title}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>

        <div className="md:w-3/4 bg-white rounded-2xl shadow-xl p-6 md:p-10 min-h-[700px] border border-gray-100 overflow-hidden text-right">
          {activeTab === 'principles' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">الأساسيات والقيم</h2>
              <div className="prose max-w-none text-gray-700 text-lg leading-loose">
                <section>
                    <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
                        <CheckCircle2 size={24} /> رسالة الحركة الكشفية
                    </h3>
                    <p className="bg-gray-50 p-6 rounded-xl border-r-4 border-red-400 italic">
                        "المساهمة في تربية الشباب من خلال نظام قيم يرتكز على وعد وقانون الكشافة، وذلك للمساعدة في بناء عالم أفضل يلتزم فيه الأفراد كأشخاص بتحقيق ذاتهم ولعب دور بناء في المجتمع."
                    </p>
                </section>
                <section className="mt-10">
                    <h3 className="text-2xl font-bold text-red-700 mb-4">المبادئ الجوهرية</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-5 bg-blue-50 rounded-xl border-t-4 border-blue-500">
                            <h4 className="font-bold text-blue-900 mb-2">الواجب نحو الله</h4>
                            <p className="text-sm">التزام بالمبادئ الروحية والوفاء بالدين.</p>
                        </div>
                        <div className="p-5 bg-green-50 rounded-xl border-t-4 border-green-500">
                            <h4 className="font-bold text-green-900 mb-2">الواجب نحو الآخرين</h4>
                            <p className="text-sm">الولاء للوطن والمشاركة في تنمية المجتمع.</p>
                        </div>
                        <div className="p-5 bg-orange-50 rounded-xl border-t-4 border-orange-500">
                            <h4 className="font-bold text-orange-900 mb-2">الواجب نحو الذات</h4>
                            <p className="text-sm">مسؤولية الفرد عن تنمية قدراته الشخصية.</p>
                        </div>
                    </div>
                </section>
              </div>
            </div>
          )}
          {activeTab === 'progression' && (
            <div className="space-y-12 animate-fade-in relative">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block mb-8">خريطة التقدم الشخصي</h2>
              
              {/* Cartoon Roadmap Visual */}
              <div className="relative py-10 px-4 md:px-10">
                {/* SVG Path Background */}
                <svg className="absolute top-0 left-0 w-full h-full hidden md:block opacity-20 pointer-events-none" viewBox="0 0 800 1000" fill="none" preserveAspectRatio="none">
                  <path d="M400,50 C600,150 200,350 400,500 C600,650 200,850 400,950" stroke="#dc2626" strokeWidth="8" strokeDasharray="20 20" strokeLinecap="round" />
                </svg>

                <div className="flex flex-col gap-24 relative z-10">
                  {/* Step 1: Discovery */}
                  <div className="flex flex-col md:flex-row items-center gap-8 group">
                    <div className="w-24 h-24 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(220,38,38,0.4)] border-8 border-white group-hover:scale-110 transition-transform relative">
                        <Footprints size={40} />
                        <div className="absolute -top-4 -right-4 bg-white text-red-600 px-3 py-1 rounded-full text-xs font-black shadow-sm">1</div>
                    </div>
                    <div className="bg-white p-6 md:p-8 rounded-[2rem] border-4 border-red-50 shadow-xl flex-grow relative hover:border-red-200 transition-colors">
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[15px] border-y-transparent border-l-[20px] border-l-white hidden md:block"></div>
                        <h3 className="text-2xl md:text-3xl font-black text-red-800 mb-4">درجة الاكتشاف (Découverte)</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed italic">"اكتشف عالم الجوالة واصنع مكانك داخل العشيرة."</p>
                        
                        <div className="bg-red-50/50 p-5 rounded-2xl border-2 border-dashed border-red-200">
                           <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                             <Navigation size={16} /> كيفية التحصيل (Comment faire)
                           </h4>
                           <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-red-800 font-medium">
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> الاندماج الفعلي في الرهط</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> حفظ الوعد والقانون الكشفي</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> حضور 3 اجتماعات دورية</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> اجتياز "سهرة التأمل"</li>
                           </ul>
                        </div>
                    </div>
                  </div>

                  {/* Step 2: Pioneer */}
                  <div className="flex flex-col md:flex-row-reverse items-center gap-8 group">
                    <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(37,99,235,0.4)] border-8 border-white group-hover:scale-110 transition-transform relative">
                        <Hammer size={40} />
                        <div className="absolute -top-4 -left-4 bg-white text-blue-600 px-3 py-1 rounded-full text-xs font-black shadow-sm">2</div>
                    </div>
                    <div className="bg-white p-6 md:p-8 rounded-[2rem] border-4 border-blue-50 shadow-xl flex-grow relative hover:border-blue-200 transition-colors text-right md:text-left">
                        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[15px] border-y-transparent border-r-[20px] border-r-white hidden md:block"></div>
                        <h3 className="text-2xl md:text-3xl font-black text-blue-800 mb-4">درجة الريادة (Pionniérisme)</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed italic">"تحمل المسؤولية، طوّر مهاراتك، وكن قائداً في ميدانك."</p>
                        
                        <div className="bg-blue-50/50 p-5 rounded-2xl border-2 border-dashed border-blue-200">
                           <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wider justify-end md:justify-start">
                             <Navigation size={16} /> كيفية التحصيل (Comment faire)
                           </h4>
                           <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-blue-800 font-medium">
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> تولي مسؤولية فنية في الرهط</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> إعداد وتقديم ورشة تقنية</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> تنفيذ رحلة خلوية استكشافية</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> إتقان 5 عقد وربطات كبرى</li>
                           </ul>
                        </div>
                    </div>
                  </div>

                  {/* Step 3: Launch */}
                  <div className="flex flex-col md:flex-row items-center gap-8 group">
                    <div className="w-24 h-24 rounded-full bg-green-600 text-white flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(22,163,74,0.4)] border-8 border-white group-hover:scale-110 transition-transform relative">
                        <Rocket size={40} />
                        <div className="absolute -top-4 -right-4 bg-white text-green-600 px-3 py-1 rounded-full text-xs font-black shadow-sm">3</div>
                    </div>
                    <div className="bg-white p-6 md:p-8 rounded-[2rem] border-4 border-green-50 shadow-xl flex-grow relative hover:border-green-200 transition-colors">
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[15px] border-y-transparent border-l-[20px] border-l-white hidden md:block"></div>
                        <h3 className="text-2xl md:text-3xl font-black text-green-800 mb-4">درجة الانطلاق (Action)</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed italic">"انطلق نحو المجتمع، نفذ مشروعك، واترك أثراً خالداً."</p>
                        
                        <div className="bg-green-50/50 p-5 rounded-2xl border-2 border-dashed border-green-200">
                           <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                             <Navigation size={16} /> كيفية التحصيل (Comment faire)
                           </h4>
                           <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-green-800 font-medium">
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> إنجاز "مشروع الجوال" التنموي</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> الحصول على وسام الجوال التونسي</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> تأطير وتدريب مجموعة ناشئة</li>
                              <li className="flex items-center gap-2 bg-white/60 p-2 rounded-lg"><CheckCircle2 size={14} /> تقديم ملف وسام كشافة العالم</li>
                           </ul>
                        </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 p-6 rounded-3xl border-2 border-dashed border-amber-200 flex items-start gap-4 mt-12 animate-bounce">
                  <Trophy className="text-amber-600 shrink-0 mt-1" />
                  <p className="text-sm text-gray-700 font-bold italic">نصيحة ذهبية: الدرجات ليست مجرد "شارات"، بل هي انعكاس لنمو شخصيتك وتطور مهاراتك القيادية في جهة مدنين!</p>
              </div>
            </div>
          )}
          {activeTab === 'leadership' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">الالتحاق والقيادة</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="bg-white p-6 rounded-2xl border-2 border-indigo-50 shadow-md">
                   <div className="flex items-center gap-3 mb-4 text-indigo-700">
                     <Users size={28} />
                     <h4 className="font-bold text-xl">مجلس العشيرة</h4>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed mb-4">هو السلطة العليا داخل العشيرة، يضم قادة الرهوط والقيادة الفنية. يتخذ القرارات المصيرية المتعلقة بالأنشطة والقبول.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border-2 border-amber-50 shadow-md">
                   <div className="flex items-center gap-3 mb-4 text-amber-700">
                     <PieChart size={28} />
                     <h4 className="font-bold text-xl">أنماط القيادة</h4>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed">يجب على قائد الجوالة أن يوازن بين القيادة التوجيهية في الأمور التقنية والقيادة التفويضية لتمكين الشباب.</p>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'tswa' && (
            <div className="space-y-8 animate-fade-in">
              <div className="relative overflow-hidden bg-gradient-to-l from-amber-600 to-amber-800 p-8 rounded-3xl text-white shadow-2xl mb-10">
                  <Trophy size={120} className="absolute -left-4 -bottom-4 opacity-10" />
                  <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <Award size={32} className="text-amber-300" />
                        <h2 className="text-3xl md:text-4xl font-black">وسام كشافة العالم (TSWA)</h2>
                      </div>
                      <p className="text-amber-50 text-lg leading-relaxed max-w-2xl">الوسام العالمي الوحيد المخصص لمرحلتي الجوالة والقادة الشباب (18-26 سنة)، ويهدف إلى تمكين الشباب للعب دور فاعل في حل القضايا العالمية.</p>
                  </div>
              </div>

              <section className="space-y-10">
                  <h3 className="text-2xl font-bold text-gray-800 border-r-4 border-amber-600 pr-4">مجالات الوسام (The Action Fields)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {/* Field 1: Development */}
                      <div className="bg-blue-50 p-8 rounded-3xl border-2 border-blue-100 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
                          <div className="bg-blue-600 text-white p-4 rounded-2xl mb-6 shadow-lg"><HandHelping size={32} /></div>
                          <h4 className="font-black text-2xl text-blue-900 mb-4">مجال التنمية</h4>
                          <ul className="text-xs text-blue-800 space-y-3 text-right w-full">
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> التعليم النوعي: مهارات الحياة والرقمنة.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> الصحة: التوعية بالوقاية والنشاط البدني.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> الاقتصاد: دعم المشاريع الصغرى بمدنين.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> البنية التحتية: تحسين الفضاءات العامة.</li>
                          </ul>
                      </div>

                      {/* Field 2: Environment */}
                      <div className="bg-green-50 p-8 rounded-3xl border-2 border-green-100 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-green-600/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
                          <div className="bg-green-600 text-white p-4 rounded-2xl mb-6 shadow-lg"><TreePine size={32} /></div>
                          <h4 className="font-black text-2xl text-green-900 mb-4">مجال البيئة</h4>
                          <ul className="text-xs text-green-800 space-y-3 text-right w-full">
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> مكافحة التصحر: حماية الغطاء النباتي الصحراوي.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> المياه: ترشيد الاستهلاك وحصاد الأمطار.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> الطاقة: استغلال الطاقة الشمسية في الأنشطة.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> النفايات: الفرز من المصدر والرسكلة.</li>
                          </ul>
                      </div>

                      {/* Field 3: Peace */}
                      <div className="bg-red-50 p-8 rounded-3xl border-2 border-red-100 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
                          <div className="bg-red-600 text-white p-4 rounded-2xl mb-6 shadow-lg"><ShieldCheck size={32} /></div>
                          <h4 className="font-black text-2xl text-red-900 mb-4">مجال السلام</h4>
                          <ul className="text-xs text-red-800 space-y-3 text-right w-full">
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> حوار الثقافات: تعزيز قيم التسامح والتعايش.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> المواطنة: الوعي بالحقوق والواجبات المدنية.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> حل النزاعات: مهارات الوساطة وبناء السلام.</li>
                              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0" /> الاندماج الاجتماعي: دعم الفئات الهشة.</li>
                          </ul>
                      </div>
                  </div>
              </section>

              <section className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-800 border-r-4 border-amber-600 pr-4">كيف تحصل على الوسام؟ (الخطوات العملية)</h3>
                  <div className="relative space-y-4">
                      <div className="flex gap-6 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm relative hover:bg-amber-50 transition-colors group">
                          <div className="w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center font-black shrink-0 shadow-lg group-hover:scale-110 transition-transform">1</div>
                          <div>
                              <h4 className="font-bold text-xl text-gray-900 mb-1 flex items-center gap-2"><MapPin size={18} /> مرحلة الاكتشاف (Discovery)</h4>
                              <p className="text-sm text-gray-500 leading-relaxed">المشاركة في ورشة عمل مكثفة (2-4 أيام) لاستكشاف قضية عالمية من منظور محلي بمدنين، تشمل زيارات ميدانية وتحليل الاحتياجات.</p>
                          </div>
                      </div>

                      <div className="flex gap-6 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm relative hover:bg-amber-50 transition-colors group">
                          <div className="w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center font-black shrink-0 shadow-lg group-hover:scale-110 transition-transform">2</div>
                          <div>
                              <h4 className="font-bold text-xl text-gray-900 mb-1 flex items-center gap-2"><Rocket size={18} /> مرحلة الخدمة التطوعية (Voluntary Service)</h4>
                              <p className="text-sm text-gray-500 leading-relaxed">تنفيذ مشروع تنموي أو خدمي مرتبط بالمجال المختار. يشترط أن يستمر المشروع لـ 80 ساعة عمل كحد أدنى من العطاء الميداني الحقيقي.</p>
                          </div>
                      </div>

                      <div className="flex gap-6 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm relative hover:bg-amber-50 transition-colors group">
                          <div className="w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center font-black shrink-0 shadow-lg group-hover:scale-110 transition-transform">3</div>
                          <div>
                              <h4 className="font-bold text-xl text-gray-900 mb-1 flex items-center gap-2"><BookMarked size={18} /> مرحلة التقييم والاعتراف</h4>
                              <p className="text-sm text-gray-500 leading-relaxed">رفع تقرير الإنجاز إلى المنصة العالمية (WOSM) واعتماد المشروع من قبل المفوضية الوطنية للجوالة للحصول على شارة وشهادة "كشاف العالم".</p>
                          </div>
                      </div>
                  </div>
              </section>

              <div className="bg-gray-100 p-6 rounded-3xl border-2 border-dashed border-gray-300 flex items-start gap-4">
                  <Info className="text-amber-600 shrink-0 mt-1" />
                  <p className="text-sm text-gray-600">هذا الوسام لا يمنح لمجرد النشاط العادي، بل للمشاريع التي تترك **أثراً مستداماً** وقابلاً للقياس في المجتمع. انضم الآن لشبكة سفراء كشافة العالم بجهة مدنين.</p>
              </div>
            </div>
          )}
          {activeTab === 'skills' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">المهارات الكشفية الفنية</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-orange-50 rounded-2xl border-r-8 border-orange-500 flex gap-4">
                  <Zap size={32} className="text-orange-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-2">العقد والربطات</h4>
                    <p className="text-sm text-gray-600">إتقان عقدة الصياد، الربطة الوتدية، والدورات المربعة لبناء الجسور والأبراج.</p>
                  </div>
                </div>
                <div className="p-6 bg-red-50 rounded-2xl border-r-8 border-red-500 flex gap-4">
                  <Stethoscope size={32} className="text-red-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-2">الإسعافات الأولية</h4>
                    <p className="text-sm text-gray-600">التعامل مع الكسور، الحروق، وضربات الشمس، واستخدام الجبائر اليدوية الكشفية.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'games' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">أفكار ألعاب كشفية</h2>
              <p className="text-gray-700 text-lg leading-relaxed">تعتبر الألعاب الكشفية وسيلة تربوية فعالة لترسيخ القيم وتنمية المهارات البدنية والذهنية بطريقة ممتعة وتفاعلية.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Game 1 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-purple-50 shadow-md hover:border-purple-200 transition-colors group">
                   <div className="flex items-center gap-3 mb-4 text-purple-700">
                     <Puzzle size={28} className="group-hover:scale-110 transition-transform" />
                     <h4 className="font-bold text-xl">لعبة "العقدة البشرية"</h4>
                   </div>
                   <div className="flex gap-2 mb-3">
                      <span className="bg-purple-50 text-purple-700 text-[10px] px-2 py-0.5 rounded-full font-bold">كافة الأعمار</span>
                      <span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold">داخلي/خارجي</span>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed">يقف المشاركون في دائرة مغلقة، يشبكون أيديهم بطريقة عشوائية مع أشخاص مختلفين، ثم يحاولون فك "العقدة" للعودة لدائرة منتظمة دون ترك الأيدي. تهدف لتعزيز العمل الجماعي وحل المشكلات والتواصل الفعال.</p>
                </div>

                {/* Game 2 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-green-50 shadow-md hover:border-green-200 transition-colors group">
                   <div className="flex items-center gap-3 mb-4 text-green-700">
                     <Map size={28} className="group-hover:scale-110 transition-transform" />
                     <h4 className="font-bold text-xl">لعبة "رسائل المورس"</h4>
                   </div>
                   <div className="flex gap-2 mb-3">
                      <span className="bg-green-50 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold">كشاف/جوال</span>
                      <span className="bg-amber-50 text-amber-700 text-[10px] px-2 py-0.5 rounded-full font-bold">خارجي (ليلي)</span>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed">يتم تقسيم الطلائع لمجموعات متباعدة في المخيم، وتستخدم المصابيح اليدوية لإرسال كلمات مشفرة بلغة المورس. المجموعة التي تفك الشفرة وتنفذ الأمر أسرع تفوز. تهدف لتقوية التركيز وتعلم التقنيات الكشفية التقليدية.</p>
                </div>

                {/* Game 3 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-red-50 shadow-md hover:border-red-200 transition-colors group">
                   <div className="flex items-center gap-3 mb-4 text-red-700">
                     <Zap size={28} className="group-hover:scale-110 transition-transform" />
                     <h4 className="font-bold text-xl">لعبة "صياد الإشارات"</h4>
                   </div>
                   <div className="flex gap-2 mb-3">
                      <span className="bg-red-50 text-red-700 text-[10px] px-2 py-0.5 rounded-full font-bold">أشبال/كشاف</span>
                      <span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold">داخلي/خارجي</span>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed">يقوم القائد بإعطاء إشارات يدوية كشفية صامتة بشكل سريع ومفاجئ (استعد، انتباه، دائرة، صفوف...)، وعلى الكشافة التنفيذ الفوري. من يتأخر أو يخطئ يخرج. تهدف لزيادة سرعة البديهة والتعود على لغة الإشارة الكشفية.</p>
                </div>

                {/* Game 4 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-blue-50 shadow-md hover:border-blue-200 transition-colors group">
                   <div className="flex items-center gap-3 mb-4 text-blue-700">
                     <HandHelping size={28} className="group-hover:scale-110 transition-transform" />
                     <h4 className="font-bold text-xl">لعبة "برج الصمود"</h4>
                   </div>
                   <div className="flex gap-2 mb-3">
                      <span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold">جوالة</span>
                      <span className="bg-orange-50 text-orange-700 text-[10px] px-2 py-0.5 rounded-full font-bold">خارجي</span>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed">باستخدام العصي الكشفية والحبال فقط، يتنافس الرهط لبناء أعلى برج يمكنه الصمود وحمل وزن بسيط في القمة. تهدف لتطبيق مهارات العقد والربطات والعمل الجماعي تحت ضغط الوقت وتوزيع المهام القيادية.</p>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'sdgs' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">أهداف التنمية المستدامة (SDGs)</h2>
              <p className="text-gray-700 text-lg leading-relaxed">الكشافة التونسية شريك عالمي في تحقيق أهداف الأمم المتحدة 2030 من خلال مبادرة "إطار عالم أفضل":</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                 <div className="bg-green-50 p-6 rounded-2xl border-r-8 border-green-600 shadow-sm">
                    <h4 className="font-bold text-xl mb-3 text-green-900 flex items-center gap-2"><TreePine /> البيئة والحياة البرية</h4>
                    <p className="text-sm text-gray-600 mb-4">المساهمة في الأهداف 13 (العمل المناخي) و15 (الحياة في البر) من خلال حملات التشجير بجهة مدنين وحماية المحيط.</p>
                 </div>
                 <div className="bg-blue-50 p-6 rounded-2xl border-r-8 border-blue-600 shadow-sm">
                    <h4 className="font-bold text-xl mb-3 text-blue-900 flex items-center gap-2"><Wind /> المياه والطاقة</h4>
                    <p className="text-sm text-gray-600 mb-4">التوعية بترشيد استهلاك المياه بمدنين (SDG 6) واستخدام الطاقات المتجددة في المخيمات الكشفية.</p>
                 </div>
              </div>
            </div>
          )}
          {activeTab === 'virtual' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">الأنشطة الافتراضية والذكاء الرقمي</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border-2 border-purple-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-4 text-purple-700">
                    <Share2 size={24} />
                    <h4 className="font-bold text-xl">مخيم الهواء (JOTA-JOTI)</h4>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">أكبر نشاط كشفي رقمي في العالم يربط بين ملايين الكشافة عبر الإنترنت ومحطات الراديو.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border-2 border-cyan-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-4 text-cyan-700">
                    <MonitorPlay size={24} />
                    <h4 className="font-bold text-xl">الأكاديمية الرقمية</h4>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">منصات تدريب إلكترونية تقدم دورات في القيادة والمهارات تقنية الحديثة للجوالة.</p>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'paths' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">المسارات التنموية (الأبعاد التربوية)</h2>
              <div className="space-y-4 mt-6 text-right">
                 {[
                   { title: "المسار الجسدي", icon: Rocket, color: "red", goal: "تطوير الكفاءة البدنية، العناية بالصحة، والقدرة على التحمل." },
                   { title: "المسار العقلي", icon: Lightbulb, color: "amber", goal: "تنمية التفكير النقدي، الإبداع، واكتساب المعارف المتخصصة." },
                   { title: "المسار العاطفي", icon: Heart, color: "rose", goal: "تحقيق التوازن النفسي، الثقة بالنفس، والقدرة على التعبير عن المشاعر." },
                   { title: "المسار الاجتماعي", icon: Users, color: "blue", goal: "فهم احتياجات المجتمع، العمل الجماعي، والالتزام بروح الخدمة." },
                   { title: "المسار الروحي", icon: Compass, color: "indigo", goal: "تعميق الإيمان، الالتزام بالقيم الأخلاقية، واحترام التعددية." },
                   { title: "المسار البيئي", icon: TreePine, color: "green", goal: "بناء علاقة احترام مع الطبيعة والمساهمة في حماية البيئة." },
                 ].map((path, idx) => (
                   <div key={idx} className="flex gap-4 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm flex-row-reverse">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-${path.color}-50 text-${path.color}-600`}>
                         <path.icon size={24} />
                      </div>
                      <div className="flex-grow">
                         <h4 className="font-bold text-lg text-gray-900">{path.title}</h4>
                         <p className="text-sm text-gray-500 leading-relaxed">{path.goal}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          )}
          {activeTab === 'projects' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">منهجية إدارة مشروع الجوال</h2>
              <div className="relative border-r-4 border-red-100 pr-8 space-y-10 py-4">
                 {[
                   { step: "التشخيص (Scan)", icon: Search, title: "تحليل الواقع", desc: "تحديد مشكلة مجتمعية في مدنين باستخدام أدوات مثل SWOT." },
                   { step: "التخطيط (Plan)", icon: PenTool, title: "هندسة المشروع", desc: "صياغة الأهداف الذكية (SMART)، تحديد الميزانية والشركاء." },
                   { step: "التنفيذ (Do)", icon: Zap, title: "العمل الميداني", desc: "تطبيق الخطة على أرض الواقع مع إدارة الرهط وتوزيع المهام." },
                   { step: "التقييم (Review)", icon: PieChart, title: "قياس الأثر", desc: "قياس النتائج، توثيق الدروس المستفادة وضمان الاستدامة." }
                 ].map((item, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl border-2 border-gray-50 shadow-sm">
                      <div className="flex items-center gap-3 mb-2 text-red-700">
                         <item.icon size={20} />
                         <h4 className="font-black">{item.step}: {item.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                   </div>
                 ))}
              </div>
            </div>
          )}
          {activeTab === 'traditions' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-red-600 pb-4 inline-block">التقاليد والبروتوكول الكشفي</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <section className="space-y-4">
                    <h4 className="text-xl font-bold text-red-800 border-r-4 border-red-800 pr-3">سهرة التأمل (The Vigil)</h4>
                    <p className="text-sm text-gray-600 leading-loose bg-gray-50 p-4 rounded-xl">تقليد خاص بالجوال قبل قبوله رسمياً، حيث يقضي وقتاً في خلوة للتأمل في مسيرته الماضية والتزاماته المستقبلية نحو الوعد والقانون.</p>
                 </section>
                 <section className="space-y-4">
                    <h4 className="text-xl font-bold text-red-800 border-r-4 border-red-800 pr-3">نظام الرهوط (The Crew)</h4>
                    <p className="text-sm text-gray-600 leading-loose bg-gray-50 p-4 rounded-xl">الرهط هو وحدة القيادة والعمل داخل العشيرة. يتميز الرهط باسم وصيحة وعلم خاص، ويدار ديمقراطياً من خلال "رائد الرهط".</p>
                 </section>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Template Generator Components ---

const TemplateGenerator = ({ 
  type, 
  onBack,
  templateStore,
  onUpdateStore
}: { 
  type: TemplateType, 
  onBack: () => void,
  templateStore: Record<TemplateType, { formData: any, generatedContent: string, logos: string[] }>,
  onUpdateStore: (type: TemplateType, data: { formData: any, generatedContent: string, logos: string[] }) => void
}) => {
  const currentData = templateStore[type];
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiError, setAiError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<'edit' | 'preview'>('edit');
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [printMode, setPrintMode] = useState<'single' | 'all'>('single');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdateStore(type, {
        ...currentData,
        formData: { ...currentData.formData, [name]: value }
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Fix: Cast Array.from result to File[] to resolve "Argument of type 'unknown' is not assignable to parameter of type 'Blob'" error
    const files = Array.from(e.target.files || []) as File[];
    if (currentData.logos.length + files.length > 3) {
      alert('يمكنك تحميل 3 شعارات كحد أقصى.');
      return;
    }

    files.forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateStore(type, {
          ...currentData,
          logos: [...currentData.logos, reader.result as string]
        });
      };
      // Fix: Now correctly typed as File (which extends Blob), resolving line 867 error reports
      reader.readAsDataURL(file);
    });
  };

  const removeLogo = (idx: number) => {
    const newLogos = currentData.logos.filter((_, i) => i !== idx);
    onUpdateStore(type, { ...currentData, logos: newLogos });
  };

  const handlePrintSingle = () => {
    setPrintMode('single');
    setTimeout(() => window.print(), 100);
  };

  const copyToClipboard = () => {
    const text = currentData.generatedContent || currentData.formData.details || currentData.formData.content || currentData.formData.body || currentData.formData.bio || '';
    if (text) {
      navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const isDirty = Object.values(currentData.formData).some(val => val !== '') || currentData.generatedContent !== '' || currentData.logos.length > 0;

  const attemptBack = () => {
    if (isDirty) {
      setShowExitConfirm(true);
    } else {
      onBack();
    }
  };

  const generateWithAI = async () => {
    if (!aiPrompt) {
        alert("يرجى إدخال وصف قصير للمساعدة في الصياغة.");
        return;
    }

    setAiLoading(true);
    setAiError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemInstruction = `أنت مساعد إداري خبير في الكشافة التونسية، جهة مدنين. 
      مهمتك صياغة نصوص رسمية وتربوية وتقنية احترافية باللغة العربية. 
      استخدم مفردات كشفية دقيقة. اجعل المحتوى منظماً بفقرات أو نقاط واضحة ومناسبة للمراسلات الرسمية.`;
      
      const userPrompt = `صياغة نص لـ ${type} بخصوص الموضوع التالي: ${aiPrompt}. 
      يرجى مراعاة السياق الكشفي وجهة مدنين وتوفير نص كامل وجاهز للاستخدام.`;

      // Fix: Simplified contents parameter to follow coding guidelines and prevent union type ambiguity
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userPrompt,
        config: { systemInstruction }
      });

      if (!response.text) {
        throw new Error("EMPTY_RESPONSE");
      }

      onUpdateStore(type, {
          ...currentData,
          generatedContent: response.text
      });
    } catch (error: any) {
      console.error("AI Error:", error);
      let errorMessage = "حدث خطأ غير متوقع أثناء الاتصال بالذكاء الاصطناعي.";
      
      if (error?.message?.includes("finishReason: SAFETY")) {
        errorMessage = "تم حظر المحتوى بسبب سياسات الأمان. يرجى تجربة وصف مختلف وأكثر التزاماً بالمعايير الكشفية.";
      } else if (error?.message?.includes("quota")) {
        errorMessage = "عذراً، تم تجاوز حد الطلبات المسموح به حالياً. يرجى المحاولة بعد قليل.";
      } else if (error?.message === "EMPTY_RESPONSE") {
        errorMessage = "لم يتمكن الذكاء الاصطناعي من إنتاج نص. حاول إعطاء تفاصيل أكثر دقة.";
      } else if (!navigator.onLine) {
        errorMessage = "يبدو أنك لست متصلاً بالإنترنت. يرجى التحقق من اتصالك والمحاولة مرة أخرى.";
      }
      
      setAiError(errorMessage);
    } finally {
      setAiLoading(false);
    }
  };

  const renderInputs = () => {
    const aiAssistField = (placeholder: string) => (
        <div className="col-span-2 mt-4">
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <Sparkles size={16} className="text-purple-600" /> صياغة ذكية بواسطة الذكاء الاصطناعي
            </label>
            <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                        type="text" 
                        className={`flex-grow p-3 border-2 rounded-xl text-sm focus:ring-0 transition-all ${aiError ? 'border-red-200 bg-red-50' : 'border-purple-100 focus:border-purple-400'}`} 
                        placeholder={placeholder}
                        value={aiPrompt}
                        onChange={(e) => {
                            setAiPrompt(e.target.value);
                            if(aiError) setAiError(null);
                        }}
                        onKeyDown={(e) => e.key === 'Enter' && generateWithAI()}
                    />
                    <button 
                        onClick={generateWithAI} 
                        disabled={aiLoading}
                        className="bg-purple-600 text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-purple-700 disabled:opacity-50 transition-all shadow-md shadow-purple-200 group"
                    >
                        {aiLoading ? <Loader2 className="animate-spin" size={16} /> : <RefreshCcw className="group-hover:rotate-180 transition-transform" size={16} />}
                        {aiLoading ? 'جاري الصياغة...' : 'إنشاء النص'}
                    </button>
                </div>
                
                {aiError && (
                    <div className="flex items-start gap-2 text-xs text-red-700 bg-red-50 p-3 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-1">
                        <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                        <p>{aiError}</p>
                    </div>
                )}
                
                {!aiLoading && !aiError && aiPrompt && (
                    <p className="text-[10px] text-gray-400 flex items-center gap-1 px-1">
                        <Info size={10} /> اضغط Enter أو زر الإنشاء لبدء الصياغة التلقائية
                    </p>
                )}
            </div>
        </div>
    );

    const textAreaField = (label: string, name: string, placeholder: string) => (
        <div className="col-span-2 mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <textarea 
                name={name} 
                rows={8} 
                placeholder={placeholder} 
                className="w-full p-4 border-2 border-gray-100 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all custom-scrollbar" 
                value={currentData.generatedContent || currentData.formData[name] || ''} 
                onChange={(e) => { 
                    if(currentData.generatedContent) {
                        onUpdateStore(type, { ...currentData, generatedContent: e.target.value });
                    } else {
                        handleInputChange(e as any);
                    }
                }}
            ></textarea>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-2xl border-2 border-dashed border-gray-200 group hover:border-blue-400 transition-colors">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                    <ImageIcon size={18} className="text-blue-600" /> شعارات إضافية (الشركاء / المناسبة)
                </label>
                <div className="flex flex-wrap gap-4 items-center">
                    {currentData.logos.map((logo, idx) => (
                        <div key={idx} className="relative group/logo w-16 h-16 bg-white rounded-lg border overflow-hidden shadow-sm hover:scale-105 transition-transform">
                            <img src={logo} alt="logo" className="w-full h-full object-contain p-1" />
                            <button 
                                onClick={() => removeLogo(idx)}
                                className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover/logo:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                    {currentData.logos.length < 3 && (
                        <button 
                            onClick={() => fileInputRef.current?.click()}
                            className="w-16 h-16 bg-white rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50 transition-all"
                            title="إضافة شعار"
                        >
                            <Plus size={24} />
                        </button>
                    )}
                </div>
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleLogoUpload} 
                    multiple 
                />
                <p className="text-[10px] text-gray-400 mt-2">تظهر هذه الشعارات في الترويسة العلوية للوثيقة (الحد الأقصى: 3)</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {type === TemplateType.PARTNERSHIP && (
                    <>
                        <Input label="الموجه إليه" name="recipient" placeholder="اسم الجهة أو المسؤول..." value={currentData.formData.recipient || ''} onChange={handleInputChange} />
                        <Input label="عنوان المشروع" name="projectTitle" placeholder="مثال: مشروع غابة الكشاف..." value={currentData.formData.projectTitle || ''} onChange={handleInputChange} />
                        {aiAssistField("صف المشروع والجهة الشريكة للحصول على صياغة رسمية...")}
                        {textAreaField("نص الطلب", "details", "بصفتنا قادة في قسم الجوالة بجهة مدنين...")}
                    </>
                )}
                {type === TemplateType.ANNOUNCEMENT && (
                    <>
                        <Input label="اسم النشاط" name="activityName" placeholder="مثال: ندوة الجوالة الجهوية..." value={currentData.formData.activityName || ''} onChange={handleInputChange} />
                        <Input label="التاريخ" name="date" type="date" value={currentData.formData.date || ''} onChange={handleInputChange} />
                        <Input label="المكان" name="location" placeholder="مثال: دار الكشاف بمدنين..." value={currentData.formData.location || ''} onChange={handleInputChange} />
                        <Input label="الفئة" name="target" placeholder="مثال: كافة جوالة الجهة..." value={currentData.formData.target || ''} onChange={handleInputChange} />
                        {aiAssistField("اكتب تفاصيل إضافية عن النشاط لجعل الإعلان جذاباً...")}
                        {textAreaField("المحتوى الإعلاني", "content", "تتشرف مفوضية قسم الجوالة بمدنين بدعوة...")}
                    </>
                )}
                {type === TemplateType.TRAINING_PLAN && (
                    <>
                        <Input label="موضوع التدريب" name="subject" value={currentData.formData.subject || ''} onChange={handleInputChange} />
                        <Input label="الفئة المستهدفة" name="target" value={currentData.formData.target || ''} onChange={handleInputChange} />
                        <Input label="المدة" name="duration" placeholder="مثال: 45 دقيقة..." value={currentData.formData.duration || ''} onChange={handleInputChange} />
                        <Input label="المدرب" name="trainer" value={currentData.formData.trainer || ''} onChange={handleInputChange} />
                        {aiAssistField("أدخل الأهداف التعليمية لإنشاء خطة تدريبية مفصلة...")}
                        {textAreaField("الخطة التدريبية", "body", "الهدف العام، الأهداف الإجرائية، الوسائل...")}
                    </>
                )}
                {type === TemplateType.TECHNICAL_ACTIVITY && (
                    <>
                        <Input label="نوع النشاط" name="activityType" placeholder="مثال: مهارات الملاحة البرية..." value={currentData.formData.activityType || ''} onChange={handleInputChange} />
                        <Input label="المكان/الزمان" name="locationTime" value={currentData.formData.locationTime || ''} onChange={handleInputChange} />
                        {aiAssistField("وصف المهارة الفنية والأدوات المطلوبة...")}
                        {textAreaField("البطاقة الفنية", "body", "الأدوات المطلوبة، مراحل التنفيذ، إجراءات السلامة...")}
                    </>
                )}
                {type === TemplateType.REGISTRATION && (
                    <>
                        <Input label="الاسم واللقب" name="fullName" value={currentData.formData.fullName || ''} onChange={handleInputChange} />
                        <Input label="تاريخ الولادة" name="birthDate" type="date" value={currentData.formData.birthDate || ''} onChange={handleInputChange} />
                        <Input label="رقم بطاقة التعريف" name="cin" value={currentData.formData.cin || ''} onChange={handleInputChange} />
                        {aiAssistField("لماذا ترغب في الانضمام لقسم الجوالة بمدنين؟...")}
                        {textAreaField("دوافع الانخراط", "bio", "تعتبر هذه النبذة جزءاً من ملف القبول...")}
                    </>
                )}
                {(type === TemplateType.APPRECIATION || type === TemplateType.DIRECTIVE || type === TemplateType.REPORT || type === TemplateType.MEETING_MINUTES) && (
                    <>
                        <Input label={type === TemplateType.APPRECIATION ? "اسم المكرم" : "الموضوع"} name={type === TemplateType.APPRECIATION ? "recipient" : "subject"} value={currentData.formData[type === TemplateType.APPRECIATION ? "recipient" : "subject"] || ''} onChange={handleInputChange} />
                        <Input label={type === TemplateType.APPRECIATION ? "المناسبة" : "التاريخ"} name={type === TemplateType.APPRECIATION ? "occasion" : "date"} value={currentData.formData[type === TemplateType.APPRECIATION ? "occasion" : "date"] || ''} onChange={handleInputChange} />
                        {aiAssistField("زودنا ببعض النقاط الأساسية لصياغة النص...")}
                        {textAreaField("النص الأساسي", "body", "اكتب مسودة النص هنا أو اعتمد على الذكاء الاصطناعي...")}
                    </>
                )}
            </div>
        </div>
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-gray-100">
       <div className="flex flex-col lg:flex-row flex-grow overflow-hidden relative">
          <div className={`${mobilePanel === 'edit' ? 'block' : 'hidden'} lg:block w-full lg:w-2/5 bg-white p-4 md:p-8 border-l border-gray-200 overflow-y-auto no-print shadow-2xl z-20`}>
             <button onClick={attemptBack} className="text-gray-500 hover:text-red-600 flex items-center gap-2 mb-6 font-bold transition-colors">
                <ChevronLeft size={20} /> العودة للرئيسية
             </button>
             <div className="mb-6">
                 <h2 className="text-2xl md:text-3xl font-black text-gray-900 flex items-center gap-3"><FileText className="text-red-600" /> إعداد الوثيقة</h2>
             </div>
             <div>{renderInputs()}</div>
             <div className="mt-8 p-4 bg-amber-50 border-r-4 border-amber-600 rounded-xl text-xs text-amber-900 shadow-sm">
                <h5 className="font-bold mb-1 flex items-center gap-2"><Lightbulb size={14}/> نصيحة القائد:</h5>
                يمكنك كتابة أفكار بسيطة بالعامية أو الفصحى، وسيقوم الذكاء الاصطناعي بتحويلها لنص رسمي واحترافي.
             </div>
          </div>

          <div className={`${mobilePanel === 'preview' ? 'block' : 'hidden'} lg:block w-full lg:w-3/5 p-2 md:p-10 overflow-y-auto bg-gray-300 flex flex-col items-center relative custom-scrollbar`}>
             <div className="w-full max-w-[210mm] mb-4 flex flex-col sm:flex-row justify-between items-center gap-2 no-print">
                 <div className="flex items-center gap-2">
                    <span className="bg-green-100 text-green-800 text-[10px] px-3 py-1 rounded-full font-bold">معاينة حية</span>
                    {isDirty && <span className="text-[10px] text-gray-500 italic">تم إجراء تغييرات</span>}
                 </div>
                 <div className="flex gap-2">
                     <button onClick={copyToClipboard} className={`px-4 py-2 rounded-xl shadow-md flex items-center gap-2 text-xs font-bold transition-all hover:scale-105 active:scale-95 ${isCopied ? 'bg-green-600 text-white' : 'bg-white text-gray-800'}`}>{isCopied ? <CheckCircle2 size={16} /> : <Copy size={16} />} {isCopied ? 'تم النسخ' : 'نسخ النص'}</button>
                     <button onClick={handlePrintSingle} className="bg-red-700 text-white px-6 py-2 rounded-xl shadow-md hover:bg-red-800 flex items-center gap-2 text-xs font-black transition-all hover:scale-105 active:scale-95"><Printer size={16} /> طباعة PDF</button>
                 </div>
             </div>
             <div className="w-full flex justify-center pb-20">
                <DocumentLayout type={type} formData={currentData.formData} generatedContent={currentData.generatedContent} logos={currentData.logos} />
             </div>

             {aiLoading && (
              <div className="absolute inset-0 bg-white/70 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 animate-in fade-in duration-300 no-print">
                <div className="relative mb-6">
                  <div className="w-20 h-20 border-4 border-red-100 border-t-red-600 rounded-full animate-spin"></div>
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-purple-600 animate-pulse" size={32} />
                </div>
                <h3 className="text-xl font-black text-red-900 mb-2">جاري الصياغة التربوية الاحترافية...</h3>
                <p className="text-sm text-gray-500">يقوم الذكاء الاصطناعي الآن بمراجعة النص وتدقيقه كشفياً.</p>
              </div>
            )}
          </div>
       </div>

       {showExitConfirm && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center">
             <AlertTriangle size={48} className="text-red-600 mx-auto mb-6" />
             <h3 className="text-2xl font-black text-gray-900 mb-4">هل أنت متأكد من المغادرة؟</h3>
             <p className="text-gray-600 mb-8 leading-relaxed">ستفقد كافة البيانات والنصوص التي تم إنشاؤها في هذه الوثيقة إذا لم تقم بنسخها أو طباعتها.</p>
             <div className="grid grid-cols-2 gap-4">
               <button onClick={() => setShowExitConfirm(false)} className="bg-gray-100 hover:bg-gray-200 py-3 rounded-2xl font-bold transition-colors">البقاء</button>
               <button onClick={onBack} className="bg-red-700 text-white hover:bg-red-800 py-3 rounded-2xl font-bold transition-colors shadow-lg shadow-red-200">تأكيد الخروج</button>
             </div>
           </div>
         </div>
       )}

       <div className="lg:hidden h-16 bg-white border-t grid grid-cols-2 no-print shadow-inner relative z-50">
          <button onClick={() => setMobilePanel('edit')} className={`flex flex-col items-center justify-center gap-1 transition-colors ${mobilePanel === 'edit' ? 'text-red-700 bg-red-50/50' : 'text-gray-400'}`}><PenTool size={20} /><span className="text-[10px] font-bold">تعديل البيانات</span></button>
          <button onClick={() => setMobilePanel('preview')} className={`flex flex-col items-center justify-center gap-1 transition-colors ${mobilePanel === 'preview' ? 'text-red-700 bg-red-50/50' : 'text-gray-400'}`}><Eye size={20} /><span className="text-[10px] font-bold">معاينة الوثيقة</span></button>
       </div>
    </div>
  );
};

const Input = ({ label, name, type = "text", placeholder, value, onChange }: any) => (
    <div className="col-span-2 sm:col-span-1">
        <label className="block text-xs font-bold text-gray-700 mb-1">{label}</label>
        <input type={type} name={name} placeholder={placeholder} value={value} className="w-full p-3 border-2 border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm transition-all shadow-sm" onChange={onChange} />
    </div>
);

// --- Main App Component ---

const App = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LOGIN);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Persistence logic for login
  useEffect(() => {
    const authStatus = localStorage.getItem('scout_auth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      setCurrentView(ViewState.HOME);
    }
  }, []);

  const [templateStore, setTemplateStore] = useState<Record<TemplateType, { formData: any, generatedContent: string, logos: string[] }>>(() => {
      const initial: any = {};
      Object.values(TemplateType).forEach(type => {
          initial[type] = { formData: {}, generatedContent: '', logos: [] };
      });
      return initial;
  });

  useEffect(() => { window.scrollTo(0, 0); }, [currentView]);

  const handleNavigate = (type: TemplateType) => { setSelectedTemplate(type); setCurrentView(ViewState.TEMPLATE); };

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
      localStorage.setItem('scout_auth', 'true');
      setCurrentView(ViewState.HOME);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('scout_auth');
    setCurrentView(ViewState.LOGIN);
  };

  const updateStore = (type: TemplateType, data: { formData: any, generatedContent: string, logos: string[] }) => {
      setTemplateStore(prev => ({ ...prev, [type]: data }));
  };

  const renderContent = () => {
    if (!isAuthenticated && currentView !== ViewState.LOGIN) {
      return <LoginView onLogin={handleLogin} />;
    }

    switch (currentView) {
      case ViewState.LOGIN: return <LoginView onLogin={handleLogin} />;
      case ViewState.HOME: return <Hero onNavigate={handleNavigate} />;
      case ViewState.GUIDEBOOK: return <GuidebookView />;
      case ViewState.TEMPLATE: return selectedTemplate ? (
        <TemplateGenerator 
            type={selectedTemplate} 
            templateStore={templateStore}
            onUpdateStore={updateStore}
            onBack={() => { setSelectedTemplate(null); setCurrentView(ViewState.HOME); }} 
        />
      ) : null;
      default: return <Hero onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-cairo bg-gray-50 overflow-x-hidden text-right" dir="rtl">
      {isAuthenticated && <Header 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen}
        onLogout={handleLogout}
      />}
      <main className="flex-grow">{renderContent()}</main>
      {isAuthenticated && currentView !== ViewState.TEMPLATE && (
          <footer className="bg-gray-900 text-white py-12 px-4 no-print border-t border-gray-800">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-right">
                <div>
                    <h4 className="text-xl font-black mb-2 flex items-center justify-center md:justify-start gap-2">
                        <ShieldCheck className="text-red-500" /> جهة مدنين - قسم الجوالة
                    </h4>
                    <p className="text-gray-400 text-sm max-w-xs mx-auto md:mr-0">منصة رقمية شاملة لتمكين القادة وتعزيز المبادرات الكشفية التنموية في ربوع ولاية مدنين.</p>
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-sm text-gray-500 font-bold">&copy; {new Date().getFullYear()} مفوضية الجوالة بمدنين.</p>
                    <div className="flex justify-center md:justify-end gap-4 text-gray-600">
                        <Landmark size={20} className="hover:text-red-500 cursor-help" />
                        <Globe size={20} className="hover:text-red-500 cursor-help" />
                        <Users size={20} className="hover:text-red-500 cursor-help" />
                    </div>
                </div>
            </div>
          </footer>
      )}
    </div>
  );
};

export default App;
