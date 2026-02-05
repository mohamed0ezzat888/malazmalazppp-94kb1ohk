// run `node index.js` import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Zap, CheckCircle2, Lock, 
  PhoneCall, UserPlus, Send, Star 
} from 'lucide-react';

// --- نظام ملاذ هب التفاعلي ---
// ملاحظة: تأكد من إضافة مكتبات 'framer-motion' و 'lucide-react' في Dependencies
const apiKey = ""; // ضع مفتاح Gemini API هنا

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const quests = [
    { id: 1, title: "تنشيط 50 عميل", icon: <PhoneCall size={20}/>, description: "قانون التنشيط: مكالمات سريعة لتحديد الجدية", xp: 100 },
    { id: 2, title: "تسجيل 15 إجراء", icon: <UserPlus size={16}/>, description: "تحديث قاعدة البيانات والخطوات القادمة", xp: 150 },
    { id: 3, title: "إعادة تنشيط (Retarget)", icon: <Zap size={16}/>, description: "التواصل مع العملاء المتأخرين > 48 ساعة", xp: 200 },
    { id: 4, title: "تقديم التقرير اليومي", icon: <Send size={16}/>, description: "ملخص الإنجازات واعتمادات المدير", xp: 50 },
    { id: 5, title: "إغلاق النهائي (Victory)", icon: <Trophy size={16}/>, description: "توثيق التعاقد ورفع العقد المشفر", xp: 500 },
  ];

  const completeStep = (id) => {
    if (!completedSteps.includes(id)) {
      setCompletedSteps([...completedSteps, id]);
      if (currentStep < quests.length) setCurrentStep(currentStep + 1);
    }
  };

  const getSmartInsight = async () => {
    if (!apiKey) {
      setAiResponse("تنبيه: يرجى إضافة مفتاح الـ API أولاً.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `الموظف في المحطة رقم ${currentStep}. شجعه بأسلوب حماسي لشركة ملاذ هب.` }] }],
          systemInstruction: { parts: [{ text: "أنت قائد مبيعات ملهم." }] }
        })
      });
      const data = await response.json();
      setAiResponse(data.candidates?.[0]?.content?.parts?.[0]?.text);
    } catch (error) {
      setAiResponse("أنت بطل، استمر في التقدم والنجاح يقترب!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0F172A',
      color: 'white',
      fontFamily: 'sans-serif',
      paddingBottom: '100px',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* Background Glows */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, opacity: 0.2, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '50%', height: '50%', backgroundColor: '#4C1D95', filter: 'blur(150px)' }}></div>
        <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '50%', height: '50%', backgroundColor: '#FB923C', filter: 'blur(150px)' }}></div>
      </div>

      <nav style={{
        position: 'relative',
        zIndex: 50,
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(30, 27, 75, 0.4)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(to bottom right, #4C1D95, #FB923C)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '900',
            fontStyle: 'italic'
          }}>M</div>
          <span style={{ fontWeight: '900', fontSize: '20px', letterSpacing: '-1px' }}>MALAZ <span style={{ color: '#FB923C' }}>HUB</span></span>
        </div>
        <div style={{ fontSize: '10px', fontWeight: 'bold', color: '#FB923C', letterSpacing: '2px' }}>QUEST SYSTEM</div>
      </nav>

      <main style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
        <header style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '40px', fontWeight: '900', fontStyle: 'italic', margin: 0 }}>QUEST <span style={{ color: '#FB923C' }}>ROADMAP</span></h2>
          <p style={{ fontSize: '10px', letterSpacing: '4px', opacity: 0.4, textTransform: 'uppercase', marginTop: '10px' }}>أكمل رحلتك اليومية لتحقيق الهدف</p>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px', position: 'relative' }}>
          {/* Timeline Line */}
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 0, bottom: 0, width: '2px', background: 'rgba(255,255,255,0.05)', zIndex: 0 }}></div>

          {quests.map((quest, index) => {
            const isActive = currentStep === quest.id;
            const isDone = completedSteps.includes(quest.id);
            return (
              <motion.div 
                key={quest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', alignItems: 'center', gap: '20px', flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}
              >
                <div style={{
                  flex: 1,
                  padding: '30px',
                  borderRadius: '30px',
                  border: '1px solid rgba(255,255,255,0.05)',
                  background: isActive ? '#1E1B4B' : 'rgba(0,0,0,0.2)',
                  borderColor: isActive ? '#FB923C' : 'rgba(255,255,255,0.05)',
                  boxShadow: isActive ? '0 0 30px rgba(251, 146, 60, 0.1)' : 'none',
                  opacity: (isActive || isDone) ? 1 : 0.3
                }}>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{quest.title}</h3>
                  <p style={{ fontSize: '12px', opacity: 0.5, marginBottom: '20px' }}>{quest.description}</p>
                  {isActive && (
                    <button 
                      onClick={() => completeStep(quest.id)}
                      style={{
                        width: '100%',
                        padding: '12px',
                        background: '#FB923C',
                        border: 'none',
                        borderRadius: '50px',
                        fontWeight: '900',
                        fontSize: '10px',
                        textTransform: 'uppercase',
                        cursor: 'pointer'
                      }}
                    >إكمال المهمة</button>
                  )}
                </div>

                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  border: '4px solid',
                  backgroundColor: '#0F172A',
                  borderColor: isDone ? '#22D3EE' : isActive ? '#FB923C' : 'rgba(255,255,255,0.1)',
                  color: isDone ? '#22D3EE' : isActive ? '#FB923C' : 'rgba(255,255,255,0.2)',
                  transform: isActive ? 'scale(1.2)' : 'scale(1)',
                  transition: 'all 0.3s ease'
                }}>
                  {isDone ? <CheckCircle2 size={24} /> : quest.id > currentStep ? <Lock size={20} /> : quest.icon}
                </div>

                <div style={{ flex: 1 }}></div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '80px' }}>
          <button 
            onClick={getSmartInsight}
            style={{
              padding: '15px 40px',
              background: 'linear-gradient(to right, #4C1D95, #FB923C)',
              border: 'none',
              borderRadius: '50px',
              color: 'white',
              fontWeight: '900',
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 10px 20px rgba(0,0,0,0.3)'
            }}
          >
            <Star size={18} /> {loading ? 'جاري التحليل...' : 'استشر القائد الذكي'}
          </button>
        </div>
      </main>

      <AnimatePresence>
        {aiResponse && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(0,0,0,0.9)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                background: '#1E1B4B',
                border: '4px solid #FB923C',
                padding: '40px',
                borderRadius: '40px',
                textAlign: 'center',
                maxWidth: '500px'
              }}
            >
              <p style={{ fontSize: '20px', fontWeight: 'bold', fontStyle: 'italic', marginBottom: '30px' }}>"{aiResponse}"</p>
              <button 
                onClick={() => setAiResponse("")}
                style={{
                  padding: '10px 30px',
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '50px',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '10px',
                  cursor: 'pointer'
                }}
              >إغلاق</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer style={{
        position: 'fixed',
        bottom: 0,
        width: '100%',
        padding: '15px',
        textAlign: 'center',
        background: 'rgba(15, 23, 42, 0.9)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        fontSize: '10px',
        fontWeight: 'bold',
        color: 'rgba(255,255,255,0.3)',
        letterSpacing: '2px'
      }}>
        MALAZ HUB • QUEST SYSTEM V2 • 2026
      </footer>
    </div>
  );
};

// Rendering to the DOM
const root = createRoot(document.getElementById('root'));
root.render(<App />);