import React from 'react';
import { Link } from 'react-router-dom';
import './tasks.css';
import { GraduationCap, BookOpen, ClipboardList } from 'lucide-react';

const Tasks = () => {
  return (
    <section id="tasks" className="tasks-section">
      <h1>ဆောင်ရွက်ချက်များ</h1>

      <div className="tasks-grid">
        {/* Card 1 */}
        <div className="task-card">
          <div className="icon-box">
            <BookOpen className="task-icon" />
          </div>

          <h2>ဗလာစာအုပ်များ ထောက်ပံ့ခြင်း</h2>

          <p>
            ပြင်ဦးလွင်မြို့နယ်အတွင်းရှိ အခြေခံပညာကျောင်းအသီးသီးမှ
            ချို့တဲ့နွမ်းပါး ကျောင်းသား ကျောင်းသူများအား နှစ်စဉ်
            ဗလာစာအုပ်များ ထောက်ပံ့လှူဒါန်းလျက်ရှိရာ ၂၀၁၆ မှ ၂၀၂၆ အထိ
            ဗလာစာအုပ်ဒါဇင်ပေါင်း (၁၂,၃၇၀)ကို ထောက်ပံ့လှူဒါန်းခဲ့ပါသည်။
          </p>

          <Link to="/gallery?category=donations" className="task-link">
            ပုံကြည့်ရန် <span>›</span>
          </Link>
        </div>

        {/* Card 2 */}
        <div className="task-card">
          <div className="icon-box">
            <GraduationCap className="task-icon" />
          </div>

          <h2>ပညာသင်ဆုများ ပေးအပ်ခြင်း</h2>

          <p>
            တက္ကသိုလ်အဆင့် ကျောင်းသား/ကျောင်းသူများအား ပညာသင်ဆုများ
            ကို နှစ်စဉ်ပေးအပ်လျက်ရှိရာ  ၂၀၁၆ မှ ၂၀၂၆ အထိ တက္ကသိုလ်
            ကျောင်းသား/သူ (၁၀၉) ဦးကို ပညာသင်ဆုများပေးအပ်နိုင်ခဲ့ပြီး
            ဘွဲ့ရရှိသူ (၃၈) ဦးပေါ်ထွန်းလာပြီဖြစ်ပါသည်။ ပညာသင်ဆုများကို နှစ်စဉ် 
            နိုဝင်ဘာလတွင် လျှောက်ထားနိုင်ပါသည်။ 
          </p>

          <Link to="/gallery?category=schoolarship" className="task-link">
            ပုံကြည့်ရန် <span>›</span>
          </Link>
        </div>

        {/* Card 3 */}
        <div className="task-card">
          <div className="icon-box">
            <ClipboardList className="task-icon" />
          </div>

          <h2>စာကြည့်တိုက် ဖွင့်လှစ်ခြင်း</h2>

          <p>
            ကျောင်းသား/သူများ ပညာသင်ကြားရေးတွင် အထောက်အကူပြုနိုင်ရန်နှင့်
            အသိဉာဏ်ဖွံ့ဖြိုးတိုးတက်စေရန် ရည်ရွယ်၍ အများပြည်သူဖတ်ရှုလေ့လာနိုင်မည့်
            စာကြည့်တိုက်တစ်ခုကို ၂၀၂၀ ခုနှစ်တွင် တည်ထောင်ဖွင့်လှစ်ထားရှိပါသည်။
          </p>

          <Link to="/gallery?category=library" className="task-link">
            ပုံကြည့်ရန် <span>›</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Tasks;
