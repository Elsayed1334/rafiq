/*  Accountant — app.js */
/* ---------- Language ---------- */
let LANG=(function(){try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='ar')return q;if(window.__FORCE_LANG)return window.__FORCE_LANG;if(/\/en(\/|$)/.test(location.pathname))return 'en'}catch(e){}return 'ar'})();
const T=(ar,en)=>LANG==='ar'?ar:en;
function langURL(){try{var p=location.pathname,np;if(LANG==='en'){np=/\/en(\/|$)/.test(p)?p:(p.replace(/index\.html$/,'').replace(/\/?$/,'/'))+'en/'}else{np=p.replace(/\/en(\/index\.html)?$/,'')||'/'}history.replaceState(null,'',np+location.search)}catch(e){}}
function applyLang(){
  document.documentElement.lang=LANG;
  document.documentElement.dir=LANG==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach(function(el){
    if(el.hasAttribute('data-attr')){el.setAttribute(el.getAttribute('data-attr'), LANG==='ar'?el.getAttribute('data-ar'):el.getAttribute('data-en'));}
    else{el.textContent=LANG==='ar'?el.getAttribute('data-ar'):el.getAttribute('data-en');}
  });
  var lb=document.getElementById('langBtn'); if(lb) lb.textContent=LANG==='ar'?'EN':'Arabic';
}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const arNum=n=>LANG==='en'?String(n):String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const numVal=id=>{const v=parseFloat($(id.startsWith('#')?id:'#'+id).value);return isNaN(v)?0:v;};

/* Multi-company: the entity's data keys are stored under the active company */
const CO_KEYS=['rafiq_tb','rafiq_journal','rafiq_ledger','rafiq_docs','rafiq_payroll','rafiq_taxcal','rafiq_budget','rafiq_parties','rafiq_inv','rafiq_company','rafiq_assets','rafiq_months','rafiq_audit','rafiq_coa'];
const coActiveId=()=>localStorage.getItem('rafiq_active_co')||'default';
const coKey=k=>(CO_KEYS.indexOf(k)>=0&&coActiveId()!=='default')?'rafiq_co_'+coActiveId()+'__'+k:k;
const LS={getItem:k=>localStorage.getItem(coKey(k)),setItem:(k,v)=>localStorage.setItem(coKey(k),v)};
const fmt=n=>arNum(Math.round(n).toLocaleString('en-US'))+' SAR';
const fmt2=n=>arNum((Math.round(n*100)/100).toLocaleString('en-US'));

/* ---------- Date ---------- */
(function(){
  const days=LANG==='en'?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const d=new Date();
  $('#todayLine').textContent=LANG==='en'
    ? days[d.getDay()]+', '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()
    : days[d.getDay()]+' '+arNum(d.getDate())+'/'+arNum(d.getMonth()+1)+'/'+arNum(d.getFullYear());
})();

/* ---------- Navigation ---------- */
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

/* ---------- Guides ---------- */
const GUIDES=[
{
t:'Tax and zakat returns, step by step',
body:[
['h','VAT (15%)'],
['p','An indirect tax charged on most goods and services in Saudi Arabia at 15%. The business pays ZATCA the net difference between output tax (on your sales) and input tax (on your purchases).'],
['h','Registration'],
['li','Mandatory once annual revenue passes SAR 375,000, optional from SAR 187,500.'],
['li','Register on the ZATCA site, zatca.gov.sa, with the business account. You are issued a 15-digit tax number that appears on every invoice.'],
['h','Steps to file the VAT return'],
['li','Sign in to the ZATCA portal, then e-services, then obligations, then VAT returns.'],
['li','Choose the period: quarterly for businesses with revenue up to SAR 40 million, monthly above that.'],
['li','Fill in sales: standard-rated at 15%, zero-rated (such as exports) and exempt (such as residential rent and some financial services).'],
['li','Fill in deductible purchases with the same split, and be careful: purchases relating to an exempt activity are not deductible.'],
['li','Check the net tax calculated automatically and agree it to your books (the VAT payable account in the ledger).'],
['li','Approve and submit the return, then pay through a SADAD invoice (Mada or bank transfer) before the end of the month following the period end.'],
['h','Income tax'],
['p','Applies to non-Saudi shares in mixed companies and to foreign companies at 20% of the tax-adjusted net profit.'],
['li','An annual return within 120 days of the financial year end, with audited financial statements.'],
['li','Payment is due with the return, and large businesses pay advance instalments during the year.'],
['li','Expenses not accepted for tax (fines, personal expenses, unsupported provisions) are added back to accounting profit to reach taxable profit.'],
['h','Zakat'],
['p','On Saudi and Gulf businesses at 2.5% of the zakat base: equity at the start of the year plus adjusted net profit, less fixed assets and the like (a simple approximation: what finances fixed assets is not subject to zakat).'],
['li','A zakat return within 120 days of the end of the zakat year, with the financial statements attached.'],
['li','Non-zakat expenses are deducted from the base and additions are adjusted according to the regulations.'],
['h','Withholding tax'],
['p','Withheld from payments to non-residents and paid on their behalf: royalties 15%, technical and consultancy fees 5%, administrative fees 20%, rent, interest and dividends 5% (the common rates).'],
['li','A monthly return within the first 10 days of the month following the month of payment.'],
['h','Penalties to avoid'],
['li','Late filing: 5% to 25% of the tax due, depending on how late.'],
['li','Late payment: 5% for each month or part of a month.'],
['li','Failing to keep records or submitting incorrect data: heavier penalties.'],
['n','Practical tips: agree the return to the ledger before submitting, record the tax payable entry immediately, and keep records and invoices for at least six years. Check the ZATCA regulations for details that change.']
]
},
{
t:'Dealing with suppliers and customers',
body:[
['h','Customers (receivables)'],
['li','Open a credit file for each customer: commercial registration, tax number, credit limit and an agreed payment period in writing.'],
['li','Issue the invoice on delivery and check it is a compliant e-invoice: tax number, QR code for simplified invoices, date, description and 15% tax.'],
['li','Review the ageing report weekly (current / 30 / 60 / 90+ days) and assign a follow-up owner for each band.'],
['li','Send a monthly statement to every customer and ask them to sign it off as agreed. It documents the balance and surfaces differences early.'],
['li','Escalate collection in stages: a friendly reminder, then a demand letter, then stopping supply, then formal action.'],
['li','Build a provision for doubtful debts by ageing (for example 50% past 180 days and 100% past one year), and under IFRS 9 on an expected-loss basis.'],
['h','Suppliers (payables)'],
['li','Verify the tax number and commercial registration before the first deal, and keep copies in the supplier file.'],
['li','Sign a written purchase order stating quantities, prices, delivery and payment terms.'],
['li','Apply three-way matching before approval: purchase order, goods received note and supplier invoice. Never record an invoice without a receipt.'],
['li','Schedule payments by priority and cash flow, and take early-payment discounts when they beat the cost of cash.'],
['li','Reconcile balances with major suppliers at least every three months, and document and analyse any differences.'],
['li','Do not delay agreed payments without an agreement. Your credit standing with suppliers is capital.'],
['h','Ready-made letters'],
['li','Demand letter: invoice number, date and amount, how late it is, a request to pay within a set period, and the transfer details.'],
['li','Balance confirmation letter: your balance with us at this date is this amount. Please sign to confirm it or list the differences within a week.'],
['n','The golden rule: what is not documented did not happen. Every agreement, discount or settlement must be written and signed.']
]
},
{
t:'What a cost accountant needs',
body:[
['h','Cost elements'],
['li','Direct materials: they go into the product and can be traced to it (fabric in a clothing factory).'],
['li','Direct labour: the wages of the people who actually make the product.'],
['li','Indirect manufacturing costs: factory rent, machine depreciation, supervisors\' wages, electricity.'],
['h','Cost behaviour'],
['li','Fixed: they do not change with output volume in the relevant range (rent).'],
['li','Variable: they change in step with production (raw materials).'],
['li','Mixed: part fixed and part variable (an electricity bill with a standing charge plus consumption).'],
['h','Absorbing indirect costs'],
['p','Predetermined overhead rate = total estimated indirect costs divided by the absorption base (direct labour hours or machine hours). Charge each production order its share: the rate times the base it used.'],
['li','At period end compare absorbed overhead with actual: the over- or under-absorption is closed to cost of sales or apportioned.'],
['h','Break-even and contribution margin'],
['li','Contribution per unit = selling price minus variable cost per unit.'],
['li','Break-even (units) = fixed costs divided by contribution per unit.'],
['li','Margin of safety = actual sales minus break-even sales. The wider it is, the safer the position.'],
['h','Budgets and variances'],
['li','Material price variance = (actual price minus standard price) times quantity purchased.'],
['li','Material usage variance = (actual quantity minus standard quantity) times standard price.'],
['li','The labour rate and efficiency variances follow the same logic. Variances are not verdicts, they are questions that need answers.'],
['h','Pricing'],
['li','Cost plus margin: price = full cost times (1 + the margin percentage).'],
['li','For special decisions (an extra order at a lower price) compare against variable cost only, and only if you have spare capacity.'],
['n','Always tie the cost sheets back to the statements: total cost of finished production goes to inventory, and what is sold appears in cost of sales in the income statement.']
]
},
{
t:'Revenue recognised over time — IFRS 15',
body:[
['h','The five-step model'],
['li','1) Identify the contract with the customer: a binding agreement with clear rights, obligations and payment terms.'],
['li','2) Identify the performance obligations: what you actually promised to deliver (a building, a system build, an annual service).'],
['li','3) Determine the transaction price: the expected consideration, allowing for variable consideration and discounts.'],
['li','4) Allocate the price to the performance obligations in proportion to standalone selling prices.'],
['li','5) Recognise revenue when, or as, each obligation is satisfied.'],
['h','When is revenue recognised over time?'],
['li','The customer receives and consumes the benefit as you perform (monthly maintenance services).'],
['li','Your performance creates or enhances an asset the customer controls while it is being built (a building on the customer\'s land).'],
['li','The asset has no alternative use to you and you have an enforceable right to payment for performance to date.'],
['p','If none of the conditions is met, revenue is recognised at a point in time when control transfers.'],
['h','Measuring progress'],
['li','Input method (common in contracting): percentage complete = cost incurred to date divided by total estimated cost.'],
['li','Revenue to date = percentage complete times the contract value, and revenue for the period = that cumulative figure minus what was recognised before.'],
['li','Update the estimates each period; a change in estimate is handled prospectively, not retrospectively.'],
['h','Contract assets and liabilities'],
['li','If revenue recognised exceeds amounts billed, you have a contract asset (work done but not yet billed).'],
['li','If billing exceeds revenue recognised, you have a contract liability (billed or paid before the work was done).'],
['n','Example: a SAR 1 million contract with an estimated cost of 800,000, and 300,000 spent so far, gives 37.5% complete and SAR 375,000 revenue to date. Try the percentage-of-completion calculator in the Calculators tab.']
]
},
{
t:'Bank reconciliation step by step',
body:[
['p','Bank reconciliation is a regular (usually monthly) agreement between the bank statement balance and the cash balance in your books, explaining the differences and recording the ones that belong in your books.'],
['h','Why do the two balances differ?'],
['li','Timing items: transactions you recorded that the bank has not yet processed, or the other way round. These are the most common.'],
['li','Errors: amounts recorded wrongly in the books or by the bank.'],
['h','The steps'],
['li','1) Get the statement for the month and note its closing balance.'],
['li','2) Match every transaction on the statement to your books and tick off the matches.'],
['li','3) Collect the bank-side items: add deposits in transit you recorded that are not on the statement, and deduct cheques issued that the payee has not cashed.'],
['li','4) Collect the book-side items: add what the bank collected that you did not record (direct collections, interest), and deduct what the bank charged that you did not record (fees, returned cheques, wrong deductions).'],
['li','5) Work out: bank balance plus deposits in transit minus uncashed cheques = adjusted balance.'],
['li','6) And work out: book balance plus unrecorded bank receipts minus unrecorded bank charges = adjusted balance.'],
['li','7) The two adjusted balances must agree exactly; any difference means a missed item or an error to hunt down.'],
['h','Correcting entries'],
['li','Record only the book-side items in your books: bank charges (Dr bank charges, Cr cash) and direct receipts (Dr cash, Cr receivables for example).'],
['li','Bank-side items (deposits in transit and uncashed cheques) need no entries; they appear on the next statement by themselves.'],
['n','Try the bank reconciliation calculator in the Calculators tab: enter the items and watch the adjusted balance agree from both sides.']
]
},
{
t:'Journal entry format and ready examples',
body:[
['h','The journal entry format'],
['p','An entry is the double recording of every transaction: a debit and a credit for the same amount, so total debits never differ from total credits.'],
['li','Date: the date the transaction happened.'],
['li','Debit: write "Dr account name" with the amount in the debit column.'],
['li','Credit: write "Cr account name" with the amount in the credit column, indented slightly.'],
['li','Narration: a short explanation and the document number (invoice, receipt).'],
['li','A compound entry has more than one account on one side (a sale with tax is one debit and two credits), and both sides still total the same.'],
['h','Debit and credit rules in short'],
['li','Assets and expenses: increased by debit, reduced by credit.'],
['li','Liabilities, equity and revenue: increased by credit, reduced by debit.'],
['h','Ready examples for the common transactions'],
['li','Cash sale with 15% tax: Dr cash (115), Cr sales (100), Cr VAT payable (15).'],
['li','Credit sale: Dr receivables, Cr sales, Cr VAT payable.'],
['li','Credit purchase of goods with tax: Dr purchases, Dr input VAT, Cr suppliers.'],
['li','Paying a supplier: Dr suppliers, Cr cash.'],
['li','Collecting from a customer: Dr cash, Cr receivables.'],
['li','Payroll accrual: Dr salaries expense (gross), Cr social insurance payable (employee share), Cr salaries payable (net).'],
['li','Paying salaries: Dr salaries payable, Cr cash.'],
['li','Annual depreciation: Dr depreciation expense, Cr accumulated depreciation.'],
['li','Paying VAT to the authority: Dr VAT payable, Cr input VAT (the offset), Cr cash (the net due).'],
['li','Recognising an IFRS 16 lease: Dr right-of-use asset, Cr lease liability (at the present value of the payments).'],
['li','A lease payment: Dr lease liability, Dr lease interest expense, Cr cash, then depreciate the right-of-use asset each period.'],
['li','Revenue by percentage of completion: Dr contract asset (or receivables when billed), Cr contract revenue; contract costs: Dr contract cost, Cr inventory or cash.'],
['li','End-of-service provision: Dr end-of-service expense, Cr end-of-service provision (each year for the cumulative amount due).'],
['li','Correcting an error: reverse the wrong entry and post the right one, or post the difference if the accounts are right and only the amount is wrong.'],
['n','Use Quick journal entry in the Trial balance tab: record the entry and post it to the trial balance with one button.']
]
},
{
t:'E-invoicing (ZATCA) — the generation and integration phases',
body:[
['p','E-invoicing (Fatoora) is mandatory for everyone registered for VAT, and means issuing and storing invoices electronically with a compliant technical solution. No handwritten and no scanned invoices.'],
['h','Phase one: generation (started 4 December 2021)'],
['li','Issue every tax and simplified invoice and its credit or debit note electronically through a compliant system.'],
['li','A tax invoice includes the business name and tax number, the date, a description of the goods or services, the amounts and tax rate, and the customer\'s tax number for tax invoices.'],
['li','A QR code is mandatory on the simplified invoice (and on the tax invoice once integrated). It carries the seller name, tax number, time, total and tax, which is what the invoicing section of this app generates.'],
['li','Invoices may not be deleted or edited after issue; corrections go through a credit or debit note linked to the original invoice.'],
['li','You may not use a system that allows changing the sequence, unauthorised access, or more than one invoice sequence.'],
['h','Phase two: integration (started January 2023 in waves)'],
['li','Connect your invoicing system to the Fatoora platform through an API according to your business\'s wave. ZATCA notifies each business at least six months before its date.'],
['li','Tax invoices are sent to the platform and cleared before being shared with the customer, and come back stamped with an electronic signature.'],
['li','Simplified invoices are issued to the customer immediately and then reported to the platform within 24 hours.'],
['li','Technical requirements: a unique UUID, a cryptographic stamp and digital certificate, a timestamp, a sequential invoice counter, and each invoice linked to the previous one (hash chaining).'],
['li','Register on the ZATCA portal, obtain the compliance certificate for your device or solution, and use a solution listed among the compliant providers.'],
['h','In practice'],
['li','For small businesses there are many compliant cloud invoicing apps at low prices. Check that they support the integration phase, not only generation.'],
['li','Keep invoices electronically for the whole legal retention period, and do not treat hand-made Excel files as invoices.'],
['n','The invoice in this app (the invoicing section under Calculators) generates a simplified invoice with a compliant QR code. It is for quick help and does not replace a system integrated with Fatoora in the integration phase.']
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

/* ---------- Calculators ---------- */
$$('.calc-card').forEach(c=>c.onclick=()=>{
  $('#calcsListWrap').style.display='none';
  $$('.calc-view').forEach(v=>v.style.display='none');
  $('#calc-'+c.dataset.c).style.display='';
});
$$('.calc-back').forEach(b=>b.onclick=()=>{
  $$('.calc-view').forEach(v=>v.style.display='none');
  $('#calcsListWrap').style.display='';
});

/* Interest */
let intType='simple';
$$('#calc-interest .seg-b').forEach(b=>b.onclick=()=>{
  intType=b.dataset.t;
  $$('#calc-interest .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#inMRow').style.display=intType==='compound'?'':'none';
});
$('#inCalc').onclick=()=>{
  const P=numVal('inP'),r=numVal('inR')/100,t=numVal('inT');
  if(P<=0||r<=0||t<=0){$('#inResult').innerHTML='<div class="zk-verdict">Enter the principal, the rate and the term</div>';return;}
  let html='';
  if(intType==='simple'){
    const I=P*r*t;
    html='<div class="res-box"><div class="res-line"><span>Simple interest</span><b>'+fmt(I)+'</b></div>'+
      '<div class="res-line"><span>Total after '+arNum(t)+' years</span><b>'+fmt(P+I)+'</b></div></div>';
  }else{
    const m=+$('#inM').value;
    const A=P*Math.pow(1+r/m,m*t);
    html='<div class="res-box"><div class="res-line"><span>Future value (compounded '+arNum(m)+' times a year)</span><b>'+fmt(A)+'</b></div>'+
      '<div class="res-line"><span>Total compound interest</span><b>'+fmt(A-P)+'</b></div>'+
      '<div class="res-line"><span>Effective annual rate</span><b>'+arNum(((Math.pow(1+r/m,m)-1)*100).toFixed(2))+'%</b></div></div>';
  }
  $('#inResult').innerHTML=html;
};

/* Time value of money */
$('#tvCalc').onclick=()=>{
  const r=numVal('tvR')/100,n=numVal('tvN'),A=numVal('tvA');
  if(r<=0||n<=0){$('#tvResult').innerHTML='<div class="zk-verdict">Enter the rate and the number of periods</div>';return;}
  const fv=Math.pow(1+r,n), pv=1/fv, fva=(fv-1)/r, pva=(1-pv)/r;
  const row=(l,f,a)=>'<div class="res-line"><span>'+l+'</span><b>'+arNum(f.toFixed(4))+(A>0?' — '+fmt(f*A):'')+'</b></div>';
  $('#tvResult').innerHTML='<div class="res-box">'+
    row('Future value factor of a single amount (1+r)^n',fv)+
    row('Present value factor of a single amount 1/(1+r)^n',pv)+
    row('Future value factor of an annuity (FVA)',fva)+
    row('Present value factor of an annuity (PVA)',pva)+
    '</div>'+(A>0?'<p class="src-list" style="margin-top:8px">The riyal values are based on an amount of '+fmt(A)+' per payment (or the single amount for the first two factors).</p>':'');
};

/* IFRS 16 leases */
$('#lsCalc').onclick=()=>{
  const pmt=numVal('lsPmt'),n=numVal('lsN'),freq=+$('#lsFreq').value,ra=numVal('lsR')/100,idc=numVal('lsIdc');
  if(pmt<=0||n<=0||ra<=0){$('#lsResult').innerHTML='<div class="zk-verdict">Enter the payment, how many, and the rate</div>';return;}
  if(n>360){$('#lsResult').innerHTML='<div class="zk-verdict">Maximum 360 periods to show the full schedule</div>';return;}
  const r=ra/freq;
  const pv=pmt*(1-Math.pow(1+r,-n))/r;
  const rou=pv+idc;
  const dep=rou/n;
  let bal=pv,nbv=rou,rows='';
  for(let i=1;i<=n;i++){
    const intr=bal*r, princ=pmt-intr; bal-=princ; nbv-=dep;
    rows+='<tr><td>'+arNum(i)+'</td><td>'+fmt2(pmt)+'</td><td>'+fmt2(intr)+'</td><td>'+fmt2(princ)+'</td><td>'+fmt2(Math.max(bal,0))+'</td><td>'+fmt2(dep)+'</td><td>'+fmt2(Math.max(nbv,0))+'</td></tr>';
  }
  const fullInt=pmt*n-pv;
  $('#lsResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>Present value = the initial liability</span><b>'+fmt(pv)+'</b></div>'+
    '<div class="res-line"><span>Right-of-use asset (present value plus direct costs)</span><b>'+fmt(rou)+'</b></div>'+
    '<div class="res-line"><span>Depreciation of the right-of-use asset each period</span><b>'+fmt(dep)+'</b></div>'+
    '<div class="res-line"><span>Total lease interest over the full term</span><b>'+fmt(fullInt)+'</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">Initial entry:<br>Dr right-of-use asset '+fmt2(rou)+'<br>Cr lease liability '+fmt2(pv)+(idc>0?'<br>Cr cash (direct costs) '+fmt2(idc):'')+'</p>'+
    '<p class="src-list" style="margin-top:6px">Entry each period:<br>Dr/ Lease interest expense (interest column)<br>Dr/ Lease liability (principal column)<br>Cr/ Cash (the payment)<br>and Dr/ Depreciation of the right-of-use asset to Cr/ Accumulated depreciation of the right-of-use asset for '+fmt2(dep)+'</p>'+
    '<div class="tbl-scroll" style="max-height:420px;overflow-y:auto"><table class="tbl"><tr><th>Period</th><th>Payment</th><th>Interest</th><th>Principal</th><th>Liability balance</th><th>Asset depreciation</th><th>Net asset</th></tr>'+rows+'</table></div>';
};

/* Notes */
$('#bdCalc').onclick=()=>{
  const F=numVal('bdFace'),c=numVal('bdC')/100,y=numVal('bdY')/100,n=numVal('bdN'),m=+$('#bdM').value;
  if(F<=0||c<=0||y<=0||n<=0){$('#bdResult').innerHTML='<div class="zk-verdict">Fill in every field</div>';return;}
  const per=n*m, cp=F*c/m, r=y/m;
  const pvC=cp*(1-Math.pow(1+r,-per))/r, pvF=F*Math.pow(1+r,-per);
  const price=pvC+pvF, diff=price-F;
  const kind=diff>0.005?'At a premium (price above face value)':diff<-0.005?'At a discount (price below face value)':'At par with face value';
  let bal=price,rows='';
  const show=Math.min(per,10);
  for(let i=1;i<=show;i++){
    const ie=bal*r, amort=cp-ie; bal-=amort;
    rows+='<tr><td>'+arNum(i)+'</td><td>'+fmt2(cp)+'</td><td>'+fmt2(ie)+'</td><td>'+fmt2(amort)+'</td><td>'+fmt2(Math.max(bal,0))+'</td></tr>';
  }
  $('#bdResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>Bond price (present value)</span><b>'+fmt(price)+'</b></div>'+
    '<div class="res-line"><span>Issue</span><b>'+kind+'</b></div>'+
    '<div class="res-line"><span>'+(diff>=0?'Premium':'Discount')+'</span><b>'+fmt(Math.abs(diff))+'</b></div></div>'+
    '<div class="tbl-scroll"><table class="tbl"><tr><th>Period</th><th>Coupon</th><th>Effective interest</th><th>Amortisation</th><th>Carrying amount</th></tr>'+rows+'</table></div>'+
    (per>show?'<p class="src-list" style="margin-top:6px">Showing the first '+arNum(show)+' periods of '+arNum(per)+'.</p>':'');
};

/* Percentage of completion — IFRS 15 */
$('#pcCalc').onclick=()=>{
  const C=numVal('pcContract'),E=numVal('pcEstCost'),TD=numVal('pcCostTd'),PR=numVal('pcPrevRev'),B=numVal('pcBilled');
  if(C<=0||E<=0){$('#pcResult').innerHTML='<div class="zk-verdict">Enter the contract value and the estimated cost</div>';return;}
  const pct=Math.min(TD/E,1), cumRev=C*pct, rev=cumRev-PR, cumProfit=cumRev-TD, expProfit=C-E;
  let pos='';
  if(B>cumRev)pos='Contract liability (you billed more than you did) of '+fmt(B-cumRev);
  else if(B<cumRev)pos='Contract asset (you did the work but have not billed) of '+fmt(cumRev-B);
  else pos='Revenue recognised equals the amount billed, so there is no contract asset or liability';
  $('#pcResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>Percentage complete (cost to date divided by the estimate)</span><b>'+arNum((pct*100).toFixed(1))+'%</b></div>'+
    '<div class="res-line"><span>Revenue to date</span><b>'+fmt(cumRev)+'</b></div>'+
    '<div class="res-line"><span>Revenue for the current period</span><b>'+fmt(rev)+'</b></div>'+
    '<div class="res-line"><span>Profit to date</span><b>'+fmt(cumProfit)+'</b></div>'+
    '<div class="res-line"><span>Expected profit for the whole contract</span><b>'+fmt(expProfit)+'</b></div>'+
    '<div class="res-line"><span>Contract position</span><b>'+pos+'</b></div></div>';
};

/* ---------- Trial balance ---------- */
const TBCLS=[
['cash','Cash and cash equivalents','d'],['ar','Receivables','d'],['inv','Inventory','d'],
['prepaid','Prepaid expenses and other current assets','d'],['fa','Fixed assets (at cost)','d'],
['accdep','Accumulated depreciation (credit)','c'],['ap','Payables','c'],
['accrued','Accrued expenses and other current liabilities','c'],['loan','Long-term loans and liabilities','c'],
['capital','Capital','c'],['retained','Retained earnings','c'],['draw','Drawings (debit)','d'],
['rev','Revenue','c'],['cogs','Cost of sales','d'],['exp','Operating expenses','d'],
['otherrev','Other income','c'],['otherexp','Other expenses','d']
];
$('#tbCls').innerHTML=TBCLS.map((c,i)=>'<option value="'+c[0]+'">'+c[1]+'</option>').join('');

const tbGet=()=>{try{return JSON.parse(LS.getItem('rafiq_tb')||'[]')}catch(e){return[]}};
const tbSave=r=>LS.setItem('rafiq_tb',JSON.stringify(r));

function renderTb(){
  const rows=tbGet();
  $('#tbTableCard').style.display=rows.length?'':'none';
  let dr=0,cr=0;
  $('#tbTable').innerHTML='<div class="tbl-scroll"><table class="tbl"><tr><th>Account</th><th>Classification</th><th>Debit</th><th>Credit</th><th></th></tr>'+
    rows.map((r,i)=>{
      dr+=+r.dr;cr+=+r.cr;
      const cls=TBCLS.find(c=>c[0]===r.cls);
      return '<tr><td>'+r.name+'</td><td>'+(cls?cls[1]:r.cls)+'</td><td>'+fmt2(r.dr)+'</td><td>'+fmt2(r.cr)+
        '</td><td><button class="tb-row-del" data-i="'+i+'">✕</button></td></tr>';
    }).join('')+'</table></div>';
  const diff=Math.round((dr-cr)*100)/100;
  $('#tbTotals').innerHTML='Total debit: <b>'+fmt(dr)+'</b> — total credit: <b>'+fmt(cr)+'</b><br>'+
    (Math.abs(diff)<0.01?'<span style="color:var(--ok)">The trial balance is in balance ✓</span>':'<span style="color:var(--bad)">Out of balance by '+fmt(Math.abs(diff))+' — check the entries</span>');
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
$('#tbClear').onclick=()=>{if(confirm('Clear all the trial balance accounts?')){tbSave([]);renderTb();$('#stmtWrap').style.display='none';}};
$('#tbSample').onclick=()=>{
  tbSave([
    {name:'Cash on hand and at bank',cls:'cash',dr:120000,cr:0},
    {name:'Customers',cls:'ar',dr:85000,cr:0},
    {name:'Inventory',cls:'inv',dr:60000,cr:0},
    {name:'Furniture and equipment',cls:'fa',dr:90000,cr:0},
    {name:'Accumulated depreciation on furniture and equipment',cls:'accdep',dr:0,cr:20000},
    {name:'Suppliers',cls:'ap',dr:0,cr:45000},
    {name:'Salaries payable',cls:'accrued',dr:0,cr:12000},
    {name:'Long-term bank loan',cls:'loan',dr:0,cr:80000},
    {name:'Capital',cls:'capital',dr:0,cr:126000},
    {name:'Personal drawings',cls:'draw',dr:15000,cr:0},
    {name:'Operating revenue',cls:'rev',dr:0,cr:380000},
    {name:'Cost of sales',cls:'cogs',dr:210000,cr:0},
    {name:'Salaries and wages',cls:'exp',dr:60000,cr:0},
    {name:'Rent and general expenses',cls:'exp',dr:25000,cr:0},
    {name:'Other income',cls:'otherrev',dr:0,cr:2000}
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
  const oci=numVal('cfOci')||0;
  return '<table class="tbl"><tr><th>Income statement for the period</th><th>SAR</th></tr>'+
    '<tr><td>Revenue</td><td>'+fmt2(s.rev)+'</td></tr>'+
    '<tr><td>(−) Cost of sales</td><td>'+fmt2(a.cogs)+'</td></tr>'+
    '<tr class="tot"><td>Gross profit</td><td>'+fmt2(gp)+'</td></tr>'+
    '<tr><td>(−) Operating expenses</td><td>'+fmt2(a.exp)+'</td></tr>'+
    '<tr><td>(−) Other expenses</td><td>'+fmt2(a.otherexp)+'</td></tr>'+
    '<tr class="tot"><td>Net '+(s.ni>=0?'income':'loss')+'</td><td>'+fmt2(Math.abs(s.ni))+'</td></tr>'+
    (oci?'<tr><td>Other comprehensive income items</td><td>'+fmt2(oci)+'</td></tr>'+
    '<tr class="tot"><td>Total comprehensive income</td><td>'+fmt2(s.ni+oci)+'</td></tr>':'')+'</table>';
}
function stmtBs(s){
  const a=s.a;
  const diff=Math.round((s.assets-s.liabEq)*100)/100;
  return '<table class="tbl"><tr><th>Statement of financial position</th><th>SAR</th></tr>'+
    '<tr><td>Current assets: cash '+fmt2(a.cash)+' + receivables '+fmt2(a.ar)+' + inventory '+fmt2(a.inv)+' + prepaid '+fmt2(a.prepaid)+'</td><td>'+fmt2(s.ca)+'</td></tr>'+
    '<tr><td>Fixed assets net (cost '+fmt2(a.fa)+' minus accumulated depreciation '+fmt2(a.accdep)+')</td><td>'+fmt2(s.nca)+'</td></tr>'+
    '<tr class="tot"><td>Total assets</td><td>'+fmt2(s.assets)+'</td></tr>'+
    '<tr><td>Current liabilities: payables '+fmt2(a.ap)+' + accruals '+fmt2(a.accrued)+'</td><td>'+fmt2(s.cl)+'</td></tr>'+
    '<tr><td>Long-term liabilities: loans</td><td>'+fmt2(s.ltl)+'</td></tr>'+
    '<tr><td>Equity (see the next statement)</td><td>'+fmt2(s.eq)+'</td></tr>'+
    '<tr class="tot"><td>Total liabilities and equity</td><td>'+fmt2(s.liabEq)+'</td></tr></table>'+
    (Math.abs(diff)<0.01?'<p class="src-list" style="color:var(--ok);margin-top:8px">The statement of financial position balances ✓</p>':
    '<p class="src-list" style="color:var(--bad);margin-top:8px">Difference '+fmt2(Math.abs(diff))+' — usually an account with the wrong classification, or a trial balance out of balance.</p>');
}
function stmtEq(s){
  const a=s.a;
  const open=a.capital+a.retained;
  return '<table class="tbl"><tr><th>Statement of changes in equity</th><th>SAR</th></tr>'+
    '<tr><td>Capital and retained earnings (as in the trial balance)</td><td>'+fmt2(open)+'</td></tr>'+
    '<tr><td>(+) Net '+(s.ni>=0?'income':'loss')+' for the period</td><td>'+fmt2(s.ni)+'</td></tr>'+
    '<tr><td>(−) Drawings</td><td>'+fmt2(a.draw)+'</td></tr>'+
    '<tr class="tot"><td>Equity at the end</td><td>'+fmt2(s.eq)+'</td></tr></table>'+
    '<p class="src-list" style="margin-top:8px">If capital was increased during the period, include it in the capital account you entered, or disclose it in a note.</p>';
}
function stmtCf(s){
  const c=cfState,a=s.a;
  const op=s.ni+c.dep-c.dAr-c.dInv+c.dAp;
  const invAct=-c.capex;
  const fin=c.loan+c.capAdd-a.draw;
  const net=op+invAct+fin;
  const end=c.open+net;
  const cashDiff=Math.round((end-a.cash)*100)/100;
  return '<table class="tbl"><tr><th>Simplified cash flow statement (indirect)</th><th>SAR</th></tr>'+
    '<tr><td>Net income plus depreciation ('+fmt2(s.ni)+' + '+fmt2(c.dep)+')</td><td>'+fmt2(s.ni+c.dep)+'</td></tr>'+
    '<tr><td>Movement in working capital (receivables, inventory, payables)</td><td>'+fmt2(-c.dAr-c.dInv+c.dAp)+'</td></tr>'+
    '<tr class="tot"><td>Cash flow from operating activities</td><td>'+fmt2(op)+'</td></tr>'+
    '<tr><td>(−) Purchase of fixed assets</td><td>'+fmt2(invAct)+'</td></tr>'+
    '<tr class="tot"><td>Cash flow from investing activities</td><td>'+fmt2(invAct)+'</td></tr>'+
    '<tr><td>Loans plus capital paid in minus drawings</td><td>'+fmt2(fin)+'</td></tr>'+
    '<tr class="tot"><td>Cash flow from financing activities</td><td>'+fmt2(fin)+'</td></tr>'+
    '<tr><td>Net movement in cash</td><td>'+fmt2(net)+'</td></tr>'+
    '<tr><td>(+) Cash at the start</td><td>'+fmt2(c.open)+'</td></tr>'+
    '<tr class="tot"><td>Cash at the end</td><td>'+fmt2(end)+'</td></tr></table>'+
    (Math.abs(cashDiff)<0.01?'<p class="src-list" style="color:var(--ok);margin-top:8px">Agrees to the cash in the statement of financial position ✓</p>':
    '<p class="src-list" style="margin-top:8px;color:var(--warn)">Cash in the statement '+fmt2(a.cash)+' against the calculated '+fmt2(end)+' — adjust the non-operating movements to agree.</p>');
}
let curStmt='is';
function renderStmt(){
  if(!tbGet().length)return;
  const s=buildStmts();
  $('#stmtWrap').style.display='';
  $$('#stmtTabs .mk-tab').forEach(t=>t.classList.toggle('active',t.dataset.s===curStmt));
  $('#stmtBody').innerHTML=curStmt==='is'?stmtIs(s):curStmt==='bs'?stmtBs(s):curStmt==='eq'?stmtEq(s):curStmt==='an'?stmtAn(s):curStmt==='bg'?stmtBg(s):stmtCf(s);
}
$('#tbMake').onclick=()=>{renderStmt();$('#stmtWrap').scrollIntoView({behavior:'smooth'});};
$$('#stmtTabs .mk-tab').forEach(t=>t.onclick=()=>{curStmt=t.dataset.s;renderStmt();});
$('#cfApply').onclick=()=>{
  cfState={open:numVal('cfOpenCash'),dep:numVal('cfDep'),dAr:numVal('cfDAr'),dInv:numVal('cfDInv'),
    dAp:numVal('cfDAp'),capex:numVal('cfCapex'),loan:numVal('cfLoan'),capAdd:numVal('cfCapAdd')};
  curStmt='cf';renderStmt();
};
renderTb();

/* ---------- Documents ---------- */
const DCTYPES={iqama:['🪪','Iqama'],cr:['📋','Commercial registration'],license:['🏪','Municipal or commercial licence'],
  pro:['🎓','Professional licence'],med:['🩺','Medical insurance'],gosi:['🛡️','Social insurance'],
  zatca:['🧾','Zakat or tax certificate'],passport:['🛂','Passport'],other:['📄','Other']};
const dcGet=()=>{try{return JSON.parse(LS.getItem('rafiq_docs')||'[]')}catch(e){return[]}};
const dcSave=r=>LS.setItem('rafiq_docs',JSON.stringify(r));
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
  if(!name||!exp){alert('Enter at least the name and the expiry date');return;}
  const r=dcGet();
  r.push({id:Date.now(),type,name,num,exp,note,img:dcImgData});
  try{dcSave(r);}catch(e){alert('Storage is full. Delete some of the photos');return;}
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
  if(dl<0)return '<span class="doc-chip bad">Expired '+arNum(-dl)+' days left</span>';
  if(dl<=7)return '<span class="doc-chip bad">Expires in '+arNum(dl)+' days!</span>';
  if(dl<=30)return '<span class="doc-chip warn">'+arNum(dl)+' days left</span>';
  return '<span class="doc-chip ok">'+arNum(dl)+' days left</span>';
}
function renderDocs(){
  const r=dcGet().slice().sort((a,b)=>a.exp<b.exp?-1:1);
  $('#docList').innerHTML=r.length?r.map(d=>{
    const tp=DCTYPES[d.type]||DCTYPES.other,dl=daysLeft(d.exp);
    return '<div class="card doc-card">'+
      (d.img?'<img class="doc-thumb" src="'+d.img+'" data-img="'+d.id+'">':'<div class="doc-thumb-ph">'+tp[0]+'</div>')+
      '<div class="doc-info"><div class="doc-t">'+tp[1]+' — '+d.name+'</div>'+
      '<div class="doc-s">'+(d.num?'Number: '+arNum(d.num)+' • ':'')+'Expires: '+arNum(d.exp)+'</div>'+
      (d.note?'<div class="doc-s">'+d.note+'</div>':'')+docChip(dl)+'</div>'+
      '<button class="doc-del" data-del="'+d.id+'">🗑</button></div>';
  }).join(''):'<div class="card"><p class="src-list">No documents yet. Add the first one above.</p></div>';
  $$('.doc-del').forEach(b=>b.onclick=()=>{
    if(confirm('Delete this document?')){dcSave(dcGet().filter(x=>x.id!==+b.dataset.del));renderDocs();}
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
  let tsk={over:[],soon:[]};
  try{tsk=typeof taskPending==='function'?taskPending():tsk;}catch(e){}
  const n=exp.length+gone.length+tax.over.length+tax.soon.length+tsk.over.length+tsk.soon.length;
  const badge=$('#docBadge');
  badge.style.display=n?'':'none';badge.textContent=arNum(n);
  const box=$('#docAlert');
  if(!n){box.style.display='none';return;}
  box.className='doc-alert';box.style.display='';
  let h='<b>Reminders:</b> ';
  if(gone.length)h+=arNum(gone.length)+' document(s) expired and need renewing now. ';
  if(exp.length)h+=arNum(exp.length)+' document(s) expire within 30 days. ';
  if(tax.over.length)h+='A tax deadline is at hand (within 3 days): '+tax.over.join(', ')+'. ';
  if(tax.soon.length)h+='Tax deadlines within 15 days: '+tax.soon.join(', ')+'. ';
  if(tsk.over.length)h+='Tasks due within 3 days: '+tsk.over.join(', ')+'. ';
  if(tsk.soon.length)h+='Tasks coming up within 15 days: '+tsk.soon.join(', ')+'. ';
  h+='<u style="cursor:pointer" id="docAlertGo">Open my documents and the calendar</u>';
  box.innerHTML=h;
  $('#docAlertGo').onclick=()=>showView('docs');
}
$('#imgOverlay').onclick=()=>{$('#imgOverlay').style.display='none';};
renderDocs();

/* ---------- Support the app ---------- */
$('#supportShare').onclick=async()=>{
  const data={title:'Rafiq Al Mohaseb',text:'Rafiq Al Mohaseb: practical guides for accountants, financial calculators, statements from a trial balance, and document expiry tracking. Completely free',url:'https://rafiq.itqan-ifrs.com/'};
  try{
    if(navigator.share){await navigator.share(data);$('#supportMsg').textContent='Thank you for sharing';}
    else{
      await navigator.clipboard.writeText(data.text+' '+data.url);
      $('#supportMsg').textContent='The message is copied. Paste it anywhere and share it';
    }
  }catch(e){}
};
$$('.bank-cp').forEach(b=>b.onclick=async()=>{
  try{await navigator.clipboard.writeText(b.dataset.v);b.textContent='Done ✓';}
  catch(e){b.textContent='Copy it by hand';}
  setTimeout(()=>b.textContent='Copy',1500);
});

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');

/* ---------- v2: financial analysis + export ---------- */
function stmtAn(s){
  const a=s.a;
  const gp=s.rev-a.cogs;
  const r=(n,d)=>d?n/d:0;
  const pct=x=>arNum((x*100).toFixed(1))+'%';
  const mx=x=>arNum(x.toFixed(2));
  const cur=r(s.ca,s.cl), quick=r(s.ca-a.inv,s.cl), cashR=r(a.cash,s.cl);
  const gpm=r(gp,s.rev), npm=r(s.ni,s.rev), roa=r(s.ni,s.assets), roe=r(s.ni,s.eq);
  const debt=r(s.cl+s.ltl,s.assets), de=r(s.cl+s.ltl,s.eq);
  const row=(l,v)=>'<tr><td>'+l+'</td><td>'+v+'</td></tr>';
  let h='<table class="tbl"><tr><th>Financial ratios</th><th>Value</th></tr>'+
    '<tr class="tot"><td>Liquidity</td><td></td></tr>'+
    row('Current ratio (current assets divided by current liabilities)',mx(cur)+' times')+
    row('Quick ratio ((current assets minus inventory) divided by current liabilities)',mx(quick)+' times')+
    row('Cash ratio',mx(cashR)+' times')+
    '<tr class="tot"><td>Profitability</td><td></td></tr>'+
    row('Gross profit margin',pct(gpm))+
    row('Net profit margin',pct(npm))+
    row('Return on assets (ROA)',pct(roa))+
    row('Return on equity (ROE)',pct(roe))+
    '<tr class="tot"><td>Leverage</td><td></td></tr>'+
    row('Debt ratio (total liabilities divided by total assets)',pct(debt))+
    row('Liabilities to equity',mx(de)+' times')+
    '</table>';
  h+='<div class="res-box" style="margin-top:10px">';
  const notes=[];
  if(s.rev<=0){notes.push('There is no revenue in the trial balance, so the profitability ratios are meaningless until you enter revenue.');}
  else{
    notes.push(gpm>=0.2?'The gross profit margin is healthy ('+pct(gpm)+'), so pricing or purchase cost is under control.':'The gross profit margin is low ('+pct(gpm)+'). Review pricing or the cost of purchases.');
    notes.push(npm>=0.1?'Net profitability is healthy ('+pct(npm)+').':s.ni>=0?'The net profit margin is weak ('+pct(npm)+'). Operating expenses are eating the gross profit.':'The business is making a net loss ('+fmt(Math.abs(s.ni))+'). Costs and revenue need an urgent review.');
  }
  notes.push(cur>=1.5?'Liquidity is comfortable: current assets cover current liabilities '+mx(cur)+' times.':cur>=1?'Liquidity is acceptable but tight ('+mx(cur)+' times). Watch collection and inventory.':'Liquidity is critical: current liabilities exceed current assets, a short-term default risk.');
  notes.push(debt<=0.5?'Reliance on debt is moderate ('+pct(debt)+' of assets).':debt<=0.7?'Leverage is relatively high ('+pct(debt)+'). Watch the repayment obligations.':'Leverage is dangerous ('+pct(debt)+' of assets). The business relies on outsiders more than on equity.');
  if(s.rev>0)notes.push(roe>=0.15?'Return on equity is good ('+pct(roe)+').':roe>=0?'Return on equity is modest ('+pct(roe)+').':'Return on equity is negative because of the loss.');
  h+=notes.map(n=>'<div class="res-line" style="align-items:flex-start"><span style="line-height:1.9">'+n+'</span></div>').join('')+'</div>';
  h+='<p class="src-list" style="margin-top:8px">Read automatically from the current trial balance. For a historical comparison, save each period\'s ratios and compare them by hand.</p>';
  return h;
}
$('#stmtCsv').onclick=()=>{
  const rows=[...$('#stmtBody').querySelectorAll('tr')].map(tr=>
    [...tr.children].map(td=>'"'+td.textContent.replace(/"/g,'""')+'"').join(','));
  if(!rows.length)return;
  const csv='\ufeff'+rows.join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='rafiq-statement.csv';a.click();URL.revokeObjectURL(a.href);
};
$('#stmtPdf').onclick=()=>{document.body.classList.add('print-stmt');window.print();setTimeout(()=>document.body.classList.remove('print-stmt'),500);};

/* ---------- v2: depreciation calculator ---------- */
let depM='sl';
$$('#calc-dep .seg-b').forEach(b=>b.onclick=()=>{
  depM=b.dataset.t;
  $$('#calc-dep .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#dpUopRows').style.display=depM==='uop'?'':'none';
});
$('#dpCalc').onclick=()=>{
  const cost=numVal('dpCost'),salv=numVal('dpSalv'),life=numVal('dpLife');
  if(cost<=0||life<=0||salv>=cost){$('#dpResult').innerHTML='<div class="zk-verdict">Enter the cost and the useful life, and make sure the salvage value is below the cost</div>';return;}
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
  }else if(depM==='syd'){
    const syd=life*(life+1)/2;let bv=cost;
    for(let y=1;y<=life;y++){
      const d=(cost-salv)*(life-y+1)/syd;
      sched.push({y,d,bv:bv-d});bv-=d;
    }
  }else{
    const tot=numVal('dpUnits');
    const per=($('#dpPerYear').value||'').split(/[,،\s]+/).map(parseFloat).filter(x=>!isNaN(x)&&x>0);
    if(tot<=0||!per.length){$('#dpResult').innerHTML='<div class="zk-verdict">Enter the total units and the units per year</div>';return;}
    const rate=(cost-salv)/tot;let bv=cost;
    per.forEach((u,i)=>{let d=u*rate;if(bv-d<salv)d=bv-salv;sched.push({y:i+1,d,bv:bv-d});bv-=d;});
  }
  const r2=x=>Math.round(x*100)/100;
  $('#dpResult').innerHTML='<div class="res-box"><div class="res-line"><span>Charge — '+(depM==='sl'?'first year (flat every year)':'first year')+'</span><b>'+fmt(sched[0].d)+'</b></div></div>'+
    '<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>Year</th><th>Depreciation</th><th>Accumulated</th><th>Carrying amount</th></tr>'+
    sched.map((s,i)=>{
      const acc=sched.slice(0,i+1).reduce((t,x)=>t+x.d,0);
      return '<tr><td>'+arNum(s.y)+'</td><td>'+fmt2(r2(s.d))+'</td><td>'+fmt2(r2(acc))+'</td><td>'+fmt2(r2(s.bv))+'</td></tr>';
    }).join('')+'</table></div>';
};

/* ---------- v2: inventory calculator ---------- */
$('#ivCalc').onclick=()=>{
  const oq=numVal('ivOpenQ'),oc=numVal('ivOpenC'),sold=numVal('ivSold');
  const lines=($('#ivPurch').value||'').split('\n').map(l=>l.trim()).filter(Boolean);
  const purch=[];
  for(const l of lines){
    const m=l.split(/[×x*,،\s]+/).map(parseFloat).filter(x=>!isNaN(x));
    if(m.length>=2&&m[0]>0)purch.push({q:m[0],c:m[1]});
  }
  if(oq<0||sold<0||(oq<=0&&!purch.length)||(oq>0&&oc<=0)){
    $('#ivResult').innerHTML='<div class="zk-verdict">Enter opening inventory or at least one purchase batch, and the units sold</div>';return;
  }
  const layers=oq>0?[{q:oq,c:oc}].concat(purch):purch.slice();
  const totQ=layers.reduce((t,l)=>t+l.q,0);
  const totC=layers.reduce((t,l)=>t+l.q*l.c,0);
  if(sold>totQ){$('#ivResult').innerHTML='<div class="zk-verdict">Sales exceed the units available ('+arNum(totQ)+' units)</div>';return;}
  let rem=sold,cogsF=0;
  const fl=layers.map(l=>({q:l.q,c:l.c}));
  for(const l of fl){if(rem<=0)break;const take=Math.min(l.q,rem);cogsF+=take*l.c;l.q-=take;rem-=take;}
  const endQ=totQ-sold, endF=totC-cogsF;
  const avg=totQ?totC/totQ:0, cogsW=sold*avg, endW=endQ*avg;
  const r2=x=>Math.round(x*100)/100;
  const block=(t,cogs,end)=>'<div class="card-title" style="font-size:14px;margin-top:12px">'+t+'</div>'+
    '<div class="res-box">'+
    '<div class="res-line"><span>Cost of sales</span><b>'+fmt2(r2(cogs))+' SAR</b></div>'+
    '<div class="res-line"><span>Closing inventory ('+arNum(endQ)+' units)</span><b>'+fmt2(r2(end))+' SAR</b></div></div';
  $('#ivResult').innerHTML=
    '<div class="res-box"><div class="res-line"><span>Available for sale</span><b>'+arNum(totQ)+' units at a cost of '+fmt2(r2(totC))+' SAR</b></div>'+
    '<div class="res-line"><span>Weighted average cost per unit</span><b>'+fmt2(r2(avg))+' SAR</b></div></div>'+
    block('First in, first out (FIFO)',cogsF,endF)+
    block('Weighted average',cogsW,endW)+
    '<p class="src-list" style="margin-top:8px">IFRS (IAS 2) allows FIFO and the weighted average, and does not allow LIFO.</p>';
};

/* ---------- v2: bank reconciliation ---------- */
$('#rcCalc').onclick=()=>{
  const bank=numVal('rcBank'),dep=numVal('rcDep'),chk=numVal('rcChk');
  const book=numVal('rcBook'),coll=numVal('rcColl'),chg=numVal('rcChg');
  const adjB=bank+dep-chk, adjK=book+coll-chg;
  const ok=Math.abs(adjB-adjK)<0.01;
  $('#rcResult').innerHTML=
    '<div class="res-box">'+
    '<div class="res-line"><span>Bank statement balance + deposits in transit − unpresented cheques</span><b>'+fmt2(adjB)+'</b></div>'+
    '<div class="res-line"><span>Book balance + unrecorded receipts − unrecorded charges</span><b>'+fmt2(adjK)+'</b></div></div>'+
    '<div class="zk-verdict" style="'+(ok?'color:var(--ok)':'color:var(--bad)')+'">'+
    (ok?'✓ The adjusted balances agree on both sides: '+fmt(adjB):
    '✗ A difference of '+fmt2(Math.abs(adjB-adjK))+' SAR — check the items: usually a missed transaction or a posting error')+'</div>'+
    '<p class="src-list" style="margin-top:8px">Record in the books only the book-side items: bank charges and direct receipts.</p>';
};

/* ---------- v2: payroll ---------- */
const prGet=()=>{try{return JSON.parse(LS.getItem('rafiq_payroll')||'[]')}catch(e){return[]}};
const prSave=r=>LS.setItem('rafiq_payroll',JSON.stringify(r));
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
    '<div class="tbl-scroll" style="margin-top:10px"><table class="tbl"><tr><th>Employee</th><th>Gross</th><th>Employee contributions</th><th>Net</th><th></th></tr>'+
    rows.map((o,i)=>{const r=prRow(o);
      return '<tr><td>'+o.name+'<br><span style="font-size:11px;color:var(--ink-dim)">Overtime '+fmt2(r.ot)+'</span></td><td>'+fmt2(r.gross)+'</td><td>'+fmt2(r.emp)+'</td><td><b>'+fmt2(r.net)+'</b></td><td><button class="tb-row-del" data-pr="'+i+'">✕</button></td></tr>';
    }).join('')+
    (()=>{const t=rows.reduce((s,o)=>{const r=prRow(o);s.g+=r.gross;s.n+=r.net;s.emp+=r.emp;s.er+=r.er;return s;},{g:0,n:0,emp:0,er:0});
      return '<tr class="tot"><td>Total</td><td>'+fmt2(t.g)+'</td><td>'+fmt2(t.emp)+'</td><td>'+fmt2(t.n)+'</td><td></td></tr>'+
      '</table></div><p class="src-list" style="margin-top:6px">The employer\'s extra cost (contributions '+fmt2(t.er)+') brings the total payroll cost to '+fmt2(t.g+t.er)+' SAR.</p>';})()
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

/* ---------- v2: end-of-service and leave ---------- */
$('#esCalc').onclick=()=>{
  const w=numVal('esWage'),y=numVal('esYears'),resign=$('#esReason').value==='resign';
  if(w<=0||y<=0){$('#esResult').innerHTML='<div class="zk-verdict">Enter the wage and the years of service</div>';return;}
  const months=0.5*Math.min(y,5)+Math.max(0,y-5);
  let eos=months*w, frac=1, note='Termination by the employer: the full benefit.';
  if(resign){
    if(y<2){frac=0;note='Resignation before two years: no benefit is due (Article 85).';}
    else if(y<5){frac=1/3;note='Resignation between 2 and 5 years: one third of the benefit.';}
    else if(y<10){frac=2/3;note='Resignation between 5 and 10 years: two thirds of the benefit.';}
    else{frac=1;note='Resignation after 10 years: the full benefit.';}
  }
  eos*=frac;
  const days=y>=5?30:21, daily=w/30, leavePay=days*daily;
  $('#esResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>Basic benefit (half a month × 5 years + one month × the years after)</span><b>'+fmt(months*w)+'</b></div>'+
    '<div class="res-line"><span>End-of-service benefit due</span><b>'+fmt(eos)+'</b></div>'+
    '<div class="res-line"><span>Annual leave due</span><b>'+arNum(days)+' days</b></div>'+
    '<div class="res-line"><span>Leave allowance for a full year (if not granted)</span><b>'+fmt(leavePay)+'</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">'+note+' Part years are counted in proportion. If the employee has unused leave from earlier years it is added to the leave allowance.</p>';
};

/* ---------- v2: tax dates calendar ---------- */
const TAXCAL=[
 {id:'vat',t:'VAT return (quarterly)',d:'Last day of the month after the quarter ends',
  dates:y=>[y+'-01-31',y+'-04-30',y+'-07-31',y+'-10-31']},
 {id:'wht',t:'Withholding tax return (monthly)',d:'Within the first 10 days of the month after payment',
  monthly:10},
 {id:'gosi',t:'Social insurance contributions (monthly)',d:'On the 15th of every month',
  monthly:15},
 {id:'zit',t:'Zakat or income tax return (annual)',d:'Within 120 days of the financial year end (30 April for a year ending 31 December)',
  dates:y=>[y+'-04-30']}
];
function tcISO(d){const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
const tcGet=()=>{try{return JSON.parse(LS.getItem('rafiq_taxcal')||'{}')}catch(e){return{}}};
const tcSave=o=>LS.setItem('rafiq_taxcal',JSON.stringify(o));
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
      '<div class="doc-s">Next due: '+arNum(iso)+'</div>'+docChip(dl)+'</div>'+
      '<button class="btn ghost" data-tcdone="'+n.key+'" style="white-space:nowrap">Done ✓</button></div>';
  }).join('');
  $$('#taxCal [data-tcdone]').forEach(b=>b.onclick=()=>{
    const o=tcGet();o[b.dataset.tcdone]=true;tcSave(o);
    renderTaxCal();renderDocAlerts();
  });
}
renderTaxCal();

/* ---------- v2: tax invoice + ZATCA QR ---------- */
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
    $('#invOut').innerHTML='<div class="zk-verdict">Enter the seller name, a 15-digit tax number and a valid amount</div>';return;
  }
  const vat=+(net*0.15).toFixed(2), tot=+(net+vat).toFixed(2);
  const ts=new Date().toISOString().slice(0,19)+'Z';
  const b64=tlvBase64([seller,vatno,ts,tot.toFixed(2),vat.toFixed(2)]);
  const dateStr=new Date().toLocaleDateString('en-GB');
  $('#invOut').innerHTML=
    '<div class="inv-paper" id="invPaper">'+
    '<div class="inv-h">Simplified tax invoice</div>'+
    '<div class="res-line"><span>Seller</span><b>'+seller+'</b></div>'+
    '<div class="res-line"><span>Tax number</span><b>'+arNum(vatno)+'</b></div>'+
    '<div class="res-line"><span>Date</span><b>'+arNum(dateStr)+'</b></div>'+
    (buyer?'<div class="res-line"><span>Customer</span><b>'+buyer+'</b></div>':'')+
    '<div class="res-line"><span>Description</span><b>'+(desc||'—')+'</b></div>'+
    '<div class="res-line"><span>Amount before tax</span><b>'+fmt2(net)+'</b></div>'+
    '<div class="res-line"><span>VAT 15%</span><b>'+fmt2(vat)+'</b></div>'+
    '<div class="res-line" style="font-size:16px"><span>Total including tax</span><b>'+fmt2(tot)+' SAR</b></div>'+
    '<div id="invQr" style="margin:10px auto;display:table"></div>'+
    '</div>'+
    '<button class="btn ghost" id="invPrint" style="width:100%;margin-top:8px">🖨 Print or save PDF</button>'+
    '<button class="btn ghost" id="invShare" style="width:100%;margin-top:6px">📤 Share</button>';
  try{
    new QRCode($('#invQr'),{text:b64,width:140,height:140,correctLevel:QRCode.CorrectLevel.M});
  }catch(e){
    $('#invQr').innerHTML='<p class="src-list">Could not generate the QR code</p>';
  }
  $('#invPrint').onclick=()=>{document.body.classList.add('print-inv');window.print();setTimeout(()=>document.body.classList.remove('print-inv'),500);};
  $('#invShare').onclick=()=>shareText('Tax invoice',seller+' — an invoice totalling '+fmt2(tot)+' SAR including VAT of '+fmt2(vat)+' SAR. Tax number: '+vatno);
};

/* ---------- v2: quick journal entry ---------- */
const jeGet=()=>{try{return JSON.parse(LS.getItem('rafiq_journal')||'[]')}catch(e){return[]}};
const jeSave=r=>LS.setItem('rafiq_journal',JSON.stringify(r));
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
    '<div class="doc-s" style="margin-top:4px">Dr/ <b>'+j.drName+'</b> ('+fmt2(j.amt)+')</div>'+
    '<div class="doc-s" style="padding-right:18px">Cr/ <b>'+j.crName+'</b> ('+fmt2(j.amt)+')</div>'+
    '</div>').join(''):'';
  $$('#jeList [data-je]').forEach(b=>b.onclick=()=>{
    const r2=jeGet();r2.splice(+b.dataset.je,1);jeSave(r2);renderJe();
  });
}
$('#jeAdd').onclick=()=>{
  const dr=$('#jeDrName').value.trim(),cr=$('#jeCrName').value.trim(),amt=numVal('jeAmt');
  if(!dr||!cr||amt<=0){alert('Enter the debit account, the credit account and the amount');return;}
  const r=jeGet();
  r.push({id:Date.now(),date:$('#jeDate').value,drName:dr,crName:cr,drCls:$('#jeDrCls').value,crCls:$('#jeCrCls').value,amt,note:$('#jeNote').value.trim()});
  jeSave(r);
  $('#jeDrName').value='';$('#jeCrName').value='';$('#jeAmt').value='';$('#jeNote').value='';
  renderJe();
};
$('#jePost').onclick=()=>{
  const j=jeGet();if(!j.length)return;
  const r=tbGet();
  const lg=lgGet();
  j.forEach(e=>{
    r.push({name:e.drName,cls:e.drCls,dr:e.amt,cr:0});
    r.push({name:e.crName,cls:e.crCls,dr:0,cr:e.amt});
    lg.push(e);
  });
  lgSave(lg);
  tbSave(r);jeSave([]);
  renderJe();renderTb();renderLgAccs();
  $('#stmtWrap').style.display='none';
  alert('Posted '+arNum(j.length)+' entries to the trial balance and the ledger ✓');
};
$('#jeClear').onclick=()=>{if(confirm('Clear all recorded entries?')){jeSave([]);renderJe();}};
renderJe();
renderDocAlerts();

/* ---------- v3: ledger and account statement ---------- */
const lgGet=()=>{try{return JSON.parse(LS.getItem('rafiq_ledger')||'[]')}catch(e){return[]}};
const lgSave=r=>LS.setItem('rafiq_ledger',JSON.stringify(r));
function renderLgAccs(){
  const names=[...new Set(lgGet().flatMap(e=>[e.drName,e.crName]))];
  $('#lgAcc').innerHTML=names.length?names.map(n=>'<option>'+n+'</option>').join(''):'<option value="">No entries posted yet</option>';
}
$('#lgShow').onclick=()=>{
  const acc=$('#lgAcc').value;
  if(!acc){$('#lgOut').innerHTML='';return;}
  const rows=lgGet().filter(e=>e.drName===acc||e.crName===acc).sort((a,b)=>(a.date||'')<(b.date||'')?-1:1);
  let bal=0;
  $('#lgOut').innerHTML='<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>Date</th><th>Description</th><th>Debit</th><th>Credit</th><th>Balance</th></tr>'+
    rows.map(e=>{
      const dr=e.drName===acc?e.amt:0, cr=e.crName===acc?e.amt:0;
      bal+=dr-cr;
      return '<tr><td>'+arNum(e.date||'—')+'</td><td>'+(e.note||e.drName+' / '+e.crName)+'</td><td>'+(dr?fmt2(dr):'—')+'</td><td>'+(cr?fmt2(cr):'—')+'</td><td>'+fmt2(bal)+'</td></tr>';
    }).join('')+
    '<tr class="tot"><td colspan="4">Closing balance '+(bal>=0?'(debit)':'(credit)')+'</td><td>'+fmt2(Math.abs(bal))+'</td></tr></table></div>'+
    '<p class="src-list" style="margin-top:6px">The statement covers entries posted through «Quick journal entry» only — accounts entered by hand in the trial balance do not appear here.</p>';
};
renderLgAccs();

/* ---------- v3: budget versus actual ---------- */
const bgGet=()=>{try{return JSON.parse(LS.getItem('rafiq_budget')||'{}')}catch(e){return{}}};
const bgSave=o=>LS.setItem('rafiq_budget',JSON.stringify(o));
function stmtBg(s){
  const a=s.a,bg=bgGet();
  const items=[
    ['rev','Revenue',s.rev],['cogs','Cost of sales',a.cogs],
    ['exp','Operating expenses',a.exp],['otherexp','Other expenses',a.otherexp],
    ['ni','Net income',s.ni]
  ];
  let h='<table class="tbl"><tr><th>Line</th><th>Actual</th><th>Budget</th><th>Variance</th></tr>';
  items.forEach(([k,lbl,act])=>{
    const b=+bg[k]||0, dev=act-b;
    const fav=k==='rev'||k==='ni'?dev>=0:dev<=0;
    h+='<tr><td>'+lbl+'</td><td>'+fmt2(act)+'</td>'+
      '<td><input type="number" inputmode="decimal" data-bg="'+k+'" value="'+(bg[k]||'')+'" placeholder="0" style="width:90px;padding:4px 6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-family:inherit"></td>'+
      '<td style="color:'+(b?(fav?'var(--ok)':'var(--bad)'):'var(--ink-dim)')+'">'+(b?(dev>=0?'+':'−')+fmt2(Math.abs(dev)):'—')+'</td></tr>';
  });
  h+='</table><p class="src-list" style="margin-top:8px">Enter the budget amounts and they are saved automatically — a favourable variance shows in green and an unfavourable one in red.</p>';
  return h;
}
$('#stmtBody').addEventListener('change',e=>{
  if(e.target.dataset&&e.target.dataset.bg){
    const bg=bgGet();bg[e.target.dataset.bg]=+e.target.value||0;bgSave(bg);
    renderStmt();
  }
});

/* ---------- v3: entity zakat ---------- */
function zkFillFromTb(){
  const s=buildStmts();
  $('#zkEq').value=Math.round(s.a.capital+s.a.retained-s.a.draw);
  $('#zkNi').value=Math.round(s.ni);
  $('#zkLoan').value=Math.round(s.a.loan);
  $('#zkFa').value=Math.round(s.a.fa-s.a.accdep);
}
$('#zkCalc').onclick=()=>{
  const base=numVal('zkEq')+numVal('zkNi')+numVal('zkLoan')-numVal('zkFa');
  const r2=x=>Math.round(x*100)/100;
  $('#zkResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>Simplified zakat base</span><b>'+fmt(Math.max(0,base))+'</b></div>'+
    '<div class="res-line"><span>Zakat 2.5% (Hijri year)</span><b>'+fmt(r2(Math.max(0,base)*0.025))+'</b></div>'+
    '<div class="res-line"><span>Equivalent for a Gregorian year (2.577%)</span><b>'+fmt(r2(Math.max(0,base)*0.02577))+'</b></div></div>'+
    (base<0?'<p class="src-list" style="color:var(--warn);margin-top:6px">The base is negative — no zakat is due on this simplified estimate.</p>':'');
};
document.querySelector('[data-c=zkt]').addEventListener('click',()=>{if(tbGet().length)zkFillFromTb();});

/* ---------- v3: break-even and pricing ---------- */
$('#beCalc').onclick=()=>{
  const F=numVal('beFix'),V=numVal('beVar'),P=numVal('bePrice'),T=numVal('beTarget');
  if(P<=V||F<=0){$('#beResult').innerHTML='<div class="zk-verdict">Enter valid costs, and a price above the variable cost</div>';return;}
  const cm=P-V, be=F/cm, beAmt=be*P;
  let h='<div class="res-box">'+
    '<div class="res-line"><span>Contribution margin per unit</span><b>'+fmt2(cm)+' SAR</b></div>'+
    '<div class="res-line"><span>Break-even (units)</span><b>'+arNum(Math.ceil(be))+' units</b></div>'+
    '<div class="res-line"><span>Break-even (sales)</span><b>'+fmt(beAmt)+'</b></div>';
  if(T>0)h+='<div class="res-line"><span>To earn a profit of '+fmt(T)+'</span><b>'+arNum(Math.ceil((F+T)/cm))+' units</b></div>';
  h+='</div>';
  $('#beResult').innerHTML=h;
};
let prM='mk';
$$('#calc-be .seg-b').forEach(b=>b.onclick=()=>{
  prM=b.dataset.t;
  $$('#calc-be .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#prPctLbl').textContent=prM==='mk'?'Mark-up percentage on cost %':'Profit margin on price %';
});
$('#prCalc2').onclick=()=>{
  const c=numVal('prCost'),p=numVal('prPct')/100;
  if(c<=0||p<=0){$('#prResult').innerHTML='<div class="zk-verdict">Enter the cost and the percentage</div>';return;}
  if(prM==='mg'&&p>=1){$('#prResult').innerHTML='<div class="zk-verdict">The margin must be below 100%</div>';return;}
  const price=prM==='mk'?c*(1+p):c/(1-p);
  $('#prResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>Suggested selling price</span><b>'+fmt2(price)+' SAR</b></div>'+
    '<div class="res-line"><span>Profit per unit</span><b>'+fmt2(price-c)+' SAR</b></div>'+
    '<div class="res-line"><span>Profit margin on price</span><b>'+arNum(((price-c)/price*100).toFixed(1))+'%</b></div></div>';
};

/* ---------- v3: loan and repayment schedule ---------- */
$('#lnCalc').onclick=()=>{
  const P=numVal('lnP'),r=numVal('lnR')/100/12,n=numVal('lnN');
  if(P<=0||n<=0){$('#lnResult').innerHTML='<div class="zk-verdict">Enter the loan amount and the term</div>';return;}
  const pmt=r>0?P*r/(1-Math.pow(1+r,-n)):P/n;
  let bal=P,totInt=0,rows='';
  for(let i=1;i<=n;i++){
    const int=bal*r, pr=pmt-int; bal-=pr; totInt+=int;
    if(i<=60)rows+='<tr><td>'+arNum(i)+'</td><td>'+fmt2(pmt)+'</td><td>'+fmt2(int)+'</td><td>'+fmt2(pr)+'</td><td>'+fmt2(Math.max(0,bal))+'</td></tr>';
  }
  $('#lnResult').innerHTML='<div class="res-box">'+
    '<div class="res-line"><span>Monthly instalment</span><b>'+fmt2(pmt)+' SAR</b></div>'+
    '<div class="res-line"><span>Total interest over the term</span><b>'+fmt2(totInt)+' SAR</b></div>'+
    '<div class="res-line"><span>Total repaid</span><b>'+fmt2(pmt*n)+' SAR</b></div></div>'+
    '<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>Month</th><th>Instalment</th><th>Interest</th><th>Principal</th><th>Balance</th></tr>'+rows+'</table></div>'+
    (n>60?'<p class="src-list" style="margin-top:6px">The table shows the first 60 months.</p>':'');
};

/* ---------- v3: customers, suppliers and receivables ageing ---------- */
const cuGet=()=>{try{return JSON.parse(LS.getItem('rafiq_parties')||'[]')}catch(e){return[]}};
const cuSave=r=>LS.setItem('rafiq_parties',JSON.stringify(r));
const ciGet=()=>{try{return JSON.parse(LS.getItem('rafiq_inv')||'[]')}catch(e){return[]}};
const ciSave=r=>LS.setItem('rafiq_inv',JSON.stringify(r));
let cuType='cust', cuSel=null;
$$('#tool-cust .seg-b').forEach(b=>b.onclick=()=>{
  cuType=b.dataset.t;
  $$('#tool-cust .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  cuSel=null;$('#cuInvCard').style.display='none';
  renderCu();
});
$('#cuAdd').onclick=()=>{
  const name=$('#cuName').value.trim();
  if(!name){$('#cuName').focus();return;}
  const r=cuGet();r.push({id:Date.now(),type:cuType,name,phone:$('#cuPhone').value.trim()});
  cuSave(r);$('#cuName').value='';$('#cuPhone').value='';renderCu();
};
function agingOf(partyId){
  const b=[0,0,0,0];
  ciGet().filter(i=>i.partyId===partyId&&!i.paid).forEach(i=>{
    const d=daysLeft(i.due);
    const late=d>=0?0:-d;
    b[late<=30?0:late<=60?1:late<=90?2:3]+=+i.amt;
  });
  return b;
}
function renderCu(){
  const list=cuGet().filter(p=>p.type===cuType);
  $('#cuList').innerHTML=list.length?list.map(p=>{
    const b=agingOf(p.id), tot=b.reduce((t,x)=>t+x,0);
    return '<div class="card doc-card">'+
      '<div class="doc-info"><div class="doc-t">'+p.name+'</div>'+
      '<div class="doc-s">'+(p.phone?arNum(p.phone)+' • ':'')+'Unpaid: '+fmt2(tot)+'</div>'+
      (tot>0?'<div class="doc-s">Ageing — 0–30 days: '+fmt2(b[0])+' | 31–60: '+fmt2(b[1])+' | 61–90: '+fmt2(b[2])+' | 90+: <b style="color:var(--bad)">'+fmt2(b[3])+'</b></div>':'')+
      '</div>'+
      '<div style="display:flex;flex-direction:column;gap:4px">'+
      '<button class="btn ghost" data-cusel="'+p.id+'" style="white-space:nowrap">Invoices</button>'+
      '<button class="doc-del" data-cudel="'+p.id+'">🗑</button></div></div>';
  }).join(''):'<p class="src-list">No '+(cuType==='cust'?'Customers':'Suppliers')+' yet. Add the first name above.</p>';
  $$('#cuList [data-cudel]').forEach(b=>b.onclick=()=>{
    if(!confirm('Delete this party and all of its invoices?'))return;
    const id=+b.dataset.cudel;
    cuSave(cuGet().filter(x=>x.id!==id));
    ciSave(ciGet().filter(x=>x.partyId!==id));
    cuSel=null;$('#cuInvCard').style.display='none';renderCu();
  });
  $$('#cuList [data-cusel]').forEach(b=>b.onclick=()=>{
    cuSel=+b.dataset.cusel;
    const p=cuGet().find(x=>x.id===cuSel);
    $('#cuInvTitle').textContent='Invoices: '+p.name;
    $('#cuInvCard').style.display='';
    $('#ciDate').value=new Date().toISOString().slice(0,10);
    renderCi();
  });
}
function renderCi(){
  const list=ciGet().filter(i=>i.partyId===cuSel).sort((a,b)=>(a.due||'')<(b.due||'')?-1:1);
  $('#ciList').innerHTML=list.length?'<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>No.</th><th>Amount</th><th>Due</th><th>Status</th><th></th></tr>'+
    list.map(i=>{
      const d=daysLeft(i.due);
      const st=i.paid?'<span class="doc-chip ok">Paid</span>':d<0?'<span class="doc-chip bad">Overdue by '+arNum(-d)+' days</span>':'<span class="doc-chip warn">'+arNum(d)+' days left</span>';
      return '<tr><td>'+(i.num||'—')+'</td><td>'+fmt2(i.amt)+'</td><td>'+arNum(i.due||'—')+'</td><td>'+st+'</td>'+
        '<td>'+(i.paid?'':'<button class="btn ghost" data-cipay="'+i.id+'" style="padding:4px 10px;font-size:12px">Pay</button>')+
        '<button class="tb-row-del" data-cidel="'+i.id+'">✕</button></td></tr>';
    }).join('')+'</table></div>':'<p class="src-list">No invoices yet.</p>';
  $$('#ciList [data-cipay]').forEach(b=>b.onclick=()=>{
    const r=ciGet();const i=r.find(x=>x.id===+b.dataset.cipay);
    if(i){i.paid=true;ciSave(r);renderCi();renderCu();}
  });
  $$('#ciList [data-cidel]').forEach(b=>b.onclick=()=>{
    ciSave(ciGet().filter(x=>x.id!==+b.dataset.cidel));renderCi();renderCu();
  });
}
$('#ciAdd').onclick=()=>{
  if(!cuSel)return;
  const amt=numVal('ciAmt');
  if(amt<=0||!$('#ciDue').value){alert('Enter the amount and the due date');return;}
  const r=ciGet();
  r.push({id:Date.now(),partyId:cuSel,num:$('#ciNum').value.trim(),amt,date:$('#ciDate').value,due:$('#ciDue').value,paid:false});
  ciSave(r);
  $('#ciNum').value='';$('#ciAmt').value='';$('#ciDue').value='';
  renderCi();renderCu();
};
renderCu();

/* ---------- v3: ready-made templates and entity details ---------- */
const coGet=()=>{try{return JSON.parse(LS.getItem('rafiq_company')||'{}')}catch(e){return{}}};
const coSave=o=>LS.setItem('rafiq_company',JSON.stringify(o));
(function(){const c=coGet();['coName','coVat','coCr','coAddr'].forEach(id=>{$('#'+id).value=c[id]||'';});if(c.coLogo)$('#coLogoPrev').innerHTML='<img src="'+c.coLogo+'" style="max-height:56px;border-radius:8px">';})();
$('#coSave').onclick=()=>{
  const c=coGet();['coName','coVat','coCr','coAddr'].forEach(id=>c[id]=$('#'+id).value.trim());
  const done=()=>{coSave(c);$('#coSave').textContent='Saved ✓';setTimeout(()=>$('#coSave').textContent='Save the details',1500);};
  const f=$('#coLogo').files[0];
  if(f){
    if(f.size>500000){alert('The logo is larger than 500 KB — resize the image and try again');return;}
    const rd=new FileReader();
    rd.onload=()=>{c.coLogo=rd.result;$('#coLogoPrev').innerHTML='<img src="'+c.coLogo+'" style="max-height:56px;border-radius:8px">';done();};
    rd.readAsDataURL(f);
  }else done();
};
const TPLS={
 quote:{t:'Quotation',fields:[['tpNum','Quotation number'],['tpTo','To (customer)'],['tpToVat','Customer tax number'],['tpToAddr','Customer address'],['tpDate','Date','date'],['tpItems','Items: each item as description x quantity x price on one line','area'],['tpDisc','Discount before tax (SAR)','num'],['tpNote','Terms and notes','area']]},
 inv2:{t:'Invoice',fields:[['tpNum','Invoice number'],['tpDate','Date','date'],['tpTime','Issue time','time'],['tpTo','Invoice to (customer)'],['tpToVat','Customer tax number'],['tpToAddr','Customer address'],['tpDesc','Description'],['tpQty','Quantity','num'],['tpPrice','Unit price','num'],['tpDisc','Discount','num'],['tpNote','Notes']]},
 prs:{t:'Payroll',fields:[]},
 recv:{t:'Receipt voucher',fields:[['tpFrom','Received from'],['tpAmt','Amount (SAR)','num'],['tpFor','Being'],['tpDate','Date','date'],['tpMethod','Payment method'],['tpNote','Notes']]},
 payv:{t:'Payment voucher',fields:[['tpFrom','Paid to'],['tpAmt','Amount (SAR)','num'],['tpFor','Being'],['tpDate','Date','date'],['tpMethod','Payment method'],['tpNote','Notes']]},
 remind:{t:'Payment reminder letter',fields:[['tpTo','To'],['tpNum','Invoice number'],['tpAmt','Amount due (SAR)','num'],['tpDue','Due date','date'],['tpDate','Letter date','date']]},
};
let tpType='quote';
const tpVals={};
function renderTpFields(){
  $('#tpFields').innerHTML=TPLS[tpType].fields.map(([id,lbl,kind])=>{
    const v=tpVals[tpType+id]||'';
    if(kind==='area')return '<div class="zk-row"><label>'+lbl+'</label><textarea id="'+id+'" rows="3" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-family:inherit;font-size:15px">'+v+'</textarea></div>';
    return '<div class="zk-row"><label>'+lbl+'</label><input type="'+(kind==='date'?'date':kind==='num'?'number':kind==='time'?'time':'text')+'" id="'+id+'" value="'+v+'"></div>';
  }).join('');
  if(tpType==='quote'&&!tpVals.quotetpDate){const d=$('#tpDate');if(d)d.value=new Date().toISOString().slice(0,10);}
}
$$('#tool-tpl .seg-b').forEach(b=>b.onclick=()=>{
  TPLS[tpType].fields.forEach(([id])=>{const el=document.getElementById(id);if(el)tpVals[tpType+id]=el.value;});
  tpType=b.dataset.t;
  $$('#tool-tpl .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  renderTpFields();
});
function coHeader(){
  const c=coGet();
  return (c.coLogo?'<div style="text-align:center;margin-bottom:6px"><img src="'+c.coLogo+'" alt="" style="max-height:64px;max-width:180px;border-radius:8px"></div>':'')+
    '<div class="inv-h">'+(c.coName||'Business name')+'</div>'+
    '<div style="text-align:center;font-size:12px;color:var(--ink-dim);margin-bottom:10px">'+
     [(c.coCr?'C.R. '+arNum(c.coCr):''),(c.coVat?'VAT no. '+arNum(c.coVat):''),(c.coAddr||'')].filter(Boolean).join(' • ')+'</div>';
}
$('#tpMake').onclick=()=>{
  const v=id=>{const el=document.getElementById(id);return el?el.value.trim():'';};
  const esc=s=>s.replace(/</g,'&lt;');
  const itemsTable=(withNum)=>{
    const lines=v('tpItems').split('\n').map(l=>l.trim()).filter(Boolean);
    let sub=0;
    const rows=lines.map((l,i)=>{
      const m=l.split(/[×x*,،\s]+/).map(parseFloat).filter(x=>!isNaN(x));
      const q=m[0]||1,p=m[1]||0,tot=q*p;sub+=tot;
      return '<tr><td>'+arNum(i+1)+'</td><td>'+esc(l.replace(/[×x*].*$/,'').trim()||l)+'</td><td>'+arNum(q)+'</td><td>'+fmt2(p)+'</td><td>'+fmt2(tot)+'</td></tr>';
    }).join('');
    const disc=Math.min(numVal('tpDisc')||0,sub);
    const net=sub-disc;
    const vat=net*0.15;
     return '<table class="tbl"><tr><th>#</th><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr>'+rows+
       '<tr><td colspan="4">Total before tax</td><td>'+fmt2(sub)+'</td></tr>'+
       (disc>0?'<tr><td colspan="4">Discount</td><td>− '+fmt2(disc)+'</td></tr><tr><td colspan="4">Net after discount</td><td>'+fmt2(net)+'</td></tr>':'')+
       '<tr><td colspan="4">VAT 15%</td><td>'+fmt2(vat)+'</td></tr>'+
       '<tr class="tot"><td colspan="4">Total including tax</td><td>'+fmt2(net+vat)+' SAR</td></tr></table>';
  };
  const invDoc=(title,numLbl)=>{
    return '<div class="inv-h">'+title+'</div>'+
      '<div class="res-line"><span>'+numLbl+'</span><b>'+esc(v('tpNum')||'—')+'</b></div>'+
       '<div class="res-line"><span>Date</span><b>'+arNum(v('tpDate'))+'</b></div>'+
       (v('tpTime')?'<div class="res-line"><span>Issue time</span><b>'+arNum(v('tpTime'))+'</b></div>':'')+
       '<div class="res-line"><span>Customer</span><b>'+esc(v('tpTo'))+'</b></div>'+
       (v('tpToVat')?'<div class="res-line"><span>Customer tax number</span><b>'+arNum(v('tpToVat'))+'</b></div>':'')+
       (v('tpToAddr')?'<div class="res-line"><span>Customer address</span><b>'+esc(v('tpToAddr'))+'</b></div>':'')+
      itemsTable()+
      (v('tpNote')?'<p class="src-list" style="margin-top:8px">'+esc(v('tpNote')).replace(/\n/g,'<br>')+'</p>':'');
  };
  let h='';
  if(tpType==='inv2'){
     h=invDoc('Tax invoice','Invoice number')+
       '<p class="src-list" style="margin-top:8px;text-align:center">A tax invoice meeting the requirements of the Zakat, Tax and Customs Authority</p>';
  }else if(tpType==='prs'){
    const rows=prGet();
     if(!rows.length){h='<p class="src-list">No employees in the payroll run — add them in the payroll calculator under the calculators tab first.</p>';}
    else{
      let tG=0,tE=0,tD=0,tN=0;
       h='<div class="inv-h">Payroll for the month of: '+arNum(new Date().toISOString().slice(0,7))+'</div>'+
         '<table class="tbl"><tr><th>Employee</th><th>Gross</th><th>Contributions</th><th>Deductions</th><th>Net</th></tr>'+
        rows.map(o=>{const r=prRow(o);tG+=r.gross;tE+=r.emp;tD+=o.ded;tN+=r.net;
          return '<tr><td>'+o.name+'</td><td>'+fmt2(r.gross)+'</td><td>'+fmt2(r.emp)+'</td><td>'+fmt2(o.ded)+'</td><td><b>'+fmt2(r.net)+'</b></td></tr>';}).join('')+
         '<tr class="tot"><td>Total</td><td>'+fmt2(tG)+'</td><td>'+fmt2(tE)+'</td><td>'+fmt2(tD)+'</td><td>'+fmt2(tN)+'</td></tr></table>'+
         '<div style="display:flex;justify-content:space-between;margin-top:22px;font-size:13px;color:var(--ink-dim)"><span>Accountant: ....................</span><span>Finance manager: ....................</span></div>';
    }
  }else if(tpType==='quote'){
    h=invDoc('Quotation','Quotation number')+
       '<p class="src-list" style="margin-top:8px;text-align:center">This quotation is valid for 30 days from its date unless stated otherwise.</p>';
  }else if(tpType==='recv'||tpType==='payv'){
    const isR=tpType==='recv';
    h='<div class="inv-h">'+(isR?'Receipt voucher':'Payment voucher')+'</div>'+
       '<div class="res-line"><span>'+(isR?'Received from':'Paid to')+'</span><b>'+esc(v('tpFrom'))+'</b></div>'+
       '<div class="res-line"><span>the sum of</span><b>'+fmt2(numVal('tpAmt'))+' SAR</b></div>'+
       '<div class="res-line"><span>being</span><b>'+esc(v('tpFor'))+'</b></div>'+
       '<div class="res-line"><span>'+(isR?'Received by':'Paid by')+'</span><b>'+esc(v('tpMethod')||'cash')+'</b></div>'+
       '<div class="res-line"><span>Date</span><b>'+arNum(v('tpDate'))+'</b></div>'+
       '<div style="display:flex;justify-content:space-between;margin-top:22px;font-size:13px;color:var(--ink-dim)"><span>'+(isR?'Received by':'Beneficiary')+': ....................</span><span>Accountant: ....................</span></div>';
  }else{
     h='<p style="font-size:14px;line-height:2.2">Dear '+esc(v('tpTo'))+',<br>Peace be upon you and the mercy of God and His blessings,<br>'+
       'We would like to remind you that invoice number <b>'+esc(v('tpNum'))+'</b> for <b>'+fmt2(numVal('tpAmt'))+' SAR</b> fell due on <b>'+arNum(v('tpDue'))+'</b>.'+
       ' We would be grateful if you could settle the amount due at the earliest opportunity; if payment has already been made, please disregard this letter.<br>'+
       'Thank you for your cooperation.</p>'+
       '<p class="src-list" style="margin-top:10px">Date: '+arNum(v('tpDate'))+'</p>';
  }
  $('#tpOut').innerHTML='<div class="card inv-paper" id="tpOutCard" style="margin-top:12px">'+coHeader()+h+'</div>'+
    '<button class="btn ghost" id="tpPrint" style="width:100%;margin-top:8px">🖨 Print or save PDF</button>'+
     '<button class="btn ghost" id="tpShare" style="width:100%;margin-top:6px">📤 Share</button>';
  $('#tpPrint').onclick=()=>{document.body.classList.add('print-tpl');window.print();setTimeout(()=>document.body.classList.remove('print-tpl'),500);};
  $('#tpShare').onclick=()=>shareText(TPLS[tpType].t,document.getElementById('tpOutCard').innerText);
};
renderTpFields();

/* ---------- v3: internal audit checklists ---------- */
const AUDIT={
 inv:['Agree book inventory balances to a physical count of a sample of items','Check for damaged or slow-moving items and whether a write-down provision is needed','Confirm inventory is measured at the lower of cost and net realisable value','Test inventory pricing against recent purchase documents (FIFO or average)','Agree the count sheet to the warehouse records with the participants\' signatures','Check segregation of duties between the storekeeper and the person recording entries','Review goods held by others, or held by the business on someone else\'s behalf'],
 cash:['Surprise cash count in the presence of the cashier, agreed to the books','Agree the bank statement to the cash account and prepare a bank reconciliation','Review receipt and payment vouchers for sequence and signature','Confirm there are no cheques held for collection for a long time','Test the authorisation limits for payment and approval','Review petty cash under the imprest system and its regular replenishment'],
 purch:['Match purchase invoices to purchase orders and goods received notes','Review approval of supplier invoices by the authorised people','Confirm input tax is recorded only on purchases that qualify','Agree supplier statements to the book balances','Review purchase returns and credit notes','Test purchases around the period end (cut-off)']
};
let auType='inv';
const auGet=()=>{try{return JSON.parse(LS.getItem('rafiq_audit')||'{}')}catch(e){return{}}};
const auSave=o=>LS.setItem('rafiq_audit',JSON.stringify(o));
function renderAu(){
  const done=auGet()[auType]||[];
  const items=AUDIT[auType];
  const pct=Math.round(done.length/items.length*100);
  $('#auBar').innerHTML='<div style="background:var(--bg);border:1px solid var(--line);border-radius:10px;height:12px;overflow:hidden"><div style="background:var(--ok);height:100%;width:'+pct+'%"></div></div><p class="src-list" style="margin-top:4px;text-align:center">Completed '+arNum(done.length)+' of '+arNum(items.length)+' ('+arNum(pct)+'%)</p>';
  $('#auList').innerHTML=items.map((t,i)=>
    '<label class="doc-card" style="display:flex;gap:8px;align-items:center;cursor:pointer">'+
    '<input type="checkbox" data-au="'+i+'" '+(done.includes(i)?'checked':'')+' style="width:20px;height:20px;accent-color:var(--gold)">'+
    '<span style="font-size:13.5px;line-height:1.8;'+(done.includes(i)?'text-decoration:line-through;color:var(--ink-dim)':'')+'">'+t+'</span></label>').join('');
  $$('#auList [data-au]').forEach(c=>c.onchange=()=>{
    const o=auGet();const d=new Set(o[auType]||[]);
    c.checked?d.add(+c.dataset.au):d.delete(+c.dataset.au);
    o[auType]=[...d];auSave(o);renderAu();
  });
}
$$('#tool-audit .seg-b').forEach(b=>b.onclick=()=>{
  auType=b.dataset.t;
  $$('#tool-audit .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  renderAu();
});
$('#auReset').onclick=()=>{const o=auGet();o[auType]=[];auSave(o);renderAu();};
renderAu();

/* ---------- v3: fixed asset register ---------- */
const faGet=()=>{try{return JSON.parse(LS.getItem('rafiq_assets')||'[]')}catch(e){return[]}};
const faSave=r=>LS.setItem('rafiq_assets',JSON.stringify(r));
$('#faAdd').onclick=()=>{
  const name=$('#faName').value.trim(),cost=numVal('faCost'),salv=numVal('faSalv'),life=numVal('faLife');
  if(!name||cost<=0||life<=0){alert('Enter the asset name, the cost and the useful life');return;}
  const r=faGet();
  r.push({id:Date.now(),name,cost,salv,life,date:$('#faDate').value||new Date().toISOString().slice(0,10)});
  faSave(r);
  $('#faName').value='';$('#faCost').value='';$('#faSalv').value='';$('#faLife').value='';
  renderFa();
};
function renderFa(){
  const r=faGet();
  if(!r.length){$('#faList').innerHTML='<p class="src-list" style="margin-top:8px">No assets recorded yet.</p>';return;}
  let tCost=0,tDep=0,tAcc=0;
  const now=new Date();
  const rows=r.map(a=>{
    const years=Math.min(a.life,Math.max(0,(now-new Date(a.date+'T00:00:00'))/31557600000));
    const dep=(a.cost-a.salv)/a.life;
    const acc=Math.min(a.cost-a.salv,dep*years);
    const bv=a.cost-acc;
    tCost+=a.cost;tDep+=dep;tAcc+=acc;
    return '<tr><td>'+a.name+'<br><span style="font-size:11px;color:var(--ink-dim)">'+arNum(a.date)+'</span></td><td>'+fmt2(a.cost)+'</td><td>'+fmt2(dep)+'</td><td>'+fmt2(acc)+'</td><td>'+fmt2(bv)+'</td><td><button class="tb-row-del" data-fa="'+a.id+'">✕</button></td></tr>';
  }).join('');
  $('#faList').innerHTML='<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>Asset</th><th>Cost</th><th>Year depreciation</th><th>Accumulated</th><th>Carrying</th><th></th></tr>'+
    '<tr class="tot"><td>Total</td><td>'+fmt2(tCost)+'</td><td>'+fmt2(tDep)+'</td><td>'+fmt2(tAcc)+'</td><td>'+fmt2(tCost-tAcc)+'</td><td></td></tr></table></div>'+
    '<p class="src-list" style="margin-top:6px">Straight line from the purchase date to today. The annual depreciation entry: Dr/ Depreciation expense — Cr/ Accumulated depreciation.</p>';
  $$('.tb-row-del[data-fa]').forEach(b=>b.onclick=()=>{
    if(confirm('Delete this asset?')){faSave(faGet().filter(x=>x.id!==+b.dataset.fa));renderFa();}
  });
}
renderFa();

/* ---------- v3: monthly analysis ---------- */
const moGet=()=>{try{return JSON.parse(LS.getItem('rafiq_months')||'[]')}catch(e){return[]}};
const moSave=r=>LS.setItem('rafiq_months',JSON.stringify(r));
$('#moAdd').onclick=()=>{
  const lbl=$('#moLbl').value.trim();
  if(!lbl){$('#moLbl').focus();return;}
  const r=moGet();
  r.push({id:Date.now(),lbl,rev:numVal('moRev'),exp:numVal('moExp'),cin:numVal('moIn'),cout:numVal('moOut')});
  moSave(r);
  $('#moLbl').value='';$('#moRev').value='';$('#moExp').value='';$('#moIn').value='';$('#moOut').value='';
  renderMo();
};
function renderMo(){
  const r=moGet();
  if(!r.length){$('#moList').innerHTML='';$('#moChart').innerHTML='<p class="src-list">Add some months for the chart to appear.</p>';return;}
  const max=Math.max(...r.map(m=>Math.max(Math.abs(m.rev-m.exp),Math.abs(m.cin-m.cout))),1);
  $('#moChart').innerHTML='<div style="display:flex;gap:10px;align-items:flex-end;overflow-x:auto;padding:6px 2px;min-height:150px">'+
    r.map(m=>{
      const p=m.rev-m.exp,c=m.cin-m.cout;
      const hp=Math.round(Math.abs(p)/max*110),hc=Math.round(Math.abs(c)/max*110);
      return '<div style="min-width:52px;text-align:center">'+
        '<div style="display:flex;gap:3px;align-items:flex-end;justify-content:center;height:120px">'+
        '<div title="Profit" style="width:16px;background:'+(p>=0?'var(--ok)':'var(--bad)')+';height:'+hp+'px;border-radius:4px 4px 0 0"></div>'+
        '<div title="Cash" style="width:16px;background:var(--gold2);height:'+hc+'px;border-radius:4px 4px 0 0;opacity:'+(c>=0?'1':'.4')+'"></div>'+
        '</div><div style="font-size:10.5px;color:var(--ink-dim);margin-top:4px">'+m.lbl+'</div></div>';
    }).join('')+'</div>'+
    '<p class="src-list" style="margin-top:2px">🟩 Monthly profit (red = loss) — 🟨 Net cash (faded = negative)</p>';
  $('#moList').innerHTML='<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>Month</th><th>Revenue</th><th>Expense</th><th>Profit</th><th>Net cash</th><th></th></tr>'+
    r.map(m=>{
      const p=m.rev-m.exp,c=m.cin-m.cout;
      return '<tr><td>'+m.lbl+'</td><td>'+fmt2(m.rev)+'</td><td>'+fmt2(m.exp)+'</td><td style="color:'+(p>=0?'var(--ok)':'var(--bad)')+'">'+fmt2(p)+'</td><td style="color:'+(c>=0?'var(--ok)':'var(--bad)')+'">'+fmt2(c)+'</td><td><button class="tb-row-del" data-mo="'+m.id+'">✕</button></td></tr>';
    }).join('')+'</table></div>';
  $$('.tb-row-del[data-mo]').forEach(b=>b.onclick=()=>{moSave(moGet().filter(x=>x.id!==+b.dataset.mo));renderMo();});
}
renderMo();

/* ---------- v3: backup ---------- */
const BKKEYS=['rafiq_tb','rafiq_journal','rafiq_ledger','rafiq_docs','rafiq_payroll','rafiq_taxcal','rafiq_budget','rafiq_parties','rafiq_inv','rafiq_company','rafiq_assets','rafiq_months','rafiq_audit'];
$('#bkExport').onclick=()=>{
  const data={app:'rafiq-backup',ver:3,date:new Date().toISOString()};
  BKKEYS.forEach(k=>{const v=LS.getItem(k);if(v!==null){try{data[k]=JSON.parse(v)}catch(e){}}});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  a.download='rafiq-backup-'+new Date().toISOString().slice(0,10)+'.json';
  a.click();URL.revokeObjectURL(a.href);
  $('#bkMsg').innerHTML='<p class="src-list" style="color:var(--ok);margin-top:8px">Backup exported — keep the file somewhere safe.</p>';
};
$('#bkFile').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const rd=new FileReader();
  rd.onload=()=>{
    try{
      const data=JSON.parse(rd.result);
      if(data.app!=='rafiq-backup')throw new Error('bad');
      if(!confirm('Replace all current data with the backup dated '+arNum((data.date||'').slice(0,10))+'?'))return;
      BKKEYS.forEach(k=>{if(data[k]!==undefined)LS.setItem(k,JSON.stringify(data[k]));});
      location.reload();
    }catch(err){
      $('#bkMsg').innerHTML='<p class="src-list" style="color:var(--bad);margin-top:8px">This file is not a valid backup of the app.</p>';
    }
  };
  rd.readAsText(f);
};

/* ---------- v3: tools navigation ---------- */
$$('.tool-card').forEach(c=>c.onclick=()=>{
  $('#toolsListWrap').style.display='none';
  $$('.tool-view').forEach(v=>v.style.display='none');
  $('#tool-'+c.dataset.tl).style.display='';
});
$$('.tool-back').forEach(b=>b.onclick=()=>{
  $$('.tool-view').forEach(v=>v.style.display='none');
  $('#toolsListWrap').style.display='';
});

/* ---------- v3: Arabic–English glossary (bilingual content by decision) ---------- */
const GLOSS=[
['Trial balance','Trial Balance'],['Income statement','Income Statement'],['Statement of financial position','Balance Sheet / Statement of Financial Position'],
['Cash flow','Cash Flow Statement'],['Equity','Equity'],['قيد اليومية','Journal Entry'],
['دفتر الأستاذ','General Ledger'],['المدين / الدائن','Debit / Credit'],['Current assets','Current Assets'],
['Fixed assets','Fixed Assets'],['الخصوم المتداولة','Current Liabilities'],['مجمع الإهلاك','Accumulated Depreciation'],
['الإهلاك','Depreciation'],['الإطفاء','Amortization'],['الذمم المدينة','Accounts Receivable'],['الذمم الدائنة','Accounts Payable'],
['Inventory','Inventory'],['Cost of sales','Cost of Goods Sold (COGS)'],['مجمل الربح','Gross Profit'],['صافي الدخل','Net Income'],
['الأرباح المرحلة','Retained Earnings'],['Drawings','Drawings'],['رأس المال العامل','Working Capital'],
['المصروف المستحق','Accrued Expense'],['الإيراد المستحق','Accrued Revenue'],['المصروف المقدم','Prepaid Expense'],
['الإيراد المقدم','Unearned / Deferred Revenue'],['المخصص','Provision'],['احتياطي','Reserve'],['مخصص الديون المشكوك فيها','Allowance for Doubtful Debts'],
['Bank reconciliation','Bank Reconciliation'],['ضريبة القيمة المضافة','Value Added Tax (VAT)'],['Withholding tax','Withholding Tax (WHT)'],
['Zakat','Zakat'],['القيمة العادلة','Fair Value'],['القيمة الدفترية','Book Value / Carrying Amount'],['القيمة التخريدية','Salvage / Residual Value'],
['العمر الإنتاجي','Useful Life'],['القيمة الحالية','Present Value'],['القيمة المستقبلية','Future Value'],['معدل الخصم','Discount Rate'],
['Break-even','Break-even Point'],['هامش المساهمة','Contribution Margin'],['الموازنة التقديرية','Budget'],['الانحراف','Variance'],
['التكاليف الثابتة','Fixed Costs'],['التكاليف المتغيرة','Variable Costs'],['التكلفة الغارقة','Sunk Cost'],['التكلفة الحدية','Marginal Cost'],
['المراجعة الداخلية','Internal Audit'],['المراجعة الخارجية','External Audit'],['القوائم المالية الموحدة','Consolidated Financial Statements'],
['الاستحقاق المحاسبي','Accrual Basis'],['الأساس النقدي','Cash Basis'],['الاستمرارية','Going Concern'],['الأهمية النسبية','Materiality'],
['الحيطة والحذر','Prudence / Conservatism'],['الإفصاح','Disclosure'],['الإيضاحات المتممة','Notes to Financial Statements'],
['الأصل المالي','Financial Asset'],['المشتقات المالية','Derivatives'],['عقود الإيجار','Leases (IFRS 16)'],['حق الاستخدام','Right-of-Use Asset'],
['التدقيق الشرعي','Sharia Audit'],['Social insurance','GOSI / Social Insurance'],['مكافأة نهاية الخدمة','End of Service Benefit (EOSB)'],
['الفاتورة الإلكترونية','E-Invoice (Fatoora)'],['المركز المالي الافتتاحي','Opening Balance Sheet'],['أعمار الذمم','Aging of Receivables'],
['رأس المال المدفوع','Paid-up Capital'],['العلاوة / الخصم','Premium / Discount'],['التضخم','Inflation'],['السيولة','Liquidity'],['الملاءة','Solvency']
];
function renderGloss(){
  const q=($('#glossQ').value||'').trim().toLowerCase();
  const list=GLOSS.filter(([a,e])=>!q||a.includes(q)||e.toLowerCase().includes(q));
  $('#glossList').innerHTML=list.length?list.map(([a,e])=>
    '<div class="bank-row"><span style="font-size:14px">'+a+'</span><b style="font-size:13px;color:var(--gold2);text-align:left" dir="ltr">'+e+'</b></div>').join('')
    :'<p class="src-list">No matching terms.</p>';
}
$('#glossQ').oninput=renderGloss;
$('#goGloss').onclick=()=>{
  $('#guidesListWrap').style.display='none';$('#glossDetail').style.display='';renderGloss();
};
$('#glossBack').onclick=()=>{$('#glossDetail').style.display='none';$('#guidesListWrap').style.display='';};

/* ---------- v3: audit questions ---------- */
const QUIZ=[
['أي مما يلي يُصنف أصلًا متداولًا؟',['الآلات والمعدات','Inventory','Long-term loans','Capital'],1,'المخزون يُتوقع تحويله لنقد خلال دورة التشغيل.'],
['باع منشأة بضاعة بمبلغ ١١٥٠ ريالًا شاملة ض.ق.م ١٥% نقدًا. قيمة ضريبة المخرجات؟',['١٧٢٫٥','١٥٠','١٥٦٫٧٥','١١٥'],1,'الضريبة = ١١٥٠ × ١٥/١١٥ = ١٥٠.'],
['وفق IFRS 16، يعالج عقد الإيجار التشغيلي لدى المستأجر بـ:',['مصروف إيجار مباشر','إثبات حق استخدام والتزام إيجار','إيضاح فقط دون إثبات','أصل عند السداد فقط'],1,'IFRS 16 يلغي التمييز بين تشغيلي وتمويلي لدى المستأجر.'],
['أصل بتكلفة ٦٠ ألفًا وتخريدية ٦ آلاف وعمره ٦ سنوات، قسط الإهلاك الثابت السنوي؟',['١٠ آلاف','٩ آلاف','٦ آلاف','١١ ألف'],1,'(٦٠−٦)÷٦ = ٩ آلاف.'],
['زكاة المنشأة السعودية تُحسب بمعدل:',['٢%','٢٫٥%','٥%','١٥%'],1,'٢٫٥% of الوعاء الزكوي عن السنة الهجرية.'],
['نسبة التداول = ',['الأصول المتداولة ÷ الخصوم المتداولة','النقدية ÷ الخصوم','صافي الربح ÷ المبيعات','الأصول ÷ الملكية'],0,'تقيس قدرة المنشأة على سداد التزاماتها قصيرة الأجل.'],
['إشعار الدائن الصادر للعميل يعني:',['زيادة مديونية العميل','تخفيض مديونية العميل','تحصيل مبلغ','إلغاء العميل'],1,'الإشعار الدائن يخفض ما للمنشأة على العميل (مرتجع أو تسوية).'],
['متى يُعترف بالإيراد وفق IFRS 15؟',['عند قبض النقد','عند إشباع التزام الأداء','عند توقيع العقد','نهاية السنة'],1,'الاعتراف عند انتقال السيطرة على السلعة أو الخدمة.'],
['نقطة التعادل (وحدة) = ',['ثابتة ÷ سعر البيع','ثابتة ÷ هامش المساهمة','متغيرة ÷ السعر','ثابتة × السعر'],1,'هامش المساهمة = سعر البيع − التكلفة المتغيرة.'],
['اشتراكات التأمينات (حصة الموظف السعودي) تقريبًا:',['٩٫٧٥%','١١٫٧٥%','٢%','١٥%'],0,'٩% معاشات + ٠٫٧٥% ساند of الأساسي والسكن.'],
['القيد المزدوج يعني:',['قيدين في يومين','مدين يساوي دائنًا لكل عملية','تسجيل الإيراد مرتين','ترحيل الأستاذ مرتين'],1,'لكل عملية طرف مدين وطرف دائن بالمبلغ نفسه.'],
['التي لا تُخصم ضريبة مدخلاتها:',['مشتريات بضاعة خاضعة','مصروفات نشاط معفى','أصول للنشاط الخاضع','خدمات استشارية'],1,'المشتريات المرتبطة بنشاط معفى لا تُخصم.'],
['مكافأة نهاية الخدمة لمن خدم ٧ سنوات وأُنهي عقده، بأجر ٦ آلاف:',['٢١ ألف','٤٢ ألف','٢٧ ألف','٣٦ ألف'],2,'نصف شهر×٥ + شهر×٢ = ٤٫٥ شهر × ٦ آلاف = ٢٧ ألف.']
];
let qzI=0,qzScore=0;
function renderQuiz(){
  if(qzI>=QUIZ.length){
    $('#quizBody').innerHTML='<div class="zk-verdict" style="font-size:17px">انتهى الاختبار: '+arNum(qzScore)+' of '+arNum(QUIZ.length)+' ✓</div>'+
      '<p class="src-list" style="text-align:center;margin-top:6px">'+(qzScore>=10?'ممتاز — مستوى قريب of جاهزية الزمالة.':qzScore>=7?'جيد — راجع النقاط التي أخطأت فيها.':'تحتاج مراجعة — عد للأدلة في التطبيق وكرر المحاولة.')+'</p>'+
      '<button class="btn" id="qzRestart" style="width:100%;margin-top:10px">إعادة الاختبار</button>';
    $('#qzRestart').onclick=()=>{qzI=0;qzScore=0;renderQuiz();};
    return;
  }
  const [q,opts,correct,why]=QUIZ[qzI];
  $('#quizBody').innerHTML='<p class="src-list">سؤال '+arNum(qzI+1)+' of '+arNum(QUIZ.length)+'</p>'+
    '<div class="card-title" style="font-size:15px;margin:8px 0">'+q+'</div>'+
    opts.map((o,i)=>'<button class="btn ghost" data-qz="'+i+'" style="width:100%;margin-bottom:6px;text-align:right">'+o+'</button>').join('')+
    '<div id="qzFeed"></div>';
  $$('#quizBody [data-qz]').forEach(b=>b.onclick=()=>{
    const pick=+b.dataset.qz, ok=pick===correct;
    if(ok)qzScore++;
    $$('#quizBody [data-qz]').forEach(x=>{x.disabled=true;if(+x.dataset.qz===correct)x.style.borderColor='var(--ok)';});
    if(!ok)b.style.borderColor='var(--bad)';
    $('#qzFeed').innerHTML='<div class="zk-verdict" style="color:'+(ok?'var(--ok)':'var(--bad)')+'">'+(ok?'✓ صحيح':'✗ خطأ — الصواب: '+opts[correct])+'</div>'+
      '<p class="src-list" style="margin-top:4px">'+why+'</p>'+
      '<button class="btn" id="qzNext" style="width:100%;margin-top:8px">'+(qzI+1<QUIZ.length?'السؤال التالي':'عرض النتيجة')+'</button>';
    $('#qzNext').onclick=()=>{qzI++;renderQuiz();};
  });
}
$('#goQuiz').onclick=()=>{
  $('#guidesListWrap').style.display='none';$('#quizDetail').style.display='';
  qzI=0;qzScore=0;renderQuiz();
};
$('#quizBack').onclick=()=>{$('#quizDetail').style.display='none';$('#guidesListWrap').style.display='';};

/* ---------- v4: الوضع النهاري/الليلي ---------- */
function applyTheme(){
  const t=LS.getItem('rafiq_theme')||'dark';
  document.body.classList.toggle('light',t==='light');
  $('#themeBtn').textContent=t==='light'?'🌙':'🌞';
}
$('#themeBtn').onclick=()=>{
  LS.setItem('rafiq_theme',document.body.classList.contains('light')?'dark':'light');
  applyTheme();
};
applyTheme();

/* ---------- v4: طباعة ومشاركة أي تقرير ---------- */
function printEl(id){
  const el=document.getElementById(id);if(!el)return;
  el.classList.add('printing');document.body.classList.add('print-one');
  window.print();
  setTimeout(()=>{el.classList.remove('printing');document.body.classList.remove('print-one');},500);
}
async function shareText(title,text){
  text=title+'\n'+text+'\n— of تطبيق رفيق المحاسب: https://rafiq.itqan-ifrs.com/';
  try{
    if(navigator.share){await navigator.share({title,text});}
    else{window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');}
  }catch(e){}
}
$('#stmtShare').onclick=()=>{
  const names={is:'Income statement',bs:'Statement of financial position',eq:'Equity',cf:'Cash flow',an:'Financial analysis',bg:'Budget'};
  const txt=$('#stmtBody').innerText.replace(/\n{2,}/g,'\n').slice(0,1200);
  shareText(names[curStmt]||'تقرير مالي',txt);
};
function addReportBar(afterId,printId,shareTitle,getText){
  const host=document.getElementById(afterId);if(!host)return;
  const bar=document.createElement('div');
  bar.className='tb-actions';bar.style.marginTop='8px';
  bar.innerHTML='<button class="btn ghost" style="flex:1">🖨 Print or save PDF</button><button class="btn ghost" style="flex:1">📤 Share</button>';
  const [pb,sb]=bar.children;
  pb.onclick=()=>printEl(printId);
  sb.onclick=()=>{const t=getText();if(t)shareText(shareTitle,t);};
  host.after(bar);
}
addReportBar('lgOut','lgOut','كشف حساب',()=>$('#lgOut').innerText.trim()||null);
addReportBar('prTable','calc-payroll','مسير الرواتب',()=>$('#prTable').innerText.trim()||null);
addReportBar('faList','tool-assets','Fixed asset register',()=>$('#faList').innerText.trim()||null);
addReportBar('moList','tool-months','Monthly analysis',()=>$('#moList').innerText.trim()||null);
addReportBar('dpResult','calc-dep','جدول الإهلاك',()=>$('#dpResult').innerText.trim()||null);
addReportBar('ivResult','calc-inv','Inventory calculator',()=>$('#ivResult').innerText.trim()||null);
addReportBar('lnResult','calc-loan','جدول سداد القرض',()=>$('#lnResult').innerText.trim()||null);
addReportBar('rcResult','calc-recon','Bank reconciliation',()=>$('#rcResult').innerText.trim()||null);
addReportBar('beResult','calc-be','Break-even',()=>$('#beResult').innerText.trim()||null);

/* ---------- v4.1: مخصص الديون المشكوك فيها IFRS 9 ---------- */
const ECL_L=['Not due / 0–30 days','31–60 days','61–90 days','91–180 days','181–365 days','More than 365 days'];
$('#eclCalc').onclick=()=>{
  let tB=0,tE=0;
  const rows=ECL_L.map((l,i)=>{
    const b=numVal('eclB'+i)||0,r=numVal('eclR'+i)||0,e=b*r/100;
    tB+=b;tE+=e;
    if(b<=0)return '';
    return '<tr><td>'+l+'</td><td>'+fmt2(b)+'</td><td>'+arNum(r)+'%</td><td>'+fmt2(e)+'</td></tr>';
  }).join('');
  if(tB<=0){$('#eclResult').innerHTML='<div class="zk-verdict">أدخل رصيدًا واحدًا على الأقل</div>';return;}
  $('#eclResult').innerHTML='<div class="tbl-scroll" style="margin-top:10px"><table class="tbl"><tr><th>عمر الدين</th><th>الرصيد</th><th>النسبة</th><th>الخسارة المتوقعة</th></tr>'+rows+
    '<tr class="tot"><td>الإجمالي</td><td>'+fmt2(tB)+'</td><td></td><td>'+fmt2(tE)+' ريال</td></tr></table></div>'+
    '<div class="res-box" style="margin-top:8px"><div class="res-line"><span>المخصص المطلوب (ECL)</span><b>'+fmt2(tE)+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">القيد المقترح عند تكوين المخصص:<br>من ح/ مصروف الديون المشكوك فيها '+fmt2(tE)+'<br>إلى ح/ مخصص الديون المشكوك فيها '+fmt2(tE)+'</p>'+
    '<p class="src-list" style="margin-top:6px">IFRS 9 يلزم بالاعتراف بالخسائر المتوقعة لا المحققة فقط — راجع النسب مع تجربتك مع عملائك.</p>';
};
addReportBar('eclResult','calc-ecl','مخصص الديون المشكوك فيها',()=>$('#eclResult').innerText.trim()||null);

/* ---------- v4.1: الدخل الشامل الآخر يحدّث قائمة الدخل مباشرة ---------- */
$('#cfOci').oninput=()=>{if(curStmt==='is')renderStmt();};

/* ---------- v5: محول العملات بأسعار حية ---------- */
const FX_CURS=[['SAR','Saudi riyal'],['USD','US dollar'],['EUR','Euro'],['GBP','Pound sterling'],['AED','UAE dirham'],['KWD','Kuwaiti dinar'],['BHD','Bahraini dinar'],['QAR','Qatari riyal'],['OMR','Omani rial'],['EGP','Egyptian pound'],['JOD','Jordanian dinar'],['INR','Indian rupee'],['PKR','Pakistani rupee'],['PHP','Philippine peso'],['CNY','Chinese yuan'],['JPY','Japanese yen'],['TRY','Turkish lira'],['CHF','Swiss franc'],['CAD','Canadian dollar'],['AUD','Australian dollar']];
const fxGet=()=>{try{return JSON.parse(LS.getItem('rafiq_fx')||'null')}catch(e){return null}};
(function(){
  const opts=FX_CURS.map(([c,n])=>'<option value="'+c+'">'+c+' — '+n+'</option>').join('');
  $('#fxFrom').innerHTML=opts;$('#fxTo').innerHTML=opts;
  $('#fxFrom').value='SAR';$('#fxTo').value='USD';
})();
async function fxLoad(force){
  const note=$('#fxNote');
  try{
    const r=await fetch('https://open.er-api.com/v6/latest/USD');
    if(!r.ok)throw 0;
    const j=await r.json();
    if(!j||!j.rates||!j.rates.SAR)throw 0;
    LS.setItem('rafiq_fx',JSON.stringify({rates:j.rates,time:j.time_last_update_utc||''}));
    note.textContent='Rates updated on '+arNum(j.time_last_update_utc||'')+' — source: open.er-api.com (daily update)';
    note.style.color='var(--ok)';
    return true;
  }catch(e){
    const c=fxGet();
    if(c)note.textContent='لا يوجد اتصال — تظهر آخر أسعار محفوظة بتاريخ '+arNum(c.time||'');
    else note.textContent='لا يوجد اتصال ولا توجد أسعار محفوظة بعد — اتصل بالإنترنت مرة واحدة على الأقل';
    note.style.color='var(--ink-dim)';
    return false;
  }
}
$('#fxRefresh').onclick=()=>fxLoad(true);
$('#fxCalc').onclick=()=>{
  const c=fxGet();
  const amt=numVal('fxAmt');
  if(amt<=0){$('#fxResult').innerHTML='<div class="zk-verdict">أدخل المبلغ</div>';return;}
  if(!c){$('#fxResult').innerHTML='<div class="zk-verdict">لا توجد أسعار محفوظة — اتصل بالإنترنت واضغط تحديث الأسعار</div>';return;}
  const f=$('#fxFrom').value,t=$('#fxTo').value;
  const rf=c.rates[f],rt=c.rates[t];
  if(!rf||!rt){$('#fxResult').innerHTML='<div class="zk-verdict">عملة غير متوفرة في الأسعار المحفوظة</div>';return;}
  const out=amt*rt/rf;
  const cn=c=>{const x=FX_CURS.find(a=>a[0]===c);return x?x[1]:c;};
  $('#fxResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>'+fmt2(amt)+' '+cn(f)+'</span><b>'+fmt2(out)+' '+cn(t)+'</b></div>'+
    '<div class="res-line"><span>سعر الصرف: ١ '+f+'</span><b>'+(Math.round(rt/rf*1000000)/1000000)+' '+t+'</b></div></div>'+
    '<p class="src-list" style="margin-top:6px">الأسعار بتاريخ '+arNum(c.time||'')+' — إرشادية للمعلومة، والقيود تثبت بسعر البنك الفعلي.</p>';
};
fxLoad(false);

/* ---------- v5: قائمة الدخل وفق IFRS 18 ---------- */
$('#f18Calc').onclick=()=>{
  const rev=numVal('f18Rev'),cogs=numVal('f18Cogs'),opex=numVal('f18Opex');
  const inv=numVal('f18Inv'),fin=numVal('f18Fin'),tax=numVal('f18Tax'),disc=numVal('f18Disc');
  const op=rev-cogs-opex;
  const pbfit=op+inv;
  const pbt=pbfit-fin;
  const net=pbt-tax+disc;
  const row=(l,v,cls)=>'<tr'+(cls?' class="'+cls+'"':'')+'><td>'+l+'</td><td>'+fmt2(v)+'</td></tr>';
  $('#f18Result').innerHTML='<div class="tbl-scroll" style="margin-top:10px"><table class="tbl">'+
    '<tr><th>قائمة الدخل عن الفترة (تصنيف IFRS 18)</th><th>ريال</th></tr>'+
    row('Revenue',rev)+row('(−) Cost of sales',cogs)+row('(−) Operating expenses',opex)+
    row('ربح التشغيل (مجموع فرعي إلزامي)',op,'tot')+
    row('إيرادات استثمارية',inv)+
    row('الربح قبل التمويل وضرائب الدخل (مجموع فرعي إلزامي)',pbfit,'tot')+
    row('(−) مصروفات تمويل',fin)+
    row('الربح قبل ضريبة الدخل',pbt,'tot')+
    row('(−) Income tax expense',tax)+
    (disc?row('نتيجة العمليات غير المستمرة',disc):'')+
    row('صافي '+((net)>=0?'الربح':'loss')+' للفترة',net,'tot')+
    '</table></div>'+
    '<p class="src-list" style="margin-top:8px">ملاحظة معيارية: IFRS 18 (صدر ٢٠٢٤، إلزامي of ١ يناير ٢٠٢٧ مع جواز التطبيق المبكر) يلزم بهذين المجموعين الفرعيين وبفئات التشغيل والاستثمار والتمويل وضرائب الدخل والعمليات غير المستمرة. وإذا عرضت المنشأة «مقاييس أداء تحددها الإدارة» خارج المعايير فيلزم الإفصاح عنها في إيضاح واحد مستقل مع تسويتها لأقرب مجموع فرعي معياري.</p>';
};
addReportBar('f18Result','calc-if18','قائمة الدخل IFRS 18',()=>$('#f18Result').innerText.trim()||null);

/* ---------- v5: الثروات المعدنية IFRS 6 + IAS 37 ---------- */
$('#mnCalc').onclick=()=>{
  const ee=numVal('mnEe'),pre=numVal('mnPre'),open=numVal('mnOpen'),imp=numVal('mnImp');
  const bal=open+ee-imp;
  $('#mnResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>أصول الاستكشاف والتقييم آخر المدة</span><b>'+fmt2(bal)+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">وفق IFRS 6: تُرسمل تكاليف الاستكشاف والتقييم كأصل، بينما مصروفات ما قبل الاستكشاف'+(pre>0?' ('+fmt2(pre)+' ريال)':'')+' تُحمّل على قائمة الدخل مباشرة. يُفحص هبوط القيمة وفق IAS 36 عند وجود مؤشرات، ويُعاد تصنيف الأصل إلى أصل تطوير/تعدين (IAS 16) عند إثبات الجدوى الفنية والجدوى التجارية لاستخراج الموارد.</p>'+
    (ee>0?'<p class="src-list" style="margin-top:6px">قيد الرسملة:<br>من ح/ أصول الاستكشاف والتقييم '+fmt2(ee)+'<br>إلى ح/ النقدية أو الدائنون '+fmt2(ee)+'</p>':'')+
    (imp>0?'<p class="src-list" style="margin-top:6px">قيد الهبوط:<br>من ح/ خسارة هبوط القيمة '+fmt2(imp)+'<br>إلى ح/ أصول الاستكشاف والتقييم '+fmt2(imp)+'</p>':'');
};
$('#mnPvCalc').onclick=()=>{
  const cost=numVal('mnCost'),yrs=numVal('mnYrs'),rate=numVal('mnRate')/100;
  if(cost<=0||yrs<=0||rate<=0){$('#mnPvResult').innerHTML='<div class="zk-verdict">أدخل التكلفة والسنوات ومعدل الخصم</div>';return;}
  const pv=cost/Math.pow(1+rate,yrs);
  const unw=pv*rate;
  $('#mnPvResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>القيمة الحالية للمخصص اليوم</span><b>'+fmt2(pv)+' ريال</b></div>'+
    '<div class="res-line"><span>مصروف فك الخصم للسنة الأولى</span><b>'+fmt2(unw)+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">وفق IAS 37: يُعترف بمخصص إعادة التأهيل بأفضل تقدير للالتزام الحالي، وبقيمته الحالية عندما يكون أثر القيمة الزمنية جوهريًا. القيد عند الاعتراف:<br>من ح/ أصل إعادة التأهيل (يُضاف لتكلفة أصل التعدين ويُستهلك معه) '+fmt2(pv)+'<br>إلى ح/ مخصص إعادة التأهيل '+fmt2(pv)+'<br>وسنويًا: of ح/ مصروف تمويل (فك الخصم) '+fmt2(unw)+' إلى ح/ مخصص إعادة التأهيل '+fmt2(unw)+' — ويزداد المصروف كل سنة مع اقتراب الالتزام.</p>';
};
addReportBar('mnPvResult','calc-mining','الثروات المعدنية IFRS 6 و IAS 37',()=>($('#mnResult').innerText+$('#mnPvResult').innerText).trim()||null);

/* ---------- v5: النشاط الزراعي IAS 41 ---------- */
$('#agCalc').onclick=()=>{
  const open=numVal('agOpen'),buy=numVal('agBuy'),fv=numVal('agFv'),cts=numVal('agCts')/100,harv=numVal('agHarv');
  if(fv<=0){$('#agResult').innerHTML='<div class="zk-verdict">أدخل القيمة العادلة آخر المدة</div>';return;}
  const fvlcs=fv*(1-cts);
  const carry=open+buy;
  const gain=fvlcs-carry;
  const gl=gain>=0;
  $('#agResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>القيمة العادلة ناقص تكاليف البيع آخر المدة</span><b>'+fmt2(fvlcs)+' ريال</b></div>'+
    '<div class="res-line"><span>'+(gl?'profit':'خسارة')+' تغير القيمة العادلة (قائمة الدخل)</span><b>'+fmt2(Math.abs(gain))+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">وفق IAS 41: تُقاس الأصول الحيوية بالقيمة العادلة ناقص تكاليف البيع، ويُعترف بالتغير في قائمة الدخل. القيد:<br>'+
    (gl?'من ح/ الأصول الحيوية '+fmt2(gain)+'<br>إلى ح/ أرباح تغير القيمة العادلة للأصول الحيوية '+fmt2(gain)
       :'من ح/ خسائر تغير القيمة العادلة للأصول الحيوية '+fmt2(-gain)+'<br>إلى ح/ الأصول الحيوية '+fmt2(-gain))+'</p>'+
    (harv>0?'<p class="src-list" style="margin-top:6px">المحصول عند الحصاد يُقاس بالقيمة العادلة ناقص تكاليف البيع ('+fmt2(harv)+' ريال) ويُعترف به كإيراد، ثم يتحول إلى مخزون يخضع لـ IAS 2:<br>من ح/ مخزون — محاصيل '+fmt2(harv)+'<br>إلى ح/ إيراد المحصول عند الحصاد '+fmt2(harv)+'</p>':'');
};
addReportBar('agResult','calc-agri','النشاط الزراعي IAS 41',()=>$('#agResult').innerText.trim()||null);

/* ---------- v5: العقارات الاستثمارية IAS 40 ---------- */
let ipModel='cost';
$$('#calc-ip .seg-b').forEach(b=>b.onclick=()=>{
  ipModel=b.dataset.t;
  $$('#calc-ip .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#ipDepRow').style.display=ipModel==='cost'?'':'none';
  $('#ipFvRow').style.display=ipModel==='fv'?'':'none';
});
$('#ipCalc').onclick=()=>{
  const open=numVal('ipOpen');
  if(open<=0){$('#ipResult').innerHTML='<div class="zk-verdict">أدخل القيمة الدفترية أول المدة</div>';return;}
  let h='';
  if(ipModel==='cost'){
    const dep=numVal('ipDep');
    const end=open-dep;
    h='<div class="res-box" style="margin-top:8px">'+
      '<div class="res-line"><span>القيمة الدفترية آخر المدة</span><b>'+fmt2(end)+' ريال</b></div></div>'+
      '<p class="src-list" style="margin-top:8px">نموذج التكلفة: يُقاس العقار بالتكلفة ناقص الإهلاك المتراكم والهبوط (كما في IAS 16)، مع إلزامية الإفصاح عن القيمة العادلة في الإيضاحات.'+
      (dep>0?'<br>قيد الإهلاك السنوي:<br>من ح/ مصروف إهلاك العقارات الاستثمارية '+fmt2(dep)+'<br>إلى ح/ مجمع إهلاك العقارات الاستثمارية '+fmt2(dep):'')+'</p>';
  }else{
    const fv=numVal('ipFv');
    if(fv<=0){$('#ipResult').innerHTML='<div class="zk-verdict">أدخل القيمة العادلة آخر المدة</div>';return;}
    const gain=fv-open, gl=gain>=0;
    h='<div class="res-box" style="margin-top:8px">'+
      '<div class="res-line"><span>القيمة الدفترية آخر المدة (= القيمة العادلة)</span><b>'+fmt2(fv)+' ريال</b></div>'+
      '<div class="res-line"><span>'+(gl?'profit':'خسارة')+' تغير القيمة العادلة (قائمة الدخل)</span><b>'+fmt2(Math.abs(gain))+' ريال</b></div></div>'+
      '<p class="src-list" style="margin-top:8px">نموذج القيمة العادلة: يُقاس العقار بالقيمة العادلة، ويُعترف بالتغير في قائمة الدخل، ولا يُحسب إهلاك.<br>القيد:<br>'+
      (gl?'من ح/ العقارات الاستثمارية '+fmt2(gain)+'<br>إلى ح/ أرباح تغير القيمة العادلة '+fmt2(gain)
         :'من ح/ خسائر تغير القيمة العادلة '+fmt2(-gain)+'<br>إلى ح/ العقارات الاستثمارية '+fmt2(-gain))+'</p>';
  }
  h+='<p class="src-list" style="margin-top:6px">وفق IAS 40: العقار الاستثماري هو المحتفظ به لتحقيق إيجارات أو لارتفاع قيمته أو كليهما، والاختيار بين النموذجين سياسة محاسبية تطبق باستمرار على كل العقارات الاستثمارية، ولا يُنقل العقار of أو إلى العقارات الاستثمارية إلا عند تغير الاستخدام.</p>';
  $('#ipResult').innerHTML=h;
};
addReportBar('ipResult','calc-ip','العقارات الاستثمارية IAS 40',()=>$('#ipResult').innerText.trim()||null);

/* ---------- v5: أصول معدة للبيع IFRS 5 ---------- */
$('#hfCalc').onclick=()=>{
  const carry=numVal('hfCarry'),fv=numVal('hfFv'),cts=numVal('hfCts');
  if(carry<=0||fv<=0){$('#hfResult').innerHTML='<div class="zk-verdict">أدخل القيمة الدفترية والقيمة العادلة</div>';return;}
  const fvlcs=fv-cts;
  const meas=Math.min(carry,fvlcs);
  const loss=carry-fvlcs;
  $('#hfResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>القيمة العادلة ناقص تكاليف البيع</span><b>'+fmt2(fvlcs)+' ريال</b></div>'+
    '<div class="res-line"><span>القياس بعد التصنيف (الأقل)</span><b>'+fmt2(meas)+' ريال</b></div>'+
    (loss>0?'<div class="res-line"><span>خسارة الهبوط المعترف بها</span><b>'+fmt2(loss)+' ريال</b></div>':'<div class="res-line"><span>لا خسارة — الدفترية أقل</span><b>—</b></div>')+
    '</div>'+
    '<p class="src-list" style="margin-top:8px">وفق IFRS 5: يُصنف الأصل «معدًا للبيع» عندما يكون متاحًا للبيع الفوري بحالته الراهنة ويكون بيعه شديد الاحتمال (متوقع خلال سنة). يُقاس بالأقل of القيمة الدفترية والقيمة العادلة ناقص تكاليف البيع، ويتوقف إهلاكه of تاريخ التصنيف.'+
    (loss>0?'<br>قيد الهبوط عند التصنيف:<br>من ح/ خسارة هبوط أصول معدة للبيع '+fmt2(loss)+'<br>إلى ح/ الأصل (أو مجمع الهبوط) '+fmt2(loss):'')+'</p>'+
    '<p class="src-list" style="margin-top:6px">إذا كان الأصل يمثل «عملية غير مستمرة» (مكون رئيسي أو خط أعمال تُخلى عنه): تُعرض نتيجته بعد الضريبة في سطر واحد مستقل في قائمة الدخل (كما في حاسبة IFRS 18 لدينا)، ويُعاد عرض المقارنات.</p>';
};
addReportBar('hfResult','calc-hfs','أصول معدة للبيع IFRS 5',()=>$('#hfResult').innerText.trim()||null);

/* ---------- v6: الضرائب المؤجلة IAS 12 ---------- */
$('#dtCalc').onclick=()=>{
  const kind=$('#dtKind').value,carry=numVal('dtCarry'),base=numVal('dtBase'),rate=numVal('dtRate')/100;
  if(rate<=0){$('#dtResult').innerHTML='<div class="zk-verdict">أدخل معدل الضريبة</div>';return;}
  const diff=carry-base;
  // أصل: فرق موجب = خاضع للضريبة (التزام مؤجل)؛ سالب = قابل للخصم (أصل مؤجل). الالتزام بالعكس.
  const taxable=kind==='asset'?diff>0:diff<0;
  const amt=Math.abs(diff)*rate;
  const label=taxable?'التزام ضريبة مؤجلة':'أصل ضريبة مؤجلة';
  $('#dtResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>الفرق المؤقت</span><b>'+fmt2(Math.abs(diff))+' ريال '+(taxable?'(خاضع للضريبة)':'(قابل للخصم)')+'</b></div>'+
    '<div class="res-line"><span>'+label+'</span><b>'+fmt2(amt)+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">القيد:<br>'+
    (taxable?'من ح/ مصروف ضريبة الدخل المؤجلة '+fmt2(amt)+'<br>إلى ح/ التزام ضريبة مؤجلة '+fmt2(amt)
            :'من ح/ أصل ضريبة مؤجلة '+fmt2(amt)+'<br>إلى ح/ مصروف ضريبة الدخل المؤجلة (تخفيض) '+fmt2(amt))+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IAS 12: الفرق المؤقت = القيمة الدفترية − الأساس الضريبي. للأصل: الفرق الموجب ينشئ التزامًا مؤجلًا والسالب أصلًا مؤجلًا، وللالتزام العكس. لا يجوز خصم الضرائب المؤجلة لقيمتها الحالية، ولا يُعترف بأصل الضريبة المؤجلة إلا بقدر ما يكون of المرجح توافر أرباح خاضعة للضريبة مستقبلًا لاستخدامه.</p>';
};
addReportBar('dtResult','calc-dtax','الضرائب المؤجلة IAS 12',()=>$('#dtResult').innerText.trim()||null);

/* ---------- v6: هبوط القيمة IAS 36 ---------- */
$('#imCalc').onclick=()=>{
  const carry=numVal('imCarry'),fv=numVal('imFv'),viu=numVal('imViu');
  if(carry<=0){$('#imResult').innerHTML='<div class="zk-verdict">أدخل القيمة الدفترية</div>';return;}
  const rec=Math.max(fv,viu);
  const loss=carry-rec;
  $('#imResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>المبلغ القابل للاسترداد (الأعلى of القيمتين)</span><b>'+fmt2(rec)+' ريال</b></div>'+
    (loss>0?'<div class="res-line"><span>خسارة الهبوط</span><b>'+fmt2(loss)+' ريال</b></div>'
           :'<div class="res-line"><span>لا هبوط — القابل للاسترداد يغطي الدفترية</span><b>✓</b></div>')+'</div>'+
    (loss>0?'<p class="src-list" style="margin-top:8px">القيد:<br>من ح/ خسارة هبوط القيمة '+fmt2(loss)+'<br>إلى ح/ مجمع هبوط الأصل '+fmt2(loss)+'</p>':'')+
    '<p class="src-list" style="margin-top:8px">وفق IAS 36: يُختبر الهبوط عند وجود مؤشرات (وسنويًا للشهرة والأصول غير المحددة العمر). المبلغ القابل للاسترداد هو الأعلى of القيمة العادلة ناقص تكاليف البيع والقيمة الاستخدامية. إن تعذر تقدير التدفقات للأصل منفردًا يُختبر ضمن «وحدة توليد النقدية»، وتوزع الخسارة أولًا على الشهرة ثم على باقي الأصول بنسبتها. يجوز عكس خسارة الهبوط لاحقًا (باستثناء الشهرة — لا يُعكس هبوطها أبدًا).</p>';
};
addReportBar('imResult','calc-imp','اختبار هبوط القيمة IAS 36',()=>$('#imResult').innerText.trim()||null);

/* ---------- v6: التدفقات النقدية IAS 7 بالطريقتين ---------- */
$('#c7Calc').onclick=()=>{
  const cust=numVal('c7Cust'),sup=numVal('c7Sup'),emp=numVal('c7Emp'),oth=numVal('c7Oth'),int=numVal('c7Int'),tax=numVal('c7Tax');
  const direct=cust-sup-emp-oth-int-tax;
  const ni=numVal('c7Ni'),dep=numVal('c7Dep'),inte=numVal('c7IntE');
  const dAr=numVal('c7DAr'),dInv=numVal('c7DInv'),dAp=numVal('c7DAp');
  const indirect=ni+dep+inte-dAr-dInv+dAp-int-tax;
  const row=(l,v,cls)=>'<tr'+(cls?' class="'+cls+'"':'')+'><td>'+l+'</td><td>'+fmt2(v)+'</td></tr>';
  $('#c7Result').innerHTML='<div class="tbl-scroll" style="margin-top:10px"><table class="tbl">'+
    '<tr><th>الطريقة المباشرة — التدفقات التشغيلية</th><th>ريال</th></tr>'+
    row('Cash received from customers',cust)+row('(−) مدفوعة للموردين',sup)+row('(−) مدفوعة للموظفين',emp)+row('(−) مصروفات أخرى مدفوعة',oth)+row('(−) Interest paid',int)+row('(−) Income tax paid',tax)+
    row('صافي التدفق of الأنشطة التشغيلية',direct,'tot')+'</table></div>'+
    '<div class="tbl-scroll" style="margin-top:10px"><table class="tbl">'+
    '<tr><th>الطريقة غير المباشرة — التدفقات التشغيلية</th><th>ريال</th></tr>'+
    row('Net profit before tax',ni)+row('(+) الإهلاك والإطفاء',dep)+row('(+) مصروف الفوائد',inte)+
    row((dAr>=0?'(−) زيادة العملاء':'(+) نقص العملاء'),-dAr)+
    row((dInv>=0?'(−) زيادة المخزون':'(+) نقص المخزون'),-dInv)+
    row((dAp>=0?'(+) زيادة الموردين':'(−) نقص الموردين'),dAp)+
    row('(−) Interest paid',int)+row('(−) ضرائب مدفوعة',tax)+
    row('صافي التدفق of الأنشطة التشغيلية',indirect,'tot')+'</table></div>'+
    '<p class="src-list" style="margin-top:8px">وفق IAS 7: يجوز عرض التدفقات التشغيلية بالطريقة المباشرة (ويُشجَّع عليها) أو غير المباشرة، وكلتاهما تصل لنفس الصافي عند اتساق البيانات. تُعرض الفوائد والضرائب المدفوعة منفصلة في كلتا الطريقتين.</p>';
};
addReportBar('c7Result','calc-cf7','التدفقات النقدية IAS 7',()=>$('#c7Result').innerText.trim()||null);
addReportBar('lsResult','calc-lease','عقد الإيجار IFRS 16',()=>$('#lsResult').innerText.trim()||null);

/* ---------- v6: IFRS 15 ضمانات ---------- */
let wrType='ass';
$$('#calc-warr .seg-b').forEach(b=>b.onclick=()=>{
  wrType=b.dataset.t;
  $$('#calc-warr .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#wrAssRow').style.display=wrType==='ass'?'':'none';
  $('#wrSrvRow').style.display=wrType==='srv'?'':'none';
  $('#wrYrsRow').style.display=wrType==='srv'?'':'none';
});
$('#wrCalc').onclick=()=>{
  if(wrType==='ass'){
    const c=numVal('wrCost');
    if(c<=0){$('#wrResult').innerHTML='<div class="zk-verdict">أدخل تكاليف الإصلاح المتوقعة</div>';return;}
    $('#wrResult').innerHTML='<div class="res-box" style="margin-top:8px"><div class="res-line"><span>مخصص الضمان المطلوب</span><b>'+fmt2(c)+' ريال</b></div></div>'+
      '<p class="src-list" style="margin-top:8px">ضمان التأكيد (assurance-type): يضمن أن المنتج مطابق للمواصفات المتفق عليها، فلا يُعد التزام أداء منفصلًا ويعالج بمخصص وفق IAS 37. القيد عند البيع:<br>من ح/ مصروف الضمان '+fmt2(c)+'<br>إلى ح/ مخصص الضمان '+fmt2(c)+'<br>وعند تنفيذ إصلاحات فعلية: of ح/ مخصص الضمان إلى ح/ النقدية/المخزون.</p>';
  }else{
    const p=numVal('wrPrice'),y=numVal('wrYrs');
    if(p<=0||y<=0){$('#wrResult').innerHTML='<div class="zk-verdict">أدخل سعر الضمان ومدته</div>';return;}
    const perYear=p/y;
    $('#wrResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
      '<div class="res-line"><span>التزام تعاقدي مؤجل (يُعترف به إيرادًا على مدة الضمان)</span><b>'+fmt2(p)+' ريال</b></div>'+
      '<div class="res-line"><span>إيراد كل سنة</span><b>'+fmt2(perYear)+' ريال</b></div></div>'+
      '<p class="src-list" style="margin-top:8px">ضمان الخدمة (service-type): يقدم خدمة إضافية تتجاوز التأكيد، فيُعد التزام أداء منفصلًا، ويُخصص له جزء of سعر المعاملة ويؤجل. القيد عند البيع:<br>من ح/ النقدية '+fmt2(p)+'<br>إلى ح/ التزام تعاقدي — إيراد ضمان مؤجل '+fmt2(p)+'<br>وسنويًا: of ح/ التزام تعاقدي '+fmt2(perYear)+' إلى ح/ إيراد خدمة الضمان '+fmt2(perYear)+'</p>';
  }
};
addReportBar('wrResult','calc-warr','ضمانات IFRS 15',()=>$('#wrResult').innerText.trim()||null);

/* ---------- v6: IFRS 16 بيع وإعادة إيجار ---------- */
$('#slCalc').onclick=()=>{
  const carry=numVal('slCarry'),fv=numVal('slFv'),price=numVal('slPrice'),pv=numVal('slPv');
  if(carry<=0||fv<=0||price<=0||pv<=0){$('#slResult').innerHTML='<div class="zk-verdict">Fill in every field</div>';return;}
  if(pv>=fv){$('#slResult').innerHTML='<div class="zk-verdict">القيمة الحالية لدفعات إعادة الإيجار يجب أن تكون أقل of القيمة العادلة (وإلا لم تنتقل حقوق)</div>';return;}
  const gainTotal=fv-carry;
  const rouRetain=carry*pv/fv;
  const gainRec=gainTotal*(fv-pv)/fv;
  const diff=price-fv;
  let h='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>إجمالي الربح (العادلة − الدفترية)</span><b>'+fmt2(gainTotal)+' ريال</b></div>'+
    '<div class="res-line"><span>أصل حق الاستخدام المحتفظ به ('+fmt2(carry)+' × '+fmt2(pv)+'/'+fmt2(fv)+')</span><b>'+fmt2(rouRetain)+' ريال</b></div>'+
    '<div class="res-line"><span>الربح المعترف به على الحقوق المنقولة فقط</span><b>'+fmt2(gainRec)+' ريال</b></div></div>';
  if(Math.abs(diff)>0.005){
    h+='<p class="src-list" style="margin-top:8px">سعر البيع '+(diff>0?'أعلى':'أقل')+' of القيمة العادلة بمقدار '+fmt2(Math.abs(diff))+' ريال: وفق IFRS 16 تُعدل الشروط غير السوقية — '+(diff>0?'الزيادة تعامل كتمويل إضافي (التزام مالي) وليست ربح بيع':'النقص يعامل كدفعة إيجار مقدمة')+' — وتُقاس عملية البيع بالقيمة العادلة.</p>';
  }
  h+='<p class="src-list" style="margin-top:8px">القيد (عند البيع بالقيمة العادلة):<br>من ح/ النقدية '+fmt2(fv)+'<br>من ح/ أصل حق الاستخدام '+fmt2(rouRetain)+'<br>إلى ح/ الأصل (القيمة الدفترية) '+fmt2(carry)+'<br>إلى ح/ التزام عقد إعادة الإيجار '+fmt2(pv)+'<br>إلى ح/ ربح بيع وإعادة إيجار '+fmt2(gainRec)+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IFRS 16: إذا كان نقل الأصل «بيعًا» وفق IFRS 15، يقيس البائع-المستأجر حق الاستخدام المحتفظ به بنسبة القيمة الدفترية، ويعترف بالربح على الحقوق المنقولة للمشتري فقط. وإن لم يكن النقل بيعًا، يبقى الأصل في دفاتره ويعامل المقبوض كتمويل (IFRS 9).</p>';
  $('#slResult').innerHTML=h;
};
addReportBar('slResult','calc-slb','البيع وإعادة الإيجار IFRS 16',()=>$('#slResult').innerText.trim()||null);

/* ---------- v6.1: IAS 38 البحث والتطوير ---------- */
$('#rdCalc').onclick=()=>{
  const res=numVal('rdRes'),dev=numVal('rdDev'),life=numVal('rdLife');
  if(res<=0&&dev<=0){$('#rdResult').innerHTML='<div class="zk-verdict">أدخل تكاليف البحث أو التطوير</div>';return;}
  let h='<div class="res-box" style="margin-top:8px">';
  if(res>0)h+='<div class="res-line"><span>تكاليف البحث (مصروف فوري)</span><b>'+fmt2(res)+' ريال</b></div>';
  if(dev>0){
    const am=life>0?dev/life:0;
    h+='<div class="res-line"><span>تكاليف التطوير المرسملة (أصل غير ملموس)</span><b>'+fmt2(dev)+' ريال</b></div>';
    if(life>0)h+='<div class="res-line"><span>الإهلاك السنوي (قسط ثابت)</span><b>'+fmt2(am)+' ريال</b></div>';
  }
  h+='</div><p class="src-list" style="margin-top:8px">القيود:<br>'+
    (res>0?'من ح/ مصروف بحث '+fmt2(res)+' — إلى ح/ النقدية/الدائنون '+fmt2(res)+'<br>':'')+
    (dev>0?'من ح/ أصول غير ملموسة — تكاليف تطوير '+fmt2(dev)+' — إلى ح/ النقدية/الدائنون '+fmt2(dev)+(life>0?'<br>سنويًا: of ح/ مصروف إهلاك '+fmt2(dev/life)+' — إلى ح/ مجمع إهلاك الأصول غير الملموسة '+fmt2(dev/life):''):'')+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IAS 38: كل تكاليف مرحلة البحث مصروف دائمًا لاستحالة إثبات منفعة مستقبلية. ولا تُرسمل تكاليف التطوير إلا باستيفاء المعايير الستة جميعًا: الجدوى الفنية للإتمام، والنية على الإتمام والاستخدام أو البيع، والقدرة على ذلك، وكيفية توليد منافع اقتصادية مستقبلية (سوق أو منفعة داخلية)، وتوافر الموارد الفنية والمالية، وإمكان قياس التكلفة باعتمادية. لا يجوز رسملة التدريب والإعلان وتكاليف البدء، والإهلاك يبدأ عند جاهزية الأصل للاستخدام ولا يُعاد رسملة مصروف سابق.</p>';
  $('#rdResult').innerHTML=h;
};
addReportBar('rdResult','calc-rnd','البحث والتطوير IAS 38',()=>$('#rdResult').innerText.trim()||null);

/* ---------- v6.1: IFRS 2 خيارات أسهم ---------- */
$('#sbCalc').onclick=()=>{
  const opts=numVal('sbOpts'),fv=numVal('sbFv'),vest=numVal('sbVest'),pct=numVal('sbPct')/100;
  if(opts<=0||fv<=0||vest<=0){$('#sbResult').innerHTML='<div class="zk-verdict">أدخل عدد الخيارات والقيمة العادلة وفترة الاستحقاق</div>';return;}
  const total=opts*fv*pct;
  let rows='',prev=0;
  for(let y=1;y<=Math.ceil(vest);y++){
    const frac=Math.min(1,y/vest),cum=total*frac,exp=cum-prev;prev=cum;
    rows+='<div class="res-line"><span>سنة '+arNum(y)+' — تراكمي '+fmt2(cum)+'</span><b>'+fmt2(exp)+' ريال</b></div>';
  }
  $('#sbResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>إجمالي تكلفة المنحة المتوقعة</span><b>'+fmt2(total)+' ريال</b></div>'+rows+'</div>'+
    '<p class="src-list" style="margin-top:8px">قيد كل سنة:<br>من ح/ مصروف مكافآت مبنية على أسهم (مبلغ السنة)<br>إلى ح/ حقوق الملكية — احتياطي خيارات أسهم (بنفس المبلغ)</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IFRS 2: المنح المسددة بأسهم تُقاس بالقيمة العادلة لأدوات حقوق الملكية بتاريخ المنح ولا تُعاد قياسها بعده، وتوزع على فترة الاستحقاق مع تعديل تقدير عدد المستحق كل فترة (شروط الأداء السوقية لا تعدل التقدير). أما المسددة نقدًا فتُقاس كالتزام يُعاد قياسه بالعادلة في كل تاريخ تقارير حتى التسوية، والفرق في قائمة الدخل.</p>';
};
addReportBar('sbResult','calc-sbp','خيارات الأسهم IFRS 2',()=>$('#sbResult').innerText.trim()||null);

/* ---------- v6.1: IAS 19 مزايا محددة ---------- */
$('#dbCalc').onclick=()=>{
  const open=numVal('dbOpen'),serv=numVal('dbServ'),rate=numVal('dbRate')/100,ben=numVal('dbBen'),act=numVal('dbAct'),assets=numVal('dbAsset');
  if(open<=0){$('#dbResult').innerHTML='<div class="zk-verdict">أدخل التزام أول المدة</div>';return;}
  const interest=open*rate, close=open+serv+interest-ben+act, net=close-assets;
  $('#dbResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>الالتزام أول المدة</span><b>'+fmt2(open)+' ريال</b></div>'+
    '<div class="res-line"><span>+ تكلفة الخدمة الحالية</span><b>'+fmt2(serv)+'</b></div>'+
    '<div class="res-line"><span>+ تكلفة الفائدة ('+arNum(rate*100)+'%)</span><b>'+fmt2(interest)+'</b></div>'+
    '<div class="res-line"><span>− المنح المدفوعة</span><b>'+fmt2(ben)+'</b></div>'+
    '<div class="res-line"><span>'+(act>=0?'+ خسائر اكتوارية':'− أرباح اكتوارية')+'</span><b>'+fmt2(Math.abs(act))+'</b></div>'+
    '<div class="res-line"><span>الالتزام آخر المدة</span><b>'+fmt2(close)+' ريال</b></div>'+
    '<div class="res-line"><span>− أصول الخطة بالقيمة العادلة</span><b>'+fmt2(assets)+'</b></div>'+
    '<div class="res-line"><span>'+(net>=0?'صافي التزام مزايا محددة':'صافي أصل مزايا محددة')+'</span><b>'+fmt2(Math.abs(net))+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">القيود:<br>من ح/ مصروف مزايا موظفين '+fmt2(serv+interest)+' — إلى ح/ التزام مزايا محددة '+fmt2(serv+interest)+'<br>من ح/ التزام مزايا محددة '+fmt2(ben)+' — إلى ح/ النقدية '+fmt2(ben)+'<br>'+
    (act>=0?'من ح/ الدخل الشامل الآخر '+fmt2(act)+' — إلى ح/ التزام مزايا محددة '+fmt2(act):'من ح/ التزام مزايا محددة '+fmt2(-act)+' — إلى ح/ الدخل الشامل الآخر '+fmt2(-act))+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IAS 19: تكلفة الخدمة الحالية وصافي الفائدة في قائمة الدخل، أما إعادات القياس (الفروق الاكتوارية وعائد أصول الخطة الفعلي بخلاف الفائدة) ففي الدخل الشامل الآخر ولا تُرحَّل لقائمة الدخل لاحقًا. ويُخصم الالتزام بعائد سندات الشركات عالية الجودة بعملة ومدة الالتزام. هذا نموذج مبسط؛ التقييم الاكتواري الكامل يحتاج اختصاصي اكتواري (طريقة وحدة الائتمان المقدرة).</p>';
};
addReportBar('dbResult','calc-dbo','مزايا محددة IAS 19',()=>$('#dbResult').innerText.trim()||null);

/* ---------- v6.1: IAS 21 فروق العملات ---------- */
let fxKind='ar';
$$('#calc-fxd .seg-b').forEach(b=>b.onclick=()=>{fxKind=b.dataset.t;$$('#calc-fxd .seg-b').forEach(x=>x.classList.toggle('active',x===b));});
$('#fxdCalc').onclick=()=>{
  const amt=numVal('fxAmt'),r0=numVal('fxR0'),r1=numVal('fxR1'),r2=numVal('fxR2');
  if(amt<=0||r0<=0||r1<=0){$('#fxdResult').innerHTML='<div class="zk-verdict">أدخل المبلغ وسعري العملية والتقارير</div>';return;}
  const v0=amt*r0,v1=amt*r1,d1=v1-v0;
  const word=k=>fxKind==='ar'?(k>0?'profit':'خسارة'):(k>0?'خسارة':'profit');
  const acct=fxKind==='ar'?'الذمم المدينة':'الذمم الدائنة';
  let h='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>القيمة بتاريخ العملية</span><b>'+fmt2(v0)+' ريال</b></div>'+
    '<div class="res-line"><span>القيمة بتاريخ التقارير (سعر الإقفال)</span><b>'+fmt2(v1)+' ريال</b></div>'+
    '<div class="res-line"><span>'+word(d1)+' صرف عند التقارير</span><b>'+fmt2(Math.abs(d1))+' ريال</b></div>';
  let ent=(d1>=0&&fxKind==='ar')||(d1<=0&&fxKind==='ap')
    ?'من ح/ '+acct+' '+fmt2(Math.abs(d1))+' — إلى ح/ أرباح فروق عملات '+fmt2(Math.abs(d1))
    :'من ح/ خسائر فروق عملات '+fmt2(Math.abs(d1))+' — إلى ح/ '+acct+' '+fmt2(Math.abs(d1));
  if(r2>0){
    const v2=amt*r2,d2=v2-v1;
    h+='<div class="res-line"><span>القيمة عند التسوية</span><b>'+fmt2(v2)+' ريال</b></div>'+
       '<div class="res-line"><span>'+word(d2)+' صرف عند التسوية</span><b>'+fmt2(Math.abs(d2))+' ريال</b></div>';
    ent+='<br>'+(((d2>=0&&fxKind==='ar')||(d2<=0&&fxKind==='ap'))
      ?'من ح/ '+acct+' '+fmt2(Math.abs(d2))+' — إلى ح/ أرباح فروق عملات '+fmt2(Math.abs(d2))
      :'من ح/ خسائر فروق عملات '+fmt2(Math.abs(d2))+' — إلى ح/ '+acct+' '+fmt2(Math.abs(d2)));
  }
  h+='</div><p class="src-list" style="margin-top:8px">القيود:<br>'+ent+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IAS 21: تُقيد العملية مبدئيًا بسعر يومها. البنود النقدية (نقدية وذمم مدينة ودائنة وقروض) تُعاد ترجمتها بسعر الإقفال في كل تاريخ تقارير والفروق في قائمة الدخل؛ البنود غير النقدية بالتكلفة تبقى بسعر العملية، وغير النقدية بالقيمة العادلة تُترجم بسعر يوم التقييم. وتوجد معالجات خاصة لترجمة قوائم المنشآت الأجنبية (الفروق في الدخل الشامل الآخر).</p>';
  $('#fxdResult').innerHTML=h;
};
addReportBar('fxdResult','calc-fxd','فروق العملات IAS 21',()=>$('#fxdResult').innerText.trim()||null);

/* ---------- v6.1: IFRS 13 / IFRS 7 ---------- */
$('#fvCalc').onclick=()=>{
  const val=numVal('fvVal'),lvl=+$('#fvLvl').value;
  if(val<=0){$('#fvResult').innerHTML='<div class="zk-verdict">أدخل القيمة العادلة المقاسة</div>';return;}
  const names={1:'مستوى 1 — أسعار معلنة (غير معدلة) في أسواق نشطة لأصول أو التزامات مماثلة',2:'مستوى 2 — مدخلات ملحوظة مباشرة أو غير مباشرة غير أسعار المستوى 1',3:'مستوى 3 — مدخلات غير ملحوظة (نماذج داخلية وتقديرات)'};
  let disc='<li>تصنيف كل قياس متكرر وغير متكرر ضمن مستويات الهرم، وسبب أي نقل بين المستويات وتوقيته.</li><li>تقنيات التقييم المستخدمة والمدخلات، وأي تغيير في التقنية وسببه.</li>';
  if(lvl===3)disc+='<li>جدول حركة افتتاحي إلى ختامي للمستوى 3 (مشتريات ومبيعات وأرباح وخسائر محققة وغير محققة).</li><li>تحليل حساسية المدخلات غير الملحوظة الجوهرية، ووصف العلاقات بين المدخلات.</li><li>الأرباح والخسائر غير المحققة وموضع إثباتها في قائمة الدخل أو الدخل الشامل الآخر.</li>';
  if(lvl===2)disc+='<li>وصف المدخلات الملحوظة المعتمدة (أسعار أصول مشابهة، منحنيات عوائد، أسعار صرف).</li>';
  $('#fvResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>القيمة العادلة المقاسة</span><b>'+fmt2(val)+' ريال</b></div>'+
    '<div class="res-line"><span>التصنيف في هرم القيمة العادلة</span><b>'+names[lvl]+'</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">إفصاحات IFRS 13 المطلوبة:</p><div class="guide-li">'+disc.split('</li>').filter(Boolean).map(s=>s.replace('<li>','')).join('</div><div class="guide-li">')+'</div>'+
    '<p class="src-list" style="margin-top:6px">IFRS 7 (الأدوات المالية) يضيف: القيم الدفترية لكل فئة (بالتكلفة المطفأة / بالعادلة عبر الدخل / عبر الدخل الشامل)، وإفصاحات مخاطر الائتمان (التعريض الأقصى وجودة الضمانات والخسائر المتوقعة وفق IFRS 9)، ومخاطر السيولة (تحليل استحقاقات تعاقدية)، ومخاطر السوق (تحليل حساسية للفائدة والعملة والأسعار). ويُصنَّف القياس كله بأدنى مستوى جوهري لمدخلاته — وجود مدخل مستوى 3 جوهري يجعل القياس كله مستوى 3.</p>';
};
addReportBar('fvResult','calc-fvh','القيمة العادلة IFRS 13',()=>$('#fvResult').innerText.trim()||null);

/* ---------- v6.1: IAS 33 ربحية السهم ---------- */
$('#epCalc').onclick=()=>{
  const profit=numVal('epProfit'),pref=numVal('epPref'),sh=numVal('epShares');
  const opts=numVal('epOpts'),strike=numVal('epStrike'),mkt=numVal('epMkt');
  const convInt=numVal('epConvInt'),convSh=numVal('epConvSh');
  if(profit<=0||sh<=0){$('#epResult').innerHTML='<div class="zk-verdict">أدخل صافي الربح والمتوسط المرجح للأسهم</div>';return;}
  const num0=profit-pref, basic=num0/sh;
  let num1=num0, den1=sh, notes=[];
  if(opts>0&&strike>0&&mkt>0){
    if(mkt>strike){const inc=opts*(mkt-strike)/mkt;den1+=inc;notes.push('أسهم الخيارات المضافة (طريقة أسهم الخزينة): '+arNum(Math.round(inc*100)/100));}
    else notes.push('الخيارات خارج النقد (سعر السوق أقل of التنفيذ) فلا تدخل المخففة — مضادة للتخفيف.');
  }
  if(convInt>0&&convSh>0){num1+=convInt;den1+=convSh;notes.push('السندات القابلة للتحويل: رد فائدة '+fmt2(convInt)+' بعد الضريبة وإضافة '+arNum(convSh)+' سهمًا.');}
  const diluted=num1/den1;
  if(diluted>basic)notes.push('الناتج المخفف أعلى of الأساسية — الأدوات مضادة للتخفيف وتُستبعد؛ تُعلن المخففة مساوية للأساسية.');
  $('#epResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>ربحية السهم الأساسية</span><b>'+arNum((Math.round(basic*100)/100).toFixed(2))+' ريال</b></div>'+
    '<div class="res-line"><span>= ('+fmt2(profit)+' − '+fmt2(pref)+') ÷ '+arNum(sh)+'</span><b></b></div>'+
    '<div class="res-line"><span>ربحية السهم المخففة</span><b>'+arNum((Math.round(Math.min(diluted,basic)*100)/100).toFixed(2))+' ريال</b></div>'+
    '<div class="res-line"><span>= '+fmt2(num1)+' ÷ '+arNum(den1)+'</span><b></b></div></div>'+
    (notes.length?'<p class="src-list" style="margin-top:8px">'+notes.join('<br>')+'</p>':'')+
    '<p class="src-list" style="margin-top:6px">وفق IAS 33: الأساسية = الربح العائد لحملة الأسهم العادية (بعد الممتازة) ÷ المتوسط المرجح لعدد الأسهم القائمة خلال الفترة. المخففة تفترض تحويل كل أداة مخففة محتملة: الخيارات بطريقة أسهم الخزينة (الجزء المجاني فقط يضاف)، والسندات القابلة للتحويل برد فائدتها بعد الضريبة وإضافة أسهمها. تُستبعد الأدوات المضادة للتخفيف، ويُعاد حساب الأسهم عن المنح المجانية والتجزئة بأثر رجعي.</p>';
};
addReportBar('epResult','calc-eps','ربحية السهم IAS 33',()=>$('#epResult').innerText.trim()||null);

/* ---------- v6.1: IFRS 3 تجميع الأعمال ---------- */
$('#bcNciMode').onchange=()=>{$('#bcNciFvRow').style.display=$('#bcNciMode').value==='fv'?'':'none';};
$('#bcCalc').onclick=()=>{
  const cons=numVal('bcCons'),net=numVal('bcNet'),pct=numVal('bcNciPct')/100,prev=numVal('bcPrev');
  const mode=$('#bcNciMode').value,nci=mode==='fv'?numVal('bcNciFv'):net*pct;
  if(cons<=0||net<=0){$('#bcResult').innerHTML='<div class="zk-verdict">أدخل المقابل وصافي الأصول المحددة</div>';return;}
  const gw=cons+nci+prev-net;
  let h='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>المقابل المنقول</span><b>'+fmt2(cons)+'</b></div>'+
    '<div class="res-line"><span>+ حقوق الأقلية ('+(mode==='fv'?'At fair value':'بنسبة '+arNum(pct*100)+'% of الصافي')+')</span><b>'+fmt2(nci)+'</b></div>'+
    (prev>0?'<div class="res-line"><span>+ حصة سابقة بالقيمة العادلة</span><b>'+fmt2(prev)+'</b></div>':'')+
    '<div class="res-line"><span>− صافي الأصول المحددة بالعادلة</span><b>'+fmt2(net)+'</b></div>'+
    (gw>=0
      ?'<div class="res-line"><span>الشهرة</span><b>'+fmt2(gw)+' ريال</b></div>'
      :'<div class="res-line"><span>ربح شراء بخس (في قائمة الدخل بعد إعادة المراجعة)</span><b>'+fmt2(-gw)+' ريال</b></div>')+'</div>'+
    '<p class="src-list" style="margin-top:8px">القيد (في قوائم المشتري الموحدة):<br>من ح/ الأصول المحددة المقتناة (بالقيمة العادلة)'+(gw>=0?'<br>من ح/ الشهرة '+fmt2(gw):'')+'<br>إلى ح/ الالتزامات المنتقلة (بالقيمة العادلة)<br>إلى ح/ النقدية/المقابل '+fmt2(cons)+'<br>إلى ح/ حقوق الأقلية '+fmt2(nci)+(gw<0?'<br>إلى ح/ ربح شراء بخس '+fmt2(-gw):'')+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IFRS 3: تُقاس الأصول المحددة المقتناة والالتزامات المنتقلة بالقيمة العادلة بتاريخ الاستحواذ، والشهرة = المقابل + حقوق الأقلية + الحصة السابقة − صافي الأصول المحددة. يجوز قياس حقوق الأقلية لكل عملية على حدة بالعادلة أو بالحصة النسبية. تكاليف الاستحواذ (استشارات وعناية واجبة) مصروف عند حدوثها ولا تدخل في المقابل. وإذا سالبة الحسبة يعاد التحقق of القياس، فإن بقيت أُثبتت ربح شراء بخس في قائمة الدخل. الشهرة لا تُهلك بل تُختبر للهبوط سنويًا وفق IAS 36.</p>';
  $('#bcResult').innerHTML=h;
};
addReportBar('bcResult','calc-bc','تجميع الأعمال IFRS 3',()=>$('#bcResult').innerText.trim()||null);

/* ---------- v6.1: IAS 8 سياسات وأخطاء ---------- */
$('#i8Calc').onclick=()=>{
  const kind=$('#i8Kind').value,eff=numVal('i8Eff'),tax=numVal('i8Tax')/100,re=numVal('i8RE');
  const afterTax=eff*(1-tax);
  const kname={policy:'Change in accounting policy',error:'Correction of a prior-period error',est:'Change in accounting estimate'}[kind];
  let h='';
  if(kind==='est'){
    h='<div class="res-box" style="margin-top:8px"><div class="res-line"><span>المعالجة</span><b>بأثر مستقبلي — لا تعديل للأرباح المبقاة الافتتاحية</b></div></div>'+
      '<p class="src-list" style="margin-top:8px">يُعترف بأثر تغيير التقدير في قائمة دخل الفترة الحالية (وفترات مستقبلية إن كان التغيير يؤثر فيها)، دون إعادة عرض الأرقام المقارنة. يُفصح عن طبيعة التغيير ومقدار أثره على الفترة الحالية، وعن أثره المستقبلي ما لم يكن تقديره غير عملي.</p>';
  }else{
    const rest=re+afterTax;
    h='<div class="res-box" style="margin-top:8px">'+
      '<div class="res-line"><span>الأثر التراكمي قبل الضريبة</span><b>'+fmt2(eff)+' ريال</b></div>'+
      '<div class="res-line"><span>الأثر الضريبي ('+arNum(tax*100)+'%)</span><b>'+fmt2(eff*tax)+' ريال</b></div>'+
      '<div class="res-line"><span>الأثر بعد الضريبة</span><b>'+fmt2(afterTax)+' ريال</b></div>'+
      '<div class="res-line"><span>الأرباح المبقاة الافتتاحية بعد إعادة العرض</span><b>'+fmt2(rest)+' ريال</b></div></div>'+
      '<p class="src-list" style="margin-top:8px">القيد (عند الافتتاح):<br>'+(afterTax>=0
        ?'من ح/ البند المتأثر (أصل/التزام) '+fmt2(eff)+'<br>إلى ح/ الأرباح المبقاة '+fmt2(afterTax)+'<br>إلى ح/ ضريبة الدخل المؤجلة/المستحقة '+fmt2(eff*tax)
        :'من ح/ الأرباح المبقاة '+fmt2(-afterTax)+'<br>من ح/ ضريبة الدخل المؤجلة/المستحقة '+fmt2(-eff*tax)+'<br>إلى ح/ البند المتأثر (أصل/التزام) '+fmt2(-eff))+'</p>'+
      '<p class="src-list" style="margin-top:6px">تُعاد عرض الأرقام المقارنة لأقدم فترة معروضة عمليًا، ويُعرض عمود ثالث للمركز المالي الافتتاحي إذا كان للأثر تأثير جوهري عليه.</p>';
  }
  h+='<p class="src-list" style="margin-top:6px">وفق IAS 8: تغيير السياسة (اختياريًا لتحسين الاعتمادية أو إلزاميًا بمعيار جديد) وتصحيح الأخطاء الجوهرية يعالجان بأثر رجعي بتعديل الأرصدة الافتتاحية وإعادة عرض المقارنات. أما تغييرات التقدير (عمر إنتاجي، نسب تحصيل، قيم متبقية) فبأثر مستقبلي دون إعادة عرض. النوع: '+kname+'.</p>';
  $('#i8Result').innerHTML=h;
};
addReportBar('i8Result','calc-ias8','IAS 8 سياسات وأخطاء',()=>$('#i8Result').innerText.trim()||null);

/* ---------- v7.0: زكاة الشركات وفق زاتكا ---------- */
$('#zkCalc').onclick=()=>{
  const add=numVal('zkEq')+numVal('zkProfit')+numVal('zkProv')+numVal('zkLoans');
  const ded=numVal('zkFa')+numVal('zkIa')+numVal('zkInv')+numVal('zkLoss');
  let days=numVal('zkDays'); if(days<=0)days=354;
  const base=add-ded;
  const rate=0.025*days/354;
  const zakat=base>0?base*rate:0;
  $('#zkResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>إجمالي عناصر الإضافة</span><b>'+fmt2(add)+' ريال</b></div>'+
    '<div class="res-line"><span>− إجمالي عناصر الحسم</span><b>'+fmt2(ded)+'</b></div>'+
    '<div class="res-line"><span>الوعاء الزكوي</span><b>'+fmt2(Math.max(base,0))+' ريال</b></div>'+
    '<div class="res-line"><span>النسبة المطبقة (2.5% × '+arNum(days)+'/354)</span><b>'+arNum((rate*100).toFixed(3))+'%</b></div>'+
    '<div class="res-line"><span>الزكاة المستحقة</span><b>'+fmt2(zakat)+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">القيد:<br>من ح/ مصروف الزكاة '+fmt2(zakat)+'<br>إلى ح/ مخصص الزكاة المستحقة '+fmt2(zakat)+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق اللائحة التنفيذية لجباية الزكاة 1445هـ (قرار وزير المالية 1007 وتعديله 1248/1446، سارية للسنوات المالية التي تبدأ في 1 يناير 2024 وما بعده): يُحسب وعاء مكلف الحسابات بالطريقة غير المباشرة: عناصر الإضافة (حقوق الملكية وصافي الربح المعدل والمخصصات والالتزامات الممولة للأصول المحسومة) ناقص عناصر الحسم (الأصول الثابتة وغير الملموسة والمشاريع تحت التنفيذ والاستثمارات طويلة الأجل المستوفية للشروط والخسائر المعدلة المرحلة). النسبة 2.5% عن السنة الهجرية، وتُحسب بالأيام الفعلية إذا اختلفت السنة (2.578% تقريبًا للميلادية). هذا حساب استرشادي مبسط — الإقرار المعتمد يقدم عبر منصة زاتكا وقد تختلف المعالجات التفصيلية.</p>';
};
addReportBar('zkResult','calc-zkc','زكاة الشركات',()=>$('#zkResult').innerText.trim()||null);

/* ---------- v7.0: IAS 2 المخزون ---------- */
$('#i2Calc').onclick=()=>{
  const cost=numVal('i2Cost'),sp=numVal('i2Sp'),ct=numVal('i2Ct');
  if(cost<=0){$('#i2Result').innerHTML='<div class="zk-verdict">أدخل تكلفة المخزون</div>';return;}
  const nrv=sp-ct, meas=Math.min(cost,nrv), wd=cost-meas;
  $('#i2Result').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>صافي القيمة البيعية ('+fmt2(sp)+' − '+fmt2(ct)+')</span><b>'+fmt2(nrv)+' ريال</b></div>'+
    '<div class="res-line"><span>القيمة المعترف بها (الأقل of التكلفة وصافي القيمة البيعية)</span><b>'+fmt2(meas)+' ريال</b></div>'+
    (wd>0?'<div class="res-line"><span>خسارة تخفيض المخزون</span><b>'+fmt2(wd)+' ريال</b></div>':'<div class="res-line"><span>لا تخفيض — التكلفة أدنى</span><b>—</b></div>')+'</div>'+
    '<p class="src-list" style="margin-top:8px">'+(wd>0
      ?'القيد:<br>من ح/ خسارة تخفيض المخزون (تكلفة المبيعات) '+fmt2(wd)+'<br>إلى ح/ المخزون '+fmt2(wd)+'<br>ويُعكس التخفيض لاحقًا بحد أقصى مقدار التخفيض الأصلي إذا زالت أسبابه.'
      :'لا قيد؛ يبقى المخزون بالتكلفة لأنها الأقل.')+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IAS 2: يُقاس المخزون بالأقل of التكلفة وصافي القيمة البيعية بندًا بندًا (أو بمجموعات متجانسة). التكلفة تشمل الشراء والتحويل والتكاليف اللازمة للوصول للحالة والموقع الحاليين، وتُحدد بالفعلية أو FIFO أو المتوسط المرجح (LIFO محظور). صافي القيمة البيعية = سعر البيع المتوقع في سياق العمل المعتاد − تكاليف الإتمام والبيع. تُعترف خسارة التخفيض مصروفًا في فترة حدوثها.</p>';
};
addReportBar('i2Result','calc-ias2','المخزون IAS 2',()=>$('#i2Result').innerText.trim()||null);

/* ---------- v7.0: IAS 23 تكاليف الاقتراض ---------- */
let bc23Kind='sp';
$$('#calc-ias23 .seg-b').forEach(b=>b.onclick=()=>{
  bc23Kind=b.dataset.t;
  $$('#calc-ias23 .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#bc23SpRows').style.display=bc23Kind==='sp'?'':'none';
  $('#bc23GnRows').style.display=bc23Kind==='gn'?'':'none';
});
$('#bc23Calc').onclick=()=>{
  const spend=numVal('bc23Spend'),m=numVal('bc23M')||12;
  if(spend<=0){$('#bc23Result').innerHTML='<div class="zk-verdict">أدخل متوسط الإنفاق التراكمي على الأصل</div>';return;}
  let cap=0,note='',ent='';
  if(bc23Kind==='sp'){
    const loan=numVal('bc23Loan'),r=numVal('bc23Rate')/100,inc=numVal('bc23Inc');
    if(r<=0){$('#bc23Result').innerHTML='<div class="zk-verdict">أدخل فائدة القرض المخصص</div>';return;}
    cap=Math.min(spend,loan)*r*m/12-inc; if(cap<0)cap=0;
    note='للقرض المخصص: تُرسمل الفائدة الفعلية المتكبدة ناقص إيراد استثمار الفائض المؤقت.';
    ent='من ح/ الأصل المؤهل (تكاليف اقتراض مرسملة) '+fmt2(cap)+'<br>من ح/ مصروف فائدة (غير المرسمل) '+fmt2(Math.max(loan*r*m/12-inc-cap,0))+'<br>إلى ح/ فوائد مستحقة/النقدية '+fmt2(loan*r*m/12)+'<br>ويُقفل إيراد الاستثمار المؤقت '+fmt2(inc)+' مقابل الأصل.';
  }else{
    const w=numVal('bc23Wavg')/100;
    if(w<=0){$('#bc23Result').innerHTML='<div class="zk-verdict">أدخل المتوسط المرجح لمعدل الفائدة</div>';return;}
    cap=spend*w*m/12;
    note='للقروض العامة: معدل الرسملة = المتوسط المرجح لتكاليف الاقتراض القائمة خلال الفترة (عدا القروض المخصصة)، ولا يتجاوز المرسمل تكاليف الاقتراض الفعلية المتكبدة.';
    ent='من ح/ الأصل المؤهل (تكاليف اقتراض مرسملة) '+fmt2(cap)+'<br>من ح/ مصروف فائدة (الباقي)<br>إلى ح/ فوائد مستحقة/النقدية';
  }
  $('#bc23Result').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>متوسط الإنفاق التراكمي</span><b>'+fmt2(spend)+' ريال</b></div>'+
    '<div class="res-line"><span>مدة الرسملة</span><b>'+arNum(m)+' شهر</b></div>'+
    '<div class="res-line"><span>تكاليف الاقتراض المرسملة</span><b>'+fmt2(cap)+' ريال</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">القيد:<br>'+ent+'</p>'+
    '<p class="src-list" style="margin-top:6px">'+note+' وفق IAS 23: تُرسمل تكاليف الاقتراض المباشرة المنسوبة لاقتناء أو إنشاء أو إنتاج أصل مؤهل (يستلزم فترة طويلة للجهازية) ضمن تكلفة الأصل of بدء الأنشطة حتى الجاهزية، وتتوقف الرسملة عند اكتماله بشكل جوهري، وتُعلق أثناء توقف الأنشطة الممتد. تكاليف الاقتراض الأخرى مصروف عند تكبدها.</p>';
};
addReportBar('bc23Result','calc-ias23','تكاليف الاقتراض IAS 23',()=>$('#bc23Result').innerText.trim()||null);

/* ---------- v7.0: IAS 20 المنح الحكومية ---------- */
let ggKind='asset';
$$('#calc-ias20 .seg-b').forEach(b=>b.onclick=()=>{
  ggKind=b.dataset.t;
  $$('#calc-ias20 .seg-b').forEach(x=>x.classList.toggle('active',x===b));
  $('#ggAssetRows').style.display=ggKind==='asset'?'':'none';
  $('#ggIncomeRows').style.display=ggKind==='income'?'':'none';
});
$('#ggCalc').onclick=()=>{
  const amt=numVal('ggAmt');
  if(amt<=0){$('#ggResult').innerHTML='<div class="zk-verdict">أدخل قيمة المنحة</div>';return;}
  let h='';
  if(ggKind==='asset'){
    const life=numVal('ggLife'),pres=$('#ggPres').value;
    if(life<=0){$('#ggResult').innerHTML='<div class="zk-verdict">أدخل العمر الإنتاجي للأصل</div>';return;}
    const per=amt/life;
    h='<div class="res-box" style="margin-top:8px">'+
      '<div class="res-line"><span>قيمة المنحة</span><b>'+fmt2(amt)+' ريال</b></div>'+
      (pres==='deferred'
        ?'<div class="res-line"><span>إيراد منحة معترف به سنويًا (إيراد مؤجل)</span><b>'+fmt2(per)+' ريال</b></div>'
        :'<div class="res-line"><span>تخفيض سنوي للإهلاك (أصل بصافي '+fmt2(per)+' منحة سنويًا)</span><b>'+fmt2(per)+' ريال</b></div>')+'</div>'+
      '<p class="src-list" style="margin-top:8px">القيود:<br>'+
      (pres==='deferred'
        ?'عند الاستلام: of ح/ النقدية '+fmt2(amt)+' — إلى ح/ إيراد منح مؤجل '+fmt2(amt)+'<br>سنويًا: of ح/ إيراد منح مؤجل '+fmt2(per)+' — إلى ح/ إيراد المنح الحكومية '+fmt2(per)
        :'عند الاستلام: of ح/ النقدية '+fmt2(amt)+' — إلى ح/ الأصل (تخفيض القيمة الدفترية) '+fmt2(amt)+'<br>فيظهر أثرها بإهلاك أقل على مدى '+arNum(life)+' سنوات.')+'</p>';
  }else{
    const exp=numVal('ggExp');
    const rec=Math.min(amt,exp||amt);
    h='<div class="res-box" style="margin-top:8px">'+
      '<div class="res-line"><span>قيمة المنحة</span><b>'+fmt2(amt)+' ريال</b></div>'+
      '<div class="res-line"><span>المعترف به هذا العام بمقدار المصروفات المرتبطة</span><b>'+fmt2(rec)+' ريال</b></div></div>'+
      '<p class="src-list" style="margin-top:8px">القيود:<br>عند الاستحقاق: of ح/ النقدية/مستحقات منح '+fmt2(rec)+' — إلى ح/ إيراد المنح الحكومية (أو تخفيض المصروف المرتبط) '+fmt2(rec)+'</p>';
  }
  h+='<p class="src-list" style="margin-top:6px">وفق IAS 20: لا تُعترف المنحة إلا عند تحقق تأكد معقول of استيفاء الشروط واستلامها. منح الأصول تعرض إما إيرادًا مؤجلًا يعترف به بانتظام على عمر الأصل، أو تخفيضًا لدفترية الأصل فينخفض الإهلاك. ومنح الدخل تعترف في الدخل على أساس منتظم مقابل التكاليف المرتبطة، وتعرض إما إيرادًا منفصلًا أو تخفيضًا للمصروف. ولا يجوز إثباتها في حقوق الملكية مباشرة.</p>';
  $('#ggResult').innerHTML=h;
};
addReportBar('ggResult','calc-ias20','المنح الحكومية IAS 20',()=>$('#ggResult').innerText.trim()||null);

/* ---------- v7.0: IAS 10 الأحداث اللاحقة ---------- */
$('#evCalc').onclick=()=>{
  const k=$('#evKind').value;
  const adj={
    adj1:['تسوية قضية بعد نهاية السنة','يؤكد التزامًا كان قائمًا بتاريخ المركز المالي — تُعدَّل القوائم: تُقاس المخصص بقيمة التسوية ويُقيد الفرق في قائمة الدخل.'],
    adj2:['إفلاس عميل بعد نهاية السنة','يثبت تدهورًا ائتمانيًا قائمًا بتاريخ المركز المالي — تُعدَّل القوائم: يُزاد مخصص الخسائر الائتمانية المتوقعة للذمم المدينة.'],
    adj3:['بيع مخزون بأقل of التكلفة بعد السنة','دليل على صافي القيمة البيعية بتاريخ التقارير — تُعدَّل القوائم: يُخفض المخزون وفق IAS 2 بقدر ما يعكس ظروفًا قائمة.'],
    adj4:['اكتشاف خطأ أو احتيال','يبين أن القوائم كانت خاطئة — تُعدَّل القوائم ويُصحح الخطأ بأثر رجعي وفق IAS 8 إن كان جوهريًا.']
  };
  const non={
    non1:['انخفاض القيمة العادلة لاستثمارات بعد السنة','يعكس ظروفًا نشأت بعد تاريخ التقارير — لا تعديل؛ يُفصح عن طبيعة الحدث وأثره المالي المقدر إن كان جوهريًا.'],
    non2:['استحواذ أو تجميع أعمال بعد السنة','حدث غير معدِّل — لا تعديل للقوائم؛ إفصاح وفق IFRS 3 (طبيعة العملية والأثر المالي) إن كان جوهريًا.'],
    non3:['حريق أو كارثة بعد السنة','حدث غير معدِّل — لا تعديل؛ يُفصح عن الأصول المتأثرة والأثر المالي المقدر ومدى التغطية التأمينية.'],
    non4:['إعلان توزيعات أرباح بعد السنة','لا تُعترف كالتزام بتاريخ التقارير — تُفصح في الإيضاحات وتُقيد في فترة الإعلان.'],
    non5:['إصدار أسهم أو سندات بعد السنة','حدث غير معدِّل — إفصاح عن طبيعة الإصدار وقيمته؛ وتُعاد معالجة عدد الأسهم في ربحية السهم للمنح المجانية والتجزئة فقط.']
  };
  const isAdj=k.startsWith('adj');
  const item=(isAdj?adj:non)[k];
  $('#evResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span>الحدث</span><b>'+item[0]+'</b></div>'+
    '<div class="res-line"><span>التصنيف</span><b>'+(isAdj?'حدث معدِّل — تُعدَّل القوائم':'حدث غير معدِّل — إفصاح فقط')+'</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">المعالجة: '+item[1]+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق IAS 10: الأحداث بين نهاية الفترة وتاريخ اعتماد القوائم للنشر نوعان: معدِّلة تقدم دليلًا على ظروف كانت قائمة بتاريخ المركز المالي فتُعدَّل القوائم لها، وغير معدِّلة تعكس ظروفًا نشأت بعده فتُفصح عنها (طبيعتها وأثرها المالي أو استحالة التقدير) إذا كانت جوهرية. وإذا أشار حدث لاحق إلى عدم ملاءمة فرض الاستمرارية، تُعدل القوائم على أساس غير الاستمرارية.</p>';
};
addReportBar('evResult','calc-ias10','الأحداث اللاحقة IAS 10',()=>$('#evResult').innerText.trim()||null);

/* ---------- v7.0: النسب المالية ---------- */
$('#raCalc').onclick=()=>{
  const g=id=>numVal(id);
  const cur={cash:g('raCash1'),ca:g('raCa1'),st:g('raSt1'),cl:g('raCl1'),ta:g('raTa1'),tl:g('raTl1'),eq:g('raEq1'),np:g('raNp1'),sl:g('raSl1')};
  const prv={cash:g('raCash2'),ca:g('raCa2'),st:g('raSt2'),cl:g('raCl2'),ta:g('raTa2'),tl:g('raTl2'),eq:g('raEq2'),np:g('raNp2'),sl:g('raSl2')};
  if(!cur.cl&&!cur.ta){$('#raResult').innerHTML='<div class="zk-verdict">أدخل أرقام الفترة الحالية على الأقل</div>';return;}
  const ratios=[
    {n:'Current ratio (current assets ÷ current liabilities)',f:v=>v.cl>0?v.ca/v.cl:null,unit:' times',j:v=>v>=2?'سيولة مريحة':v>=1?'مقبولة لكنها تحتاج متابعة':'أقل of 1 — ضغط سيولة محتمل'},
    {n:'Quick ratio ((current assets − inventory) ÷ current liabilities)',f:v=>v.cl>0?(v.ca-v.st)/v.cl:null,unit:' times',j:v=>v>=1?'تغطية فورية جيدة دون بيع المخزون':'أقل of 1 — تعتمد على بيع المخزون للسداد'},
    {n:'Cash ratio',f:v=>v.cl>0?v.cash/v.cl:null,unit:' times',j:v=>v>=0.2?'مركز نقدي متحفظ':'نقدية محدودة مقابل الالتزامات الجارية'},
    {n:'Debt ratio (total liabilities ÷ total assets)',f:v=>v.ta>0?v.tl/v.ta*100:null,unit:'%',j:v=>v<=50?'مستوى تمويل بالدين متحفظ':v<=70?'متوسط — راقب خدمة الدين':'مرتفع — مخاطر مالية أعلى'},
    {n:'Leverage (liabilities ÷ equity)',f:v=>v.eq>0?v.tl/v.eq:null,unit:' times',j:v=>v<=1?'اعتماد أكبر على التمويل الذاتي':v<=2?'متوازنة':'مرتفعة — حساسية للفوائد والتعثر'},
    {n:'Return on assets (ROA)',f:v=>v.ta>0?v.np/v.ta*100:null,unit:'%',j:v=>v>=10?'كفاءة قوية في توظيف الأصول':v>=5?'متوسطة':'ضعيفة — راجع الربحية واستغلال الأصول'},
    {n:'Return on equity (ROE)',f:v=>v.eq>0?v.np/v.eq*100:null,unit:'%',j:v=>v>=15?'عائد جذاب للملاك':v>=8?'مقبول':'منخفض — دون عوائد بديلة غالبًا'},
    {n:'Net profit margin',f:v=>v.sl>0?v.np/v.sl*100:null,unit:'%',j:v=>v>=10?'هامش صحي':v>=3?'هامش ضيق يحتاج ضبط تكاليف':'هامش حرج أو خسارة'},
    {n:'Asset turnover (sales ÷ total assets)',f:v=>v.ta>0?v.sl/v.ta:null,unit:' times',j:v=>v>=1?'استغلال جيد للأصول':'أقل of 1 — أصول أكبر of مبيعاتها المولدة'}
  ];
  let rows='';
  ratios.forEach(r=>{
    const v1=r.f(cur),v2=r.f(prv);
    if(v1===null)return;
    const trend=v2!==null?(v1>v2?' ▲ تحسنت':v1<v2?' ▼ تراجعت':' ='):'';
    rows+='<div class="res-line"><span>'+r.n+(v2!==null?'<br><small>السابقة: '+arNum((Math.round(v2*100)/100).toFixed(2))+r.unit+'</small>':'')+'</span><b>'+arNum((Math.round(v1*100)/100).toFixed(2))+r.unit+trend+'</b></div>'+
      '<div class="src-list" style="margin:2px 0 6px">التفسير: '+r.j(v1)+'</div>';
  });
  $('#raResult').innerHTML='<div class="res-box" style="margin-top:8px">'+rows+'</div>'+
    '<p class="src-list" style="margin-top:6px">القراءة مع المقارنة: ▲/▼ تعكس اتجاه الفترة الحالية عن السابقة. التفسير قواعد استرشادية عامة ويختلف المعيار المقبول باختلاف القطاع؛ قارن أيضًا بمتوسط النشاط. النسب المحسوبة على أرقامك المدخلة كما هي.</p>';
};
addReportBar('raResult','calc-ratios','النسب المالية',()=>$('#raResult').innerText.trim()||null);

/* ---------- v7.1: استيراد ميزان المراجعة of Excel/CSV ---------- */
function guessCls(name){
  const n=name||'';
  const m=[
    [/نقد|صندوق|بنك/,'cash'],[/عميل|مدينون|ذمم مدينة/,'ar'],[/مخزون|بضاعة/,'inv'],
    [/مقدم|مدفوع مقدما|أصول متداولة أخرى/,'prepaid'],[/أصل ثابت|عقار|مبنى|آلات|معدات|أثاث|سيارات|أراضي/,'fa'],
    [/مجمع إهلاك|إهلاك متراكم/,'accdep'],[/مورد|دائنون|ذمم دائنة/,'ap'],
    [/مستحق|مخصص|ضريبة|زكاة|تأمينات|خصوم متداولة/,'accrued'],[/قرض|سندات|تمويل|طويل/,'loan'],
    [/رأس المال|راس المال/,'capital'],[/أرباح مرحلة|مرحلة/,'retained'],[/مسحوبات|جاري/,'draw'],
    [/إيراد|مبيعات|دخل النشاط/,'rev'],[/تكلفة|بضاعة مباعة/,'cogs'],
    [/راتب|رواتب|إيجار|كهرب|مصروف|مصاريف/,'exp'],[/إيرادات أخرى|دخل آخر/,'otherrev']
  ];
  for(const [re,c] of m) if(re.test(n)) return c;
  return 'exp';
}
let impRows=[];
$('#tbImpBtn').onclick=()=>{
  const f=$('#tbImpFile').files[0];
  if(!f){alert('اختر ملف Excel أو CSV أولًا');return;}
  const done=rows=>{
    rows=rows.filter(r=>r.length&&r.some(c=>String(c).trim()!==''));
    // ابحث عن صف العناوين
    let hi=rows.findIndex(r=>r.some(c=>/حساب|account/i.test(String(c))));
    let nameCol=0,drCol=1,crCol=2,start=0;
    if(hi>=0){
      const h=rows[hi].map(c=>String(c).trim());
      const fi=re=>h.findIndex(c=>re.test(c));
      nameCol=fi(/حساب|account|البيان|اسم/i); if(nameCol<0)nameCol=0;
      drCol=fi(/مدين|debit/i); crCol=fi(/دائن|credit/i);
      if(drCol<0)drCol=nameCol+1; if(crCol<0)crCol=nameCol+2;
      start=hi+1;
    }
    impRows=[];
    for(let i=start;i<rows.length;i++){
      const r=rows[i],name=String(r[nameCol]||'').trim();
      if(!name)continue;
      let dr=parseFloat(String(r[drCol]).replace(/[,٬]/g,''))||0;
      let cr=parseFloat(String(r[crCol]).replace(/[,٬]/g,''))||0;
      if(/إجمالي|total/i.test(name))continue;
      impRows.push({name,cls:guessCls(name),dr,cr});
    }
    if(!impRows.length){$('#tbImpPrev').innerHTML='<div class="zk-verdict">لم أجد صفوف حسابات في الملف — تأكد أن الأعمدة: الحساب، مدين، دائن</div>';return;}
    $('#tbImpPrev').innerHTML='<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>الحساب</th><th>التصنيف</th><th>مدين</th><th>دائن</th></tr>'+
      impRows.map((r,i)=>'<tr><td>'+r.name+'</td><td><select data-imp="'+i+'" class="imp-cls">'+TBCLS.map(c=>'<option value="'+c[0]+'"'+(c[0]===r.cls?' selected':'')+'>'+c[1]+'</option>').join('')+'</select></td><td>'+fmt2(r.dr)+'</td><td>'+fmt2(r.cr)+'</td></tr>').join('')+
      '</table></div><button class="btn" id="tbImpGo" style="width:100%;margin-top:8px">استيراد '+arNum(impRows.length)+' حسابًا وإصدار القوائم</button>';
    $$('.imp-cls').forEach(s=>s.onchange=()=>{impRows[+s.dataset.imp].cls=s.value;});
    $('#tbImpGo').onclick=()=>{
      if(tbGet().length&&!confirm('استبدال حسابات الميزان الحالية بالمستوردة؟'))return;
      tbSave(impRows.map(r=>({name:r.name,cls:r.cls,dr:r.dr,cr:r.cr})));
      renderTb();
      $('#tbImpPrev').innerHTML='';$('#tbImpFile').value='';
      const mk=$('#tbMake');if(mk)mk.click();
      showView('tb');
      window.scrollTo(0,0);
    };
  };
  const rd=new FileReader();
  if(/\.(csv|txt)$/i.test(f.name)){
    rd.onload=()=>{
      const txt=rd.result;
      const delim=(txt.slice(0,2000).match(/;/g)||[]).length>(txt.slice(0,2000).match(/,/g)||[]).length?';':',';
      done(txt.split(/\r?\n/).map(l=>l.split(delim).map(c=>c.replace(/^"|"$/g,'').trim())));
    };
    rd.readAsText(f,'utf-8');
  }else{
    rd.onload=()=>{
      try{
        const wb=XLSX.read(rd.result,{type:'array'});
        const ws=wb.Sheets[wb.SheetNames[0]];
        done(XLSX.utils.sheet_to_json(ws,{header:1,raw:true}));
      }catch(e){alert('تعذر قراءة الملف: '+e.message);}
    };
    rd.readAsArrayBuffer(f);
  }
};

/* ---------- v7.1: دليل الحسابات ---------- */
const coaGet=()=>{try{return JSON.parse(localStorage.getItem('rafiq_coa')||'[]')}catch(e){return[]}};
const coaSave=r=>localStorage.setItem('rafiq_coa',JSON.stringify(r));
const COA_SEED=[
  ['1010','Cash on hand','cash'],['1020','Cash at bank','cash'],
  ['1100','Customers (receivables)','ar'],['1200','Inventory','inv'],['1300','Prepaid expenses','prepaid'],
  ['1500','Fixed assets','fa'],['1590','Accumulated depreciation','accdep'],
  ['2010','Suppliers (payables)','ap'],['2020','Accrued expenses','accrued'],['2030','VAT payable','accrued'],
  ['2100','Long-term loans','loan'],
  ['3010','Capital','capital'],['3020','Retained earnings','retained'],['3030','Drawings','draw'],
  ['4010','Operating revenue','rev'],['4900','Other income','otherrev'],
  ['5010','Cost of sales','cogs'],['5100','Salaries and wages','exp'],['5200','Rent','exp'],['5300','General and administrative expenses','exp'],['5900','Other expenses','otherexp']
];
let coaEdit=-1;
function renderCoa(){
  let r=coaGet();
  if(!r.length){r=COA_SEED.map((a,i)=>({id:i+1,code:a[0],name:a[1],cls:a[2]}));coaSave(r);}
  $('#coaList').innerHTML='<div class="tbl-scroll" style="margin-top:8px"><table class="tbl"><tr><th>Code</th><th>Account</th><th>Classification</th><th></th></tr>'+
    r.map((a,i)=>{
      const cls=TBCLS.find(c=>c[0]===a.cls);
      return '<tr><td>'+arNum(a.code)+'</td><td>'+a.name+'</td><td>'+(cls?cls[1]:a.cls)+'</td>'+
        '<td><button class="tb-row-del" data-coaed="'+i+'">✏️</button> <button class="tb-row-del" data-coadel="'+i+'">✕</button></td></tr>';
    }).join('')+'</table></div>';
  $('#coaData').innerHTML=r.map(a=>'<option value="'+a.name+'"></option>').join('');
  $$('[data-coaed]').forEach(b=>b.onclick=()=>{
    coaEdit=+b.dataset.coaed;const a=coaGet()[coaEdit];
    $('#coaCode').value=a.code;$('#coaName').value=a.name;$('#coaCls').value=a.cls;
    $('#coaAdd').textContent='حفظ التعديل';
  });
  $$('[data-coadel]').forEach(b=>b.onclick=()=>{
    if(!confirm('حذف الحساب of الدليل؟'))return;
    const r2=coaGet();r2.splice(+b.dataset.coadel,1);coaSave(r2);renderCoa();
  });
}
$('#coaCls').innerHTML=TBCLS.map(c=>'<option value="'+c[0]+'">'+c[1]+'</option>').join('');
$('#coaAdd').onclick=()=>{
  const code=$('#coaCode').value.trim(),name=$('#coaName').value.trim();
  if(!code||!name)return;
  const r=coaGet();
  if(coaEdit>=0){r[coaEdit]={...r[coaEdit],code,name,cls:$('#coaCls').value};coaEdit=-1;$('#coaAdd').textContent='Add the account';}
  else r.push({id:Date.now(),code,name,cls:$('#coaCls').value});
  coaSave(r);$('#coaCode').value='';$('#coaName').value='';renderCoa();
};

renderCoa();

/* ---------- v7.1: تعديل القيود ---------- */
let jeEdit=-1;
const origRenderJe=renderJe;
renderJe=function(){
  origRenderJe();
  $$('#jeList .doc-card').forEach((card,i)=>{
    const btn=document.createElement('button');
    btn.className='doc-del';btn.textContent='✏️';btn.title='تعديل';
    btn.onclick=()=>{
      jeEdit=i;const j=jeGet()[i];
      $('#jeDate').value=j.date||'';$('#jeDrName').value=j.drName;$('#jeCrName').value=j.crName;
      $('#jeDrCls').value=j.drCls;$('#jeCrCls').value=j.crCls;$('#jeAmt').value=j.amt;$('#jeNote').value=j.note||'';
      $('#jeAdd').textContent='حفظ التعديل';
      showView('tb');window.scrollTo(0,0);
    };
    card.querySelector('div').appendChild(btn);
  });
};
$('#jeAdd').onclick=()=>{
  const dr=$('#jeDrName').value.trim(),cr=$('#jeCrName').value.trim(),amt=numVal('jeAmt');
  if(!dr||!cr||amt<=0){alert('أدخل الحساب المدين والدائن والمبلغ');return;}
  const r=jeGet();
  const obj={date:$('#jeDate').value,drName:dr,crName:cr,drCls:$('#jeDrCls').value,crCls:$('#jeCrCls').value,amt,note:$('#jeNote').value.trim()};
  if(jeEdit>=0){r[jeEdit]={...r[jeEdit],...obj};jeEdit=-1;$('#jeAdd').textContent='Record the entry';}
  else r.push({id:Date.now(),...obj});
  jeSave(r);
  $('#jeDrName').value='';$('#jeCrName').value='';$('#jeAmt').value='';$('#jeNote').value='';
  renderJe();
};
renderJe();

/* ---------- v7.1: إقرار ض.ق.م ---------- */
$('#vatCalc').onclick=()=>{
  const month=$('#vatMonth').value||new Date().toISOString().slice(0,7);
  // سحب تلقائي of فواتير وثائقي
  const parties=cuGet();
  const invs=ciGet().filter(i=>(i.due||i.date||'').slice(0,7)===month);
  let salesAuto=0,purAuto=0;
  invs.forEach(i=>{
    const p=parties.find(x=>x.id===i.partyId);
    if(p&&p.type==='supp')purAuto+=+i.amt;else salesAuto+=+i.amt;
  });
  const sGross=numVal('vatSalesAuto')||salesAuto;
  const pGross=numVal('vatPurAuto')||purAuto;
  const sNet=sGross/1.15, pNet=pGross/1.15;
  const sAdj=numVal('vatSAdj'), pAdj=numVal('vatPAdj');
  const sBase=sNet+sAdj, pBase=pNet+pAdj;
  const sVat=sBase*0.15, pVat=pBase*0.15;
  const imp=numVal('vatImp'), impVat=imp*0.15;
  const sZero=numVal('vatSZero'), sEx=numVal('vatSEx'), pZero=numVal('vatPZero');
  const totSales=sBase+sZero+sEx, totPur=pBase+imp+pZero;
  const outVat=sVat, inVat=pVat+impVat;
  const net=outVat-inVat;
  const row=(l,a,b)=>'<div class="res-line"><span>'+l+'</span><b>'+(a!==null?fmt2(a):'')+(b!==null?' — ضريبة '+fmt2(b):'')+'</b></div>';
  const [y,m]=month.split('-');
  const due=new Date(+y,+m+1,0); // آخر يوم بالشهر التالي
  const dueStr=due.getFullYear()+'-'+String(due.getMonth()+1).padStart(2,'0')+'-'+String(due.getDate()).padStart(2,'0');
  $('#vatResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    '<div class="res-line"><span><b>المبيعات</b></span><b></b></div>'+
    row('خاضعة للنسبة الأساسية 15% (صافي)',sBase,sVat)+
    row('خاضعة لنسبة صفرية',sZero,0)+
    row('معفاة',sEx,null)+
    row('<b>إجمالي المبيعات</b>',totSales,null)+
    '<div class="res-line"><span><b>المشتريات</b></span><b></b></div>'+
    row('خاضعة للنسبة الأساسية 15% (صافي)',pBase,pVat)+
    row('استيرادات بالحساب العكسي',imp,impVat)+
    row('صفرية / معفاة',pZero,0)+
    row('<b>إجمالي المشتريات</b>',totPur,null)+
    '<div class="res-line"><span>إجمالي ضريبة المخرجات</span><b>'+fmt2(outVat)+'</b></div>'+
    '<div class="res-line"><span>إجمالي ضريبة المدخلات القابلة للخصم</span><b>'+fmt2(inVat)+'</b></div>'+
    '<div class="res-line"><span>'+(net>=0?'صافي الضريبة المستحقة للهيئة':'فائض قابل للاسترداد/الترحيل')+'</span><b style="color:'+(net>=0?'var(--gold)':'var(--ok)')+'">'+fmt2(Math.abs(net))+' ريال</b></div>'+
    '<div class="res-line"><span>آخر موعد للتقديم والسداد</span><b>'+arNum(dueStr)+'</b></div></div>'+
    '<p class="src-list" style="margin-top:8px">القيد عند الإقرار'+(net>=0?' (مستحق)':' (فائض)')+':<br>من ح/ ض.ق.م على المبيعات (مخرجات) '+fmt2(outVat)+'<br>إلى ح/ ض.ق.م على المشتريات (مدخلات) '+fmt2(inVat)+'<br>'+(net>=0?'إلى ح/ ض.ق.م مستحقة للهيئة '+fmt2(net):'من ح/ ض.ق.م قابلة للاسترداد '+fmt2(-net))+'</p>'+
    '<p class="src-list" style="margin-top:6px">وفق نظام ض.ق.م ولائحته التنفيذية: الإقرار شهري لمن تتجاوز إيراداته 40 مليون ريال وربع سنوي لغيره، ويقدم ويسدد بحد أقصى آخر يوم of الشهر التالي لنهاية الفترة عبر منصة زاتكا. الفواتير المسحوبة of «وثائقي» عامولت كمبالغ شاملة ضريبة 15% فحُسب الصافي بقسمتها على 1.15؛ عدّلها يدويًا إن كانت غير شاملة. الاستيرادات عبر الحساب العكسي تظهر في المخرجات والمدخلات معًا فلا يتغير الصافي. هذا جدول مساعد للإعداد ولا يغني عن الإقرار الرسمي.</p>';
};
addReportBar('vatResult','calc-vat','إقرار ض.ق.م',()=>$('#vatResult').innerText.trim()||null);

/* ---------- v7.1: تقويم المواعيد ---------- */
function computeDl(){
  const freq=$('#dlVatFreq').value;
  const fy=$('#dlFyEnd').value||'12-31';
  const now=new Date();now.setHours(0,0,0,0);
  const items=[];
  const add=(label,date,note)=>{
    const days=Math.round((date-now)/86400000);
    if(days>=0)items.push({label,date,days,note});
  };
  const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  for(let k=0;k<6;k++){
    const d=new Date(now.getFullYear(),now.getMonth()+k,1);
    if(freq==='m'){
      add('إقرار وسداد ض.ق.م — شهر '+dstr(new Date(d.getFullYear(),d.getMonth(),1)).slice(0,7),new Date(d.getFullYear(),d.getMonth()+1,0),'آخر يوم of الشهر التالي');
    }else if(d.getMonth()%3===0){
      const qe=new Date(d.getFullYear(),d.getMonth(),0);
      add('إقرار وسداد ض.ق.م — الربع المنتهي '+dstr(qe),new Date(d.getFullYear(),d.getMonth()+1,0),'Last day of the month after the quarter ends');
    }
  }
  for(let k=0;k<3;k++){
    add('the withholding tax return — عن الشهر السابق',new Date(now.getFullYear(),now.getMonth()+k,10),'خلال أول 10 أيام of الشهر التالي');
  }
  for(let k=0;k<3;k++){
    add('اشتراكات التأمينات الاجتماعية (GOSI)',new Date(now.getFullYear(),now.getMonth()+k,15),'بحلول 15 of الشهر التالي');
  }
  {
    const parts=fy.split('-'),fm=+parts[0]||12,fd=+parts[1]||31;
    let end=new Date(now.getFullYear(),fm-1,fd);
    if(end<now)end=new Date(now.getFullYear()+1,fm-1,fd);
    const due=new Date(end);due.setDate(due.getDate()+120);
    add('إقرار الزكاة / ضريبة الدخل — عن السنة المنتهية '+dstr(end),due,'خلال 120 يومًا of نهاية السنة المالية');
  }
  items.sort((a,b)=>a.date-b.date);
  return {items,dstr};
}
function dlRenderBadge(items){
  const n=items.filter(i=>i.days<=10).length;
  const b=$('#dlBadge');
  if(b){b.style.display=n?'':'none';if(n)b.textContent=arNum(n);}
}
$('#dlCalc').onclick=()=>{
  const {items,dstr}=computeDl();
  dlRenderBadge(items);
  $('#dlResult').innerHTML='<div class="res-box" style="margin-top:8px">'+
    items.map(it=>'<div class="res-line"><span>'+it.label+'<br><small>'+it.note+'</small></span><b style="color:'+(it.days<=10?'var(--bad)':'var(--gold)')+'">'+arNum(dstr(it.date))+(it.days<=10?' ⚠️':'')+'<br><small>بعد '+arNum(it.days)+' يوم</small></b></div>').join('')+'</div>'+
    '<p class="src-list" style="margin-top:6px">مواعيد زاتكا والتأمينات المعمول بها: ض.ق.م بآخر الشهر التالي للفترة، الاستقطاع خلال أول 10 أيام، التأمينات بحلول 15، والزكاة/الدخل خلال 120 يومًا of نهاية السنة. المواعيد خلال 10 أيام أو أقل تظهر بالأحمر مع عدّاد تنبيه على بطاقة الحاسبة في قائمة الحاسبات. تحقق دائمًا of إشعارات منصة زاتكا لحسابك.</p>';
};
try{dlRenderBadge(computeDl().items);}catch(e){}
addReportBar('dlResult','calc-dl','تقويم المواعيد',()=>$('#dlResult').innerText.trim()||null);

/* ---------- v7.1: تعدد الشركات ---------- */
function coListGet(){try{return JSON.parse(localStorage.getItem('rafiq_cos')||'[]')}catch(e){return[]}}
function coListSave(r){localStorage.setItem('rafiq_cos',JSON.stringify(r))}
function renderCos(){
  const list=coListGet(),act=coActiveId();
  const all=[{id:'default',name:'Default company'}].concat(list);
  const cur=all.find(c=>c.id===act);
  $('#coActiveName').textContent=cur?cur.name:'';
  $('#coList').innerHTML=all.map(c=>
    '<div class="card doc-card"><div class="doc-info"><div class="doc-t">'+c.name+(c.id===act?' ✓':'')+'</div></div>'+
    '<div style="display:flex;flex-direction:column;gap:4px">'+
    (c.id!==act?'<button class="btn ghost" data-cosw="'+c.id+'">تبديل إليها</button>':'')+
    (c.id!=='default'&&c.id!==act?'<button class="doc-del" data-codel="'+c.id+'">🗑</button>':'')+
    '</div></div>').join('');
  $$('[data-cosw]').forEach(b=>b.onclick=()=>{
    localStorage.setItem('rafiq_active_co',b.dataset.cosw);
    location.reload();
  });
  $$('[data-codel]').forEach(b=>b.onclick=()=>{
    if(!confirm('حذف الشركة وكل بياناتها نهائيًا؟'))return;
    const id=b.dataset.codel;
    CO_KEYS.forEach(k=>localStorage.removeItem('rafiq_co_'+id+'__'+k));
    coListSave(coListGet().filter(c=>String(c.id)!==id));
    renderCos();
  });
}
$('#coAdd').onclick=()=>{
  const name=$('#coName').value.trim();
  if(!name)return;
  const id='c'+Date.now();
  const r=coListGet();r.push({id,name});coListSave(r);
  localStorage.setItem('rafiq_active_co',id);
  location.reload();
};
renderCos();

/* ---------- v7.2: المهام الواجب إنجازها ---------- */
CO_KEYS.push('rafiq_tasks');
const TASKS_KEY='rafiq_tasks';
function taskGet(){try{return JSON.parse(localStorage.getItem(coKey(TASKS_KEY))||'[]')}catch(e){return[]}}
function taskSave(r){localStorage.setItem(coKey(TASKS_KEY),JSON.stringify(r))}
const TASK_PRI={high:['عالية','bad'],med:['متوسطة','warn'],low:['منخفضة','ok']};
const TASK_REC={m:'monthly',y:'yearly'};
const TASK_SUG=[
  ['the VAT return and paying it','m','high'],
  ['the payroll run and paying salaries','m','high'],
  ['paying the GOSI contributions','m','med'],
  ['the withholding tax return','m','med'],
  ['the annual zakat or income tax return','y','high'],
  ['producing the annual financial statements','y','high'],
  ['renewing the commercial registration and licences','y','med']
];
function taskAddOne(title,due,pri,rec){
  if(!title)return;
  const r=taskGet();
  r.push({id:Date.now()+Math.floor(Math.random()*1000),t:title,due:due||'',pri:pri||'med',rec:rec||'',done:false,spawned:false});
  taskSave(r);
}
function taskNextDue(due,rec){
  const d=due?new Date(due+'T00:00:00'):new Date();
  if(rec==='m')d.setMonth(d.getMonth()+1);
  else if(rec==='y')d.setFullYear(d.getFullYear()+1);
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function taskPending(){
  const over=[],soon=[];
  taskGet().forEach(t=>{
    if(t.done||!t.due)return;
    const dl=daysLeft(t.due);
    if(dl<=3)over.push(t.t);else if(dl<=15)soon.push(t.t);
  });
  return {over,soon};
}
function renderTaskSug(){
  const have={};
  taskGet().forEach(t=>{have[t.t]=true;});
  const sug=TASK_SUG.filter(x=>!have[x[0]]);
  $('#taskSug').innerHTML=sug.length?'<div class="doc-s" style="margin-bottom:4px">Tasks ready in one tap:</div>'+
    sug.map((x,i)=>'<button class="btn ghost" data-tsug="'+TASK_SUG.indexOf(x)+'" style="margin:2px;font-size:12px">+ '+x[0]+'</button>').join(''):'';
  $$('#taskSug [data-tsug]').forEach(b=>b.onclick=()=>{
    const x=TASK_SUG[+b.dataset.tsug];
    const d=new Date();
    let due;
    if(x[1]==='m')due=taskNextDue(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),'m');
    else due=(d.getFullYear()+1)+'-12-31';
    taskAddOne(x[0],due,x[2],x[1]);
    renderTasks();renderTaskSug();renderDocAlerts();
  });
}
function renderTasks(){
  const r=taskGet();
  const pend=r.filter(t=>!t.done).sort((a,b)=>{
    if(a.due&&b.due)return a.due<b.due?-1:1;
    if(a.due)return -1;if(b.due)return 1;
    const o={high:0,med:1,low:2};return (o[a.pri]||1)-(o[b.pri]||1);
  });
  const done=r.filter(t=>t.done);
  const row=t=>{
    const p=TASK_PRI[t.pri]||TASK_PRI.med;
    const dl=t.due?daysLeft(t.due):null;
    return '<div class="doc-card" style="align-items:center">'+
      '<button class="btn ghost" data-tdone="'+t.id+'" style="white-space:nowrap;padding:6px 10px">'+(t.done?'↩':'✓ تم')+'</button>'+
      '<div class="doc-info"><div class="doc-t" style="'+(t.done?'text-decoration:line-through;opacity:.6':'')+'">'+t.t+'</div>'+
      '<div class="doc-s">'+(t.due?'الموعد: '+arNum(t.due):'بدون موعد')+(t.rec?' • تتكرر '+TASK_REC[t.rec]:'')+'</div>'+
      '<span class="doc-chip '+p[1]+'">'+p[0]+'</span> '+(dl===null?'':docChip(dl))+'</div>'+
      '<button class="doc-del" data-tdel="'+t.id+'">🗑</button></div>';
  };
  let h=pend.length?pend.map(row).join(''):'<p class="src-list">No open tasks. Add one above or pick from the ready ones.</p>';
  if(done.length)h+='<div class="card-title" style="margin-top:12px;font-size:14px">منجزة ('+arNum(done.length)+')</div>'+done.map(row).join('');
  $('#taskList').innerHTML=h;
  $$('#taskList [data-tdone]').forEach(b=>b.onclick=()=>{
    const r2=taskGet(),t=r2.find(x=>x.id===+b.dataset.tdone);
    if(!t)return;
    t.done=!t.done;
    if(t.done&&t.rec&&!t.spawned){
      t.spawned=true;
      r2.push({id:Date.now()+1,t:t.t,due:taskNextDue(t.due,t.rec),pri:t.pri,rec:t.rec,done:false,spawned:false});
    }
    taskSave(r2);renderTasks();renderTaskSug();renderDocAlerts();
  });
  $$('#taskList [data-tdel]').forEach(b=>b.onclick=()=>{
    if(!confirm('حذف هذه المهمة؟'))return;
    taskSave(taskGet().filter(x=>x.id!==+b.dataset.tdel));
    renderTasks();renderTaskSug();renderDocAlerts();
  });
}
$('#taskAdd').onclick=()=>{
  const t=$('#taskTitle').value.trim();
  if(!t)return;
  taskAddOne(t,$('#taskDue').value,$('#taskPri').value,$('#taskRec').value);
  $('#taskTitle').value='';
  renderTasks();renderTaskSug();renderDocAlerts();
};
try{renderTasks();renderTaskSug();renderDocAlerts();}catch(e){}

/* ---------- v7.3: مجتمع المحاسبين (Firebase) ---------- */
(function(){
  const CFG={apiKey:"AIzaSyA92jahQCCt0aYGVnBqTK4zMhDCWpkzn8g",authDomain:"rafiq-fa6cd.firebaseapp.com",projectId:"rafiq-fa6cd",storageBucket:"rafiq-fa6cd.firebasestorage.app",messagingSenderId:"973586871018",appId:"1:973586871018:web:20c697561cfe01e788dd93"};
  let mode='up',auth=null,db=null,unsub=null,ready=false;
  const REP_KEY='rafiq_cm_reported';
  const ERR={'auth/email-already-in-use':'هذا البريد مسجل of قبل، جرّب «دخول».','auth/invalid-email':'البريد غير صحيح.','auth/weak-password':'كلمة المرور ضعيفة (٦ أحرف على الأقل).','auth/invalid-credential':'البريد أو كلمة المرور غير صحيحة.','auth/wrong-password':'البريد أو كلمة المرور غير صحيحة.','auth/user-not-found':'البريد أو كلمة المرور غير صحيحة.','auth/network-request-failed':'لا يوجد اتصال بالإنترنت.','auth/too-many-requests':'محاولات كثيرة، انتظر قليلًا.'};
  const msg=t=>{$('#cmMsg').textContent=t||''};
  function init(){
    if(ready)return true;
    if(typeof firebase==='undefined'){msg('المجتمع يحتاج اتصالًا بالإنترنت أول مرة.');return false;}
    try{
      firebase.initializeApp(CFG);auth=firebase.auth();db=firebase.firestore();ready=true;
      auth.onAuthStateChanged(u=>{u?showChat(u):showAuth();});
    }catch(e){msg('تعذر تشغيل المجتمع.');return false;}
    return true;
  }
  function showAuth(){
    if(unsub){unsub();unsub=null;}
    $('#cmAuth').style.display='';$('#cmChat').style.display='none';
  }
  const OWNER_UID='PHykTZT0Z3QxLnb255Ce3SDT2cW2';
  async function renderOwner(u){
    const box=$('#cmOwner');
    if(u.uid!==OWNER_UID){box.innerHTML='';return;}
    const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
    box.innerHTML='<div class="card" style="border-color:var(--gold2);padding:10px;margin:8px 0"><div class="card-title" style="font-size:14px">لوحة المالك</div><div id="cmOwnList" class="src-list">جارٍ التحميل…</div></div>';
    try{
      const hid=await db.collection('messages').where('reports','>=',3).get();
      const q=await db.collection('reportQueue').get();
      let h='';
      h+='<div style="margin:6px 0"><b>رسائل مخفية ('+arNum(hid.size)+')</b></div>';
      hid.forEach(d=>{const m=d.data();
        h+='<div class="card" style="margin:4px 0;padding:6px 8px"><div class="src-list" style="margin:0">'+esc(m.name)+' · بلاغات: '+arNum(m.reports)+'</div><div style="white-space:pre-wrap;margin:2px 0">'+esc(m.text)+'</div><button class="doc-del" data-orestore="'+d.id+'">↩ استرجاع</button> <button class="doc-del" data-odel="'+d.id+'">🗑 حذف نهائي</button></div>';});
      h+='<div style="margin:6px 0"><b>بلاغات الضيوف ('+arNum(q.size)+')</b></div>';
      const qdocs=[];q.forEach(d=>qdocs.push([d.id,d.data()]));
      for(const [rid,m] of qdocs){
        let txt='(الرسالة غير موجودة)';
        try{const md=await db.collection('messages').doc(m.msgId).get();if(md.exists)txt=md.data().text;}catch(e){}
        h+='<div class="card" style="margin:4px 0;padding:6px 8px"><div class="src-list" style="margin:0">بلاغ ضيف عن رسالة:</div><div style="white-space:pre-wrap;margin:2px 0">'+esc(txt)+'</div><button class="doc-del" data-odel="'+m.msgId+'">🗑 حذف الرسالة</button> <button class="doc-del" data-oqd="'+rid+'">✔ تمت المراجعة</button></div>';
      }
      if(!hid.size&&!q.size)h+='<div class="src-list">لا عناصر تحتاج مراجعة.</div>';
      $('#cmOwnList').innerHTML=h;
      $$('#cmOwnList [data-orestore]').forEach(b=>b.onclick=async()=>{await db.collection('messages').doc(b.dataset.orestore).update({reports:0});renderOwner(u);});
      $$('#cmOwnList [data-odel]').forEach(b=>b.onclick=async()=>{if(!confirm('حذف الرسالة نهائيًا؟'))return;await db.collection('messages').doc(b.dataset.odel).delete();renderOwner(u);});
      $$('#cmOwnList [data-oqd]').forEach(b=>b.onclick=async()=>{await db.collection('reportQueue').doc(b.dataset.oqd).delete();renderOwner(u);});
    }catch(e){$('#cmOwnList').textContent='تعذر تحميل لوحة المالك.';}
  }
  function showChat(u){
    $('#cmAuth').style.display='none';$('#cmChat').style.display='';
    $('#cmWho').textContent='أنت: '+(u.displayName||'Guest')+(u.isAnonymous?' (ضيف)':'');
    renderOwner(u);
    if(unsub)unsub();
    unsub=db.collection('messages').orderBy('ts','desc').limit(60).onSnapshot(s=>{
      const mine=u.uid,rep=JSON.parse(localStorage.getItem(REP_KEY)||'[]');
      const rows=[];s.forEach(d=>{const m=d.data();if((m.reports||0)>=3||rep.includes(d.id))return;rows.push([d.id,m]);});
      rows.reverse();
      const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
      $('#cmList').innerHTML=rows.length?rows.map(([id,m])=>{
        const t=new Date(m.ts),own=m.uid===mine;
        return '<div class="card" style="margin:6px 0;padding:8px 10px'+(own?';border-color:var(--gold2)':'')+'"><div class="src-list" style="margin:0"><b>'+esc(m.name)+'</b> · '+arNum(t.getHours())+':'+arNum(String(t.getMinutes()).padStart(2,'0'))+'</div><div style="white-space:pre-wrap;margin:4px 0">'+esc(m.text)+'</div>'+(own?'':'<button class="doc-del" data-cmrep="'+id+'" title="إبلاغ">🚩 إبلاغ</button>')+'</div>';
      }).join(''):'<p class="src-list">لا رسائل بعد — كن أول of يسأل.</p>';
      $$('#cmList [data-cmrep]').forEach(b=>b.onclick=async()=>{
        if(!confirm('الإبلاغ عن هذه الرسالة؟ ستختفي of شاشتك ويراجعها المالك.'))return;
        const id=b.dataset.cmrep;
        const mark=()=>{const r=JSON.parse(localStorage.getItem(REP_KEY)||'[]');if(!r.includes(id)){r.push(id);localStorage.setItem(REP_KEY,JSON.stringify(r));}};
        b.disabled=true;
        try{
          if(u.isAnonymous){
            await db.collection('reportQueue').doc(u.uid+'_'+id).set({msgId:id,uid:u.uid,ts:Date.now()});
          }else{
            const msgRef=db.collection('messages').doc(id);
            const repRef=msgRef.collection('reports').doc(u.uid);
            const batch=db.batch();
            batch.set(repRef,{ts:Date.now()});
            batch.update(msgRef,{reports:firebase.firestore.FieldValue.increment(1)});
            await batch.commit();
          }
          mark();
        }catch(e){mark();}
      });
      const L=$('#cmList');L.scrollTop=L.scrollHeight;
    },()=>{$('#cmList').innerHTML='<p class="src-list">تعذر تحميل الرسائل — تحقق of الإنترنت.</p>';});
  }
  function setMode(m){
    mode=m;
    $$('#cmAuth [data-cm]').forEach(b=>b.classList.toggle('active',b.dataset.cm===m));
    $('#cmName').style.display=(m==='in')?'none':'';
    $('#cmName').placeholder=m==='guest'?'اسم مستعار تظهر به':'الاسم الظاهر (مثال: محاسب أحمد)';
    $('#cmMail').style.display=$('#cmPass').style.display=(m==='guest')?'none':'';
    $('#cmGo').textContent=m==='up'?'Create the account':m==='in'?'Sign in':'ادخل كضيف';
    msg('');
  }
  $$('#cmAuth [data-cm]').forEach(b=>b.onclick=()=>setMode(b.dataset.cm));
  $('#cmGo').onclick=async()=>{
    if(!init())return;
    const name=$('#cmName').value.trim().slice(0,30),mail=$('#cmMail').value.trim(),pw=$('#cmPass').value;
    try{
      msg('جارٍ التنفيذ…');
      if(mode==='guest'){
        if(name.length<2){msg('اكتب اسمًا مستعارًا (حرفان على الأقل).');return;}
        const c=await auth.signInAnonymously();await c.user.updateProfile({displayName:name});showChat(auth.currentUser);
      }else if(mode==='up'){
        if(name.length<2){msg('اكتب الاسم الظاهر (حرفان على الأقل).');return;}
        const c=await auth.createUserWithEmailAndPassword(mail,pw);await c.user.updateProfile({displayName:name});showChat(auth.currentUser);
      }else{
        await auth.signInWithEmailAndPassword(mail,pw);
      }
      msg('');$('#cmPass').value='';
    }catch(e){msg(ERR[e.code]||'حدث خطأ، حاول مرة أخرى.');}
  };
  $('#cmSend').onclick=async()=>{
    const u=auth&&auth.currentUser,t=$('#cmText').value.trim();
    if(!u||!t)return;
    $('#cmSend').disabled=true;
    try{
      await db.collection('messages').add({name:(u.displayName||'Guest').slice(0,30),text:t.slice(0,500),ts:Date.now(),uid:u.uid,reports:0});
      $('#cmText').value='';
    }catch(e){alert('تعذر الإرسال — تحقق of الإنترنت.');}
    $('#cmSend').disabled=false;
  };
  $('#cmOut').onclick=()=>{auth&&auth.signOut();};
  /* ----- tabs: شات / أسئلة / وظائف ----- */
  const esc2=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const cmTime=ts=>{const d=new Date(ts);return arNum(d.getDate())+'/'+arNum(d.getMonth()+1)+' '+arNum(((d.getHours()+11)%12)+1)+':'+arNum(String(d.getMinutes()).padStart(2,'0'))+(d.getHours()<12?' ص':' م');};
  let qaCur=null,jobFilter='all',unsubQA=null,unsubJobs=null;
  $$('[data-cmtab]').forEach(b=>b.onclick=()=>{
    $$('[data-cmtab]').forEach(x=>x.classList.toggle('active',x===b));
    $('#cmTabChat').style.display=b.dataset.cmtab==='chat'?'':'none';
    $('#cmTabQA').style.display=b.dataset.cmtab==='qa'?'':'none';
    $('#cmTabJobs').style.display=b.dataset.cmtab==='jobs'?'':'none';
    if(b.dataset.cmtab==='qa')qaLoad();
    if(b.dataset.cmtab==='jobs')jobsLoad();
  });
  function qaLoad(){
    $('#qaMain').style.display='';$('#qaDetail').style.display='none';qaCur=null;
    if(unsubQA)unsubQA();
    unsubQA=db.collection('qna').orderBy('ts','desc').limit(50).onSnapshot(s=>{
      const rows=[];s.forEach(d=>rows.push([d.id,d.data()]));
      $('#qaList').innerHTML=rows.length?rows.map(([id,q])=>
        '<div class="card qa-item" data-q="'+id+'" style="margin:6px 0;padding:8px 10px;cursor:pointer"><div style="white-space:pre-wrap">'+esc2(q.text)+'</div><div class="src-list" style="margin:0">'+esc2(q.name)+' · '+cmTime(q.ts)+' · '+(q.ac||0)+' رد 💬</div></div>'
      ).join(''):'<p class="src-list">لا أسئلة بعد — اسأل أول سؤال.</p>';
      $$('#qaList .qa-item').forEach(el=>el.onclick=()=>qaOpen(el.dataset.q));
    },()=>{$('#qaList').innerHTML='<p class="src-list">تعذر التحميل — تحقق of الإنترنت.</p>';});
  }
  $('#qaAsk').onclick=async()=>{
    const u=auth&&auth.currentUser,t=$('#qaText').value.trim();if(!u||!t)return;
    $('#qaAsk').disabled=true;
    try{await db.collection('qna').add({name:(u.displayName||'Guest').slice(0,30),text:t.slice(0,600),ts:Date.now(),uid:u.uid,ac:0});$('#qaText').value='';}
    catch(e){alert('تعذر النشر — تحقق of الإنترنت.');}
    $('#qaAsk').disabled=false;
  };
  async function qaOpen(id){
    qaCur=id;$('#qaMain').style.display='none';$('#qaDetail').style.display='';
    $('#qaBody').innerHTML='<p class="src-list">جارٍ التحميل…</p>';
    try{
      const q=(await db.collection('qna').doc(id).get()).data();
      const ans=await db.collection('qna').doc(id).collection('answers').orderBy('ts','asc').limit(100).get();
      const rows=[];ans.forEach(d=>rows.push(d.data()));
      $('#qaBody').innerHTML='<div class="card" style="padding:10px;border-color:var(--gold2)"><b style="white-space:pre-wrap">'+esc2(q.text)+'</b><div class="src-list" style="margin:0">'+esc2(q.name)+' · '+cmTime(q.ts)+'</div></div>'
        +(rows.length?rows.map(a=>'<div class="card" style="margin:6px 0;padding:8px 10px"><div class="src-list" style="margin:0"><b>'+esc2(a.name)+'</b> · '+cmTime(a.ts)+'</div><div style="white-space:pre-wrap">'+esc2(a.text)+'</div></div>').join(''):'<p class="src-list">لا ردود بعد — شارك بعلمك.</p>');
    }catch(e){$('#qaBody').innerHTML='<p class="src-list">تعذر التحميل.</p>';}
  }
  $('#qaBack').onclick=()=>qaLoad();
  $('#qaAnsSend').onclick=async()=>{
    const u=auth&&auth.currentUser,t=$('#qaAnsText').value.trim();if(!u||!t||!qaCur)return;
    $('#qaAnsSend').disabled=true;
    try{
      const ref=db.collection('qna').doc(qaCur);
      const batch=db.batch();
      batch.set(ref.collection('answers').doc(),{name:(u.displayName||'Guest').slice(0,30),text:t.slice(0,600),ts:Date.now(),uid:u.uid});
      batch.update(ref,{ac:firebase.firestore.FieldValue.increment(1)});
      await batch.commit();
      $('#qaAnsText').value='';qaOpen(qaCur);
    }catch(e){alert('تعذر الإرسال — تحقق of الإنترنت.');}
    $('#qaAnsSend').disabled=false;
  };
  function jobsLoad(){
    if(unsubJobs)unsubJobs();
    unsubJobs=db.collection('jobs').orderBy('ts','desc').limit(60).onSnapshot(s=>{
      const rows=[];s.forEach(d=>{const j=d.data();if(jobFilter==='all'||j.kind===jobFilter)rows.push(j);});
      $('#jobList').innerHTML=rows.length?rows.map(j=>{
        const meta=esc2(j.name)+(j.company?' · '+esc2(j.company):'')+(j.city?' · '+esc2(j.city):'')+' · '+cmTime(j.ts);
        let apply='';
        if(j.contact){
          const c=j.contact.replace(/[\s-]/g,'');
          const msg=encodeURIComponent('السلام عليكم، شفت إعلانك «'+j.title+'» على تطبيق رفيق المحاسب وحابب أقدّم عليه. اسمي: '+(auth.currentUser&&auth.currentUser.displayName||''));
          if(/^\+?\d{8,15}$/.test(c))apply='<a class="btn" style="display:inline-block;margin-top:6px;background:#1faa53;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/'+c.replace(/^\+/,'')+'?text='+msg+'">قدّم عبر واتساب</a>';
          else if(/@/.test(j.contact))apply='<a class="btn" style="display:inline-block;margin-top:6px;text-decoration:none" href="mailto:'+encodeURIComponent(j.contact.trim())+'?subject='+encodeURIComponent('تقديم على وظيفة: '+j.title)+'&body='+msg+'">قدّم عبر البريد</a>';
          else apply='<div class="src-list" style="margin:4px 0 0">للتقديم: <b>'+esc2(j.contact)+'</b></div>';
        }
        return '<div class="card" style="margin:6px 0;padding:8px 10px"><div><span class="chip" style="background:'+(j.kind==='offer'?'#e1f7e8':'#fde8e8')+';color:#222">'+(j.kind==='offer'?'عرض وظيفة':'طلب وظيفة')+'</span> <b>'+esc2(j.title)+'</b>'+(j.salary?' <span class="chip" style="background:#fff3cd;color:#5a4a00">'+esc2(j.salary)+'</span>':'')+'</div><div style="white-space:pre-wrap;margin:4px 0">'+esc2(j.text)+'</div><div class="src-list" style="margin:0">'+meta+'</div>'+apply+'</div>';
      }).join(''):'<p class="src-list">لا إعلانات بعد — انشر أول إعلان.</p>';
    },()=>{$('#jobList').innerHTML='<p class="src-list">تعذر التحميل — تحقق of الإنترنت.</p>';});
  }
  $$('[data-jf]').forEach(b=>b.onclick=()=>{jobFilter=b.dataset.jf;$$('[data-jf]').forEach(x=>x.classList.toggle('active',x===b));jobsLoad();});
  $('#jobAdd').onclick=async()=>{
    const u=auth&&auth.currentUser;if(!u)return;
    const title=$('#jobTitle').value.trim(),text=$('#jobText').value.trim();
    if(!title||!text){alert('اكتب المسمى والتفاصيل على الأقل.');return;}
    $('#jobAdd').disabled=true;
    try{
      await db.collection('jobs').add({kind:$('#jobKind').value,title:title.slice(0,60),company:$('#jobCompany').value.trim().slice(0,60),salary:$('#jobSalary').value.trim().slice(0,40),city:$('#jobCity').value.trim().slice(0,40),contact:$('#jobContact').value.trim().slice(0,60),text:text.slice(0,600),name:(u.displayName||'Guest').slice(0,30),ts:Date.now(),uid:u.uid});
      $('#jobTitle').value='';$('#jobCompany').value='';$('#jobSalary').value='';$('#jobCity').value='';$('#jobContact').value='';$('#jobText').value='';
    }catch(e){alert('تعذر النشر — تحقق of الإنترنت.');}
    $('#jobAdd').disabled=false;
  };
  setMode('up');
  document.querySelector('[data-tl="comm"]').addEventListener('click',()=>{init();});
})();


/* ---------- تهيئة اللغة ---------- */
(function(){
  try{applyLang()}catch(e){}
  var lb=document.getElementById('langBtn');
  if(lb)lb.addEventListener('click',function(){
    LANG=LANG==='ar'?'en':'ar';
    try{localStorage.setItem('rafiq_lang',LANG)}catch(e){}
    applyLang();langURL();
    try{showView('home')}catch(e){}
  });
})();
