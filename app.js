/* رفيق المحاسب — app.js */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const arNum=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const numVal=id=>{const v=parseFloat($(id.startsWith('#')?id:'#'+id).value);return isNaN(v)?0:v;};
const fmt=n=>arNum(Math.round(n).toLocaleString('en-US'))+' ريال';
const fmt2=n=>arNum((Math.round(n*100)/100).toLocaleString('en-US'));

/* ---------- التاريخ ---------- */
(function(){
  const days=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const d=new Date();
  $('#todayLine').textContent=days[d.getDay()]+' '+arNum(d.getDate())+'/'+
    arNum(d.getMonth()+1)+'/'+arNum(d.getFullYear());
})();

/* ---------- التنقل ---------- */
function showView(name){
  $$('.view').forEach(v=>v.classList.remove('active'));
  const el=$('#view-'+name); if(el)el.classList.add('active');
  $$('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===name));
  window.scrollTo(0,0);
}
$$('.nav-btn').forEach(b=>b.onclick=()=>showView(b.dataset.view));
$('#goGuides').onclick=()=>showView('guides');
$('#goCalcs').onclick=()=>showView('calcs');
$('#goTb').onclick=()=>showView('tb');
$('#goDocs').onclick=()=>showView('docs');
$('#goSupport').onclick=()=>showView('support');

/* ---------- الأدلة ---------- */
const GUIDES=[
{
t:'الإقرارات الضريبية والزكاة خطوة بخطوة',
body:[
['h','ضريبة القيمة المضافة (١٥٪)'],
['p','ضريبة غير مباشرة تُحصَّل على معظم السلع والخدمات في السعودية بسعر ١٥٪. المنشأة تسدد للهيئة (زاتكا) صافي الفرق بين ضريبة المخرجات (على مبيعاتك) وضريبة المدخلات (على مشترياتك).'],
['h','التسجيل'],
['li','إلزامي إذا تجاوزت الإيرادات السنوية ٣٧٥,٠٠٠ ريال، واختياري من ١٨٧,٥٠٠ ريال.'],
['li','التسجيل عبر موقع زاتكا zatca.gov.sa بحساب المنشأة، ويُصدر لك رقم ضريبي من ١٥ خانة يظهر على كل فاتورة.'],
['h','خطوات تقديم إقرار ضريبة القيمة المضافة'],
['li','ادخل على بوابة زاتكا → الخدمات الإلكترونية → الالتزامات → إقرارات ضريبة القيمة المضافة.'],
['li','اختر الفترة: ربع سنوية للمنشآت التي لا تتجاوز إيراداتها ٤٠ مليون ريال، وشهرية لما فوق ذلك.'],
['li','عبّئ المبيعات: القياسية الخاضعة لـ١٥٪، والصفرية (كالتصدير)، والمعفاة (كالتأجير السكني وبعض الخدمات المالية).'],
['li','عبّئ المشتريات الخاضعة للخصم بنفس التقسيم، واحذر: مشتريات تخص نشاطًا معفى لا تُخصم.'],
['li','راجع صافي الضريبة المحسوب تلقائيًا وطابقه مع دفاترك (حساب ض.ق.م مستحقة في الأستاذ).'],
['li','اعتمد الإقرار وأرسله، ثم اسدد عبر فاتورة سداد (مدى/تحويل بنكي) قبل نهاية الشهر التالي لنهاية الفترة.'],
['h','ضريبة الدخل'],
['p','تطبق على حصص غير السعوديين في الشركات المختلطة وعلى الشركات الأجنبية بمعدل ٢٠٪ من صافي الربح المعدل ضريبيًا.'],
['li','إقرار سنوي خلال ١٢٠ يومًا من نهاية السنة المالية، مع قوائم مالية معتمدة.'],
['li','السداد في نفس موعد الإقرار، والمنشآت الكبيرة تسدد دفعات مقدمة خلال السنة.'],
['li','المصروفات غير المقبولة ضريبيًا (غرامات، مصروفات شخصية، مخصصات غير مدعمة) تُعاد للربح المحاسبي للوصول للربح الضريبي.'],
['h','الزكاة'],
['p','على المنشآت السعودية والخليجية بمعدل ٢٫٥٪ من الوعاء الزكوي: حقوق الملكية في أول السنة + صافي الربح المعدل − الأصول الثابتة وما في حكمها (تقريب مبسط: ما يوظف في تمويل الأصول الثابتة لا يُزكى).'],
['li','إقرار زكوي خلال ١٢٠ يومًا من نهاية السنة الزكوية، مرفقًا به القوائم المالية.'],
['li','تُخصم من الوعاء المصروفات غير الزكوية وتُضبط الإضافات حسب اللائحة.'],
['h','ضريبة الاستقطاع'],
['p','تستقطع من المدفوعات لغير المقيمين وتسدد عنهم: إتاوات ١٥٪، أتعاب فنية واستشارية ٥٪، أتعاب إدارية ٢٠٪، إيجارات وفوائد وأرباح أسهم ٥٪ (المعدلات الشائعة).'],
['li','إقرار شهري خلال أول ١٠ أيام من الشهر التالي لشهر السداد.'],
['h','غرامات يجب تجنبها'],
['li','التأخر في تقديم الإقرار: من ٥٪ إلى ٢٥٪ من الضريبة المستحقة حسب مدة التأخير.'],
['li','التأخر في السداد: ٥٪ عن كل شهر أو جزء منه.'],
['li','عدم الاحتفاظ بالسجلات أو تقديم بيانات غير صحيحة: غرامات أشد.'],
['n','نصائح عملية: طابق الإقرار مع القيود قبل الإرسال، سجّل قيد الضريبة المستحقة فورًا، واحتفظ بالسجلات والفواتير ٦ سنوات على الأقل. راجع لائحة زاتكا للتفاصيل المتغيرة.']
]
},
{
t:'التعامل مع الموردين والعملاء',
body:[
['h','العملاء (الذمم المدينة)'],
['li','افتح ملف ائتماني لكل عميل: سجل تجاري، رقم ضريبي، حد ائتماني ومدة سداد متفق عليها كتابيًا.'],
['li','أصدر الفاتورة فور التسليم، وتحقق أنها إلكترونية نظامية: رقم ضريبي، QR للفواتير المبسطة، تاريخ، وصف، ضريبة ١٥٪.'],
['li','راجع تقرير أعمار الذمم أسبوعيًا (جاري / ٣٠ / ٦٠ / ٩٠+ يوم) وحدد مسؤول المتابعة لكل شريحة.'],
['li','سلّم كشف حساب شهري لكل عميل واطلب توقيعه بالمطابقة — يوثّق المديونية ويكشف الفروق مبكرًا.'],
['li','سلّم التحصيل بجدول متدرج: تذكير ودي → خطاب مطالبة → إيقاف توريد → إجراء نظامي.'],
['li','كوّن مخصص ديون مشكوك فيها حسب أعمار الذمم (مثال: ٥٠٪ لما تجاوز ١٨٠ يومًا، ١٠٠٪ لما تجاوز سنة)، وبموجب IFRS 9 على أساس الخسائر المتوقعة.'],
['h','الموردون (الذمم الدائنة)'],
['li','تحقق من الرقم الضريبي والسجل التجاري قبل أول تعامل، واحفظ صورهما في ملف المورد.'],
['li','وقّع أمر شراء مكتوب يحدد الكميات والأسعار والتسليم وشروط الدفع.'],
['li','طبّق المطابقة الثلاثية قبل الاعتماد: أمر الشراء + محضر الاستلام + فاتورة المورد. لا تُسجل فاتورة بلا استلام.'],
['li','جدول الدفعات حسب الأولوية والتدفق النقدي، واستفد من خصومات الدفع المبكر إن تجاوزت فائدتها تكلفة النقد.'],
['li','أجرِ مطابقات أرصدة مع كبار الموردين كل ٣ أشهر على الأقل، ووثّق الفروق وحللها.'],
['li','لا تؤخر المدفوعات عن المتفق عليه دون اتفاق — سمعتك الائتمانية مع الموردين رأس مال.'],
['h','مخاطبات جاهزة'],
['li','خطاب مطالبة: رقم الفاتورة وتاريخها وقيمتها، مدة التأخير، طلب السداد خلال مدة محددة، وسيلة التحويل.'],
['li','خطاب مطابقة رصيد: رصيدك لدينا في كذا تاريخ هو كذا، نرجو التوقيع بالمطابقة أو بيان الفروق خلال أسبوع.'],
['n','القاعدة الذهبية: ما لم يُوثَّق لم يحدث. كل اتفاق، خصم، أو تسوية لازم تكون مكتوبة وموقعة.']
]
},
{
t:'ما يحتاجه محاسب التكاليف',
body:[
['h','عناصر التكلفة'],
['li','مواد مباشرة: تدخل في المنتج ويمكن تتبعها له (قماش في مصنع ملابس).'],
['li','أجور مباشرة: أجور من ينتجون المنتج فعليًا.'],
['li','تكاليف صناعية غير مباشرة: إيجار المصنع، إهلاك الآلات، أجور المشرفين، الكهرباء.'],
['h','سلوك التكلفة'],
['li','ثابتة: لا تتغير مع حجم الإنتاج في المدى المناسب (الإيجار).'],
['li','متغيرة: تتغير طرديًا مع الإنتاج (المواد الخام).'],
['li','مختلطة: جزء ثابت وجزء متغير (فاتورة كهرباء فيها رسوم ثابتة + استهلاك).'],
['h','تحميل التكاليف غير المباشرة'],
['p','معدل التحميل التقديري = إجمالي التكاليف غير المباشرة المقدرة ÷ أساس التحميل (ساعات عمل مباشرة أو ساعات تشغيل آلات). حمّل كل أمر إنتاج بنصيبه = المعدل × ما استهلكه من الأساس.'],
['li','في نهاية الفترة قارن المحمل بالفعلي: فرق التحميل الزائد أو الناقص يقفل في تكلفة المبيعات أو يوزع.'],
['h','نقطة التعادل وهامش المساهمة'],
['li','هامش مساهمة الوحدة = سعر البيع − التكلفة المتغيرة للوحدة.'],
['li','نقطة التعادل (وحدات) = التكاليف الثابتة ÷ هامش مساهمة الوحدة.'],
['li','هامش الأمان = المبيعات الفعلية − مبيعات التعادل. كلما كبر كان الوضع أأمن.'],
['h','الموازنات والانحرافات'],
['li','انحراف سعر المواد = (السعر الفعلي − المعياري) × الكمية المشتراة.'],
['li','انحراف كمية المواد = (الكمية الفعلية − المعيارية) × السعر المعياري.'],
['li','انحراف معدل الأجر وانحراف كفاءة العمل بنفس المنطق. الانحرافات ليست أحكامًا — هي أسئلة تحتاج إجابة.'],
['h','التسعير'],
['li','تكلفة زائد هامش: السعر = التكلفة الكاملة × (١ + نسبة الهامش).'],
['li','في القرارات الخاصة (طلب إضافي بسعر مخفض) قارن بالتكلفة المتغيرة فقط إذا كانت لديك طاقة فائضة.'],
['n','اربط دائمًا بين كشوف التكاليف والقوائم: إجمالي تكلفة الإنتاج التام ينتقل للمخزون، والمبيع يظهر في تكلفة البضاعة المباعة بقائمة الدخل.']
]
},
{
t:'الاعتراف بالإيراد عبر الزمن — IFRS 15',
body:[
['h','نموذج الخطوات الخمس'],
['li','١) تحديد العقد مع العميل: اتفاق ملزم بحقوق والتزامات وشروط سداد واضحة.'],
['li','٢) تحديد التزامات الأداء: ما الذي وعدت بتسليمه فعلًا (بناء، تطوير نظام، خدمة سنوية).'],
['li','٣) تحديد سعر المعاملة: المقابل المتوقع، مع مراعاة المقابل المتغير والخصومات.'],
['li','٤) توزيع السعر على التزامات الأداء بنسب أسعار البيع المستقلة.'],
['li','٥) الاعتراف بالإيراد عند — أو عبر — إشباع كل التزام.'],
['h','متى يُعترف بالإيراد عبر الزمن؟'],
['li','العميل يتلقى ويستهلك المنفعة أثناء أدائك (خدمات صيانة شهرية).'],
['li','أداؤك ينشئ أو يحسّن أصلًا يتحكم فيه العميل أثناء إنشائه (مبنى على أرض العميل).'],
['li','الأصل ليس له استخدام بديل لك ولديك حق واجب النفاذ في السداد عن الأداء المنجز حتى تاريخه.'],
['p','إن لم يتحقق أي شرط، يُعترف بالإيراد في نقطة زمنية عند انتقال السيطرة.'],
['h','قياس التقدم'],
['li','طريقة المدخلات (الشائعة في المقاولات): نسبة الإنجاز = التكلفة المتراكمة حتى تاريخه ÷ إجمالي التكلفة المقدرة.'],
['li','الإيراد المتراكم = نسبة الإنجاز × قيمة العقد، وإيراد الفترة = المتراكم − ما اعترف به سابقًا.'],
['li','حدّث التقديرات كل فترة؛ تغيير التقدير يعالج مستقبليًا لا بأثر رجعي.'],
['h','أصول والتزامات العقد'],
['li','إذا تجاوز الإيراد المعترف به المبالغ المفوترة → أصل عقد (عمل أنجزته ولم تفوتره).'],
['li','إذا تجاوزت المفوترة الإيراد المعترف به → التزام عقد (قبضت أو فوترت قبل الإنجاز).'],
['n','مثال: عقد بمليون ريال، تكلفة مقدرة ٨٠٠ ألف، أنفقت حتى الآن ٣٠٠ ألف → نسبة الإنجاز ٣٧٫٥٪ والإيراد المتراكم ٣٧٥ ألف. جرّب حاسبة نسبة الإنجاز في تبويب الحاسبات.']
]
}
];

$$('.guide-card').forEach(c=>c.onclick=()=>{
  const g=GUIDES[+c.dataset.g];
  $('#guideTitle').textContent=g.t;
  $('#guideBody').innerHTML=g.body.map(([k,x])=>
    k==='h'?'<div class="guide-h">'+x+'</div>':
    k==='li'?'<div class="guide-li">'+x+'</div>':
    k==='n'?'<div class="guide-note">'+x+'</div>':
    '<p class="guide-p">'+x+'</p>').join('');
  $('#guidesListWrap').style.display='none';
  $('#guideDetail').style.display='';
});
$('#guideBack').onclick=()=>{$('#guideDetail').style.display='none';$('#guidesListWrap').style.display='';};

/* ---------- الحاسبات ---------- */
$$('.calc-card').forEach(c=>c.onclick=()=>{
  $('#calcsListWrap').style.display='none';
  $$('.calc-view').forEach(v=>v.style.display='none');
  $('#calc-'+c.dataset.c).style.display='';
});
$$('.calc-back').forEach(b=>b.onclick=()=>{
  $$('.calc-view').forEach(v=>v.style.display='none');
  $('#calcsListWrap').style.display='';
});

/* فائدة */
let intType='simple';
$$('#calc-interest .seg-b').forEach(b=>b.onclick=()=>{
  intType=b.dataset.t;
  $$('#calc-interest .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#inMRow').style.display=intType==='compound'?'':'none';
});
$('#inCalc').onclick=()=>{
  const P=numVal('inP'),r=numVal('inR')/100,t=numVal('inT');
  if(P<=0||r<=0||t<=0){$('#inResult').innerHTML='<div class="zk-verdict">أدخل أصل المبلغ والمعدل والمدة</div>';return;}
  let html='';
  if(intType==='simple'){
    const I=P*r*t;
    html='<div class="res-box"><div class="res-line"><span>الفائدة البسيطة</span><b>'+fmt(I)+'</b></div>'+
      '<div class="res-line"><span>الإجمالي بعد '+arNum(t)+' سنة</span><b>'+fmt(P+I)+'</b></div></div>';
  }else{
    const m=+$('#inM').value;
    const A=P*Math.pow(1+r/m,m*t);
    html='<div class="res-box"><div class="res-line"><span>القيمة المستقبلية (تركيب '+arNum(m)+' مرة سنويًا)</span><b>'+fmt(A)+'</b></div>'+
      '<div class="res-line"><span>إجمالي الفائدة المركبة</span><b>'+fmt(A-P)+'</b></div>'+
      '<div class="res-line"><span>المعدل الفعلي السنوي</span><b>'+arNum(((Math.pow(1+r/m,m)-1)*100).toFixed(2))+'٪</b></div></div>';
  }
  $('#inResult').innerHTML=html;
};

/* القيمة الزمنية */
$('#tvCalc').onclick=()=>{
  const r=numVal('tvR')/100,n=numVal('tvN'),A=numVal('tvA');
  if(r<=0||n<=0){$('#tvResult').innerHTML='<div class="zk-verdict">أدخل المعدل وعدد الفترات</div>';return;}
  const fv=Math.pow(1+r,n), pv=1/fv, fva=(fv-1)/r, pva=(1-pv)/r;
  const row=(l,f,a)=>'<div class="res-line"><span>'+l+'</span><b>'+arNum(f.toFixed(4))+(A>0?' — '+fmt(f*A):'')+'</b></div>';
  $('#tvResult').innerHTML='<div class="res-box">'+
    row('معامل القيمة المستقبلية لمبلغ واحد (1+r)ⁿ',fv)+
    row('معامل القيمة الحالية لمبلغ واحد 1/(1+r)ⁿ',pv)+
    row('معامل القيمة المستقبلية لدفعة دورية FVA',fva)+
    row('معامل القيمة الحالية لدفعة دورية PVA',pva)+
    '</div>'+(A>0?'<p class="src-list" style="margin-top:8px">القيم بالريال مبنية على مبلغ '+fmt(A)+' لكل دفعة (أو للمبلغ الواحد في المعاملين الأولين).</p>':'');
};

/* إيجارات IFRS 16 */
$('#lsCalc').onclick=()=>{
  const pmt=numVal('lsPmt'),n=numVal('lsN'),freq=+$('#lsFreq').value,ra=numVal('lsR')/100;
  if(pmt<=0||n<=0||ra<=0){$('#lsResult').innerHTML='<div class="zk-verdict">أدخل قيمة الدفعة وعددها والمعدل</div>';return;}
  const r=ra/freq;
  const pv=pmt*(1-Math.pow(1+r,-n))/r;
  let bal=pv,totInt=0,rows='';
  const show=Math.min(n,12);
  for(let i=1;i<=show;i++){
    const intr=bal*r, princ=pmt-intr; bal-=princ; totInt+=intr;
    rows+='<tr><td>'+arNum(i)+'</td><td>'+fmt2(pmt)+'</td><td>'+fmt2(intr)+'</td><td>'+fmt2(princ)+'</td><td>'+fmt2(Math.max(bal,0))+'</td></tr>';
  }
  const fullInt=pmt*n-pv;
  $('#lsResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>القيمة الحالية لدفعات الإيجار = الالتزام المبدئي وأصل حق الاستخدام</span><b>'+fmt(pv)+'</b></div>'+
    '<div class="res-line"><span>إجمالي الدفعات</span><b>'+fmt(pmt*n)+'</b></div>'+
    '<div class="res-line"><span>إجمالي فائدة الإيجار على كامل المدة</span><b>'+fmt(fullInt)+'</b></div></div>'+
    '<div class="tbl-scroll"><table class="tbl"><tr><th>الفترة</th><th>الدفعة</th><th>الفائدة</th><th>أصل الدين</th><th>الرصيد</th></tr>'+rows+'</table></div>'+
    (n>show?'<p class="src-list" style="margin-top:6px">يُعرض أول '+arNum(show)+' فترة من أصل '+arNum(n)+'.</p>':'');
};

/* سندات */
$('#bdCalc').onclick=()=>{
  const F=numVal('bdFace'),c=numVal('bdC')/100,y=numVal('bdY')/100,n=numVal('bdN'),m=+$('#bdM').value;
  if(F<=0||c<=0||y<=0||n<=0){$('#bdResult').innerHTML='<div class="zk-verdict">أدخل كل الحقول</div>';return;}
  const per=n*m, cp=F*c/m, r=y/m;
  const pvC=cp*(1-Math.pow(1+r,-per))/r, pvF=F*Math.pow(1+r,-per);
  const price=pvC+pvF, diff=price-F;
  const kind=diff>0.005?'بقسط (سعر أعلى من الاسمية)':diff<-0.005?'بخصم (سعر أقل من الاسمية)':'بالمساواة مع الاسمية';
  let bal=price,rows='';
  const show=Math.min(per,10);
  for(let i=1;i<=show;i++){
    const ie=bal*r, amort=cp-ie; bal-=amort;
    rows+='<tr><td>'+arNum(i)+'</td><td>'+fmt2(cp)+'</td><td>'+fmt2(ie)+'</td><td>'+fmt2(amort)+'</td><td>'+fmt2(Math.max(bal,0))+'</td></tr>';
  }
  $('#bdResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>سعر السند (القيمة الحالية)</span><b>'+fmt(price)+'</b></div>'+
    '<div class="res-line"><span>الإصدار</span><b>'+kind+'</b></div>'+
    '<div class="res-line"><span>'+(diff>=0?'القسط':'الخصم')+'</span><b>'+fmt(Math.abs(diff))+'</b></div></div>'+
    '<div class="tbl-scroll"><table class="tbl"><tr><th>الفترة</th><th>الكوبون</th><th>فائدة فعلية</th><th>إطفاء</th><th>القيمة الدفترية</th></tr>'+rows+'</table></div>'+
    (per>show?'<p class="src-list" style="margin-top:6px">يُعرض أول '+arNum(show)+' فترة من أصل '+arNum(per)+'.</p>':'');
};

/* نسبة الإنجاز IFRS 15 */
$('#pcCalc').onclick=()=>{
  const C=numVal('pcContract'),E=numVal('pcEstCost'),TD=numVal('pcCostTd'),PR=numVal('pcPrevRev'),B=numVal('pcBilled');
  if(C<=0||E<=0){$('#pcResult').innerHTML='<div class="zk-verdict">أدخل قيمة العقد والتكلفة المقدرة</div>';return;}
  const pct=Math.min(TD/E,1), cumRev=C*pct, rev=cumRev-PR, cumProfit=cumRev-TD, expProfit=C-E;
  let pos='';
  if(B>cumRev)pos='التزام عقد (فوترت أكثر مما أنجزت) بمقدار '+fmt(B-cumRev);
  else if(B<cumRev)pos='أصل عقد (أنجزت ولم تفوتر) بمقدار '+fmt(cumRev-B);
  else pos='الإيراد المعترف به يساوي المفوتر — لا أصل أو التزام عقد';
  $('#pcResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>نسبة الإنجاز (التكلفة حتى تاريخه ÷ المقدرة)</span><b>'+arNum((pct*100).toFixed(1))+'٪</b></div>'+
    '<div class="res-line"><span>الإيراد المتراكم حتى تاريخه</span><b>'+fmt(cumRev)+'</b></div>'+
    '<div class="res-line"><span>إيراد الفترة الحالية</span><b>'+fmt(rev)+'</b></div>'+
    '<div class="res-line"><span>الربح المتراكم حتى تاريخه</span><b>'+fmt(cumProfit)+'</b></div>'+
    '<div class="res-line"><span>الربح المتوقع لكامل العقد</span><b>'+fmt(expProfit)+'</b></div>'+
    '<div class="res-line"><span>مركز العقد</span><b>'+pos+'</b></div></div>';
};

/* ---------- ميزان المراجعة ---------- */
const TBCLS=[
['cash','نقدية وما في حكمها','d'],['ar','ذمم مدينة / عملاء','d'],['inv','مخزون','d'],
['prepaid','مصروفات مدفوعة مقدمًا وأصول متداولة أخرى','d'],['fa','أصول ثابتة (بالتكلفة)','d'],
['accdep','مجمع إهلاك الأصول (دائن)','c'],['ap','ذمم دائنة / موردون','c'],
['accrued','مصروفات مستحقة وخصوم متداولة أخرى','c'],['loan','قروض والتزامات طويلة الأجل','c'],
['capital','رأس المال','c'],['retained','أرباح مرحلة','c'],['draw','مسحوبات / جاري المالك (مدين)','d'],
['rev','إيرادات','c'],['cogs','تكلفة المبيعات / الإيرادات','d'],['exp','مصروفات تشغيلية','d'],
['otherrev','إيرادات أخرى','c'],['otherexp','مصروفات أخرى','d']
];
$('#tbCls').innerHTML=TBCLS.map((c,i)=>'<option value="'+c[0]+'">'+c[1]+'</option>').join('');

const tbGet=()=>{try{return JSON.parse(localStorage.getItem('rafiq_tb')||'[]')}catch(e){return[]}};
const tbSave=r=>localStorage.setItem('rafiq_tb',JSON.stringify(r));

function renderTb(){
  const rows=tbGet();
  $('#tbTableCard').style.display=rows.length?'':'none';
  let dr=0,cr=0;
  $('#tbTable').innerHTML='<div class="tbl-scroll"><table class="tbl"><tr><th>الحساب</th><th>التصنيف</th><th>مدين</th><th>دائن</th><th></th></tr>'+
    rows.map((r,i)=>{
      dr+=+r.dr;cr+=+r.cr;
      const cls=TBCLS.find(c=>c[0]===r.cls);
      return '<tr><td>'+r.name+'</td><td>'+(cls?cls[1]:r.cls)+'</td><td>'+fmt2(r.dr)+'</td><td>'+fmt2(r.cr)+
        '</td><td><button class="tb-row-del" data-i="'+i+'">✕</button></td></tr>';
    }).join('')+'</table></div>';
  const diff=Math.round((dr-cr)*100)/100;
  $('#tbTotals').innerHTML='إجمالي مدين: <b>'+fmt(dr)+'</b> — إجمالي دائن: <b>'+fmt(cr)+'</b><br>'+
    (Math.abs(diff)<0.01?'<span style="color:var(--ok)">الميزان متوازن ✓</span>':'<span style="color:var(--bad)">فرق غير متوازن: '+fmt(Math.abs(diff))+' — راجع الإدخالات</span>');
  $$('.tb-row-del').forEach(b=>b.onclick=()=>{
    const r=tbGet();r.splice(+b.dataset.i,1);tbSave(r);renderTb();
  });
}
$('#tbAdd').onclick=()=>{
  const name=$('#tbName').value.trim();
  const dr=numVal('tbDr'),cr=numVal('tbCr');
  if(!name||(!dr&&!cr)){$('#tbName').focus();return;}
  const r=tbGet();r.push({name,cls:$('#tbCls').value,dr,cr});tbSave(r);
  $('#tbName').value='';$('#tbDr').value='';$('#tbCr').value='';$('#tbName').focus();
  renderTb();
};
$('#tbClear').onclick=()=>{if(confirm('مسح كل حسابات ميزان المراجعة؟')){tbSave([]);renderTb();$('#stmtWrap').style.display='none';}};
$('#tbSample').onclick=()=>{
  tbSave([
    {name:'النقدية بالصندوق ولدى البنك',cls:'cash',dr:120000,cr:0},
    {name:'العملاء',cls:'ar',dr:85000,cr:0},
    {name:'المخزون',cls:'inv',dr:60000,cr:0},
    {name:'أثاث ومعدات',cls:'fa',dr:90000,cr:0},
    {name:'مجمع إهلاك الأثاث والمعدات',cls:'accdep',dr:0,cr:20000},
    {name:'الموردون',cls:'ap',dr:0,cr:45000},
    {name:'رواتب مستحقة',cls:'accrued',dr:0,cr:12000},
    {name:'قرض بنكي طويل الأجل',cls:'loan',dr:0,cr:80000},
    {name:'رأس المال',cls:'capital',dr:0,cr:126000},
    {name:'المسحوبات الشخصية',cls:'draw',dr:15000,cr:0},
    {name:'إيرادات النشاط',cls:'rev',dr:0,cr:380000},
    {name:'تكلفة المبيعات',cls:'cogs',dr:210000,cr:0},
    {name:'رواتب وأجور',cls:'exp',dr:60000,cr:0},
    {name:'إيجار ومصاريف عمومية',cls:'exp',dr:25000,cr:0},
    {name:'إيرادات أخرى',cls:'otherrev',dr:0,cr:2000}
  ]);
  renderTb();
};

function tbAgg(){
  const rows=tbGet(),a={};
  TBCLS.forEach(c=>a[c[0]]=0);
  rows.forEach(r=>{
    const cls=TBCLS.find(c=>c[0]===r.cls);
    if(!cls)return;
    a[r.cls]+=(cls[2]==='d'?1:-1)*(r.dr-r.cr);
  });
  return a;
}

let cfState={open:0,dep:0,dAr:0,dInv:0,dAp:0,capex:0,loan:0,capAdd:0};
function buildStmts(){
  const a=tbAgg();
  const rev=a.rev+a.otherrev, ni=rev-a.cogs-a.exp-a.otherexp;
  const ca=a.cash+a.ar+a.inv+a.prepaid, nca=a.fa-a.accdep;
  const cl=a.ap+a.accrued, ltl=a.loan;
  const eq=a.capital+a.retained-a.draw+ni;
  return {a,rev,ni,ca,nca,cl,ltl,eq,assets:ca+nca,liabEq:cl+ltl+eq};
}
function stmtIs(s){
  const a=s.a;
  const gp=s.rev-a.cogs;
  return '<table class="tbl"><tr><th>قائمة الدخل عن الفترة</th><th>ريال</th></tr>'+
    '<tr><td>الإيرادات</td><td>'+fmt2(s.rev)+'</td></tr>'+
    '<tr><td>(−) تكلفة المبيعات</td><td>'+fmt2(a.cogs)+'</td></tr>'+
    '<tr class="tot"><td>مجمل الربح</td><td>'+fmt2(gp)+'</td></tr>'+
    '<tr><td>(−) المصروفات التشغيلية</td><td>'+fmt2(a.exp)+'</td></tr>'+
    '<tr><td>(−) مصروفات أخرى</td><td>'+fmt2(a.otherexp)+'</td></tr>'+
    '<tr class="tot"><td>صافي '+(s.ni>=0?'الدخل':'الخسارة')+'</td><td>'+fmt2(Math.abs(s.ni))+'</td></tr></table>';
}
function stmtBs(s){
  const a=s.a;
  const diff=Math.round((s.assets-s.liabEq)*100)/100;
  return '<table class="tbl"><tr><th>قائمة المركز المالي</th><th>ريال</th></tr>'+
    '<tr><td>أصول متداولة: نقدية '+fmt2(a.cash)+' + عملاء '+fmt2(a.ar)+' + مخزون '+fmt2(a.inv)+' + مدفوع مقدمًا '+fmt2(a.prepaid)+'</td><td>'+fmt2(s.ca)+'</td></tr>'+
    '<tr><td>أصول ثابتة صافي (بالتكلفة '+fmt2(a.fa)+' − مجمع إهلاك '+fmt2(a.accdep)+')</td><td>'+fmt2(s.nca)+'</td></tr>'+
    '<tr class="tot"><td>إجمالي الأصول</td><td>'+fmt2(s.assets)+'</td></tr>'+
    '<tr><td>خصوم متداولة: موردون '+fmt2(a.ap)+' + مستحقة '+fmt2(a.accrued)+'</td><td>'+fmt2(s.cl)+'</td></tr>'+
    '<tr><td>التزامات طويلة الأجل: قروض</td><td>'+fmt2(s.ltl)+'</td></tr>'+
    '<tr><td>حقوق الملكية (انظر القائمة التالية)</td><td>'+fmt2(s.eq)+'</td></tr>'+
    '<tr class="tot"><td>إجمالي الخصوم وحقوق الملكية</td><td>'+fmt2(s.liabEq)+'</td></tr></table>'+
    (Math.abs(diff)<0.01?'<p class="src-list" style="color:var(--ok);margin-top:8px">المركز المالي متوازن ✓</p>':
    '<p class="src-list" style="color:var(--bad);margin-top:8px">فرق '+fmt2(Math.abs(diff))+' — غالبًا حساب غير مصنّف صح أو ميزان مراجعة غير متوازن.</p>');
}
function stmtEq(s){
  const a=s.a;
  const open=a.capital+a.retained;
  return '<table class="tbl"><tr><th>قائمة التغير في حقوق الملكية</th><th>ريال</th></tr>'+
    '<tr><td>رأس المال والأرباح المرحلة (كما وردت في الميزان)</td><td>'+fmt2(open)+'</td></tr>'+
    '<tr><td>(+) صافي '+(s.ni>=0?'الدخل':'الخسارة')+' للفترة</td><td>'+fmt2(s.ni)+'</td></tr>'+
    '<tr><td>(−) المسحوبات</td><td>'+fmt2(a.draw)+'</td></tr>'+
    '<tr class="tot"><td>حقوق الملكية آخر المدة</td><td>'+fmt2(s.eq)+'</td></tr></table>'+
    '<p class="src-list" style="margin-top:8px">إن وقعت زيادة رأس مال خلال الفترة فأدرجها ضمن حساب رأس المال المدخل، أو اذكرها إيضاحًا.</p>';
}
function stmtCf(s){
  const c=cfState,a=s.a;
  const op=s.ni+c.dep-c.dAr-c.dInv+c.dAp;
  const invAct=-c.capex;
  const fin=c.loan+c.capAdd-a.draw;
  const net=op+invAct+fin;
  const end=c.open+net;
  const cashDiff=Math.round((end-a.cash)*100)/100;
  return '<table class="tbl"><tr><th>قائمة التدفقات النقدية المبسطة (غير مباشرة)</th><th>ريال</th></tr>'+
    '<tr><td>صافي الدخل + الإهلاك ('+fmt2(s.ni)+' + '+fmt2(c.dep)+')</td><td>'+fmt2(s.ni+c.dep)+'</td></tr>'+
    '<tr><td>التغير في رأس المال العامل (عملاء/مخزون/موردون)</td><td>'+fmt2(-c.dAr-c.dInv+c.dAp)+'</td></tr>'+
    '<tr class="tot"><td>التدفق من النشاط التشغيلي</td><td>'+fmt2(op)+'</td></tr>'+
    '<tr><td>(−) مشتريات أصول ثابتة</td><td>'+fmt2(invAct)+'</td></tr>'+
    '<tr class="tot"><td>التدفق من النشاط الاستثماري</td><td>'+fmt2(invAct)+'</td></tr>'+
    '<tr><td>قروض + زيادة رأس مال − مسحوبات</td><td>'+fmt2(fin)+'</td></tr>'+
    '<tr class="tot"><td>التدفق من النشاط التمويلي</td><td>'+fmt2(fin)+'</td></tr>'+
    '<tr><td>صافي التغير في النقدية</td><td>'+fmt2(net)+'</td></tr>'+
    '<tr><td>(+) نقدية أول المدة</td><td>'+fmt2(c.open)+'</td></tr>'+
    '<tr class="tot"><td>نقدية آخر المدة</td><td>'+fmt2(end)+'</td></tr></table>'+
    (Math.abs(cashDiff)<0.01?'<p class="src-list" style="color:var(--ok);margin-top:8px">مطابقة مع نقدية الميزان ✓</p>':
    '<p class="src-list" style="margin-top:8px;color:var(--warn)">نقدية الميزان '+fmt2(a.cash)+' مقابل محسوبة '+fmt2(end)+' — عدّل الحركات غير التشغيلية لتطابق.</p>');
}
let curStmt='is';
function renderStmt(){
  if(!tbGet().length)return;
  const s=buildStmts();
  $('#stmtWrap').style.display='';
  $$('#stmtTabs .mk-tab').forEach(t=>t.classList.toggle('active',t.dataset.s===curStmt));
  $('#stmtBody').innerHTML=curStmt==='is'?stmtIs(s):curStmt==='bs'?stmtBs(s):curStmt==='eq'?stmtEq(s):stmtCf(s);
}
$('#tbMake').onclick=()=>{renderStmt();$('#stmtWrap').scrollIntoView({behavior:'smooth'});};
$$('#stmtTabs .mk-tab').forEach(t=>t.onclick=()=>{curStmt=t.dataset.s;renderStmt();});
$('#cfApply').onclick=()=>{
  cfState={open:numVal('cfOpenCash'),dep:numVal('cfDep'),dAr:numVal('cfDAr'),dInv:numVal('cfDInv'),
    dAp:numVal('cfDAp'),capex:numVal('cfCapex'),loan:numVal('cfLoan'),capAdd:numVal('cfCapAdd')};
  curStmt='cf';renderStmt();
};
renderTb();

/* ---------- الوثائق ---------- */
const DCTYPES={iqama:['🪪','إقامة'],cr:['📋','سجل تجاري'],license:['🏪','رخصة بلدية / تجارية'],
  pro:['🎓','رخصة مهنية'],med:['🩺','تأمين طبي'],gosi:['🛡️','التأمينات الاجتماعية'],
  zatca:['🧾','شهادة زكاة / ضريبة'],passport:['🛂','جواز سفر'],other:['📄','أخرى']};
const dcGet=()=>{try{return JSON.parse(localStorage.getItem('rafiq_docs')||'[]')}catch(e){return[]}};
const dcSave=r=>localStorage.setItem('rafiq_docs',JSON.stringify(r));
let dcImgData=null;

$('#dcImg').onchange=e=>{
  const f=e.target.files[0];if(!f){dcImgData=null;$('#dcImgPrev').innerHTML='';return;}
  const img=new Image(),rd=new FileReader();
  rd.onload=()=>{img.onload=()=>{
    const cv=document.createElement('canvas');
    const sc=Math.min(1,900/img.width);
    cv.width=img.width*sc;cv.height=img.height*sc;
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    dcImgData=cv.toDataURL('image/jpeg',0.72);
    $('#dcImgPrev').innerHTML='<img src="'+dcImgData+'">';
  };img.src=rd.result;};
  rd.readAsDataURL(f);
};
$('#dcAdd').onclick=()=>{
  const type=$('#dcType').value,name=$('#dcName').value.trim(),num=$('#dcNum').value.trim(),
    exp=$('#dcExp').value,note=$('#dcNote').value.trim();
  if(!name||!exp){alert('أدخل الاسم وتاريخ الانتهاء على الأقل');return;}
  const r=dcGet();
  r.push({id:Date.now(),type,name,num,exp,note,img:dcImgData});
  try{dcSave(r);}catch(e){alert('مساحة التخزين ممتلئة — احذف بعض الصور');return;}
  dcImgData=null;$('#dcImgPrev').innerHTML='';$('#dcImg').value='';
  $('#dcName').value='';$('#dcNum').value='';$('#dcExp').value='';$('#dcNote').value='';
  renderDocs();
};
function daysLeft(exp){
  const t=new Date();t.setHours(0,0,0,0);
  const d=new Date(exp+'T00:00:00');
  return Math.round((d-t)/86400000);
}
function docChip(dl){
  if(dl<0)return '<span class="doc-chip bad">منتهية منذ '+arNum(-dl)+' يوم</span>';
  if(dl<=7)return '<span class="doc-chip bad">تنتهي خلال '+arNum(dl)+' يوم!</span>';
  if(dl<=30)return '<span class="doc-chip warn">متبقي '+arNum(dl)+' يوم</span>';
  return '<span class="doc-chip ok">متبقي '+arNum(dl)+' يوم</span>';
}
function renderDocs(){
  const r=dcGet().slice().sort((a,b)=>a.exp<b.exp?-1:1);
  $('#docList').innerHTML=r.length?r.map(d=>{
    const tp=DCTYPES[d.type]||DCTYPES.other,dl=daysLeft(d.exp);
    return '<div class="card doc-card">'+
      (d.img?'<img class="doc-thumb" src="'+d.img+'" data-img="'+d.id+'">':'<div class="doc-thumb-ph">'+tp[0]+'</div>')+
      '<div class="doc-info"><div class="doc-t">'+tp[1]+' — '+d.name+'</div>'+
      '<div class="doc-s">'+(d.num?'رقم: '+arNum(d.num)+' • ':'')+'الانتهاء: '+arNum(d.exp)+'</div>'+
      (d.note?'<div class="doc-s">'+d.note+'</div>':'')+docChip(dl)+'</div>'+
      '<button class="doc-del" data-del="'+d.id+'">🗑</button></div>';
  }).join(''):'<div class="card"><p class="src-list">لا وثائق مسجلة بعد — أضف أول وثيقة بالأعلى.</p></div>';
  $$('.doc-del').forEach(b=>b.onclick=()=>{
    if(confirm('حذف هذه الوثيقة؟')){dcSave(dcGet().filter(x=>x.id!==+b.dataset.del));renderDocs();}
  });
  $$('.doc-thumb').forEach(t=>t.onclick=()=>{
    const d=dcGet().find(x=>x.id===+t.dataset.img);
    if(d&&d.img){$('#imgOverlayImg').src=d.img;$('#imgOverlay').style.display='flex';}
  });
  renderDocAlerts();
}
function renderDocAlerts(){
  const r=dcGet();
  const exp=r.filter(d=>{const dl=daysLeft(d.exp);return dl>=0&&dl<=30;});
  const gone=r.filter(d=>daysLeft(d.exp)<0);
  const n=exp.length+gone.length;
  const badge=$('#docBadge');
  badge.style.display=n?'':'none';badge.textContent=arNum(n);
  const box=$('#docAlert');
  if(!n){box.style.display='none';return;}
  box.className='doc-alert';box.style.display='';
  let h='<b>تنبيه الوثائق:</b> ';
  if(gone.length)h+=arNum(gone.length)+' وثيقة منتهية تحتاج تجديدًا فورًا. ';
  if(exp.length)h+=arNum(exp.length)+' وثيقة تنتهي خلال ٣٠ يومًا. ';
  h+='<u style="cursor:pointer" id="docAlertGo">افتح وثائقي</u>';
  box.innerHTML=h;
  $('#docAlertGo').onclick=()=>showView('docs');
}
$('#imgOverlay').onclick=()=>{$('#imgOverlay').style.display='none';};
renderDocs();

/* ---------- دعم البرنامج ---------- */
$('#supportShare').onclick=async()=>{
  const data={title:'رفيق المحاسب',text:'تطبيق رفيق المحاسب: أدلة عملية للمحاسب، حاسبات مالية، إصدار قوائم من ميزان المراجعة، ومتابعة انتهاء الوثائق — مجاني بالكامل',url:'https://elsayed1334.github.io/rafiq/'};
  try{
    if(navigator.share){await navigator.share(data);$('#supportMsg').textContent='جزاك الله خيرًا على النشر';}
    else{
      await navigator.clipboard.writeText(data.text+' '+data.url);
      $('#supportMsg').textContent='تم نسخ الرسالة — الصقها في أي مكان وانشرها';
    }
  }catch(e){}
};
$$('.bank-cp').forEach(b=>b.onclick=async()=>{
  try{await navigator.clipboard.writeText(b.dataset.v);b.textContent='تم ✓';}
  catch(e){b.textContent='انسخ يدويًا';}
  setTimeout(()=>b.textContent='نسخ',1500);
});

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
