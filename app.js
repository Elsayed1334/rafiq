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
},
{
t:'التسوية البنكية خطوة بخطوة',
body:[
['p','التسوية البنكية مطابقة دورية (شهرية غالبًا) بين رصيد كشف حساب البنك ورصيد حساب النقدية في دفاترك، مع تفسير الفروقات وتسجيل ما يخص الدفاتر منها.'],
['h','لماذا يختلف الرصيدان؟'],
['li','بنود توقيت: عمليات سجلتها أنت ولم يصلها البنك بعد، أو العكس — وهي الأكثر شيوعًا.'],
['li','أخطاء: مبالغ مسجلة خطأ في الدفاتر أو من البنك.'],
['h','خطوات العمل'],
['li','١) احصل على كشف الحساب عن الشهر وحدد رصيده الختامي.'],
['li','٢) طابق كل عملية في الكشف مع دفاترك وعلّم المتطابق.'],
['li','٣) اجمع بنود جانب البنك: (+) إيداعات في الطريق سجلتها ولم تظهر بالكشف، (−) شيكات صادرة لم يصرفها المستفيد بعد.'],
['li','٤) اجمع بنود جانب الدفاتر: (+) ما حصله البنك ولم تسجله (تحصيل ذمم مباشرة، فوائد)، (−) ما خصمه البنك ولم تسجله (رسوم إدارة، شيكات مرتجعة، أخطاء خصم).'],
['li','٥) احسب: رصيد البنك + إيداعات في الطريق − شيكات لم تصرف = الرصيد المعدل.'],
['li','٦) واحسب: رصيد الدفاتر + مقبوضات البنك غير المسجلة − مخصومات البنك غير المسجلة = الرصيد المعدل.'],
['li','٧) الرصيدان المعدلان يجب أن يتطابقا تمامًا؛ أي فرق يعني بندًا فائتًا أو خطأ يجب البحث عنه.'],
['h','القيود التصحيحية'],
['li','تسجل في دفاترك فقط البنود التي تخص جانب الدفاتر: الرسوم البنكية (من ح/ مصروفات بنكية إلى ح/ النقدية)، والمقبوضات المباشرة (من ح/ النقدية إلى ح/ العملاء مثلًا).'],
['li','بنود جانب البنك (إيداعات في الطريق وشيكات لم تصرف) لا تحتاج قيودًا — تظهر في الكشف التالي من تلقاء نفسها.'],
['n','جرّب حاسبة التسوية البنكية في تبويب الحاسبات: أدخل البنود وشاهد الرصيد المعدل يتطابق من الجانبين.']
]
},
{
t:'شكل قيود اليومية وأمثلة جاهزة',
body:[
['h','شكل قيد اليومية'],
['p','القيد هو التسجيل المزدوج لكل عملية: طرف مدين وطرف دائن بنفس المبلغ، فلا يخرج مجموع المدين عن الدائن أبدًا.'],
['li','التاريخ: تاريخ حدوث العملية.'],
['li','الطرف المدين: يكتب «من حـ/ اسم الحساب» والمبلغ في خانة المدين.'],
['li','الطرف الدائن: يكتب «إلى حـ/ اسم الحساب» والمبلغ في خانة الدائن، ويزاح للداخل قليلًا.'],
['li','البيان: شرح مختصر للعملية ورقم مستندها (فاتورة، سند قبض).'],
['li','القيد المركب: أكثر من طرف في جانب واحد (مثل بيع بضريبة: مدين واحد ودائن اثنان)، ومجموع الجانبين يبقى متساويًا.'],
['h','قواعد المدين والدائن باختصار'],
['li','الأصول والمصروفات: تزيد مدينة وتنقص دائنة.'],
['li','الخصوم وحقوق الملكية والإيرادات: تزيد دائنة وتنقص مدينة.'],
['h','أمثلة جاهزة لأشهر العمليات'],
['li','بيع نقدي بضريبة ١٥٪: من حـ/ النقدية (١١٥) — إلى حـ/ المبيعات (١٠٠) — إلى حـ/ ض.ق.م مستحقة (١٥).'],
['li','بيع آجل: من حـ/ العملاء — إلى حـ/ المبيعات — إلى حـ/ ض.ق.م مستحقة.'],
['li','شراء بضاعة آجل بضريبة: من حـ/ المشتريات — من حـ/ ض.ق.م مدخلات — إلى حـ/ الموردون.'],
['li','سداد مورد: من حـ/ الموردون — إلى حـ/ النقدية.'],
['li','تحصيل من عميل: من حـ/ النقدية — إلى حـ/ العملاء.'],
['li','استحقاق الرواتب: من حـ/ مصروف الرواتب (الإجمالي) — إلى حـ/ التأمينات مستحقة (حصة الموظف) — إلى حـ/ رواتب مستحقة الدفع (الصافي).'],
['li','سداد الرواتب: من حـ/ رواتب مستحقة الدفع — إلى حـ/ النقدية.'],
['li','قيد الإهلاك السنوي: من حـ/ مصروف الإهلاك — إلى حـ/ مجمع إهلاك الأصول.'],
['li','سداد ضريبة القيمة المضافة للهيئة: من حـ/ ض.ق.م مستحقة — إلى حـ/ ض.ق.م مدخلات (المقاصة) — إلى حـ/ النقدية (صافي المستحق).'],
['li','إثبات عقد إيجار IFRS 16: من حـ/ حق استخدام الأصل — إلى حـ/ التزام الإيجار (بالقيمة الحالية للدفعات).'],
['li','دفعة إيجار: من حـ/ التزام الإيجار — من حـ/ مصروف فائدة الإيجار — إلى حـ/ النقدية، ثم إهلاك حق الاستخدام دوريًا.'],
['li','إيراد بنسبة إنجاز: من حـ/ أصل عقد (أو العملاء عند الفوترة) — إلى حـ/ إيراد العقود، وتكاليف العقد من حـ/ تكلفة العقود — إلى حـ/ المخزون/النقدية.'],
['li','مخصص نهاية الخدمة: من حـ/ مصروف نهاية الخدمة — إلى حـ/ مخصص مكافآت نهاية الخدمة (سنويًا بالمستحق التراكمي).'],
['li','تصحيح خطأ: قيد عكسي للقيد الخاطئ ثم القيد الصحيح، أو قيد تسوية بالفرق إن كان الحسابان صحيحين والمبلغ خطأ.'],
['n','استخدم «قيد يومية سريع» في تبويب ميزان المراجعة: سجّل القيد ثم رحّله للميزان بزر واحد.']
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
  $('#stmtBody').innerHTML=curStmt==='is'?stmtIs(s):curStmt==='bs'?stmtBs(s):curStmt==='eq'?stmtEq(s):curStmt==='an'?stmtAn(s):stmtCf(s);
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
  let tax={over:[],soon:[]};
  try{tax=typeof taxPending==='function'?taxPending():tax;}catch(e){}
  const n=exp.length+gone.length+tax.over.length+tax.soon.length;
  const badge=$('#docBadge');
  badge.style.display=n?'':'none';badge.textContent=arNum(n);
  const box=$('#docAlert');
  if(!n){box.style.display='none';return;}
  box.className='doc-alert';box.style.display='';
  let h='<b>تنبيهات:</b> ';
  if(gone.length)h+=arNum(gone.length)+' وثيقة منتهية تحتاج تجديدًا فورًا. ';
  if(exp.length)h+=arNum(exp.length)+' وثيقة تنتهي خلال ٣٠ يومًا. ';
  if(tax.over.length)h+='موعد ضريبي على الأبواب (خلال ٣ أيام): '+tax.over.join('، ')+'. ';
  if(tax.soon.length)h+='مواعيد ضريبية خلال ١٥ يومًا: '+tax.soon.join('، ')+'. ';
  h+='<u style="cursor:pointer" id="docAlertGo">افتح وثائقي والتقويم</u>';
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

/* ---------- v2: التحليل المالي + التصدير ---------- */
function stmtAn(s){
  const a=s.a;
  const gp=s.rev-a.cogs;
  const r=(n,d)=>d?n/d:0;
  const pct=x=>arNum((x*100).toFixed(1))+'٪';
  const mx=x=>arNum(x.toFixed(2));
  const cur=r(s.ca,s.cl), quick=r(s.ca-a.inv,s.cl), cashR=r(a.cash,s.cl);
  const gpm=r(gp,s.rev), npm=r(s.ni,s.rev), roa=r(s.ni,s.assets), roe=r(s.ni,s.eq);
  const debt=r(s.cl+s.ltl,s.assets), de=r(s.cl+s.ltl,s.eq);
  const row=(l,v)=>'<tr><td>'+l+'</td><td>'+v+'</td></tr>';
  let h='<table class="tbl"><tr><th>النسب المالية</th><th>القيمة</th></tr>'+
    '<tr class="tot"><td>السيولة</td><td></td></tr>'+
    row('نسبة التداول (أصول متداولة ÷ خصوم متداولة)',mx(cur)+' مرة')+
    row('النسبة السريعة ((متداولة − مخزون) ÷ خصوم متداولة)',mx(quick)+' مرة')+
    row('نسبة النقدية',mx(cashR)+' مرة')+
    '<tr class="tot"><td>الربحية</td><td></td></tr>'+
    row('هامش مجمل الربح',pct(gpm))+
    row('هامش صافي الربح',pct(npm))+
    row('العائد على الأصول ROA',pct(roa))+
    row('العائد على حقوق الملكية ROE',pct(roe))+
    '<tr class="tot"><td>المديونية</td><td></td></tr>'+
    row('نسبة المديونية (إجمالي الخصوم ÷ الأصول)',pct(debt))+
    row('الخصوم إلى حقوق الملكية',mx(de)+' مرة')+
    '</table>';
  h+='<div class="res-box" style="margin-top:10px">';
  const notes=[];
  if(s.rev<=0){notes.push('لا توجد إيرادات في الميزان، فنسب الربحية غير ذات معنى حتى تُدخل الإيرادات.');}
  else{
    notes.push(gpm>=0.2?'هامش مجمل الربح جيد ('+pct(gpm)+')، الأسعار أو تكلفة الشراء تحت السيطرة.':'هامش مجمل الربح منخفض ('+pct(gpm)+') — راجع التسعير أو تكلفة المشتريات.');
    notes.push(npm>=0.1?'صافي الربحية صحي ('+pct(npm)+').':s.ni>=0?'هامش صافي الربح ضعيف ('+pct(npm)+') — المصروفات التشغيلية تلتهم مجمل الربح.':'المنشأة تحقق خسارة صافية ('+fmt(Math.abs(s.ni))+') — الوضع يحتاج مراجعة عاجلة للتكاليف والإيرادات.');
  }
  notes.push(cur>=1.5?'السيولة مريحة: الأصول المتداولة تغطي الخصوم المتداولة '+mx(cur)+' مرة.':cur>=1?'السيولة مقبولة لكنها ضيقة ('+mx(cur)+' مرة) — راقب التحصيل والمخزون.':'السيولة حرجة: الخصوم المتداولة تتجاوز الأصول المتداولة — خطر تعثر قصير الأجل.');
  notes.push(debt<=0.5?'الاعتماد على الديون معتدل ('+pct(debt)+' من الأصول).':debt<=0.7?'المديونية مرتفعة نسبيًا ('+pct(debt)+') — انتبه للتزامات السداد.':'المديونية خطرة ('+pct(debt)+' من الأصول) — المنشأة تعتمد على الغير أكثر من حقوق الملكية.');
  if(s.rev>0)notes.push(roe>=0.15?'العائد على حقوق الملكية جيد ('+pct(roe)+').':roe>=0?'العائد على حقوق الملكية متواضع ('+pct(roe)+').':'العائد على الملكية سلبي بسبب الخسارة.');
  h+=notes.map(n=>'<div class="res-line" style="align-items:flex-start"><span style="line-height:1.9">'+n+'</span></div>').join('')+'</div>';
  h+='<p class="src-list" style="margin-top:8px">قراءة آليّة من ميزان المراجعة الحالي — للمقارنة التاريخية احفظ نسب كل فترة وقارنها يدويًا.</p>';
  return h;
}
$('#stmtCsv').onclick=()=>{
  const rows=[...$('#stmtBody').querySelectorAll('tr')].map(tr=>
    [...tr.children].map(td=>'"'+td.textContent.replace(/"/g,'""')+'"').join(','));
  if(!rows.length)return;
  const csv='﻿'+rows.join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='rafiq-statement.csv';a.click();URL.revokeObjectURL(a.href);
};
$('#stmtPdf').onclick=()=>{document.body.classList.add('print-stmt');window.print();setTimeout(()=>document.body.classList.remove('print-stmt'),500);};

/* ---------- v2: حاسبة الإهلاك ---------- */
let depM='sl';
$$('#calc-dep .seg-b').forEach(b=>b.onclick=()=>{
  depM=b.dataset.t;
  $$('#calc-dep .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#dpUopRows').style.display=depM==='uop'?'':'none';
});
$('#dpCalc').onclick=()=>{
  const cost=numVal('dpCost'),salv=numVal('dpSalv'),life=numVal('dpLife');
  if(cost<=0||life<=0||salv>=cost){$('#dpResult').innerHTML='<div class="zk-verdict">أدخل التكلفة والعمر، وتأكد أن التخريدية أقل من التكلفة</div>';return;}
  let sched=[];
  if(depM==='sl'){
    const d=(cost-salv)/life;
    let bv=cost;
    for(let y=1;y<=life;y++){sched.push({y,d,bv:bv-d});bv-=d;}
  }else if(depM==='ddb'){
    const rate=2/life;let bv=cost;
    for(let y=1;y<=life;y++){
      let d=bv*rate; if(bv-d<salv)d=bv-salv;
      sched.push({y,d,bv:bv-d});bv-=d;
      if(bv<=salv)break;
    }
  }else{
    const tot=numVal('dpUnits');
    const per=($('#dpPerYear').value||'').split(/[,،\s]+/).map(parseFloat).filter(x=>!isNaN(x)&&x>0);
    if(tot<=0||!per.length){$('#dpResult').innerHTML='<div class="zk-verdict">أدخل إجمالي الوحدات والوحدات السنوية</div>';return;}
    const rate=(cost-salv)/tot;let bv=cost;
    per.forEach((u,i)=>{let d=u*rate;if(bv-d<salv)d=bv-salv;sched.push({y:i+1,d,bv:bv-d});bv-=d;});
  }
  const r2=x=>Math.round(x*100)/100;
  $('#dpResult').innerHTML='<div class="res-box"><div class="res-line"><span>قسط '+(depM==='sl'?'السنة الأولى (ثابت كل سنة)':'السنة الأولى')+'</span><b>'+fmt(sched[0].d)+'</b></div></div>'+
    '<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>السنة</th><th>الإهلاك</th><th>المجمع</th><th>القيمة الدفترية</th></tr>'+
    sched.map((s,i)=>{
      const acc=sched.slice(0,i+1).reduce((t,x)=>t+x.d,0);
      return '<tr><td>'+arNum(s.y)+'</td><td>'+fmt2(r2(s.d))+'</td><td>'+fmt2(r2(acc))+'</td><td>'+fmt2(r2(s.bv))+'</td></tr>';
    }).join('')+'</table></div>';
};

/* ---------- v2: حاسبة المخزون ---------- */
$('#ivCalc').onclick=()=>{
  const oq=numVal('ivOpenQ'),oc=numVal('ivOpenC'),sold=numVal('ivSold');
  const lines=($('#ivPurch').value||'').split('\n').map(l=>l.trim()).filter(Boolean);
  const purch=[];
  for(const l of lines){
    const m=l.split(/[×x*,،\s]+/).map(parseFloat).filter(x=>!isNaN(x));
    if(m.length>=2&&m[0]>0)purch.push({q:m[0],c:m[1]});
  }
  if(oq<0||sold<0||(oq<=0&&!purch.length)||(oq>0&&oc<=0)){
    $('#ivResult').innerHTML='<div class="zk-verdict">أدخل مخزون أول المدة أو دفعة شراء واحدة على الأقل، والوحدات المباعة</div>';return;
  }
  const layers=oq>0?[{q:oq,c:oc}].concat(purch):purch.slice();
  const totQ=layers.reduce((t,l)=>t+l.q,0);
  const totC=layers.reduce((t,l)=>t+l.q*l.c,0);
  if(sold>totQ){$('#ivResult').innerHTML='<div class="zk-verdict">المبيعات أكبر من المتاح ('+arNum(totQ)+' وحدة)</div>';return;}
  let rem=sold,cogsF=0;
  const fl=layers.map(l=>({q:l.q,c:l.c}));
  for(const l of fl){if(rem<=0)break;const take=Math.min(l.q,rem);cogsF+=take*l.c;l.q-=take;rem-=take;}
  const endQ=totQ-sold, endF=totC-cogsF;
  const avg=totQ?totC/totQ:0, cogsW=sold*avg, endW=endQ*avg;
  const r2=x=>Math.round(x*100)/100;
  const block=(t,cogs,end)=>'<div class="card-title" style="font-size:14px;margin-top:12px">'+t+'</div>'+
    '<div class="res-box">'+
    '<div class="res-line"><span>تكلفة المبيعات</span><b>'+fmt2(r2(cogs))+' ريال</b></div>'+
    '<div class="res-line"><span>مخزون آخر المدة ('+arNum(endQ)+' وحدة)</span><b>'+fmt2(r2(end))+' ريال</b></div></div>';
  $('#ivResult').innerHTML=
    '<div class="res-box"><div class="res-line"><span>المتاح للبيع</span><b>'+arNum(totQ)+' وحدة بتكلفة '+fmt2(r2(totC))+' ريال</b></div>'+
    '<div class="res-line"><span>متوسط التكلفة المرجح للوحدة</span><b>'+fmt2(r2(avg))+' ريال</b></div></div>'+
    block('طريقة الوارد أولًا صادر أولًا FIFO',cogsF,endF)+
    block('طريقة المتوسط المرجح',cogsW,endW)+
    '<p class="src-list" style="margin-top:8px">المعايير الدولية (IAS 2) تجيز FIFO والمتوسط المرجح ولا تجيز LIFO.</p>';
};

/* ---------- v2: التسوية البنكية ---------- */
$('#rcCalc').onclick=()=>{
  const bank=numVal('rcBank'),dep=numVal('rcDep'),chk=numVal('rcChk');
  const book=numVal('rcBook'),coll=numVal('rcColl'),chg=numVal('rcChg');
  const adjB=bank+dep-chk, adjK=book+coll-chg;
  const ok=Math.abs(adjB-adjK)<0.01;
  $('#rcResult').innerHTML=
    '<div class="res-box">'+
    '<div class="res-line"><span>رصيد كشف البنك + إيداعات في الطريق − شيكات لم تصرف</span><b>'+fmt2(adjB)+'</b></div>'+
    '<div class="res-line"><span>رصيد الدفاتر + مقبوضات غير مسجلة − مخصومات غير مسجلة</span><b>'+fmt2(adjK)+'</b></div></div>'+
    '<div class="zk-verdict" style="'+(ok?'color:var(--ok)':'color:var(--bad)')+'">'+
    (ok?'✓ الرصيد المعدل متطابق من الجانبين: '+fmt(adjB):
    '✗ فرق '+fmt2(Math.abs(adjB-adjK))+' ريال — راجع البنود: غالبًا عملية فائتة أو خطأ تسجيل')+'</div>'+
    '<p class="src-list" style="margin-top:8px">سجّل في الدفاتر قيود بنود جانب الدفاتر فقط: الرسوم البنكية والمقبوضات المباشرة.</p>';
};

/* ---------- v2: الرواتب ---------- */
const prGet=()=>{try{return JSON.parse(localStorage.getItem('rafiq_payroll')||'[]')}catch(e){return[]}};
const prSave=r=>localStorage.setItem('rafiq_payroll',JSON.stringify(r));
function prRow(o){
  const gosiBase=Math.min(o.basic+o.hous,45000);
  const emp=+(gosiBase*0.0975).toFixed(2), er=+(gosiBase*0.1175).toFixed(2);
  const ot=+((o.basic/240)*1.5*o.otH).toFixed(2);
  const gross=o.basic+o.hous+o.allow+ot;
  const net=+(gross-emp-o.ded).toFixed(2);
  return {gosiBase,emp,er,ot,gross,net};
}
function renderPr(){
  const rows=prGet();
  $('#prTable').innerHTML=rows.length?
    '<div class="tbl-scroll" style="margin-top:10px"><table class="tbl"><tr><th>الموظف</th><th>الإجمالي</th><th>تأمينات الموظف</th><th>الصافي</th><th></th></tr>'+
    rows.map((o,i)=>{const r=prRow(o);
      return '<tr><td>'+o.name+'<br><span style="font-size:11px;color:var(--ink-dim)">إضافي '+fmt2(r.ot)+'</span></td><td>'+fmt2(r.gross)+'</td><td>'+fmt2(r.emp)+'</td><td><b>'+fmt2(r.net)+'</b></td><td><button class="tb-row-del" data-pr="'+i+'">✕</button></td></tr>';
    }).join('')+
    (()=>{const t=rows.reduce((s,o)=>{const r=prRow(o);s.g+=r.gross;s.n+=r.net;s.emp+=r.emp;s.er+=r.er;return s;},{g:0,n:0,emp:0,er:0});
      return '<tr class="tot"><td>الإجمالي</td><td>'+fmt2(t.g)+'</td><td>'+fmt2(t.emp)+'</td><td>'+fmt2(t.n)+'</td><td></td></tr>'+
      '</table></div><p class="src-list" style="margin-top:6px">تكلفة صاحب العمل الإضافية (تأمينات '+fmt2(t.er)+') تجعل إجمالي تكلفة الرواتب '+fmt2(t.g+t.er)+' ريال.</p>';})()
    :'';
  $$('.tb-row-del[data-pr]').forEach(b=>b.onclick=()=>{const r=prGet();r.splice(+b.dataset.pr,1);prSave(r);renderPr();});
}
$('#prAdd').onclick=()=>{
  const name=$('#prName').value.trim();
  if(!name){$('#prName').focus();return;}
  const r=prGet();
  r.push({name,basic:numVal('prBasic'),hous:numVal('prHous'),allow:numVal('prAllow'),otH:numVal('prOt'),ded:numVal('prDed')});
  prSave(r);
  $('#prName').value='';$('#prBasic').value='';$('#prHous').value='';$('#prAllow').value='';$('#prOt').value='';$('#prDed').value='';
  renderPr();
};
renderPr();

/* ---------- v2: نهاية الخدمة والإجازات ---------- */
$('#esCalc').onclick=()=>{
  const w=numVal('esWage'),y=numVal('esYears'),resign=$('#esReason').value==='resign';
  if(w<=0||y<=0){$('#esResult').innerHTML='<div class="zk-verdict">أدخل الأجر وسنوات الخدمة</div>';return;}
  const months=0.5*Math.min(y,5)+Math.max(0,y-5);
  let eos=months*w, frac=1, note='إنهاء من صاحب العمل: المكافأة كاملة.';
  if(resign){
    if(y<2){frac=0;note='استقالة قبل سنتين: لا تستحق مكافأة (م٨٥).';}
    else if(y<5){frac=1/3;note='استقالة من ٢ إلى ٥ سنوات: ثلث المكافأة.';}
    else if(y<10){frac=2/3;note='استقالة من ٥ إلى ١٠ سنوات: ثلثا المكافأة.';}
    else{frac=1;note='استقالة بعد ١٠ سنوات: المكافأة كاملة.';}
  }
  eos*=frac;
  const days=y>=5?30:21, daily=w/30, leavePay=days*daily;
  $('#esResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>المكافأة الأساسية (نصف شهر × ٥ سنوات + شهر × ما بعدها)</span><b>'+fmt(months*w)+'</b></div>'+
    '<div class="res-line"><span>مكافأة نهاية الخدمة المستحقة</span><b>'+fmt(eos)+'</b></div>'+
    '<div class="res-line"><span>الإجازة السنوية المستحقة</span><b>'+arNum(days)+' يوم</b></div>'+
    '<div class="res-line"><span>بدل الإجازة لسنة كاملة (إن لم تُمنح)</span><b>'+fmt(leavePay)+'</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">'+note+' الكسور من السنة تحسب بنسبتها. إن كان للموظف إجازات غير مستخدمة عن سنوات سابقة تُضاف لبدل الإجازة.</p>';
};

/* ---------- v2: تقويم المواعيد الضريبية ---------- */
const TAXCAL=[
 {id:'vat',t:'إقرار ضريبة القيمة المضافة (ربع سنوي)',d:'آخر يوم من الشهر التالي لنهاية الربع',
  dates:y=>[y+'-01-31',y+'-04-30',y+'-07-31',y+'-10-31']},
 {id:'wht',t:'إقرار ضريبة الاستقطاع (شهري)',d:'خلال أول ١٠ أيام من الشهر التالي للسداد',
  monthly:10},
 {id:'gosi',t:'اشتراكات التأمينات الاجتماعية (شهري)',d:'في اليوم ١٥ من كل شهر',
  monthly:15},
 {id:'zit',t:'إقرار الزكاة / ضريبة الدخل (سنوي)',d:'خلال ١٢٠ يومًا من نهاية السنة المالية (٣٠ أبريل لسنة تنتهي ٣١ ديسمبر)',
  dates:y=>[y+'-04-30']}
];
function tcISO(d){const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
const tcGet=()=>{try{return JSON.parse(localStorage.getItem('rafiq_taxcal')||'{}')}catch(e){return{}}};
const tcSave=o=>localStorage.setItem('rafiq_taxcal',JSON.stringify(o));
function tcNext(item){
  const done=tcGet();
  const now=new Date();now.setHours(0,0,0,0);
  const cands=[];
  if(item.monthly){
    for(let m=-1;m<=12;m++){
      const d=new Date(now.getFullYear(),now.getMonth()+m,item.monthly);
      cands.push(d);
    }
  }else{
    const y=now.getFullYear();
    [y-1,y,y+1].forEach(yy=>item.dates(yy).forEach(s=>cands.push(new Date(s+'T00:00:00'))));
  }
  cands.sort((a,b)=>a-b);
  for(const d of cands){
    const key=item.id+'|'+tcISO(d);
    if(!done[key]&&d>=now)return {date:d,key};
  }
  return null;
}
function taxPending(){
  const over=[],soon=[];
  TAXCAL.forEach(it=>{
    const n=tcNext(it);if(!n)return;
    const dl=daysLeft(tcISO(n.date));
    if(dl<=3)over.push(it.t);else if(dl<=15)soon.push(it.t);
  });
  return {over,soon};
}
function renderTaxCal(){
  const done=tcGet();
  $('#taxCal').innerHTML=TAXCAL.map(it=>{
    const n=tcNext(it);
    if(!n)return '';
    const iso=tcISO(n.date),dl=daysLeft(iso);
    return '<div class="doc-card" style="align-items:center">'+
      '<div class="doc-info"><div class="doc-t">'+it.t+'</div>'+
      '<div class="doc-s">'+it.d+'</div>'+
      '<div class="doc-s">الموعد القادم: '+arNum(iso)+'</div>'+docChip(dl)+'</div>'+
      '<button class="btn ghost" data-tcdone="'+n.key+'" style="white-space:nowrap">تم ✓</button></div>';
  }).join('');
  $$('#taxCal [data-tcdone]').forEach(b=>b.onclick=()=>{
    const o=tcGet();o[b.dataset.tcdone]=true;tcSave(o);
    renderTaxCal();renderDocAlerts();
  });
}
renderTaxCal();

/* ---------- v2: فاتورة ضريبية + QR زاتكا ---------- */
function tlvBase64(parts){
  const enc=new TextEncoder();
  let bytes=[];
  parts.forEach((p,i)=>{
    const b=enc.encode(String(p));
    bytes.push(i+1,b.length,...b);
  });
  return btoa(String.fromCharCode.apply(null,bytes));
}
$('#inMake').onclick=()=>{
  const seller=$('#inSeller').value.trim(),vatno=$('#inVat').value.trim();
  const buyer=$('#inBuyer').value.trim(),desc=$('#inDesc').value.trim();
  const net=numVal('inNet');
  if(!seller||vatno.length!==15||net<=0){
    $('#invOut').innerHTML='<div class="zk-verdict">أدخل اسم البائع ورقمًا ضريبيًا من ١٥ خانة ومبلغًا صحيحًا</div>';return;
  }
  const vat=+(net*0.15).toFixed(2), tot=+(net+vat).toFixed(2);
  const ts=new Date().toISOString().slice(0,19)+'Z';
  const b64=tlvBase64([seller,vatno,ts,tot.toFixed(2),vat.toFixed(2)]);
  const dateStr=new Date().toLocaleDateString('en-GB');
  $('#invOut').innerHTML=
    '<div class="inv-paper" id="invPaper">'+
    '<div class="inv-h">فاتورة ضريبية مبسطة</div>'+
    '<div class="res-line"><span>البائع</span><b>'+seller+'</b></div>'+
    '<div class="res-line"><span>الرقم الضريبي</span><b>'+arNum(vatno)+'</b></div>'+
    '<div class="res-line"><span>التاريخ</span><b>'+arNum(dateStr)+'</b></div>'+
    (buyer?'<div class="res-line"><span>العميل</span><b>'+buyer+'</b></div>':'')+
    '<div class="res-line"><span>البيان</span><b>'+(desc||'—')+'</b></div>'+
    '<div class="res-line"><span>المبلغ قبل الضريبة</span><b>'+fmt2(net)+'</b></div>'+
    '<div class="res-line"><span>ض.ق.م ١٥٪</span><b>'+fmt2(vat)+'</b></div>'+
    '<div class="res-line" style="font-size:16px"><span>الإجمالي شامل الضريبة</span><b>'+fmt2(tot)+' ريال</b></div>'+
    '<div id="invQr" style="margin:10px auto;display:table"></div>'+
    '</div>'+
    '<button class="btn ghost" id="invPrint" style="width:100%;margin-top:8px">🖨 طباعة / حفظ PDF</button>';
  try{
    new QRCode($('#invQr'),{text:b64,width:140,height:140,correctLevel:QRCode.CorrectLevel.M});
  }catch(e){
    $('#invQr').innerHTML='<p class="src-list">تعذر توليد QR</p>';
  }
  $('#invPrint').onclick=()=>{document.body.classList.add('print-inv');window.print();setTimeout(()=>document.body.classList.remove('print-inv'),500);};
};

/* ---------- v2: قيد يومية سريع ---------- */
const jeGet=()=>{try{return JSON.parse(localStorage.getItem('rafiq_journal')||'[]')}catch(e){return[]}};
const jeSave=r=>localStorage.setItem('rafiq_journal',JSON.stringify(r));
const clsOpts=TBCLS.map(c=>'<option value="'+c[0]+'">'+c[1]+'</option>').join('');
$('#jeDrCls').innerHTML=clsOpts;$('#jeCrCls').innerHTML=clsOpts;
$('#jeCrCls').value='rev';
$('#jeDate').value=new Date().toISOString().slice(0,10);
function renderJe(){
  const r=jeGet();
  $('#jePostWrap').style.display=r.length?'':'none';
  $('#jeList').innerHTML=r.length?r.map((j,i)=>
    '<div class="card doc-card" style="display:block">'+
    '<div style="display:flex;justify-content:space-between;align-items:center">'+
    '<div class="doc-t">'+arNum(j.date||'')+(j.note?' — '+j.note:'')+'</div>'+
    '<button class="doc-del" data-je="'+i+'">🗑</button></div>'+
    '<div class="doc-s" style="margin-top:4px">من حـ/ <b>'+j.drName+'</b> ('+fmt2(j.amt)+')</div>'+
    '<div class="doc-s" style="padding-right:18px">إلى حـ/ <b>'+j.crName+'</b> ('+fmt2(j.amt)+')</div>'+
    '</div>').join(''):'';
  $$('#jeList [data-je]').forEach(b=>b.onclick=()=>{
    const r2=jeGet();r2.splice(+b.dataset.je,1);jeSave(r2);renderJe();
  });
}
$('#jeAdd').onclick=()=>{
  const dr=$('#jeDrName').value.trim(),cr=$('#jeCrName').value.trim(),amt=numVal('jeAmt');
  if(!dr||!cr||amt<=0){alert('أدخل الحساب المدين والدائن والمبلغ');return;}
  const r=jeGet();
  r.push({id:Date.now(),date:$('#jeDate').value,drName:dr,crName:cr,drCls:$('#jeDrCls').value,crCls:$('#jeCrCls').value,amt,note:$('#jeNote').value.trim()});
  jeSave(r);
  $('#jeDrName').value='';$('#jeCrName').value='';$('#jeAmt').value='';$('#jeNote').value='';
  renderJe();
};
$('#jePost').onclick=()=>{
  const j=jeGet();if(!j.length)return;
  const r=tbGet();
  j.forEach(e=>{
    r.push({name:e.drName,cls:e.drCls,dr:e.amt,cr:0});
    r.push({name:e.crName,cls:e.crCls,dr:0,cr:e.amt});
  });
  tbSave(r);jeSave([]);
  renderJe();renderTb();
  $('#stmtWrap').style.display='none';
  alert('رُحّلت '+arNum(j.length)+' قيدًا لميزان المراجعة ✓');
};
$('#jeClear').onclick=()=>{if(confirm('مسح كل القيود المسجلة؟')){jeSave([]);renderJe();}};
renderJe();
renderDocAlerts();
